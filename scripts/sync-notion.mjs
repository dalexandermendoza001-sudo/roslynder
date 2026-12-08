import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const REPO = "dalexandermendoza001-sudo/roslynder";
const API_VERSION = "2026-12-01";
const MAP_URL = new URL("./notion-sync-map.json", import.meta.url);
const CHECK_ONLY = process.argv.includes("--check-only");
const paths = process.argv.slice(2).filter((arg) => arg !== "--check-only");

function fail(message) {
  console.error(`[notion-sync] ERROR: ${message}`);
  process.exit(1);
}

const token = process.env.NOTION_TOKEN;
if (!token) fail("Falta el secreto NOTION_TOKEN en GitHub Actions.");

const sourceRef = process.env.SOURCE_REF;
if (!sourceRef || !/^[0-9a-f]{40}$/i.test(sourceRef)) {
  fail("SOURCE_REF debe ser el SHA de 40 caracteres del commit que disparó el workflow.");
}
if (paths.length === 0) fail("No se recibieron rutas Markdown para procesar.");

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
  const url = `https://raw.githubusercontent.com/${REPO}/${sourceRef}/${encodeURI(filePath)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo leer ${filePath} en el commit ${sourceRef} (HTTP ${response.status}).`);
  }
  return response.text();
}

async function processOne(filePath) {
  if (!filePath.startsWith("docs/") || !filePath.endsWith(".md")) {
    console.log(`[notion-sync] OMITIDO (fuera del alcance): ${filePath}`);
    return;
  }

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
  if (!source.trim()) throw new Error(`El documento fuente está vacío: ${filePath}`);

  const sourceHash = createHash("sha256").update(source).digest("hex");
  const sourceUrl = `https://github.com/${REPO}/blob/${sourceRef}/${filePath}`;
  const pageContent = [
    `> Fuente: [${filePath}](${sourceUrl})  `,
    `> Commit fuente: ${sourceRef}`,
    "",
    source.trimEnd(),
    "",
    `<!-- ROSLYNDER-SOURCE-SHA256: ${sourceHash} -->`,
    ""
  ].join("\n");

  // Preflight de solo lectura: valida que la integración pueda leer la página destino.
  const current = await notionRequest(
    `pages/${entry.page_id}/markdown?markdown_version=v2`,
    { method: "GET" }
  );
  if (typeof current.markdown !== "string") {
    throw new Error(`Notion no devolvió Markdown legible para la página ${entry.page_id}.`);
  }

  console.log(`[notion-sync] PRECHECK OK: ${filePath}; página accesible; commit ${sourceRef}; SHA-256 ${sourceHash}`);
  if (CHECK_ONLY) return;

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

  const hashMarker = `<!-- ROSLYNDER-SOURCE-SHA256: ${sourceHash} -->`;
  if (typeof verified.markdown !== "string" || !verified.markdown.includes(hashMarker)) {
    throw new Error(`La actualización de ${filePath} no pudo verificarse: falta el marcador SHA-256 al final del contenido.`);
  }

  console.log(`[notion-sync] OK: ${filePath} → ${entry.page_id}; commit ${sourceRef}; SHA-256 verificado`);
}

for (const filePath of [...new Set(paths)]) {
  try {
    await processOne(filePath);
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
}
