// Opt-in integration test. Requires the local site and a CLI login on the same branch.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { S3Client, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { functionBaseUrl } from "@neon/env";
import { Client } from "pg";
import { chromium } from "playwright-core";

const origin = "http://127.0.0.1:5180";
const api = functionBaseUrl("files");
const auth = process.env.NEON_AUTH_BASE_URL;
const dbUrl = new URL(process.env.DATABASE_URL_UNPOOLED);
dbUrl.searchParams.set("sslmode", "verify-full");
const db = new Client({ connectionString: dbUrl.href });
const s3 = new S3Client({ forcePathStyle: true });
const identities = new Set();
const filename = "Ôn tập " + randomUUID() + ".md";
const buffer = Buffer.from("# AI Learning Hub\nTài liệu cá nhân.\n");
const errors = [];
const authSettings = JSON.parse(
  execFileSync(
    "neon",
    ["neon-auth", "config", "email-password", "get", "--branch", process.env.NEON_BRANCH_ID, "-o", "json"],
    { encoding: "utf8" },
  ),
);
assert.ok(
  authSettings.enabled &&
    !authSettings.disable_sign_up &&
    !authSettings.require_email_verification &&
    !authSettings.send_verification_email_on_sign_up &&
    !authSettings.send_verification_email_on_sign_in,
  "Run this test on a branch with password sign-up and no verification emails.",
);
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);

async function open(english = false) {
  const page = await browser.newPage({ viewport: { width: english ? 390 : 1280, height: 810 } });
  page.setDefaultTimeout(20000);
  page.on("pageerror", (error) => errors.push(error.name));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console error");
  });
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (response.status() >= 400 && url.hostname.endsWith(".neon.tech"))
      console.error("HTTP", response.status(), url.pathname);
  });
  await page.goto(origin + (english ? "/en/resources/" : "/tai-lieu/"));
  await page.click("#study-files");
  await page.waitForSelector("#study-auth");
  return page;
}

async function authenticate(page, credentials, signup) {
  const form = page.locator("#study-auth");
  await form.locator("[name=email]").fill(credentials.email);
  await form.locator("[name=password]").fill(credentials.password);
  const response = page.waitForResponse(auth + (signup ? "/sign-up/email" : "/sign-in/email"));
  const seal = page.waitForResponse(api + "/subscription", { timeout: 20000 }).catch(() => null);
  await form.locator(signup ? "[value=signup]" : "[value=login]").click();
  const res = await response;
  const body = await res.json();
  assert.ok(res.ok(), "Neon Auth HTTP " + res.status() + " " + body.code);
  assert.equal(body.user.email, credentials.email);
  identities.add(body.user.id);
  const subscription = await seal;
  if (!subscription?.ok())
    throw new Error("Sealed query HTTP " + subscription?.status() + " " + (await page.innerText("[data-error]")));
  await page.waitForSelector('[data-sync="live"]');
  return subscription;
}

function credentials() {
  return { email: "hub-" + randomUUID() + "@example.com", password: randomUUID() + "Aa1!" };
}

function target(owner, id) {
  return { Bucket: "study-files", Key: owner + "/" + id };
}

