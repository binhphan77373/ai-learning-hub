import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { attachDatabasePool } from "@neon/functions";
import { Pool } from "pg";
import { fileHeaders, maxRequestSize, readUpload } from "../document-content.mjs";

const site = "https://www.ai-learning-hub.online";
// Uploads need no account, and a Function has no client address it can trust. These caps cover all visitors together.
const maxFiles = 2000;
const maxBytes = 1024 ** 3;
const maxHourly = 60;
// Each upload is held in memory while it is checked.
const maxActive = 10;

const database = new URL(process.env.DATABASE_URL);
database.searchParams.set("sslmode", "verify-full");
const pool = new Pool({ connectionString: database.href, max: 5, allowExitOnIdle: true });
attachDatabasePool(pool);
const storage = new S3Client({ forcePathStyle: true });
const object = (key) => ({ Bucket: "shared-files", Key: key });
const index = object("index.json");
const empty = (status) => new Response(null, { status });
let active = 0;

// Visitors read the list from the bucket. An idle database sleeps and takes a second or more to wake, so only changes
// use it.
async function readIndex() {
  try {
    const { Body, ETag } = await storage.send(new GetObjectCommand(index));
    return { body: await Body.transformToString(), tag: ETag };
  } catch (error) {
    if (error.name === "NoSuchKey") return { body: "[]", tag: '"empty"' };
    throw error;
  }
}

const writeIndex = (rows) => storage.send(new PutObjectCommand({ ...index, Body: JSON.stringify(rows) }));

// Changes take turns, so each new list includes every change before it.
async function change(work) {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");
    await db.query("LOCK TABLE public.shared_files IN EXCLUSIVE MODE");
    const { rows } = await db.query(
      `SELECT id, name, note, track, extension, size,
              round(extract(epoch FROM uploaded_at) * 1000)::float8 AS "uploadedAt",
              to_char(uploaded_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD') AS "addedOn"
       FROM public.shared_files ORDER BY uploaded_at DESC, id`,
    );
    const result = await work(db, rows);
    await db.query("COMMIT");
    db.release();
    return result;
  } catch (error) {
    // Closing the connection also undoes the transaction.
    db.release(error);
    throw error;
  }
}

// `npm run neon:remove` calls this with the owner's credentials. No request reaches it.
export function remove(ids) {
  return change(async (db, rows) => {
    await db.query("DELETE FROM public.shared_files WHERE id = ANY($1)", [ids]);
    await writeIndex(rows.filter(({ id }) => !ids.includes(id)));
    await Promise.all(ids.map((id) => storage.send(new DeleteObjectCommand(object(id)))));
    return rows.filter(({ id }) => ids.includes(id));
  });
}

async function list(request) {
  const { body, tag } = await readIndex();
  // The browser keeps its copy of the list and asks each time whether it is still current.
  const headers = { ETag: tag, "Cache-Control": "no-cache", "Content-Type": "application/json" };
  const known = request.headers.get("if-none-match") === tag;
  return known ? new Response(null, { status: 304, headers }) : new Response(body, { headers });
}

const day = 24 * 3600;
async function link(id, view) {
  const { body } = await readIndex();
  const file = JSON.parse(body).find((row) => row.id === id);
  if (!file) return empty(404);
  const { type, disposition } = fileHeaders(file, view);
  // The browser takes the file straight from the bucket, so its traffic counts once and a broken download can resume.
  // A signed link can last a week at most. Until then a tab left open can reload. Opening the file again within a day
  // reuses the link, and with it the browser's own copy.
  const command = new GetObjectCommand({
    ...object(id),
    ResponseContentType: type,
    ResponseContentDisposition: disposition,
    ResponseCacheControl: `private, max-age=${7 * day}, immutable`,
  });
  const Location = await getSignedUrl(storage, command, { expiresIn: 7 * day });
  return new Response(null, { status: 302, headers: { Location, "Cache-Control": `private, max-age=${day}` } });
}

async function publish(request, type) {
  const isTrack = (id) => /^[a-z]{1,20}$/.test(id);
  const { error, item, bytes } = await readUpload(request.body, type, isTrack).catch(() => ({ error: 400 }));
  if (error) return empty(error);
  const { id, name, note, track, extension, size, uploadedAt } = item;
  return change(async (db, rows) => {
    if (rows.some((row) => row.id === id)) return empty(409);
    if (rows.filter((row) => row.uploadedAt > uploadedAt - 3_600_000).length >= maxHourly) return empty(429);
    const used = rows.reduce((total, row) => total + row.size, 0);
    if (rows.length >= maxFiles || used + size > maxBytes) return empty(507);
    await storage.send(new PutObjectCommand({ ...object(id), Body: bytes, ContentType: "application/octet-stream" }));
    await db.query(
      `INSERT INTO public.shared_files (id, name, note, track, extension, size, uploaded_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, name, note, track, extension, size, new Date(uploadedAt)],
    );
    await writeIndex([item, ...rows]);
    return Response.json(item, { status: 201 });
  });
}

async function upload(request) {
  const type = request.headers.get("content-type");
  if (!type?.startsWith("multipart/form-data;")) return empty(415);
  const length = Number(request.headers.get("content-length"));
  if (!length) return empty(411);
  if (length > maxRequestSize) return empty(413);
  if (active >= maxActive) return empty(429);
  active++;
  try {
    return await publish(request, type);
  } finally {
    active--;
  }
}

async function route(request, origin) {
  const { method } = request;
  if (origin && origin !== site) return empty(403);
  const { pathname: path, searchParams } = new URL(request.url);
  if (path === "/" && method === "POST") return origin ? upload(request) : empty(403);
  if (method !== "GET") return empty(405);
  if (path === "/") return list(request);
  // An event stream would keep the Function running for every open tab. 204 tells EventSource not to reconnect.
  if (path === "/events") return empty(204);
  return /^\/[0-9a-f]{64}$/.test(path) ? link(path.slice(1), searchParams.has("view")) : empty(404);
}

export default async function resources(request) {
  const origin = request.headers.get("origin");
  let response;
  try {
    response = await route(request, origin);
  } catch (error) {
    console.error("Shared library request failed", error.name, error.code);
    response = empty(500);
  }
  response.headers.set("Vary", "Origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  if (origin === site) {
    response.headers.set("Access-Control-Allow-Origin", site);
    response.headers.set("Access-Control-Expose-Headers", "ETag");
  }
  return response;
}
