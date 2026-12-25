import { readFileSync } from "node:fs";
import { Client } from "pg";

const url = new URL(process.env.DATABASE_URL_UNPOOLED);
url.searchParams.set("sslmode", "verify-full");
const db = new Client({ connectionString: url.href });
await db.connect();
try {
  await db.query(readFileSync(new URL("./shared-files.sql", import.meta.url), "utf8"));
  console.log("Applied shared-files.sql on", url.hostname);
} finally {
  await db.end();
}
