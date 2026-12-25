import { isUtf8 } from "node:buffer";
import { createHash } from "node:crypto";
import { extname } from "node:path";
import { maxFileSize } from "../src/scripts/library/resource-uploads.js";

// The local SQLite service and the Neon Function accept the same uploads.
export const maxRequestSize = maxFileSize + 16 * 1024;
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" });

function validContent(bytes, extension) {
  if (extension === "pdf") {
    return bytes.subarray(0, 5).toString() === "%PDF-" && bytes.subarray(-1024).includes("%%EOF");
  }
  if (extension !== "txt" && extension !== "md") return false;
  return !bytes.includes(0) && isUtf8(bytes) && bytes.toString().trim().length > 0;
}

export async function readUpload(body, contentType, isTrack) {
  const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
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
    (name + note).includes("\0") ||
    (track && !isTrack(track))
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

// Uploads come from strangers, so browsers must save them instead of opening them.
export function disposition({ extension, name }) {
  const filename = [...name.replace(/[^\p{L}\p{M}\p{N} _-]/gu, "_")].slice(0, 60).join("");
  return `attachment; filename="resource.${extension}"; filename*=UTF-8''${encodeURIComponent(filename)}.${extension}`;
}
