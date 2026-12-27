import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { Pool } from "pg";
import { maxFileSize } from "../src/scripts/library/resource-uploads.js";
import { sortResources } from "../src/scripts/library/resources.js";
import { createResourceApi } from "../server/resource-uploads.mjs";

const origin = "https://library.example";
const text = "Bài đọc về học máy";
async function library(t, options = {}) {
  const directory = mkdtempSync(join(tmpdir(), "resources-"));
  const open = () => createResourceApi({ tracks: new Set(["ml"]), origins: [origin], directory, ...options });
  let api = open();
  const server = createServer((req, res) => api.handler(req, res));
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.close();
    server.closeAllConnections();
    api.close();
    rmSync(directory, { recursive: true, force: true });
  });
  const url = `http://127.0.0.1:${server.address().port}/api/resources`;
  const post = ({
    link,
    bytes = text,
    file = "notes.md",
    name = "Học máy",
    track = "ml",
    note = "",
    from = origin,
  } = {}) => {
    const body = new FormData();
    if (link) body.set("url", link);
    else body.set("file", new Blob([bytes]), file);
    body.set("name", name);
    body.set("note", note);
    body.set("track", track);
    return fetch(url, { method: "POST", headers: { Origin: from }, body });
  };
  return {
    url,
    post,
    restart() {
      api.close();
      api = open();
    },
  };
}

