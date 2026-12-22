// Đọc một checkout Git, không chạy mã từ kho bài học. Build thường ngày dùng bản chỉ mục đã lưu.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

import { createLibrary } from "./engineering-library.mjs";
import { contentDir, docsDir } from "../paths.mjs";

const repo = "https://github.com/rohitg00/ai-engineering-from-scratch";
const cwd = process.argv[2];
if (!cwd) throw new Error("node scripts/content/import-engineering.mjs <thư mục ai-engineering-from-scratch>");
const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
const revision = git("rev-parse", "HEAD").trim();

const files = git("ls-tree", "-rz", "--name-only", revision)
  .split("\0")
  .filter((file) => file && !file.endsWith("/.gitkeep"));
const folders = new Set(
  files.flatMap((file) => {
    const parts = file.split("/");
    return parts.slice(1).map((_, i) => parts.slice(0, i + 1).join("/"));
  }),
);

// Đọc theo lô từ cùng một commit, kể cả khi checkout có tệp đang sửa.
const wanted = files.filter((file) =>
  [
    /^phases\/[^/]+\/[^/]+\/(?:docs\/en\.md|quiz\.json|mission\.md|assets\/[^/]+\.svg)$/,
    /^projects\/(?:roadmap\.json|[^/]+\/(?:project\.json|stages\/[^/]+\/docs\/en\.md))$/,
    /^practice\/[^/]+\/(?:meta\.json|problem\.md|hints\.md|notes\.md|starter\.py|solution\.py)$/,
    /^(?:learning-paths|landscape\/entries)\/[^/]+\.json$/,
    /^(?:cheatsheets\/[^/]+|interviews\/.+)\.md$/,
  ].some((pattern) => pattern.test(file)),
);
const blobs = new Map();
const bytes = execFileSync("git", ["cat-file", "--batch"], {
  cwd,
  maxBuffer: 128 * 1024 * 1024,
  input: wanted.map((file) => `${revision}:${file}\n`).join(""),
});
let offset = 0;
for (const file of wanted) {
  const end = bytes.indexOf(10, offset);
  const [, type, size] = bytes.toString("utf8", offset, end).split(" ");
  assert.equal(type, "blob", file);
  blobs.set(file, bytes.toString("utf8", end + 1, end + 1 + Number(size)));
  offset = end + Number(size) + 2;
}
const read = (path) => blobs.get(path) ?? git("show", `${revision}:${path}`);
const library = createLibrary({ read, files, revision, repo });

function titles(file) {
  const rows = read(file).matchAll(
    /^\| (\d+) \| \[(.+?)\]\((?:\.\.\/\.\.\/)?(phases\/[^)]+?)\/?\) \| [^|]+ \| (.+?) \|/gm,
  );
  return new Map(Array.from(rows, ([, , name, path, languages]) => [path, { name, languages }]));
}

const vi = titles("i18n/vi/README.md");
const en = titles("README.md");
const roadmap = new Map();
let timingDifferences = 0;
let phase;
for (const line of read("ROADMAP.md").split("\n")) {
  const heading = line.match(/^## Phase (\d+):/);
  if (heading) phase = heading[1].padStart(2, "0");
  const row = line.match(/^\| (\d+) \| .*? \| ✅ \| ~(\d+) (min|hr) \|/);
  if (row) roadmap.set(phase + row[1], Number(row[2]) * (row[3] === "hr" ? 60 : 1));
}

const phases = new Map();
const docs = files.filter((file) => /^phases\/[^/]+\/[^/]+\/docs\/en\.md$/.test(file));
assert.ok(docs.length && en.size === docs.length && vi.size === docs.length, "Kiểm tra mục lục hai ngôn ngữ.");
for (const file of docs) {
  const [, group, slug] = file.split("/");
  const path = `phases/${group}/${slug}`;
  const key = group.slice(0, 2) + slug.slice(0, 2);
  assert.ok(vi.has(path) && en.has(path) && roadmap.has(key), path);
  if (!phases.has(group)) phases.set(group, []);
  const { name, languages } = en.get(path);
  const [duration, questions] = library.lesson(path, "AE" + key);
  if (duration !== roadmap.get(key)) timingDifferences++;
  phases
    .get(group)
    .push([
      slug,
      vi.get(path).name,
      name,
      duration,
      languages === "—" ? "" : languages,
      folders.has(`${path}/code`),
      folders.has(`${path}/outputs`),
      questions,
    ]);
}

const projects = [];
for (const file of files.filter((file) => /^projects\/[a-z0-9-]+\/project\.json$/.test(file))) {
  const project = JSON.parse(read(file));
  const { id, title, level, languages, hours, stages, status } = project;
  if (status !== "ready") continue;
  assert.equal(file, `projects/${id}/project.json`);
  assert.ok(
    folders.has(`projects/${id}/solution`) &&
      stages.length &&
      stages.every(({ id: step }) =>
        ["starter", "tests"].every((part) => folders.has(`projects/${id}/stages/${step}/${part}`)),
      ),
    file,
  );
  library.project(project);
  projects.push([id, title, level, languages, hours, stages.length]);
}
assert.ok(projects.length);
const json = JSON.stringify;
const output = `"use strict";

// Sinh bằng scripts/content/import-engineering.mjs từ rohitg00/ai-engineering-from-scratch.
// MIT © 2026 Rohit Ghumare. Xem public/assets/docs/ai-engineering-LICENSE.txt.
window.AI_ENGINEERING_SOURCE = {
  repo: "${repo}",
  revision: "${revision}",
  updated: "${git("log", "-1", "--format=%cs", revision).trim()}",
  // slug, tên VI, tên EN, phút ước tính, ngôn ngữ, có code, có outputs, số câu hỏi
  phases: {
${Array.from(phases, ([slug, rows]) => `    ${json(slug)}: [\n${rows.map((row) => `      ${json(row)},`).join("\n")}\n    ],`).join("\n")}
  },
  // slug, tên gốc, cấp độ, ngôn ngữ, giờ ước tính, số bước
  projects: [
${projects.map((row) => `    ${json(row)},`).join("\n")}
  ],
};
`;
library.save(new URL("engineering", docsDir));
console.log(`Ưu tiên thời lượng trong bài gốc cho ${timingDifferences} bài khác ROADMAP.md.`);
writeFileSync(new URL("ai-engineering-LICENSE.txt", docsDir), read("LICENSE"));
writeFileSync(new URL("engineering-data.js", contentDir), output);
console.log(`${revision} · ${phases.size} giai đoạn · ${docs.length} bài · ${projects.length} dự án`);
