import { projectRoot } from "../paths.mjs";

// Trình dựng và bộ kiểm tra phải dùng chung thư mục đầu ra và URL công khai.
const targets = {
  pages: { directory: "pages-build", url: "https://binhphan77373.github.io/ai-learning-hub/" },
  sites: { directory: "build", url: "https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site/" },
};

export function buildTarget(name = "pages") {
  if (!Object.hasOwn(targets, name)) throw new Error(`Đích build không hợp lệ "${name}". Chọn pages hoặc sites.`);
  const target = targets[name];
  const url = new URL(process.env.SITE_URL || target.url);
  url.pathname = url.pathname.replace(/\/?$/, "/");
  url.search = url.hash = "";
  return { directory: target.directory, output: new URL(target.directory + "/", projectRoot), siteUrl: url.href };
}

export function resourceApiUrl(value = process.env.RESOURCE_API_URL) {
  const api = value?.trim().replace(/\/+$/, "") || "";
  if (!api || api === "/api/resources") return api;
  const url = new URL(api);
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
  if ((!local && url.protocol !== "https:") || url.username || url.password || url.search || url.hash) {
    throw new Error(
      "RESOURCE_API_URL cần là URL HTTPS của API, không chứa thông tin đăng nhập, truy vấn hoặc đoạn neo.",
    );
  }
  return api;
}
