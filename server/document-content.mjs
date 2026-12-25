import { isUtf8 } from "node:buffer";

export function validContent(bytes, extension) {
  if (extension === "pdf") {
    return bytes.subarray(0, 5).toString() === "%PDF-" && bytes.subarray(-1024).includes("%%EOF");
  }
  if (extension !== "txt" && extension !== "md") return false;
  return !bytes.includes(0) && isUtf8(bytes) && bytes.toString().trim().length > 0;
}
