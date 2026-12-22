// Đối chiếu chỉ mục với từng tệp được tải khi người học mở bài.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Giữ nguyên cú pháp khi dịch cả câu hỏi, lựa chọn sai và phần giải thích.
const literals = [
  /`[^`\n]+`|https?:\/\/[^\s?<>]+/g,
  /\b(?:tools|resources|prompts|tasks|sampling|server|sessions|subscriptions|notifications|logging|ui|roots|message|elicitation)\/[a-zA-Z_]+(?:\/\w+)?\b/g,
  /(?<!\w)(?:--[a-z][\w-]*|Mcp-[\w-]+|-32\d{3}|0x[\da-fA-F]+|\d{4}-\d\d-\d\d|\d{1,4}\/\d{1,4}|[a-z_]+=\d+(?:\.\d+)?)(?!\w)/g,
  /\b(?:[A-Za-z_]\w*_\w+|[a-z]+[A-Z]\w+|[a-zA-Z_]+\(\)|[a-zA-Z_]\w*\.[a-zA-Z_]\w+)(?!\w)/g,
  /\b[A-Z]\w*[a-z]+[A-Z]\w*\b/g,
];
// Chỉ kiểm tra nghĩa kỹ thuật khi bản gốc nói về điều phối.
function checkOrchestration(original, translated, field) {
  if (!/\borchestrat\w*\b/i.test(original)) return;
  assert.doesNotMatch(
    translated,
    /dàn nhạc|nhạc trưởng|(?:nhà|người) soạn nhạc|nhạc công|phối khí/iu,
    field + " / kiểm tra bản dịch orchestration hoặc orchestrator",
  );
}

function checkQuizText(original, translated, field) {
  checkOrchestration(original, translated, field);
  for (const pattern of literals) {
    for (const token of original.match(pattern) ?? []) {
      if (token === "e.g" || token === "i.e" || token === "X-rays") continue;
      const singular = /^[A-Z].+s$/.test(token) && translated.includes(token.slice(0, -1));
      assert(singular || translated.includes(token), `${field} thiếu ${token}`);
    }
  }
}

// Chỉ đối chiếu công thức giữa hai dấu $, bỏ qua giá tiền như "$5 to $10".
function inlineMath(markup) {
  const text = markup.replace(/<(pre|code|math)\b[^>]*>[\s\S]*?<\/\1>|<[^>]+>/g, "\n");
  return [...text.matchAll(/\$([^$\n]+)\$/g)]
    .map((match) => match[1].trim())
    .filter((expr) => /\\[a-z]+|^[A-Za-z]\w*$|[=^_]|^\d+\/[a-zA-Z]$/i.test(expr))
    .sort();
}

// Một bài dùng chung tiến độ và đáp án ở cả hai ngôn ngữ.
// Chỉ cho phép thay đổi văn bản hiển thị, giữ nguyên mã, công thức và liên kết.
function checkTranslation(name, en, vi) {
  if (name === "library") {
    assert.equal(vi.locale, "vi");
    assert.equal(vi.revision, en.revision);
    for (const key of ["paths", "practice", "projects"]) {
      const entries = vi[key].map(({ originalTitle, title, ...rest }) => {
        assert(title.trim() && title !== originalTitle, rest.id);
        return { ...rest, title: originalTitle };
      });
      assert.deepEqual(entries, en[key], key);
    }
    return;
  }
  if (name === "resources") {
    for (const key of Object.keys(en)) {
      assert(
        vi[key].every(([label]) => label.trim()),
        key,
      );
      assert.deepEqual(
        vi[key].map((row) => row[1]),
        en[key].map((row) => row[1]),
        key,
      );
      vi[key].forEach(([label], i) => checkOrchestration(en[key][i][0], label, key + " / " + i));
    }
    return;
  }
  for (const key of ["origin", "minutes", "type", "tests", "starter", "solution"]) {
    assert.equal(vi[key], en[key], name + " / " + key);
  }
  if (en.steps) {
    assert(vi.summary.trim() && vi.summary !== en.summary, name);
    assert.deepEqual(
      vi.prerequisites.map((p) => p.lesson),
      en.prerequisites.map((p) => p.lesson),
      name,
    );
    assert.deepEqual(
      vi.steps.map((s) => s.path),
      en.steps.map((s) => s.path),
      name,
    );
    assert(
      vi.steps.every((s) => s.name.trim()),
      name,
    );
  }
  const protectedParts = /<(pre|code|math)\b[^>]*>[\s\S]*?<\/\1>|href="[^"]*"/g;
  for (const [i, original] of (en.steps ?? [en]).entries()) {
    const translation = vi.steps?.[i] ?? vi;
    for (const key of ["article", "notes", "hints", "illustration", "mission"]) {
      if (!original[key]) continue;
      const field = name + " / " + key;
      assert(translation[key].trim() && translation[key] !== original[key], field);
      checkOrchestration(original[key], translation[key], field);
      assert.deepEqual(translation[key].match(protectedParts), original[key].match(protectedParts), field);
      assert.deepEqual(inlineMath(translation[key]), inlineMath(original[key]), field + " / công thức trong câu");
    }
  }
  if (en.quiz) {
    assert(vi.prerequisites.trim(), name);
    assert.equal(vi.quiz.length, en.quiz.length, name);
    for (const [i, q] of vi.quiz.entries()) {
      const original = en.quiz[i];
      const field = name + " / " + (i + 1);
      assert(q.question.trim() && q.question !== original.question, field);
      assert.equal(q.options.length, original.options.length, field);
      assert(
        q.options.every((option) => option.trim()),
        field,
      );
      assert(new Set(q.options).size >= new Set(original.options).size, field);
      assert.equal(q.correct, original.correct, field);
      assert.equal(Boolean(q.explanation.trim()), Boolean(original.explanation.trim()), field);
      checkQuizText(original.question, q.question, field);
      checkQuizText(original.explanation, q.explanation, field + " / giải thích");
      q.options.forEach((option, j) => checkQuizText(original.options[j], option, field + " / lựa chọn " + (j + 1)));
    }
  }
}

export function checkLibrary(directory, source, course) {
  const names = new Set(readdirSync(directory));
  const vietnamese = new URL("../engineering-vi/", directory);
  assert.deepEqual(new Set(readdirSync(vietnamese)), names, "Hai bản VI và EN phải có cùng danh sách tệp");
  const read = (name) => {
    assert(/^[\w-]+$/.test(name) && names.delete(name + ".json"), "Học liệu thiếu hoặc trùng: " + name);
    const [en, vi] = [directory, vietnamese].map((folder) => {
      const raw = readFileSync(new URL(name + ".json", folder), "utf8");
      assert(
        !/<(?:script|iframe|object|embed|form|foreignObject)\b|<[^>]*\son\w+=/i.test(raw),
        "Kiểm tra HTML của " + name,
      );
      if (folder === vietnamese) {
        assert(!/\uFFFD|\bXYZ\d+\b|Truy cập ngày \d+ tháng \d+ năm \d{4}\. \^/.test(raw), "Lỗi dịch trong " + name);
      }
      return JSON.parse(raw);
    });
    checkTranslation(name, en, vi);
    return en;
  };
  const index = read("library");
  assert.equal(index.revision, source.revision);
  const ids = new Set();
  let quizzes = 0;
  let questions = 0;
  let explained = 0;
  for (const lesson of course.flatMap((phase) => phase.lessons)) {
    const { id, minutes, path } = lesson;
    const page = read(id);
    ids.add(id);
    assert.equal(page.origin, `${source.repo}/blob/${source.revision}/${path}/docs/en.md`);
    assert.equal(page.minutes, minutes, id);
    assert(page.article && page.prerequisites && page.type, id);
    assert.equal(page.quiz.length, lesson.questions, id);
    if (page.quiz.length) quizzes++;
    for (const q of page.quiz) {
      assert(
        q.question &&
          Array.isArray(q.options) &&
          q.options.length >= 2 &&
          q.options.every((option) => typeof option === "string" && option.trim()) &&
          Number.isInteger(q.correct) &&
          q.options[q.correct] &&
          typeof q.explanation === "string",
        id,
      );
      questions++;
      if (q.explanation) explained++;
    }
  }
  const projects = new Map(source.projects.map(([id, , , , , count]) => [id, count]));
  assert.equal(index.projects.length, projects.size);
  let steps = 0;
  for (const project of index.projects) {
    const page = read("project-" + project.id);
    assert.equal(page.steps.length, projects.get(project.id), project.id);
    assert.equal(page.steps.length, project.steps, project.id);
    for (const step of page.steps) {
      assert(step.article && step.name && step.path.startsWith("projects/" + project.id + "/stages/"), step.path);
      steps++;
    }
    for (const item of page.prerequisites) assert(!item.lesson || ids.has(item.lesson), project.id);
  }
  for (const exercise of index.practice) {
    const page = read("practice-" + exercise.id);
    assert(ids.has(exercise.lesson) && page.article && page.hints && page.starter && page.solution, exercise.id);
  }
  for (const track of index.paths) {
    assert(track.lessons.length && [...track.lessons, ...track.optional].every((id) => ids.has(id)), track.id);
    assert(
      track.projects.every((id) => projects.has(id)),
      track.id,
    );
  }
  const resources = read("resources");
  for (const key of ["cert", "sheets", "interview", "tools", "manuals", "skills", "planned", "compare", "reference"]) {
    assert(resources[key].length && resources[key].every(([label, path]) => label && path), key);
  }
  assert.equal(names.size, 0, "Tệp học liệu không có trong mục lục: " + [...names].join(", "));
  // Nếu bản mới thay đổi số lượng, kiểm tra lại phạm vi trước khi cập nhật mốc.
  assert.deepEqual(
    [ids.size, quizzes, questions, index.paths.length, index.practice.length, projects.size, steps],
    [542, 392, 2358, 13, 51, 79, 326],
  );
  console.log(
    `Đã đối chiếu VI/EN cho ${ids.size} bài học, ${questions} câu hỏi (${explained} có giải thích), ${index.practice.length} bài tập và ${steps} bước dự án.`,
  );
}
