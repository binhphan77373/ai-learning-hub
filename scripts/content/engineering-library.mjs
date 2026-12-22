// Các phụ thuộc chỉ dùng khi nhập học liệu. Trang tĩnh không chạy JavaScript của kho nguồn.
import assert from "node:assert/strict";
import { chmodSync, writeFileSync, renameSync, rmSync, mkdtempSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, posix } from "node:path";
import MarkdownIt from "markdown-it";
import katex from "katex";
import { renderMermaidSVG } from "beautiful-mermaid";

const md = new MarkdownIt({ html: false, linkify: false });
const escape = md.utils.escapeHtml;
const defaultFence = md.renderer.rules.fence;
const equation = (tex, displayMode) =>
  katex.renderToString(tex.trim(), {
    displayMode,
    output: "mathml",
    throwOnError: false,
    trust: false,
    strict: "ignore",
    maxSize: 12,
  });
const figure = (svg, label) => {
  // Chỉ nhúng SVG qua thẻ img để cách ly khỏi DOM của trang.
  assert(
    !/<(?:script|foreignObject|iframe|!ENTITY)\b|\son[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i.test(svg),
    label,
  );
  const view = svg.match(/viewBox=["'][-.\d]+[ ,]+[-.\d]+[ ,]+([.\d]+)[ ,]+([.\d]+)["']/);
  const size = view ? ` width="${Math.ceil(Number(view[1]))}" height="${Math.ceil(Number(view[2]))}"` : "";
  svg = svg.replace(/@import[^;]+;/g, "");
  return `<img loading="lazy"${size} alt="${escape(label)}" src="data:image/svg+xml,${encodeURIComponent(svg)}">`;
};
md.renderer.rules.fence = (tokens, index, options, env, self) => {
  const { info, content } = tokens[index];
  if (info.trim() === "math") return `<div class="ae-math">${equation(content, true)}</div>`;
  if (info.trim() === "figure") {
    return `<p><a href="${escape(env.interactive)}" target="_blank" rel="noopener noreferrer">Interactive figure · ${escape(content.trim())} ↗</a></p>`;
  }
  if (info.trim() === "mermaid") {
    if (content.startsWith("timeline\n")) {
      const [, title, ...rows] = content.trim().split("\n");
      return `<p><strong>${escape(title.trim().replace(/^title /, ""))}</strong></p><ol>${rows
        .map((row) => `<li>${escape(row.trim().replaceAll(" : ", " · "))}</li>`)
        .join("")}</ol>`;
    }
    try {
      return figure(renderMermaidSVG(content, { bg: "#ffffff", fg: "#142748", accent: "#0b57d0" }), "Diagram");
    } catch {
      // Giữ nguyên văn nếu cú pháp chưa được trình dựng sơ đồ hỗ trợ.
    }
  }
  return defaultFence(tokens, index, options, env, self);
};
md.renderer.rules.image = (tokens, index, _, env) => {
  const token = tokens[index];
  if (!env.svg || !token.attrGet("src").endsWith(".svg")) return escape(token.content);
  env.hasFigure = true;
  return figure(env.svg, token.content);
};
md.renderer.rules.link_open = (tokens, index, options, env, self) => {
  const token = tokens[index];
  const href = token.attrGet("href");
  const url = new URL(href, env.origin);
  token.attrSet("href", /^https?:$/.test(url.protocol) ? url.href : env.origin);
  token.attrSet("target", "_blank");
  token.attrSet("rel", "noopener noreferrer");
  return self.renderToken(tokens, index, options);
};
// Bài tập dùng $...$ và $$...$$ ngoài khối mã.
md.inline.ruler.before("escape", "formula", (state, silent) => {
  if (!state.env.practice || state.src[state.pos] !== "$") return false;
  const delimiter = state.src.startsWith("$$", state.pos) ? "$$" : "$";
  const from = state.pos + delimiter.length;
  const end = state.src.indexOf(delimiter, from);
  if (end <= from || end >= state.posMax) return false;
  if (!silent) {
    const token = state.push("formula", "math", 0);
    token.content = state.src.slice(from, end);
    token.markup = delimiter;
  }
  state.pos = end + delimiter.length;
  return true;
});
md.renderer.rules.formula = (tokens, i) => equation(tokens[i].content, tokens[i].markup === "$$");

export function createLibrary({ read, files, revision, repo }) {
  const pages = new Map();
  const index = { revision, paths: [], practice: [], projects: [] };
  const exists = new Set(files);
  const root = (path) => `${repo}/blob/${revision}/${path}`;
  const docs = new Map();
  const svgs = new Map(
    files
      .filter((f) => /^phases\/[^/]+\/[^/]+\/assets\/[^/]+\.svg$/.test(f))
      .map((f) => [posix.dirname(posix.dirname(f)), f]),
  );
  const json = (file) => JSON.parse(read(file));
  function add(name, record) {
    assert(/^[a-zA-Z0-9-]+$/.test(name) && !pages.has(name), name);
    pages.set(name, JSON.stringify(record));
  }
  function lesson(path, id) {
    docs.set(path, id);
    const file = path + "/docs/en.md";
    const text = read(file);
    const [, time, unit] = text.match(/^\*\*Time:\*\* ~?(\d+) (min(?:utes)?|hours?|hr)\b/m);
    const minutes = Number(time) * (unit.startsWith("h") ? 60 : 1);
    const type = text.match(/^\*\*Type:\*\* (.+)/m)[1].trim();
    const prerequisites = text.match(/^\*\*Prerequisites?:\*\* (.+)/m)[1].trim();
    const slug = path
      .split("/")
      .slice(1)
      .map((s) => s.replace(/^\d+-/, ""))
      .join("/");
    const origin = root(file);
    const env = {
      origin,
      interactive: "https://aiengineeringfromscratch.com/learn/" + slug,
      svg: svgs.has(path) ? read(svgs.get(path)) : null,
    };
    // Trang đọc đã hiển thị tiêu đề và thông tin bài học.
    const article = md.render(
      text.replace(/^# [^\n]*\n/, "").replace(/^\*\*(?:Type|Languages?|Prerequisites?|Time):\*\* .+$/gm, ""),
      env,
    );
    const raw = exists.has(path + "/quiz.json") ? json(path + "/quiz.json") : [];
    const quiz = (raw.questions ?? raw).map(({ question, options, correct, explanation }) => {
      assert(question && Array.isArray(options) && Number.isInteger(correct) && options[correct], id);
      return { question, options, correct, explanation: explanation.trim() };
    });
    const mission = path + "/mission.md";
    add(id, {
      article,
      origin,
      type,
      prerequisites,
      minutes,
      quiz,
      illustration: env.svg && !env.hasFigure ? figure(env.svg, posix.basename(svgs.get(path), ".svg")) : "",
      mission: exists.has(mission) ? md.render(read(mission), { origin: root(mission) }) : "",
      tests: files.some((f) => f.startsWith(path + "/tests/")) ? path + "/tests" : "",
    });
    return [minutes, quiz.length];
  }
  function project(p) {
    const { id, title, hours, level, languages, stages, prerequisites, summary } = p;
    index.projects.push({ id, title, hours, level, languages, steps: stages.length });
    const steps = stages.map(({ id: step, title: name }) => {
      const path = `projects/${id}/stages/${step}`;
      const file = path + "/docs/en.md";
      const article = md.render(read(file).replace(/^# [^\n]*\n/, ""), {
        origin: root(file),
        interactive: "https://aiengineeringfromscratch.com/project.html?id=" + id,
      });
      return { path, name, article };
    });
    add("project-" + id, {
      summary,
      steps,
      prerequisites: (prerequisites ?? []).map((r) =>
        typeof r === "string" ? { title: r } : { title: r.title, lesson: docs.get(r.path) },
      ),
    });
  }
  function supplements() {
    const resources = { planned: json("projects/roadmap.json").planned.map((p) => [p.title, "projects/ROADMAP.md"]) };
    for (const f of files) {
      const label = () =>
        read(f)
          .match(/^(?:# |title: *)(.+)/m)?.[1]
          .trim()
          .replace(/^["']|["']$/g, "") ?? f;
      const link = (group, title, target = f) => (resources[group] ??= []).push([title, target]);
      if (/^learning-paths\/[^/]+\.json$/.test(f)) {
        const { id, title, lessons, optionalLessons, projects } = json(f);
        const lessonId = (l) => {
          assert(docs.has(l.path), f);
          return docs.get(l.path);
        };
        index.paths.push({
          id,
          title,
          lessons: lessons.map(lessonId),
          optional: (optionalLessons ?? []).map(lessonId),
          projects: projects ?? [],
        });
      } else if (/^practice\/[^/]+\/meta\.json$/.test(f)) {
        const { id, title, lesson, difficulty, minutes } = json(f);
        assert(docs.has(lesson) && f === `practice/${id}/meta.json`, f);
        index.practice.push({ id, title, lesson: docs.get(lesson), difficulty, minutes });
        const page = (name) => {
          const file = `practice/${id}/${name}.md`;
          return md.render(read(file), { origin: root(file), practice: true });
        };
        add("practice-" + id, {
          article: page("problem"),
          hints: page("hints"),
          notes: page("notes"),
          starter: read(`practice/${id}/starter.py`),
          solution: read(`practice/${id}/solution.py`),
        });
      } else if (/^certifications\/[^/]+\/lessons\/[^/]+\/docs\/en.md$/.test(f))
        link("cert", f.split("/")[1].toUpperCase() + " · " + label());
      else if (/^cheatsheets\/[^/]+\.md$/.test(f) && !f.endsWith("AUTHORING.md")) link("sheets", label());
      else if (/^landscape\/entries\/.+\.json$/.test(f)) {
        const item = json(f);
        assert(new URL(item.url).protocol === "https:", f);
        link("tools", item.name + " · " + item.category, item.url);
      } else if (
        /^interviews\/questions\/[^/]+\/(?!README)[^/]+\.md$|^interviews\/scenarios\/[^/]+\/README.md$/.test(f)
      )
        link("interview", label());
      else if (/^manuals\/[^/]+\/manual.json$/.test(f)) link("manuals", f.split("/")[1], posix.dirname(f));
      else if (/^skills\/[^/]+\/SKILL.md$/.test(f)) link("skills", f.split("/")[1]);
      else if (/^compare\/.+\.md$/.test(f)) link("compare", posix.basename(f, ".md").replaceAll("-", " "));
    }
    resources.reference = [
      ["Glossary", "glossary/terms.md"],
      ["Myths", "glossary/myths.md"],
      ["Research", "research/methods.json"],
      ["Career practice", "learning-paths/CAREER-PRACTICE.md"],
      ["Books · PDF / EPUB", "README.md#books-and-certifications"],
    ];
    add("resources", resources);
    add("library", index);
  }
  return {
    lesson,
    project,
    save(directory) {
      supplements();
      const output = fileURLToPath(directory);
      const temp = mkdtempSync(output + "-");
      chmodSync(temp, 0o755);
      for (const [name, data] of pages) writeFileSync(join(temp, name + ".json"), data);
      rmSync(output, { recursive: true, force: true });
      renameSync(temp, output);
      console.log(
        `${index.paths.length} lộ trình · ${index.practice.length} bài thực hành · ${pages.size} tệp học liệu`,
      );
    },
  };
}
