// Kiểm tra dữ liệu lộ trình: tham chiếu, vòng lặp tiên quyết, chặng nền tảng và độ phủ hướng dẫn.
// Chạy: npm run check
import { readFileSync } from "node:fs";
import { runInThisContext } from "node:vm";

globalThis.window = globalThis;
const root = new URL("../dist/assets/", import.meta.url);
for (const file of [
  "scripts/icons.js",
  "content/roadmap.js",
  "content/guides.js",
  "content/content-en.js",
  "content/ui-en.js",
  "content/diagrams.js",
  "content/knowledge.js",
  "content/project-plans.js",
  "content/trends.js",
  "scripts/locale.js",
]) {
  runInThisContext(readFileSync(new URL(file, root), "utf8"), { filename: file });
}

const knowledge = window.AI_KNOWLEDGE;
const { tracks, modules, resources, projects, paths } = window.ROADMAP;
const { groups, guides, research } = window.AI_GUIDES;
const { foundations, branches, stages, flows } = window.AI_MAPS;
const trends = window.AI_TRENDS;
// Chỉ các icon SVG có trong assets/scripts/icons.js mới hiển thị được.
const ICONS = new Set(Object.keys(window.AI_ICONS));
const LEVELS = ["Nền tảng", "Trung cấp", "Nâng cao"];
const trackIds = new Set(tracks.map((track) => track.id));
const moduleById = new Map(modules.map((module) => [module.id, module]));
const projectById = new Map(projects.map((project) => [project.id, project]));
const sourceIds = new Set(resources.map((source) => source.id));
const errors = [];

