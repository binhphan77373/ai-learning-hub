// Takes files off the site: npm run neon:remove -- <download link or ID>...
// Without a link it only rebuilds the public list, for example after an edit in the SQL Editor.
import { remove } from "./resources.mjs";

const ids = process.argv.slice(2).map((link) => link.slice(-64));
if (!ids.every((id) => /^[0-9a-f]{64}$/.test(id))) throw new Error("Each link must end in a 64-character file ID.");
for (const { name } of await remove(ids)) console.log("Removed", name);
console.log("The public list is up to date.");
