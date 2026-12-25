import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { attachDatabasePool } from "@neon/functions";
import { createRealtime, rawSql } from "@neon/realtime/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { Pool } from "pg";
import { extname } from "node:path";
import { validContent } from "../document-content.mjs";
import { origins } from "./origins.mjs";

const database = new URL(process.env.DATABASE_URL);
database.searchParams.set("sslmode", "verify-full");
const pool = new Pool({ connectionString: database.href, max: 5 });
attachDatabasePool(pool);
const storage = new S3Client({ forcePathStyle: true });
const realtime = createRealtime({
  db: database.pathname.slice(1),
  secret: process.env.NEON_REALTIME_SECRET,
});
const keys = createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL));
const issuer = new URL(process.env.NEON_AUTH_BASE_URL).origin;
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const maxSize = 4 * 1024 ** 2;

async function identify(request) {
  const bearer = /^Bearer (\S+)$/i.exec(request.headers.get("authorization"));
  if (!bearer) return;
  try {
    const { payload } = await jwtVerify(bearer[1], keys, { issuer, requiredClaims: ["exp", "sub"] });
    if (uuid.test(payload.sub)) return payload.sub;
  } catch {
    return;
  }
}

function object(owner, id) {
  return { Bucket: "study-files", Key: owner + "/" + id };
}

async function upload(request, owner) {
  let filename;
  try {
    filename = decodeURIComponent(request.headers.get("x-file-name") || "").trim();
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!filename || filename.length > 160 || /[/\\]/.test(filename) || /\p{Cc}/u.test(filename) || !request.body) {
    return new Response(null, { status: 400 });
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.length;
    if (size > maxSize) return new Response(null, { status: 413 });
    chunks.push(chunk);
  }
  const bytes = Buffer.concat(chunks);
  if (!validContent(bytes, extname(filename).slice(1).toLowerCase())) return new Response(null, { status: 415 });

  const id = crypto.randomUUID();
  const target = object(owner, id);
  await storage.send(new PutObjectCommand({ ...target, Body: bytes, ContentType: "application/octet-stream" }));
  // The unique slot constraint also enforces the per-user cap on concurrent writes.
  let inserted;
  try {
    const result = await pool.query(
      `INSERT INTO public.study_files (id, owner_id, filename, byte_size, slot)
       SELECT $1, $2, $3, $4, n FROM generate_series(1, 20) n
       WHERE NOT EXISTS (SELECT FROM public.study_files WHERE owner_id = $2 AND slot = n)
       LIMIT 1 ON CONFLICT (owner_id, slot) DO NOTHING`,
      [id, owner, filename, size],
    );
    inserted = result.rowCount;
  } finally {
    if (!inserted) await storage.send(new DeleteObjectCommand(target));
  }
  return inserted ? Response.json({ id }, { status: 201 }) : new Response(null, { status: 409 });
}

async function route(request, owner) {
  const path = new URL(request.url).pathname;
  if (path === "/subscription" && request.method === "GET") {
    const query = rawSql(
      "SELECT id, filename, byte_size, created_at FROM public.study_files WHERE owner_id = $1 ORDER BY created_at DESC, id LIMIT 20",
      [owner],
    );
    return Response.json(await realtime.seal({ query }));
  }
  if (path === "/files" && request.method === "POST") return upload(request, owner);
  const id = path.slice("/files/".length);
  if (path.startsWith("/files/") && uuid.test(id) && ["GET", "DELETE"].includes(request.method)) {
    const args = [id, owner];
    const found = await pool.query("SELECT 1 FROM public.study_files WHERE id = $1 AND owner_id = $2", args);
    if (found.rowCount) {
      const target = object(owner, id);
      if (request.method === "DELETE") {
        await storage.send(new DeleteObjectCommand(target));
        await pool.query("DELETE FROM public.study_files WHERE id = $1 AND owner_id = $2", args);
        return new Response(null, { status: 204 });
      }
      const { Body } = await storage.send(new GetObjectCommand(target));
      return new Response(Body.transformToWebStream(), {
        headers: { "Content-Type": "application/octet-stream", "Content-Disposition": "attachment" },
      });
    }
  }
  return new Response(null, { status: 404 });
}

export default async function files(request) {
  const origin = request.headers.get("origin");
  if (origin && !origins.includes(origin)) return new Response(null, { status: 403 });
  let response;
  try {
    if (request.method === "OPTIONS") {
      response = new Response(null, { status: 204 });
    } else {
      const owner = await identify(request);
      response = owner ? await route(request, owner) : new Response(null, { status: 401 });
    }
  } catch (error) {
    console.error("Study files operation failed", error.name, error.code);
    response = new Response(null, { status: 500 });
  }
  response.headers.set("Vary", "Origin");
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Content-Type-Options", "nosniff");
  if (origin) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "authorization, content-type, x-file-name");
  }
  return response;
}