test("public listing, live notification, persistence and exact download", { timeout: 10000 }, async (t) => {
  const { url, post, restart } = await library(t);
  const empty = await fetch(url, { headers: { Origin: origin } });
  assert.equal(empty.headers.get("Access-Control-Allow-Origin"), origin);
  assert.deepEqual(await empty.json(), []);
  const events = await fetch(url + "/events");
  const stream = events.body.pipeThrough(new TextDecoderStream()).getReader();
  assert.equal((await stream.read()).value, `data: ${empty.headers.get("ETag")}\n\n`);
  const result = await post({ note: "Dành cho người mới" });
  assert.equal(result.status, 201);
  const item = await result.json();
  assert.equal(item.name, "Học máy");
  assert.equal(item.track, "ml");
  assert.equal(item.extension, "md");
  assert.equal(item.size, Buffer.byteLength(text));
  assert.equal(
    item.addedOn,
    new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" }).format(item.uploadedAt),
  );
  const changed = await fetch(url, { headers: { "If-None-Match": empty.headers.get("ETag") } });
  assert.deepEqual(await changed.json(), [item]);
  const tag = changed.headers.get("ETag");
  assert.equal((await stream.read()).value, `data: ${tag}\n\n`);
  await stream.cancel();
  restart();
  assert.equal((await fetch(url, { headers: { "If-None-Match": tag } })).status, 304);
  assert.deepEqual(await (await fetch(url)).json(), [item]);
  const file = await fetch(url + "/" + item.id);
  assert.match(file.headers.get("Content-Disposition"), /^attachment;.*\.md$/);
  assert.equal(file.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(await file.text(), text);
  assert.equal((await fetch(url + "/" + "0".repeat(64))).status, 404);
  assert.equal((await post({ file: "renamed.txt" })).status, 409);
});

test("reject invalid files and metadata without changing the library", async (t) => {
  const { url, post } = await library(t);
  assert.equal((await post({ from: "https://other.example" })).status, 403);
  assert.equal((await post({ file: "notes.html" })).status, 415);
  assert.equal((await post({ file: "notes.pdf" })).status, 415);
  assert.equal((await post({ bytes: Buffer.from([0xff, 0xfe]) })).status, 415);
  assert.equal((await post({ bytes: "" })).status, 400);
  assert.equal((await post({ name: " " })).status, 400);
  assert.equal((await post({ note: "x".repeat(401) })).status, 400);
  assert.equal((await post({ track: "invalid" })).status, 400);
  assert.equal((await post({ bytes: Buffer.alloc(maxFileSize + 1) })).status, 413);
  assert.deepEqual(await (await fetch(url)).json(), []);
});

test("concurrent duplicates, capacity and ordering within a day", async (t) => {
  const { url, post } = await library(t, { capacity: 64 });
  const responses = await Promise.all([post(), post()]);
  assert.deepEqual(responses.map((r) => r.status).sort(), [201, 409]);
  assert.equal((await post({ file: "Guide.PDF", bytes: "%PDF-1.4\n%%EOF" })).status, 201);
  assert.equal((await post({ file: "notes.txt", bytes: "B".repeat(64) })).status, 507);
  const items = await (await fetch(url)).json();
  assert.deepEqual(
    items.map((r) => r.extension),
    ["pdf", "md"],
  );
  const pair = items.map((item, i) => ({ ...item, addedOn: "2026-12-22", uploadedAt: 2 - i }));
  assert.deepEqual(sortResources(pair, "oldest"), pair.toReversed());
  assert.deepEqual(sortResources(pair, "newest"), pair);
});

// Stand-ins replace the database and bucket. `npm run check:neon` tests the real services.
async function hostedLibrary(t) {
  process.env.DATABASE_URL ??= "postgres://user:password@db.invalid/app";
  for (const name of ["AWS_REGION", "AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"]) process.env[name] ??= "test";
  const { default: handler, remove } = await import("../server/neon/resources.mjs");
  const site = "https://www.ai-learning-hub.online";
  const url = "https://api.example/";
  const table = { rows: [] };
  const release = t.mock.fn();
  const query = async (sql, values) => {
    if (sql.startsWith("DELETE")) table.rows = table.rows.filter(({ id }) => !values[0].includes(id));
    if (sql.startsWith("INSERT")) {
      const [id, name, note, track, extension, size, url, uploadedAt] = values;
      table.rows = [{ id, name, note, track, extension, size, url, uploadedAt: Number(uploadedAt) }, ...table.rows];
    }
    return { rows: table.rows };
  };
  const connect = t.mock.method(Pool.prototype, "connect", async () => ({ query, release }));
  const objects = new Map();
  const send = t.mock.method(S3Client.prototype, "send", async (command) => {
    const { Key, Body } = command.input;
    if (command instanceof PutObjectCommand) return objects.set(Key, Body);
    if (command instanceof DeleteObjectCommand) return objects.delete(Key);
    if (!objects.has(Key)) throw Object.assign(new Error("Missing object"), { name: "NoSuchKey" });
    return { ETag: `"${objects.get(Key).length}"`, Body: { transformToString: async () => objects.get(Key) } };
  });
  const get = (path = "", headers = {}, method = "GET") => handler(new Request(url + path, { method, headers }));
  const post = async ({
    link,
    bytes = text,
    file = "notes.md",
    name = "Học máy",
    track = "ml",
    note = "",
    from = site,
    headers,
  } = {}) => {
    const form = new FormData();
    if (link) form.set("url", link);
    else form.set("file", new Blob([bytes]), file);
    form.set("name", name);
    form.set("note", note);
    form.set("track", track);
    const encoded = new Response(form);
    const body = await encoded.arrayBuffer();
    const type = encoded.headers.get("Content-Type");
    return handler(
      new Request(url, {
        method: "POST",
        headers: { ...(from && { Origin: from }), "Content-Type": type, "Content-Length": body.byteLength, ...headers },
        body,
      }),
    );
  };
  return { site, table, objects, connect, release, send, get, post, remove };
}

test("hosted library: anyone can publish, list and download without an account", async (t) => {
  const { site, connect, get, objects, post } = await hostedLibrary(t);
  assert.deepEqual(await (await get()).json(), []);
  const published = await post();
  assert.equal(published.status, 201);
  assert.equal(published.headers.get("Access-Control-Allow-Origin"), site);
  const item = await published.json();
  const listed = await get("", { Origin: site });
  assert.deepEqual(await listed.json(), [item]);
  assert.equal(listed.headers.get("Cache-Control"), "no-cache");
  assert.equal(listed.headers.get("Access-Control-Expose-Headers"), "ETag");
  assert.equal((await get("", { "If-None-Match": listed.headers.get("ETag") })).status, 304);
  // The browser downloads from the bucket, through a signed link that also names the file.
  const file = await get(item.id);
  assert.equal(file.status, 302);
  const link = new URL(file.headers.get("Location"));
  assert.ok(link.pathname.endsWith("/" + item.id));
  assert.match(link.searchParams.get("response-content-disposition"), /^attachment;.*\.md$/);
  // The browser asks for the link every time. The link stays the same all day, so the browser can reuse its own copy.
  assert.equal(file.headers.get("Cache-Control"), "no-store");
  const linkAt = async (time) => {
    t.mock.timers.setTime(Date.parse(time));
    return (await get(item.id)).headers.get("Location");
  };
  t.mock.timers.enable({ apis: ["Date"] });
  const morning = await linkAt("2026-12-25T00:00:00Z");
  assert.equal(await linkAt("2026-12-25T23:59:59Z"), morning);
  assert.notEqual(await linkAt("2026-12-26T00:00:00Z"), morning);
  t.mock.timers.reset();
  assert.equal(objects.get(item.id).toString(), text);
  assert.equal((await get("0".repeat(64))).status, 404);
  // 204 stops EventSource from reconnecting.
  assert.equal((await get("events")).status, 204);
  // Reading must not wake the database. Only the upload used it.
  assert.equal(connect.mock.callCount(), 1);
});

test("both libraries open a file as a PDF or plain text, never as a web page", async (t) => {
  const local = await library(t);
  const hosted = await hostedLibrary(t);
  const page = "<script>alert(1)</script>";
  for (const [file, bytes, type] of [
    ["guide.pdf", `%PDF-1.4\n${page}\n%%EOF`, "application/pdf"],
    ["notes.md", page, "text/plain; charset=utf-8"],
  ]) {
    const { id } = await (await local.post({ file, bytes })).json();
    const shown = await fetch(`${local.url}/${id}?view`);
    assert.equal(shown.headers.get("Content-Type"), type);
    assert.match(shown.headers.get("Content-Disposition"), /^inline;/);
    assert.equal(shown.headers.get("X-Content-Type-Options"), "nosniff");
    assert.equal(await shown.text(), bytes);

    assert.equal((await hosted.post({ file, bytes })).status, 201);
    const link = new URL((await hosted.get(id + "?view")).headers.get("Location"));
    assert.equal(link.searchParams.get("response-content-type"), type);
    assert.match(link.searchParams.get("response-content-disposition"), /^inline;/);
  }
});

test("both libraries publish a link once and refuse unsafe addresses", async (t) => {
  const local = await library(t);
  const hosted = await hostedLibrary(t);
  for (const { post, get } of [
    { post: local.post, get: (path) => fetch(local.url + path) },
    { post: hosted.post, get: (path) => hosted.get(path.slice(1)) },
  ]) {
    const published = await post({ link: " arxiv.org/abs/1706.03762 " });
    assert.equal(published.status, 201);
    const item = await published.json();
    assert.equal(item.url, "https://arxiv.org/abs/1706.03762");
    assert.deepEqual(await (await get("")).json(), [item]);
    assert.equal((await post({ link: item.url, name: "Tên khác" })).status, 409);
    // There is no file to open or download.
    assert.equal((await get("/" + item.id)).status, 404);
    for (const link of [
      "javascript:alert(1)",
      "https://user:password@example.com/",
      "http://localhost/",
      "http://192.168.1.1/",
      "https://example.com/" + "a".repeat(1000),
      "hai từ",
    ])
      assert.equal((await post({ link })).status, 400, link);
  }
  assert.deepEqual([...hosted.objects.keys()], ["index.json"]);
});

test("both libraries accept a description of 400 characters that includes line breaks", async (t) => {
  // Here as in a browser, FormData sends each line break as two characters.
  const note = "Dòng\n".repeat(79) + "Cuối.";
  assert.equal(note.length, 400);
  for (const { post } of [await library(t), await hostedLibrary(t)]) {
    assert.equal((await post({ note: note + "!" })).status, 400);
    const published = await post({ note });
    assert.equal(published.status, 201);
    assert.equal((await published.json()).note, note);
  }
});

test("hosted library: reject bad requests before using the database or storage", async (t) => {
  const { get, post, connect, send } = await hostedLibrary(t);
  assert.equal((await get("", { Origin: "https://other.example" })).status, 403);
  assert.equal((await post({ from: "https://other.example" })).status, 403);
  assert.equal((await post({ from: "" })).status, 403);
  assert.equal((await post({ headers: { "Content-Type": "text/plain" } })).status, 415);
  assert.equal((await post({ headers: { "Content-Length": 10 * 1024 ** 2 + 1 } })).status, 413);
  assert.equal((await post({ file: "page.html" })).status, 415);
  assert.equal((await post({ file: "fake.pdf" })).status, 415);
  assert.equal((await post({ name: " " })).status, 400);
  assert.equal((await post({ name: "a\0b" })).status, 400);
  assert.equal((await post({ track: "../ml" })).status, 400);
  assert.equal((await get("", {}, "DELETE")).status, 405);
  assert.equal((await get("index.json")).status, 404);
  assert.equal(connect.mock.callCount() + send.mock.callCount(), 0);
});

test("hosted library: duplicates and shared limits store nothing", async (t) => {
  const { post, table, objects } = await hostedLibrary(t);
  const row = { id: "other", size: 1, uploadedAt: 0 };
  for (const [rows, status] of [
    [Array(60).fill({ ...row, uploadedAt: Date.now() }), 429],
    [Array(2000).fill(row), 507],
    [[{ ...row, size: 1024 ** 3 }], 507],
  ]) {
    table.rows = rows;
    assert.equal((await post()).status, status);
  }
  assert.equal(objects.size, 0);
  table.rows = [];
  assert.equal((await post()).status, 201);
  const stored = new Map(objects);
  assert.equal((await post({ name: "Tên khác" })).status, 409);
  assert.deepEqual(objects, stored);
});

test("hosted library: the owner can remove entries, and a failed upload is undone", async (t) => {
  const { get, post, release, remove, send } = await hostedLibrary(t);
  const ids = (rows) => rows.map(({ id }) => id);
  const listed = async () => ids(await (await get()).json());
  const spam = await (await post({ bytes: "spam" })).json();
  const ad = await (await post({ link: "ads.example" })).json();
  const kept = await (await post()).json();
  assert.deepEqual(await listed(), [kept.id, ad.id, spam.id]);
  // The owner copies either kind of address from the page.
  assert.deepEqual(ids(await remove([`https://api.example/${spam.id}?view`, ad.url])), [ad.id, spam.id]);
  assert.deepEqual(await listed(), [kept.id]);
  assert.equal((await get(spam.id)).status, 404);

  const error = new Error("Bucket unavailable");
  t.mock.method(console, "error", () => {});
  send.mock.mockImplementationOnce(async () => Promise.reject(error));
  assert.equal((await post({ bytes: "new" })).status, 500);
  // Dropping the connection rolls back the transaction.
  assert.equal(release.mock.calls.at(-1).arguments[0], error);
  assert.deepEqual(await listed(), [kept.id]);
});