function finish() {
  if (!errors.length) {
    console.log("\nKhông có lỗi dữ liệu.");
    return;
  }
  console.error(`\n${errors.length} lỗi:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

// 1. Mã trùng và tham chiếu hỏng
for (const [kind, ids] of [
  ["chuyên ngành", tracks.map((track) => track.id)],
  ["học phần", modules.map((module) => module.id)],
  ["tài liệu", resources.map((source) => source.id)],
  ["dự án", projects.map((project) => project.id)],
  ["hướng học", paths.map((path) => path.id)],
  ["xu thế", trends.map((trend) => trend.id)],
]) {
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) errors.push(`Mã ${kind} bị trùng: ${duplicates.join(", ")}`);
}
const needModule = (id, where) =>
  moduleById.has(id) || errors.push(`${where} trỏ tới học phần không tồn tại: ${id}`);
const needSource = (id, where) =>
  sourceIds.has(id) || errors.push(`${where} trỏ tới tài liệu không tồn tại: ${id}`);
const needTrack = (id, where) =>
  trackIds.has(id) || errors.push(`${where} trỏ tới chuyên ngành không tồn tại: ${id}`);
for (const track of tracks) {
  if (!ICONS.has(track.icon)) errors.push(`Chuyên ngành ${track.id} dùng icon không có: ${track.icon}`);
}
const html = readFileSync(new URL("../index.html", root), "utf8");
const app = readFileSync(new URL("scripts/app.js", root), "utf8");
const usedIcons = [
  ...[...html.matchAll(/data-icon="([\w-]+)"/g)].map((match) => `index.html: ${match[1]}`),
  ...[...app.matchAll(/icon\("([\w-]+)"\)/g)].map((match) => `app.js: ${match[1]}`),
];
for (const used of usedIcons) {
  if (!ICONS.has(used.split(": ")[1])) errors.push(`Icon không có trong icons.js (${used})`);
}
for (const source of resources) needTrack(source.track, `Tài liệu ${source.id}`);
for (const module of modules) {
  needTrack(module.track, module.id);
  if (!LEVELS.includes(module.stage)) errors.push(`${module.id} có cấp độ lạ: ${module.stage}`);
  module.prereq.forEach((id) => needModule(id, module.id));
  module.refs.forEach((id) => needSource(id, module.id));
}
for (const project of projects) {
  needTrack(project.track, project.id);
  project.prereq.forEach((id) => needModule(id, project.id));
  project.refs.forEach((id) => needSource(id, project.id));
  project.examples.forEach((id) => needSource(id, `Mã mẫu của ${project.id}`));
}
for (const [id, plan] of Object.entries(window.AI_PROJECT_PLANS)) {
  if (!projectById.has(id)) errors.push(`Kế hoạch thực hành trỏ tới dự án không tồn tại: ${id}`);
  for (const step of ["scope", "baseline", "verification", "deliverables"]) {
    if (!plan[step]?.trim()) errors.push(`Kế hoạch ${id} thiếu bước: ${step}`);
  }
}
for (const path of paths) {
  if (!ICONS.has(path.icon)) errors.push(`Hướng ${path.id} dùng icon không có: ${path.icon}`);
  path.goals.forEach((id) => needModule(id, `Hướng ${path.id}`));
  if (!projectById.has(path.project)) errors.push(`Hướng ${path.id} trỏ tới dự án ${path.project}`);
}
for (const guide of guides) {
  needTrack(guide.id, `Hướng dẫn ${guide.id}`);
  guide.related.forEach((id) => needTrack(id, `Hướng dẫn ${guide.id}`));
  if (guide.project && !projectById.has(guide.project)) {
    errors.push(`Hướng dẫn ${guide.id} trỏ tới dự án ${guide.project}`);
  }
  for (const step of guide.steps) {
    step.modules.forEach((id) => needModule(id, `Hướng dẫn ${guide.id}`));
    step.reading.forEach((reading) => needSource(reading.id, `Hướng dẫn ${guide.id}`));
  }
}
const englishContent = window.AI_CONTENT_EN;
for (const key of window.AI_LOCALE.contentStrings([
  window.ROADMAP, window.AI_GUIDES, window.AI_MAPS, knowledge, window.AI_PROJECT_PLANS, trends,
])) {
  if (typeof englishContent[key] !== "string" || !englishContent[key].trim()) {
    errors.push(`Thiếu bản dịch tiếng Anh: ${key}`);
  }
}
for (const key of [...LEVELS, ...resources.flatMap(({ kind, origin }) => [kind, origin])]) {
  if (window.AI_LOCALE.contentStrings(key).length && !window.AI_UI_EN[key]) {
    errors.push(`Thiếu nhãn tiếng Anh: ${key}`);
  }
}
for (const [id, sections] of Object.entries(research)) {
  needTrack(id, `Nghiên cứu chuyên sâu ${id}`);
  if (!sections.length) errors.push(`Nghiên cứu chuyên sâu ${id} thiếu chủ đề`);
  for (const { title, paragraphs, table, refs } of sections) {
    if (!title.trim() || !paragraphs.length || paragraphs.some((paragraph) => !paragraph.trim())) {
      errors.push(`Nghiên cứu chuyên sâu ${id} có nội dung rỗng`);
    }
    if (!refs.length) errors.push(`Chủ đề ${title} thiếu tài liệu gốc`);
    refs.forEach((ref) => needSource(ref, `Nghiên cứu chuyên sâu ${id} › ${title}`));
    if (table && (!table.caption.trim() || !table.headings.length || !table.rows.length ||
        table.rows.some((row) => row.length !== table.headings.length))) {
      errors.push(`Chủ đề ${title} có bảng không hợp lệ`);
    }
  }
}
for (const flow of flows) {
  needTrack(flow.track, `Quy trình ${flow.id}`);
  if (!projectById.has(flow.project)) errors.push(`Quy trình ${flow.id} trỏ tới dự án ${flow.project}`);
  flow.steps.forEach(([, id]) => needModule(id, `Quy trình ${flow.id}`));
}
const flowIds = new Set(flows.map((flow) => flow.id));
for (const trend of trends) {
  const where = `Xu thế ${trend.id}`;
  needTrack(trend.track, where);
  trend.modules.forEach((id) => needModule(id, where));
  trend.refs.forEach((id) => needSource(id, where));
  for (const id of trend.projects) {
    if (!projectById.has(id)) errors.push(`${where} trỏ tới dự án không tồn tại: ${id}`);
  }
  if (trend.flow && !flowIds.has(trend.flow)) {
    errors.push(`${where} trỏ tới quy trình không tồn tại: ${trend.flow}`);
  }
  if (![trend.name, trend.summary, trend.practice, ...trend.study.flat()].every((entry) => entry.trim())) {
    errors.push(`${where} có nội dung rỗng`);
  }
}
if (errors.length) finish();

// 2. Vòng lặp tiên quyết và cấp độ ngược (học phần dễ hơn tiên quyết của nó)
const visiting = new Set();
const visited = new Set();
function visit(id, trail) {
  if (visited.has(id)) return;
  if (visiting.has(id)) {
    errors.push(`Vòng lặp tiên quyết: ${[...trail, id].join(" → ")}`);
    return;
  }
  visiting.add(id);
  moduleById.get(id).prereq.forEach((prerequisite) => visit(prerequisite, [...trail, id]));
  visiting.delete(id);
  visited.add(id);
}
modules.forEach((module) => visit(module.id, []));
for (const module of modules) {
  for (const id of module.prereq) {
    const prerequisite = moduleById.get(id);
    if (LEVELS.indexOf(prerequisite.stage) > LEVELS.indexOf(module.stage)) {
      errors.push(`${module.id} (${module.stage}) cần ${id} (${prerequisite.stage})`);
    }
  }
}
if (errors.length) finish();

// 3. Chặng nền tảng: mỗi học phần một lần, tiên quyết luôn đứng trước
const coreOrder = stages.flatMap((stage) => stage.modules.split(" "));
coreOrder.forEach((id) => needModule(id, "Chặng nền tảng"));
const repeated = coreOrder.filter((id, index) => coreOrder.indexOf(id) !== index);
if (repeated.length) errors.push(`Học phần lặp trong các chặng: ${repeated.join(", ")}`);
stages.forEach((stage) => stage.tracks.forEach((id) => needTrack(id, `Chặng ${stage.title}`)));
for (const id of coreOrder.filter((item) => moduleById.has(item))) {
  for (const prerequisite of moduleById.get(id).prereq) {
    if (!coreOrder.includes(prerequisite)) errors.push(`${id} thuộc nền tảng nhưng cần ${prerequisite} ngoài nền tảng`);
    else if (coreOrder.indexOf(prerequisite) > coreOrder.indexOf(id)) {
      errors.push(`${id} đứng trước tiên quyết ${prerequisite} trong các chặng`);
    }
  }
}

// 4. Độ phủ: học phần có trong hướng dẫn, chuyên ngành có hướng dẫn và xuất hiện trên sơ đồ
const guided = new Set(guides.flatMap((guide) => guide.steps.flatMap((step) => step.modules)));
const unguided = modules.filter((module) => !guided.has(module.id)).map((module) => module.id);
if (unguided.length) errors.push(`Học phần chưa có trong hướng dẫn: ${unguided.join(", ")}`);
const guideIds = new Set(guides.map((guide) => guide.id));
const grouped = groups.flatMap(([, ids]) => ids.split(" "));
const mapped = [...foundations, ...branches.flatMap(([, ids]) => ids.split(" "))];
for (const track of tracks) {
  if (!guideIds.has(track.id)) errors.push(`Chuyên ngành ${track.id} chưa có hướng dẫn`);
  if (!research[track.id]?.length) errors.push(`Chuyên ngành ${track.id} chưa có nghiên cứu chuyên sâu`);
  if (!grouped.includes(track.id)) errors.push(`Chuyên ngành ${track.id} chưa thuộc nhóm hướng dẫn nào`);
  if (!mapped.includes(track.id)) errors.push(`Chuyên ngành ${track.id} chưa có trên sơ đồ nhánh`);
}

// 5. Bản đồ kiến thức: mỗi chuyên ngành có bản đồ, chủ đề không trùng, mục không rỗng
const normalizedKnowledgeText = (value) => value.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
const knowledgeCoverage = new Set();
for (const id of Object.keys(knowledge)) needTrack(id, `Bản đồ kiến thức ${id}`);
for (const track of tracks) {
  const topics = knowledge[track.id] ?? [];
  if (topics.length < 5) errors.push(`Bản đồ kiến thức ${track.id} chỉ có ${topics.length} chủ đề`);
  const titles = new Set();
  for (const topic of topics) {
    const where = `Bản đồ kiến thức ${track.id} › ${topic.title}`;
    const title = normalizedKnowledgeText(topic.title);
    if (!title) errors.push(`Bản đồ kiến thức ${track.id} có chủ đề thiếu tên`);
    if (titles.has(title)) errors.push(`${where} trùng tên`);
    titles.add(title);

    const moduleIds = new Set(topic.modules);
    if (moduleIds.size !== topic.modules.length) errors.push(`${where} có học phần trùng`);
    for (const id of moduleIds) {
      needModule(id, where);
      if (moduleById.get(id)?.track === track.id) knowledgeCoverage.add(id);
    }

    const items = topic.items.map(normalizedKnowledgeText);
    if (items.length < 2 || items.includes("")) errors.push(`${where} có mục rỗng hoặc quá ít`);
    if (new Set(items).size !== items.length) errors.push(`${where} có mục kiến thức trùng`);
  }
}

// 6. Tóm tắt
const topicTotal = Object.values(knowledge).reduce((sum, topics) => sum + topics.length, 0);
const itemTotal = Object.values(knowledge)
  .flat()
  .reduce((sum, topic) => sum + topic.items.length, 0);
console.log(
  `${tracks.length} chuyên ngành · ${modules.length} học phần · ${resources.length} tài liệu · ${projects.length} dự án · ${paths.length} hướng học`,
);
console.log(`Bản đồ kiến thức: ${topicTotal} chủ đề, ${itemTotal} mục`);
console.log(`Độ phủ bản đồ kiến thức: ${knowledgeCoverage.size}/${modules.length} học phần có liên kết từ bản đồ chuyên ngành`);
const researchTotal = Object.values(research).reduce((sum, sections) => sum + sections.length, 0);
console.log(`Nghiên cứu chuyên sâu: ${researchTotal} chủ đề trên ${Object.keys(research).length} chuyên ngành`);
console.log(`Nền tảng chung: ${stages.length} chặng, ${coreOrder.length} học phần`);
console.log(`Xu thế AI: ${trends.length} bài`);
for (const track of tracks) {
  const own = modules.filter((module) => module.track === track.id);
  const levels = LEVELS.map((level) => own.filter((module) => module.stage === level).length);
  const topics = (knowledge[track.id] ?? []).length;
  console.log(
    `  ${track.id.padEnd(9)} ${String(own.length).padStart(2)} học phần (${levels.join("/")}) · ${topics} chủ đề`,
  );
}

finish();
