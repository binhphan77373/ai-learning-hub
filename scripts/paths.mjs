// Các công cụ dùng đường dẫn theo vị trí của repo, kể cả khi chạy từ thư mục khác.
export const projectRoot = new URL("../", import.meta.url);
export const sourceDir = new URL("src/", projectRoot);
export const contentDir = new URL("content/", sourceDir);
export const browserScriptsDir = new URL("scripts/", sourceDir);
export const publicDir = new URL("public/", projectRoot);
export const docsDir = new URL("assets/docs/", publicDir);
export const isPublicName = (name) => name !== "" && !name.startsWith(".") && name !== "__pycache__";
