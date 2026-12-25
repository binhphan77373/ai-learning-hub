// Takes entries off the site: npm run neon:remove -- <link>...
// Without a link it only rebuilds the public list, for example after an edit in the SQL Editor.
import { matches, remove } from "./resources.mjs";

const links = process.argv.slice(2);
const removed = await remove(links);
for (const link of links) {
  const entry = removed.find((row) => matches(row, link));
  console.log(entry ? "Removed " + entry.name : "Not in the library: " + link);
}
console.log("The public list is up to date.");
