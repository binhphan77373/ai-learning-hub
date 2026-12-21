import { readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Run a local LibreTranslate with --load-only en,vi before generating new drafts.
// The saved catalog keeps existing translations so editorial edits survive reruns.
const assets = new URL("../dist/assets/", import.meta.url);
const catalogFile = new URL("content/content-en.js", assets);
const window = {};
for (const name of [
  "content/engineering-data", "content/engineering-phases",
  "content/roadmap", "content/guides", "content/diagrams", "content/knowledge",
  "content/project-plans", "content/trends", "content/reading", "content/content-en", "scripts/locale",
  ...readdirSync(new URL("content/", assets)).filter((file) => /^code-[\w-]+\.js$/.test(file)).map((file) => `content/${file.slice(0, -3)}`),
]) {
  const url = new URL(`${name}.js`, assets);
  runInNewContext(readFileSync(url, "utf8"), { window }, { filename: url.pathname });
}

const catalog = window.AI_CONTENT_EN;
const pending = window.AI_LOCALE.contentStrings([
  window.ROADMAP, window.AI_GUIDES, window.AI_MAPS, window.AI_KNOWLEDGE,
  window.AI_PROJECT_PLANS, window.AI_TRENDS, window.AI_READING, window.AI_CODE_CATALOGS, window.AI_ENGINEERING_PHASES,
]).filter((phrase) => !Object.hasOwn(catalog, phrase));
if (!pending.length) {
  console.log("Tất cả chuỗi nội dung đã có bản dịch tiếng Anh.");
  process.exit(0);
}

const endpoint = new URL("/translate", process.env.LIBRETRANSLATE_URL ?? "http://127.0.0.1:5000");
const glossary = {
  Whisper: "Whisper",
  AudioGen: "AudioGen",
  MusicGen: "MusicGen",
  PyTorch: "PyTorch",
  Unicode: "Unicode",
  "tiếng Việt": "Vietnamese",
  "nhận dạng giọng nói": "speech recognition",
  "lời chép": "transcript",
  "người nói": "speaker",
  "lượng tử hóa": "quantization",
  "tách nguồn": "source separation",
  "độ trễ": "latency",
  "mốc thời gian": "timestamp",
  "rò rỉ dữ liệu": "data leakage",
  "truy hồi": "retrieval",
};
const batchSize = 24;
for (let offset = 0; offset < pending.length; offset += batchSize) {
  const batch = pending.slice(offset, offset + batchSize);
  const reply = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: batch, source: "vi", target: "en", format: "text", glossary }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!reply.ok) throw new Error(`LibreTranslate trả về HTTP ${reply.status}: ${await reply.text()}`);
  const { translatedText } = await reply.json();
  if (!Array.isArray(translatedText) || translatedText.length !== batch.length ||
      translatedText.some((text) => typeof text !== "string" || !text.trim())) {
    throw new Error("LibreTranslate trả về bản dịch thiếu hoặc rỗng.");
  }
  batch.forEach((phrase, index) => { catalog[phrase] = translatedText[index].trim(); });
  console.log(`Đã dịch ${offset + batch.length}/${pending.length} chuỗi.`);
}

const entries = Object.entries(catalog).sort(([left], [right]) => left.localeCompare(right, "vi"));
const saved = JSON.stringify(Object.fromEntries(entries), null, 2);
const temporary = new URL("content/content-en.tmp", assets);
writeFileSync(temporary, `"use strict";\n\n// Local LibreTranslate drafts with editorial corrections. Keys are the original copy.\nwindow.AI_CONTENT_EN = ${saved};\n`);
renameSync(temporary, catalogFile);
