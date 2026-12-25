import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { readFile, realpath } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

import { routePath } from "../src/scripts/core/routes.js";
import { createResourceApi, uploadOrigins } from "./resource-uploads.mjs";
import { isPublicName, publicDir } from "../scripts/paths.mjs";
import { combinedStyles, pathHref, readScriptGraph, runtimeSources, sourceHtml } from "../scripts/site/assets.mjs";
import { findAlias, languages } from "../scripts/site/catalog.mjs";
import { renderRobots, renderSitemap } from "../scripts/site/sitemap.mjs";
import { prepareTemplate, renderAlias, renderNotFound, renderPage } from "../scripts/site/template.mjs";

async function publicFile(root, requestPath) {
  // Giải mã từng tên đúng một lần, giữ nguyên dấu % và # trong tên tệp.
  let names;
  try {
    names = requestPath.split("/").map(decodeURIComponent);
  } catch {
    return;
  }
  if (names.some((name) => !isPublicName(name) || /[/\\:]/.test(name) || name.includes("\0"))) return;
  const file = await realpath(join(root, ...names));
  const path = relative(root, file);
  if (isAbsolute(path) || !path.split(sep).every(isPublicName)) return;
  return file;
}

export function serve({
  dev,
  port = dev ? 5173 : process.env.PORT || 5180,
  uploadDirectory,
  publicDirectory = fileURLToPath(publicDir),
}) {
  const publicRoot = realpathSync(publicDirectory);
  const host = dev ? "127.0.0.1" : process.env.HOST || "127.0.0.1";
  const origins = dev ? [] : uploadOrigins();
  const tracks = new Set(languages[0].model.tracks.map(({ id }) => id));
  const api = createResourceApi({ tracks, origins, directory: uploadDirectory });
  const types = {
    ".avif": "image/avif",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mmd": "text/plain; charset=utf-8",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".wav": "audio/wav",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".xml": "application/xml; charset=utf-8",
    ".zip": "application/zip",
  };
  const stylesheet = "assets/styles/site-dev.css";
  const runtime = "assets/runtime/dev/";
  let modules = runtimeSources();
  const contentAssets = new Map(languages.flatMap(({ files }) => [...files]));
  // Bản dev đọc lại mẫu, module và CSS ở mỗi yêu cầu để thấy ngay thay đổi. Bản serve dựng một lần rồi dùng lại.
  const cached = (load) => {
    let value;
    return () => (dev ? load() : (value ??= load()));
  };
  const templates = languages.map((language) =>
    cached(() => prepareTemplate(sourceHtml(), language, runtime, stylesheet)),
  );
  const scriptGraph = cached(() => readScriptGraph(modules));
  const styles = cached(combinedStyles);
  const siteUrl = () => `http://${host}:${server.address().port}/`;
  const sitemap = cached(() => renderSitemap(siteUrl()).xml);
  // Bản serve dùng trong mạng nội bộ: nén văn bản bằng gzip, trình duyệt hỏi lại bằng ETag thay vì tải lại cả tệp.
  // ETag yếu (W/) dùng chung cho bản nén và bản gốc. Bản nén của tệp tĩnh được giữ trong bộ nhớ, tối đa khoảng 32 MB.
  const compressed = new Map();
  let compressedBytes = 0;
  const send = (request, response, type, body, { reuse = false } = {}) => {
    const bytes = typeof body === "string" ? Buffer.from(body) : body;
    if (dev) return response.writeHead(200, { "Content-Type": type }).end(bytes);
    const tag = `W/"${createHash("sha256").update(bytes).digest("base64url").slice(0, 22)}"`;
    const compress = bytes.length >= 1024 && /^(?:text\/|application\/(?:json|xml)|image\/svg)/.test(type);
    const headers = compress ? { ETag: tag, Vary: "Accept-Encoding" } : { ETag: tag };
    if (request.headers["if-none-match"]?.split(/\s*,\s*/).includes(tag)) return response.writeHead(304, headers).end();
    headers["Content-Type"] = type;
    if (!compress || !/\bgzip\b/.test(request.headers["accept-encoding"] ?? "")) {
      return response.writeHead(200, headers).end(bytes);
    }
    let gzip = compressed.get(tag);
    if (!gzip) {
      gzip = gzipSync(bytes);
      if (reuse) {
        if (compressedBytes + gzip.length > 32 * 1024 * 1024) {
          compressed.clear();
          compressedBytes = 0;
        }
        compressed.set(tag, gzip);
        compressedBytes += gzip.length;
      }
    }
    response.writeHead(200, { ...headers, "Content-Encoding": "gzip" }).end(gzip);
  };
  const server = createServer(async (request, response) => {
    if (request.url.startsWith("/api/")) return api.handler(request, response);
    const url = URL.parse(request.url, "http://localhost");
    if (!url) return response.writeHead(400).end();
    const requestPath = routePath(url.pathname.slice(1));
    const english = requestPath === "en" || requestPath.startsWith("en/");
    const path = english ? requestPath.slice(3) : requestPath;
    const language = languages[Number(english)];
    const route = language.pages.get(path);
    response.setHeader("Cache-Control", dev ? "no-store" : "no-cache");
    try {
      if (url.pathname === "/sitemap.xml") {
        send(request, response, types[".xml"], sitemap(), { reuse: true });
        return;
      }
      if (url.pathname === "/robots.txt") {
        send(request, response, types[".txt"], renderRobots(siteUrl()));
        return;
      }
      const alias = findAlias(path, english);
      if (alias) {
        const target = `/${english ? "en/" : ""}${pathHref(alias.destination)}`;
        if (alias.legacyFragments.length) {
          // Chỉ trình duyệt mới đọc được phần sau dấu # để bỏ mốc trùng với đường dẫn đích.
          send(request, response, types[".html"], renderAlias(target, alias, url.search));
        } else {
          response.writeHead(308, { Location: target + url.search }).end();
        }
        return;
      }
      if (route) {
        if (!url.pathname.endsWith("/")) {
          response.writeHead(302, { Location: `/${requestPath ? `${requestPath}/` : ""}${url.search}` }).end();
          return;
        }
        if (dev) modules = runtimeSources();
        const page = renderPage(templates[Number(english)](), path, route, language, {
          search: url.search,
          scriptGraph: scriptGraph(),
          resourceApi: "/api/resources",
        });
        send(request, response, types[".html"], page);
        return;
      }
      if (requestPath === stylesheet || contentAssets.has(requestPath)) {
        const bytes = requestPath === stylesheet ? styles() : contentAssets.get(requestPath);
        send(request, response, types[extname(requestPath)], bytes, { reuse: true });
        return;
      }
      const file = requestPath.startsWith(runtime)
        ? modules.get(requestPath.slice(runtime.length))
        : await publicFile(publicRoot, requestPath);
      if (file) {
        const bytes = await readFile(file);
        const type = types[extname(file instanceof URL ? file.pathname : file).toLowerCase()];
        send(request, response, type ?? "application/octet-stream", bytes, { reuse: true });
        return;
      }
    } catch (error) {
      if (!["ENOENT", "EISDIR", "ENOTDIR", "ENAMETOOLONG"].includes(error.code)) {
        console.error(error);
        response.writeHead(500).end();
        return;
      }
    }
    response.writeHead(404, { "Content-Type": types[".html"] }).end(renderNotFound("/", stylesheet));
  });
  server.once("close", () => api.close());
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      const command = dev ? "npm run dev" : "npm start";
      console.error(
        `Cổng ${port} đang được sử dụng. Mở http://${host}:${port}/ hoặc chạy ${command} -- ${Number(port) + 1}.`,
      );
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  });
  server.listen(Number(port), host, () => {
    const bound = server.address().port;
    for (const name of new Set([host, "127.0.0.1", "localhost"])) {
      origins.push(new URL(`http://${name}:${bound}`).origin);
    }
    console.log(`http://${host}:${bound}/`);
  });
  return server;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, port] = process.argv.slice(2);
  if (mode === "dev" || mode === "serve") {
    serve({ dev: mode === "dev", port });
  } else {
    console.error("Cách dùng: node server/site.mjs dev [cổng] | serve [cổng]");
    process.exitCode = 1;
  }
}
