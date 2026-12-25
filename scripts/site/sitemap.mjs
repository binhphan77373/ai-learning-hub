import { escapeHtml } from "../../src/scripts/core/model.js";
import { pathHref } from "./assets.mjs";
import { languages } from "./catalog.mjs";

// Chỉ dùng ngày cập nhật nội dung hiển thị trên trang. Dựng lại site không làm đổi ngày này.
function lastModified({ view, id }, model) {
  if (view === "trend") return model.trendById.get(id).updated;
  if (view === "trends")
    return model.trends
      .map(({ updated }) => updated)
      .sort()
      .at(-1);
}

export function renderSitemap(siteUrl) {
  const entries = [];
  for (const { english, pages, model } of languages) {
    const root = english ? new URL("en/", siteUrl) : siteUrl;
    for (const [path, { route }] of pages) {
      if (route.canonical != null) continue;
      const loc = new URL(pathHref(path), root).href;
      const updated = lastModified(route, model);
      const lastmod = updated ? `<lastmod>${escapeHtml(updated)}</lastmod>` : "";
      entries.push(`  <url><loc>${escapeHtml(loc)}</loc>${lastmod}</url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;
  return { xml, count: entries.length };
}

export function renderRobots(siteUrl) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", siteUrl).href}\n`;
}
