import { isUtf8 } from "node:buffer";
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { Readable } from "node:stream";

const defaultDirectory = fileURLToPath(new URL("../.data/", import.meta.url));
const maxFileSize = 25 * 1024 ** 2;
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" });
const base = "/api/resources";

export function uploadOrigins() {
  const entries = (process.env.RESOURCE_UPLOAD_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return entries.map((entry) => {
    const url = new URL(entry);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("Nguồn tải lên cần dùng HTTP hoặc HTTPS.");
    return url.origin;
  });
}

function validContent(bytes, extension) {
  if (extension === "pdf") {
    return bytes.subarray(0, 5).toString() === "%PDF-" && bytes.subarray(-1024).includes("%%EOF");
  }
  if (extension !== "txt" && extension !== "md") return false;
  return !bytes.includes(0) && isUtf8(bytes) && bytes.toString().trim().length > 0;
}

async function readUpload(request, tracks) {
  const headers = { "Content-Type": request.headers["content-type"] };
  const form = await new Response(Readable.toWeb(request), { headers }).formData();
  const file = form.get("file");
  const name = form.get("name")?.trim();
  const note = form.get("note")?.trim() || "";
  const track = form.get("track") || "";
  if (
    !(file instanceof File) ||
    !file.size ||
    !name ||
    name.length > 140 ||
    note.length > 400 ||
    (track && !tracks.has(track))
  )
    return { error: 400 };
  if (file.size > maxFileSize) return { error: 413 };
  const extension = extname(file.name).slice(1).toLowerCase();
  const bytes = Buffer.from(await file.arrayBuffer());
  if (!validContent(bytes, extension)) return { error: 415 };
  const id = createHash("sha256").update(bytes).digest("hex");
  const uploadedAt = Date.now();
  return {
    bytes,
    item: { id, name, note, track, extension, size: file.size, uploadedAt, addedOn: calendar.format(uploadedAt) },
  };
}

// Keep the file and its metadata in one transaction. Listing the catalog never reads file bodies.
export function createResourceApi({
  tracks,
  directory = process.env.RESOURCE_UPLOAD_DIR || defaultDirectory,
  origins = [],
  capacity = 1024 ** 3,
}) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, "resources.sqlite"));
  db.exec(`CREATE TABLE IF NOT EXISTS uploads (
    seq INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, metadata TEXT NOT NULL,
    size INTEGER NOT NULL, body BLOB NOT NULL
  )`);
  const list = db.prepare("SELECT metadata FROM uploads ORDER BY seq DESC");
  const stats = db.prepare("SELECT COUNT(*) AS count, MAX(seq) AS latest, SUM(size) AS bytes FROM uploads");
  const download = db.prepare("SELECT metadata, body FROM uploads WHERE id = ?");
  const insert = db.prepare("INSERT OR IGNORE INTO uploads(id, metadata, size, body) VALUES (?, ?, ?, ?)");
  const attempts = new Map();
  let active = 0;
  const subscribers = new Set();
  function revision() {
    const { latest, count } = stats.get();
    return `"${latest}-${count}"`;
  }
  function notify() {
    if (!subscribers.size) return;
    const message = `data: ${revision()}\n\n`;
    for (const client of subscribers) client.write(message);
  }
  const heartbeat = setInterval(notify, 20000).unref();

  async function handle(request, response) {
    const path = request.url.split("?")[0];
    const origin = request.headers.origin;
    const finish = (code, body) => response.writeHead(code).end(body);
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Vary", "Origin");
    if (origin) {
      if (!origins.includes(origin)) return finish(403);
      response.setHeader("Access-Control-Allow-Origin", origin);
    }
    if (request.method === "OPTIONS") {
      response.setHeader("Access-Control-Allow-Methods", "GET, POST");
      response.setHeader("Access-Control-Allow-Headers", "Content-Type, If-None-Match");
      response.setHeader("Access-Control-Max-Age", "600");
      return finish(204);
    }
    if (request.method === "GET" && path === base + "/events") {
      response.writeHead(200, { "Content-Type": "text/event-stream", "X-Accel-Buffering": "no" });
      response.write(`data: ${revision()}\n\n`);
      subscribers.add(response);
      response.on("close", () => subscribers.delete(response));
      return;
    }
    if (request.method === "GET" && path === base) {
      const tag = revision();
      response.setHeader("ETag", tag);
      response.setHeader("Access-Control-Expose-Headers", "ETag");
      if (request.headers["if-none-match"] === tag) return finish(304);
      response.setHeader("Content-Type", "application/json");
      return finish(
        200,
        "[" +
          list
            .all()
            .map((row) => row.metadata)
            .join(",") +
          "]",
      );
    }
    const match = path.match(/^\/api\/resources\/([a-f0-9]{64})$/);
    if (request.method === "GET" && match) {
      const row = download.get(match[1]);
      if (!row) return finish(404);
      const { extension, name, size } = JSON.parse(row.metadata);
      const filename = [...name.replace(/[^\p{L}\p{M}\p{N} _-]/gu, "_")].slice(0, 60).join("");
      response.setHeader("Content-Type", "application/octet-stream");
      response.setHeader("Content-Length", size);
      response.setHeader("Content-Security-Policy", "sandbox; default-src 'none'");
      response.setHeader(
        "Content-Disposition",
        `attachment; filename="resource.${extension}"; filename*=UTF-8''${encodeURIComponent(filename)}.${extension}`,
      );
      return finish(200, row.body);
    }
    if (path !== base) return finish(404);
    if (request.method !== "POST") return finish(405);
    if (!origin) return finish(403);
    if (!request.headers["content-type"]?.startsWith("multipart/form-data;")) return finish(415);
    const length = Number(request.headers["content-length"]);
    if (!length) return finish(411);
    if (length > maxFileSize + 16 * 1024) return finish(413);
    const address = request.socket.remoteAddress;
    const now = Date.now();
    for (const [ip, limit] of attempts) if (limit.until <= now) attempts.delete(ip);
    const limit = attempts.get(address) || { count: 0, until: now + 600_000 };
    if (active >= 3 || limit.count >= 10) return finish(429);
    limit.count++;
    attempts.set(address, limit);
    active++;
    let upload;
    try {
      upload = await readUpload(request, tracks);
    } catch {
      return finish(400);
    } finally {
      active--;
    }
    if (upload.error) return finish(upload.error);
    const { item, bytes } = upload;
    const current = stats.get();
    if (current.count >= 2000 || current.bytes + bytes.length > capacity) return finish(507);
    const metadata = JSON.stringify(item);
    if (!insert.run(item.id, metadata, bytes.length, bytes).changes) return finish(409);
    response.setHeader("Content-Type", "application/json");
    finish(201, metadata);
    notify();
  }

  return {
    handler(request, response) {
      return handle(request, response).catch((error) => {
        console.error(error);
        if (!response.headersSent) response.writeHead(500);
        response.end();
      });
    },
    close() {
      clearInterval(heartbeat);
      for (const client of subscribers) client.end();
      db.close();
    },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  globalThis.window = {};
  await import("../src/content/roadmap.js");
  const tracks = new Set(globalThis.window.ROADMAP.tracks.map(({ id }) => id));
  const origins = uploadOrigins();
  if (!origins.length) throw new Error("Cần đặt RESOURCE_UPLOAD_ORIGINS cho các trang được phép tải tài liệu lên.");
  const api = createResourceApi({ tracks, origins });
  const port = Number(process.env.PORT || 5180);
  const host = process.env.HOST || "127.0.0.1";
  createServer(api.handler).listen(port, host, () => console.log(`http://${host}:${port}${base}`));
}
