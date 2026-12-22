import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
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
  const post = ({ bytes = text, file = "notes.md", name = "Học máy", track = "ml", note = "", from = origin } = {}) => {
    const body = new FormData();
    body.set("file", new Blob([bytes]), file);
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
  assert.equal((await post({ bytes: Buffer.alloc(25 * 1024 ** 2 + 1) })).status, 413);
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
