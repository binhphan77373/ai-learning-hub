import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";

export const source = new URL("../../dist/", import.meta.url);
const scriptsDirectory = new URL("assets/scripts/", source);
const templatePath = new URL("index.html", source);
export const sourceHtml = () => readFileSync(templatePath, "utf8");
export const version = (content) => createHash("sha256").update(content).digest("hex").slice(0, 16);
export const pathHref = (path) => path ? `${path}/` : "./";

// Thứ tự CSS cố định, độc lập với cách định dạng mẫu HTML.
const styles = ["styles", "diagrams", "route-plan", "ui", "trends", "engineering", "guide-research", "glass"];

export function combinedStyles() {
  return styles.map((name) => readFileSync(new URL(`assets/styles/${name}.css`, source), "utf8")).join("\n");
}

const staticImport = /^import\s+(?:[\w*{}\s,]+?\s+from\s+)?["']\.\/([\w-]+\.js)["']/gm;

// Import tĩnh giữa các script trình duyệt. Trình duyệt chỉ phát hiện import của một module sau khi tải xong
// module đó, nên cây import sâu ba tầng tốn ba lượt khứ hồi mạng nếu không được báo trước bằng modulepreload.
export function readScriptGraph() {
  return new Map(readdirSync(scriptsDirectory).filter((file) => file.endsWith(".js")).map((file) => [
    file,
    [...readFileSync(new URL(file, scriptsDirectory), "utf8").matchAll(staticImport)].map(([, dependency]) => dependency),
  ]));
}

// Module app.js nạp ngay trên mọi trang, cùng các module nó import động cho trang hiện tại.
export function modulePreloads(scriptGraph, { view, english, loadsView, loadsKnowledge }) {
  const entries = ["app.js"];
  if (view === "paths") entries.push("paths.js");
  // Trang tương tác nạp `${view}.js` (xem `loaders` trong app.js), bản dịch giao diện và biểu tượng.
  if (loadsView) entries.push(`${view}.js`, "locale.js");
  if (loadsView && view !== "engineering") entries.push("icons.js");
  if (loadsKnowledge) entries.push("guide-controls.js", "locale.js");
  const files = new Set();
  const visit = (file) => {
    if (files.has(file)) return;
    if (!scriptGraph.has(file)) throw new Error(`Không tìm thấy dist/assets/scripts/${file} để tải trước.`);
    files.add(file);
    scriptGraph.get(file).forEach(visit);
  };
  entries.forEach(visit);
  files.delete("app.js");
  if (english && files.has("locale.js")) files.add("ui-en.js");
  return [...files];
}