try {
  await db.connect();
  const response = await fetch(api + "/subscription");
  assert.equal(response.status, 401);
  console.log("PASS Functions | anonymous request rejected (401)");
  const first = credentials();
  const writer = await open();
  await authenticate(writer, first, true);
  const [owner] = identities;
  const reader = await open(true);
  let frames = 0;
  reader.on("websocket", (ws) => {
    if (ws.url().startsWith(process.env.NEON_REALTIME_URL)) ws.on("framereceived", () => frames++);
  });
  const subscription = await authenticate(reader, first, false);
  const expiry = (await subscription.json()).expiresAt;
  const other = await open();
  const otherSession = await authenticate(other, credentials(), true);
  const otherToken = otherSession.request().headers().authorization;
  console.log("PASS Auth | two accounts, sign-up and sign-in across browser contexts");
  const initial = frames;
  await writer.setInputFiles("#study-upload input", { name: filename, mimeType: "text/markdown", buffer });
  const upload = writer.waitForResponse((r) => r.url() === api + "/files" && r.request().method() === "POST");
  await writer.click("#study-upload button");
  const uploaded = await upload;
  assert.equal(uploaded.status(), 201);
  const uploadedRows = await db.query(
    "SELECT id, byte_size FROM public.study_files WHERE owner_id=$1 AND filename=$2",
    [owner, filename],
  );
  assert.equal(uploadedRows.rowCount, 1);
  const [{ id, byte_size }] = uploadedRows.rows;
  assert.equal(byte_size, buffer.length);
  console.log("PASS Postgres | upload 201, filename, owner and byte count match");
  const key = target(owner, id);
  const obj = await s3.send(new HeadObjectCommand(key));
  assert.equal(obj.ContentLength, buffer.length);
  const anonymous = await fetch(process.env.AWS_ENDPOINT_URL_S3.replace(/\/$/, "") + "/study-files/" + key.Key);
  assert.ok([401, 403, 404].includes(anonymous.status));
  const item = reader.locator("#study-account li").filter({ hasText: filename });
  await item.waitFor();
  assert.ok(frames > initial);
  assert.equal(await other.locator("#study-account li").count(), 0);
  console.log("PASS Realtime | second browser received insert via WebSocket");
  const link = reader.waitForEvent("download");
  await item.locator("button").first().click();
  const file = await link;
  assert.equal(file.suggestedFilename(), filename);
  assert.ok((await readFile(await file.path())).equals(buffer));
  console.log("PASS Object Storage | private object, downloaded bytes identical (" + buffer.length + " bytes)");
  for (const method of ["GET", "DELETE"]) {
    const denied = await fetch(api + "/files/" + id, { method, headers: { authorization: otherToken } });
    assert.equal(denied.status, 404);
  }
  console.log("PASS Functions | other account sees no files, GET and DELETE return 404");
  await writer.reload();
  await writer.click("#study-files");
  await writer.locator("#study-account li").filter({ hasText: filename }).waitFor();
  console.log("PASS Auth | session and file persist across reload");
  assert.ok(Number.isFinite(expiry) && expiry < Date.now() + 120000);
  await delay(Math.max(0, expiry + 2500 - Date.now()));
  await reader.waitForSelector('[data-sync="live"]');
  const beforeDelete = frames;
  writer.once("dialog", (d) => d.accept());
  await writer.locator("#study-account li button").last().click();
  await item.waitFor({ state: "detached" });
  assert.ok(frames > beforeDelete);
  console.log("PASS Realtime | delete received after original subscription expired");
  assert.equal((await db.query("SELECT 1 FROM public.study_files WHERE id=$1", [id])).rowCount, 0);
  await assert.rejects(s3.send(new HeadObjectCommand(key)), (error) => error.$metadata?.httpStatusCode === 404);
  console.log("PASS Delete | Realtime, Postgres and Object Storage all cleared");
  await writer.click("[data-logout]");
  await writer.waitForSelector("#study-auth");
  await writer.click("[data-close]");
  await writer.click("#study-files");
  await writer.waitForSelector("#study-auth");
  console.log("PASS Auth | signed out, session cleared after reopening");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  try {
    for (const user of identities) {
      const remaining = await db.query("SELECT id FROM public.study_files WHERE owner_id=$1 AND filename=$2", [
        user,
        filename,
      ]);
      for (const { id } of remaining.rows) {
        await s3.send(new DeleteObjectCommand(target(user, id)));
        await db.query("DELETE FROM public.study_files WHERE owner_id=$1 AND id=$2", [user, id]);
      }
      execFileSync("neon", ["neon-auth", "user", "delete", user, "--branch", process.env.NEON_BRANCH_ID], {
        stdio: "ignore",
      });
    }
    console.log("Cleanup | removed", identities.size, "temporary users");
  } finally {
    s3.destroy();
    await db.end();
  }
}
