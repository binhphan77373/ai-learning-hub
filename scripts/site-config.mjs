// Địa chỉ công khai của từng bản build. Canonical, hreflang, Open Graph và sitemap cần URL tuyệt đối;
// đặt biến môi trường SITE_URL khi triển khai ở địa chỉ khác.
const siteUrls = {
  "pages-build": "https://binhphan77373.github.io/ai-learning-hub/",
  build: "https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site/",
};

export function siteUrlFor(directory) {
  const url = new URL(process.env.SITE_URL || siteUrls[directory]);
  url.pathname = url.pathname.replace(/\/?$/, "/");
  url.search = url.hash = "";
  return url.href;
}
