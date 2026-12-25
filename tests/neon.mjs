// Opt-in test of the deployed library: publish files and a link as one visitor, open and download a file as another,
// then remove them all.
// Build the site with RESOURCE_API_URL set to the linked branch first. See docs/neon.md.
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { functionBaseUrl } from "@neon/env";
import { chromium } from "playwright-core";
import { buildTarget } from "../scripts/site/config.mjs";
import { remove } from "../server/neon/resources.mjs";

const { output, siteUrl } = buildTarget();
const api = functionBaseUrl("resources");
const title = "Kiểm tra " + randomUUID();
const files = ["", " 1", " 2", " 3"].map((suffix) => Buffer.from(`# ${title}${suffix}\n`));
const address = "https://example.com/" + randomUUID();
// The ID is the content hash. Knowing it up front means a failed run still removes everything.
const ids = [...files, address].map((content) => createHash("sha256").update(content).digest("hex"));
const [first, ...others] = files;
const errors = [];
const html = await readFile(new URL("tai-lieu/index.html", output), "utf8");
assert.ok(html.includes(`data-api="${api}"`), `Build with RESOURCE_API_URL=${api} first.`);

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);
// Each visitor has a separate session. The build is served at the production address, the only origin the API accepts.
async function visit(path, width) {
  const page = await browser.newPage({ viewport: { width, height: 810 } });
  page.setDefaultTimeout(20000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.route(siteUrl + "**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = new URL("." + pathname + (pathname.endsWith("/") ? "index.html" : ""), output);
    return route.fulfill({ path: fileURLToPath(file) });
  });
  // Vercel serves the analytics script itself, so the build has no copy.
  await page.route(siteUrl + "_vercel/**", (route) => route.fulfill({ contentType: "text/javascript" }));
  await page.goto(siteUrl + path);
  return page;
}
const card = (page) => page.locator("#resource-cards .card").filter({ hasText: title });

async function listed() {
  const list = await (await fetch(api)).json();
  return ids.filter((id) => list.some((file) => file.id === id));
}

try {
  const [writer, reader] = await Promise.all([visit("tai-lieu/", 1280), visit("en/resources/", 390)]);
  await writer.click("#resource-upload");
  await writer.setInputFiles("#upload-form [name=file]", {
    name: title + ".md",
    mimeType: "text/markdown",
    buffer: first,
  });
  const [response] = await Promise.all([
    writer.waitForResponse((r) => r.request().method() === "POST"),
    writer.click("#upload-submit"),
  ]);
  assert.equal(response.status(), 201);
  await card(writer).waitFor();
  console.log("PASS published without an account");

  await reader.reload();
  await card(reader).waitFor();
  const link = (name) => card(reader).getByRole("link", { name });
  const [opened] = await Promise.all([reader.waitForEvent("popup"), link(/^View/).click()]);
  assert.equal(await opened.locator("pre").textContent(), first.toString());
  const [download] = await Promise.all([reader.waitForEvent("download"), link(/^Download/).click()]);
  assert.equal(download.suggestedFilename(), title + ".md");
  assert.ok((await readFile(await download.path())).equals(first));
  console.log("PASS another visitor sees the file, opens it and downloads the same bytes");
  assert.deepEqual(errors, []);

  const uploads = [...others, address].map((content) => {
    const body = new FormData();
    if (content === address) body.set("url", address);
    else body.set("file", new Blob([content]), "notes.md");
    body.set("name", title);
    return fetch(api, { method: "POST", headers: { Origin: new URL(siteUrl).origin }, body });
  });
  for (const { status } of await Promise.all(uploads)) assert.equal(status, 201);
  assert.deepEqual(await listed(), ids);
  console.log("PASS files and a link sent at the same time all reach the list");
} finally {
  await browser.close();
  await remove(ids);
}
assert.deepEqual(await listed(), []);
assert.equal((await fetch(`${api}/${ids[0]}`)).status, 404);
console.log("PASS removed the test entries");
