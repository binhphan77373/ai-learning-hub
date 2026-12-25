// Takes files off the site: npm run neon:remove -- <any link to the file, or its ID>...
// Without a link it only rebuilds the public list, for example after an edit in the SQL Editor.
import { remove } from "./resources.mjs";

const ids = process.argv.slice(2).map((link) => link.match(/[0-9a-f]{64}/)?.[0]);
if (ids.includes(undefined)) throw new Error("Each link must contain a 64-character file ID.");
for (const { name } of await remove(ids)) console.log("Removed", name);
console.log("The public list is up to date.");
