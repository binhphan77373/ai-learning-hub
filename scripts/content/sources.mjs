import { readdirSync } from "node:fs";
import { contentDir } from "../paths.mjs";

export const contentFiles = {
  roadmap: ["roadmap", "ROADMAP"],
  guides: ["guides", "AI_GUIDES"],
  mapData: ["diagrams", "AI_MAPS"],
  knowledge: ["knowledge", "AI_KNOWLEDGE"],
  projectPlans: ["project-plans", "AI_PROJECT_PLANS"],
  reading: ["reading", "AI_READING"],
  trends: ["trends", "AI_TRENDS"],
  engineering: ["engineering-phases", "AI_ENGINEERING_PHASES"],
};
// Mỗi kho dự án có mã nguồn là một tệp code-*.js tự đăng ký vào window.AI_CODE_CATALOGS.
const codeFiles = readdirSync(contentDir)
  .filter((file) => /^code-[\w-]+\.js$/.test(file))
  .map((file) => file.slice(0, -3));

// Dùng chung khi dựng trang, kiểm tra dữ liệu và tìm các chuỗi cần dịch.
// code-ai-engineering.js cần dữ liệu của engineering-data.js trước khi thực thi.
export const catalogFiles = [
  "engineering-data",
  ...Object.values(contentFiles).map(([name]) => name),
  ...codeFiles,
  "content-en",
].map((name) => `content/${name}.js`);

export const siteFiles = [...catalogFiles, "scripts/core/ui-en.js", "scripts/core/locale.js", "scripts/ui/icons.js"];
