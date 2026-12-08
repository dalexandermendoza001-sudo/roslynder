import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const REPO = "dalexandermendoza001-sudo/roslynder";
const BRANCH = "main";
const API_VERSION = "2026-12-01";
const MAP_URL = new URL("./notion-sync-map.json", import.meta.url);

function fail(message) {
  console.error(`[notion-sync] ERROR: ${message}`);
  process.exit(1);
}

const token = process.env.NOTION_TOKEN;
if (!token) fail("Falta el secreto NOTION_TOKEN en GitHub Actions.");

const paths = process.argv.slice(2).filter(Boolean);
if (paths.length === 0) fail("No se recibieron rutas Markdown para sincronizar.");

const mapping = JSON.parse(await readFile(MAP_URL, "utf8"));

async function notionRequest(path, options = {}) {
  const response = await fetch(`https://api.notion.com/v1/${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": API_VERSION,
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    }
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Notion API ${response.status}: ${JSON.stringify(body)}`);
  }
  return body;
}

async function getGitHubMarkdown(filePath) {
  const url = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${encodeURI(filePath)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo leer ${filePath} desde GitHub (HTTP ${response.status}).`);
  }
  return response.text();
}

async function syncOne(filePath) {
  const entry = mapping.pages[filePath];
  if (!entry) {
    console.log(`[notion-sync] OMITIDO (sin correspondencia): ${filePath}`);
    return;
  }
  if (entry.status !== "pilot" && entry.status !== "active") {
    console.log(`[notion-sync] OMITIDO (estado ${entry.status}): ${filePath}`);
    return;
  }

  const source = await getGitHubMarkdown(filePath);
  const sourceHash = createHash("sha256").update(source).digest("hex");
  const pageContent = [
    `> Fuente: [${filePath}](https://github.com/${REPO}/blob/${BRANCH}/${filePath})  `,
    `> Rama: ${BRANCH} · Sincronización administrada por GitHub Actions  `,
    `> SHA-256 del archivo fuente: ${sourceHash}`,
    "",
    source.trimEnd(),
    ""
  ].join("\n");

  await notionRequest(`pages/${entry.page_id}/markdown`, {
    method: "PATCH",
    body: JSON.stringify({
      type: "replace_content",
      replace_content: { new_str: pageContent },
      markdown_version: "v2"
    })
  });

  const verified = await notionRequest(
    `pages/${entry.page_id}/markdown?markdown_version=v2`,
    { method: "GET" }
  );

  if (!verified.markdown || !verified.markdown.includes(sourceHash)) {
    throw new Error(`La actualización de ${filePath} no pudo verificarse: no se encontró la huella SHA-256 esperada.`);
  }

  console.log(`[notion-sync] OK: ${filePath} → ${entry.page_id} (SHA-256 verificado)`);
}

for (const filePath of [...new Set(paths)]) {
  if (!filePath.startsWith("docs/") || !filePath.endsWith(".md")) {
    console.log(`[notion-sync] OMITIDO (fuera del alcance): ${filePath}`);
    continue;
  }
  await syncOne(filePath);
}
