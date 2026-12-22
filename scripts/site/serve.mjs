import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";

import { routePath } from "../../dist/assets/scripts/routes.js";
import { createResourceApi, uploadOrigins } from "../resource-uploads.mjs";
import { combinedStyles, pathHref, readScriptGraph, source, sourceHtml } from "./assets.mjs";
import { findAlias, languages } from "./catalog.mjs";
import { prepareTemplate, renderAlias, renderNotFound, renderPage } from "./template.mjs";

export function serve() {
  const dev = process.argv[2] === "dev";
  const port = Number(process.argv[3] ?? (dev ? 5173 : process.env.PORT || 5180));
  const host = dev ? "127.0.0.1" : process.env.HOST || "127.0.0.1";
  const origins = dev ? [] : uploadOrigins();
  const api = createResourceApi({ tracks: new Set(languages[0].model.tracks.map(({ id }) => id)), origins });
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
  };
  const stylesheet = "assets/styles/site-dev.css";
  const runtime = "assets/runtime/dev/";
  const contentAssets = new Map(languages.flatMap(({ assets }) => assets.map(({ path, script }) => [path, script])));
  const server = createServer(async (request, response) => {
    if (request.url.startsWith("/api/")) return api.handler(request, response);
    const url = URL.parse(request.url, "http://localhost");
    if (!url) return response.writeHead(400).end();
    const requestPath = routePath(url.pathname.slice(1));
    const english = requestPath === "en" || requestPath.startsWith("en/");
    const path = english ? requestPath.slice(3) : requestPath;
    const language = languages[Number(english)];
    const route = language.pages.get(path);
    response.setHeader("Cache-Control", "no-store");
    try {
      const alias = findAlias(path, english);
      if (alias) {
        const target = `/${english ? "en/" : ""}${pathHref(alias.destination)}`;
        if (alias.fragment) {
          // The browser can preserve an explicit fragment that the HTTP request never includes.
          response.writeHead(200, { "Content-Type": types[".html"] }).end(renderAlias(target, alias, url.search));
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
        const template = prepareTemplate(sourceHtml(), language, runtime, stylesheet);
        const page = renderPage(template, path, route, language, { search: url.search, scriptGraph: readScriptGraph() });
        response.writeHead(200, { "Content-Type": types[".html"] }).end(page);
        return;
      }
      if (requestPath === stylesheet || contentAssets.has(requestPath)) {
        const bytes = requestPath === stylesheet ? combinedStyles() : contentAssets.get(requestPath);
        response.writeHead(200, { "Content-Type": types[extname(requestPath)] }).end(bytes);
        return;
      }
      if (/^assets\/(?:[\w-]+\/)*[\w.-]+$/.test(requestPath)) {
        const filename = requestPath.slice(runtime.length);
        const file = requestPath.startsWith(runtime)
          ? filename === "ui-en.js" ? "assets/content/ui-en.js" : `assets/scripts/${filename}`
          : requestPath;
        const bytes = await readFile(new URL(file, source));
        response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" }).end(bytes);
        return;
      }
    } catch (error) {
      if (!["ENOENT", "EISDIR"].includes(error.code)) {
        console.error(error);
        response.writeHead(500).end();
        return;
      }
    }
    response.writeHead(404, { "Content-Type": types[".html"] })
      .end(renderNotFound("/", stylesheet));
  });
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      const command = dev ? "npm run dev" : "npm start";
      console.error(`Cổng ${port} đang được sử dụng. Mở http://${host}:${port}/ hoặc chạy ${command} -- ${port + 1}.`);
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    const bound = server.address().port;
    for (const name of new Set([host, "127.0.0.1", "localhost"])) {
      origins.push(new URL(`http://${name}:${bound}`).origin);
    }
    console.log(`http://${host}:${bound}/`);
  });
}
