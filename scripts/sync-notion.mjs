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

function assertNoWarnings(result, stage, filePath) {
  if (Array.isArray(result.warnings) && result.warnings.length > 0) {
    throw new Error(`${stage} de ${filePath} devolvió advertencias de Notion: ${JSON.stringify(result.warnings)}`);
  }
}

function assertCompleteMarkdown(result, stage, filePath) {
  if (typeof result.markdown !== "string") {
    throw new Error(`${stage} de ${filePath}: Notion no devolvió el campo markdown.`);
  }
  if (result.truncated === true) {
    throw new Error(`${stage} de ${filePath}: Notion indicó que el contenido está truncado; se cancela para evitar una actualización incompleta.`);
  }
  if (Array.isArray(result.unknown_block_ids) && result.unknown_block_ids.length > 0) {
    throw new Error(`${stage} de ${filePath}: hay bloques que Notion no pudo representar: ${result.unknown_block_ids.join(", ")}`);
  }
  assertNoWarnings(result, stage, filePath);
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
  const hashMarker = `> SHA-256 fuente: \`${sourceHash}\``;
  const pageContent = [
    `> Fuente: [${filePath}](${sourceUrl})  `,
    `> Commit fuente: ${sourceRef}`,
    "",
    source.trimEnd(),
    "",
    hashMarker,
    ""
  ].join("\n");

  // Preflight: inspecciona la página completa antes de reemplazar su cuerpo.
  const current = await notionRequest(
    `pages/${entry.page_id}/markdown?markdown_version=v2`,
    { method: "GET" }
  );
  assertCompleteMarkdown(current, "Lectura previa", filePath);

  console.log(`[notion-sync] PRECHECK OK: ${filePath}; página legible; commit ${sourceRef}; SHA-256 ${sourceHash}`);
  if (CHECK_ONLY) return;

  // replace_content reemplaza el cuerpo completo. No se habilita allow_deleting_content.
  const updated = await notionRequest(`pages/${entry.page_id}/markdown`, {
    method: "PATCH",
    body: JSON.stringify({
      type: "replace_content",
      replace_content: { new_str: pageContent },
      markdown_version: "v2"
    })
  });
  assertNoWarnings(updated, "Actualización", filePath);

  // Verificación independiente posterior a la escritura.
  const verified = await notionRequest(
    `pages/${entry.page_id}/markdown?markdown_version=v2`,
    { method: "GET" }
  );
  assertCompleteMarkdown(verified, "Verificación posterior", filePath);
  if (!verified.markdown.includes(hashMarker)) {
    throw new Error(`La actualización de ${filePath} no pudo verificarse: no se encontró la huella SHA-256 esperada.`);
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
