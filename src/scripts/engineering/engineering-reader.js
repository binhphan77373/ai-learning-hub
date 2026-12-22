import { escapeHtml as esc } from "../core/model.js";
import { searchable, searchTerms, matches } from "../search/search-utils.js";

const localHref = (query) => "ai-engineering/" + (query ? "?" + esc(new URLSearchParams(query)) : "");
const link = (label, query, style = "") =>
  `<a class="${style}" data-study href="${localHref(query)}">${esc(label)}</a>`;
const external = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const section = (title, contents, open = false) =>
  `<details class="study-panel"${open ? " open" : ""}><summary>${esc(title)}</summary>${contents}</details>`;

function studyPager(items, at, labels, describe) {
  if (items.length < 2) return "";
  function neighbor(index, rel) {
    if (index < 0 || index >= items.length) return "";
    const { query, code, title } = describe(items[index], index);
    return `<a class="button ${rel === "prev" ? "secondary" : "primary"}" rel="${rel}" data-study href="${localHref(query)}">
      <svg class="study-pager-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 12h16m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="study-pager-copy">
        <span class="study-pager-meta">${esc(labels[rel])} · ${esc(code)}</span>
        <span>${esc(title).replaceAll(" → ", "&nbsp;→&nbsp;")}</span>
      </span>
    </a>`;
  }
  return `<nav class="study-pager" aria-label="${esc(labels.nav)}">
    ${neighbor(at - 1, "prev")}${neighbor(at + 1, "next")}
  </nav>`;
}

function quizView(host, questions, key, word, signal, onScore) {
  const total = questions.length;
  const valid = (answer, i) => Number.isInteger(answer) && Boolean(questions[i].options[answer]);
  let saved;
  try {
    const { answers } = JSON.parse(localStorage.getItem(key)) ?? {};
    if (Array.isArray(answers) && answers.length === total && answers.every(valid)) saved = answers;
  } catch {
    /* Việc chấm bài vẫn hoạt động khi bộ nhớ bị khóa. */
  }

  // Các lựa chọn chưa chấm chỉ tồn tại trong thẻ hiện tại, dùng chung cho VI và EN.
  let draft;
  try {
    const values = JSON.parse(sessionStorage.getItem(key));
    if (
      !saved &&
      Array.isArray(values) &&
      values.length === total &&
      values.every((value, i) => value === null || valid(value, i))
    )
      draft = values;
  } catch {
    /* Người học vẫn có thể làm bài khi trình duyệt chặn lưu trữ. */
  }
  function choices(form) {
    const data = new FormData(form);
    return questions.map((_, i) => (data.has("q" + i) ? Number(data.get("q" + i)) : null));
  }
  const count = (answers) => answers.reduce((n, answer, i) => n + (answer === questions[i].correct), 0);
  function draw(answers, warning = "") {
    const score = answers && count(answers);
    const result = answers
      ? word(`Bạn trả lời đúng ${score}/${total} câu`, `You got ${score}/${total} right`)
      : word(`Trắc nghiệm · ${total} câu`, `Quiz · ${total} questions`);
    host.innerHTML = `<h2 tabindex="-1" aria-live="polite">${result}</h2>
      ${warning ? `<p role="status">${warning}</p>` : ""}
      <form>${questions
        .map(({ question, options, correct, explanation }, i) => {
          const right = answers?.[i] === correct;
          const detail = explanation ? `<p>${esc(explanation)}</p>` : "";
          return `<fieldset>
          <legend>${i + 1}. ${esc(question)}</legend>
          ${options
            .map((option, j) => {
              const selected = (answers ?? draft)?.[i] === j;
              const state = !answers ? "" : j === correct ? "is-right" : selected ? "is-wrong" : "";
              return `<label class="${state}"><input type="radio" name="q${i}" value="${j}" required ${answers ? "disabled" : ""} ${selected ? "checked" : ""}>
              <span>${String.fromCharCode(65 + j)}. ${esc(option)}</span></label>`;
            })
            .join("")}
          ${answers ? `<div class="quiz-feedback"><strong>${right ? word("Đúng", "Correct") : word("Chưa đúng", "Incorrect")} · ${word("Đáp án", "Answer")} ${String.fromCharCode(65 + correct)}</strong>${detail || `<button type="button" data-jump="article">${word("Ôn lại bài học", "Review the lesson")} ↑</button>`}</div>` : ""}
        </fieldset>`;
        })
        .join("")}
      <button class="button primary" type="submit">${answers ? word("Làm lại", "Retry quiz") : word("Chấm bài", "Check answers")}</button></form>`;
    const form = host.querySelector("form");
    form.onchange = () => {
      draft = choices(form);
      try {
        sessionStorage.setItem(key, JSON.stringify(draft));
      } catch {
        /* Không lưu được bản nháp. */
      }
    };
    form.onsubmit = (event) => {
      event.preventDefault();
      const next = answers ? null : choices(form);
      draft = undefined;
      try {
        sessionStorage.removeItem(key);
      } catch {
        /* Bộ nhớ phiên bị khóa. */
      }
      const score = next ? count(next) + "/" + total : "";
      onScore(score);
      let message = "";
      try {
        if (next) localStorage.setItem(key, JSON.stringify({ answers: next, score }));
        else localStorage.removeItem(key);
      } catch {
        message = word("Trình duyệt không lưu được kết quả.", "Your score could not be saved.");
      }
      draw(next, message);
      host.querySelector("h2").focus({ preventScroll: true });
      host.scrollIntoView({ block: "start" });
    };
  }
  draw(saved);
  if (!saved) {
    host.addEventListener("invalid", (e) => e.target.closest("fieldset").scrollIntoView({ block: "center" }), {
      capture: true,
      once: true,
      signal,
    });
  }
}

const libraryCache = new Map();
export async function openStudy({ reader, params, collection, signal, english, storagePrefix, updateScore }) {
  const word = (vi, en) => (english ? en : vi);
  const { repo, revision, library } = reader.dataset;
  const tree = (path) => `${repo}/tree/${revision}/${path}`;
  const fetchRecord = async (name) => {
    if (!/^[a-zA-Z0-9-]+$/.test(name)) throw new Error("Invalid lesson key");
    const response = await fetch(`${library}${name}.json?v=${revision.slice(0, 12)}`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };
  const id = params.get("lesson");
  const key = params.get("study");
  const original = collection.get(id);
  const [index, entry] = await Promise.all([
    libraryCache.get(library) ?? fetchRecord("library"),
    original ? fetchRecord(id) : null,
  ]);
  if (signal.aborted) return;
  if (index.revision !== revision || (index.locale ?? "en") !== (english ? "en" : "vi")) {
    throw new Error("Inconsistent course revision or language");
  }
  libraryCache.set(library, index);
  const track = index.paths.find((p) => p.id === params.get("track"));
  const practice = index.practice.find((p) => p.id === params.get("exercise"));
  const project = index.projects.find((p) => p.id === params.get("work"));
  const name = (lesson) => collection.get(lesson).link.textContent;
  const done = (lesson) => collection.get(lesson).input.checked;
  const home = link("← AI Engineering", null);
  const heading = (title, eyebrow, back = "", extra = "") => {
    document.title = title + " · AI Engineering";
    return `<header class="study-top"><div class="study-links">${home}${back}</div>
      <div class="eyebrow">${esc(eyebrow)}</div><h1 id="study-title" tabindex="-1">${esc(title)}</h1>${extra}</header>`;
  };
  const backTo = (label, study) => link(label, { study });
  const exerciseLink = (p) => link(p.title, { exercise: p.id });
  const projectLink = (p) => link(p.title, { work: p.id });
  const lessonLink = (lesson, path) =>
    link((done(lesson) ? "✓ " : "") + lesson + " · " + name(lesson), { lesson, ...(path && { track: path.id }) });
  const list = (items) => `<ol class="study-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
  const difficulties = { easy: "Cơ bản", medium: "Trung cấp", hard: "Nâng cao" };
  const types = {
    Learn: "Lý thuyết",
    Build: "Thực hành",
    Capstone: "Đồ án",
    "Learn + Build": "Lý thuyết và thực hành",
    "Build + Learn": "Thực hành và lý thuyết",
    "Learn + Use": "Lý thuyết và ứng dụng",
    "Build + Use": "Xây dựng và sử dụng",
    "Use + Build": "Sử dụng và xây dựng",
    "Build (Capstone)": "Thực hiện đồ án",
    "Learn + lab": "Lý thuyết và thí nghiệm",
    "Learn (capstone)": "Lý thuyết cho đồ án",
  };
  const practiceTitle = word("Bài tập lập trình", "Coding exercises");
  const workTitle = word("Dự án từng bước", "Guided projects");
  const pathsTitle = word("Lộ trình theo mục tiêu", "Learning paths");
  const resourceTitle = word("Thư viện tra cứu", "Reference library");
  const minutes = word("phút", "min");
  const jump = (to, label) => `<button type="button" data-jump="${to}">${esc(label)}</button>`;
  const body = (content) => `<article class="study-body" data-place="article">${content}</article>`;
  const render = (markup) => {
    if (signal.aborted) return;
    reader.innerHTML = markup;
    const title = reader.querySelector("h1");
    title.focus({ preventScroll: true });
    const article = reader.querySelector(".study-body");
    if (!article) return;
    const sections = Array.from(article.querySelectorAll("h2"));
    if (sections.length >= 3) {
      sections.forEach((h, i) => {
        h.dataset.place = "h" + i;
      });
      article.insertAdjacentHTML(
        "beforebegin",
        section(word("Mục lục", "On this page"), list(sections.map((h, i) => jump("h" + i, h.textContent)))),
      );
    }
  };
  reader.addEventListener(
    "click",
    (event) => {
      const target = event.target.closest("[data-jump]")?.dataset.jump;
      if (!target) return;
      const el = reader.querySelector(`[data-place="${CSS.escape(target)}"]`);
      if (!el) return;
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "start" });
    },
    { signal },
  );

  if (entry) {
    const { article, prerequisites, type, illustration, mission, tests, origin, quiz } = entry;
    const path = track?.lessons.includes(id) ? track : null;
    const order = path?.lessons ?? [...collection.keys()];
    const pager = studyPager(
      order,
      order.indexOf(id),
      {
        nav: word("Điều hướng bài học", "Lesson navigation"),
        prev: word("Bài trước", "Previous lesson"),
        next: word("Bài tiếp theo", "Next lesson"),
      },
      (lesson) => ({
        query: { lesson, ...(path && { track: path.id }) },
        code: lesson,
        title: name(lesson),
      }),
    );
    const meta = original.row.querySelector(".lesson-meta").textContent.trim();
    const phaseRoot = original.row.closest("details");
    const phase = phaseRoot.querySelector(".ae-title").textContent;
    const task = phaseRoot.querySelector(".ae-task p");
    const prompt = task.querySelector("a").textContent.includes(id) ? task.querySelector("span").textContent : "";
    const related = index.practice.filter((p) => p.lesson === id);
    const previous = path ? link(path.title, { track: path.id }) : "";
    const tools = Array.from(original.row.querySelectorAll(".ae-files a"), (a) =>
      external(a.firstChild.textContent, a.href),
    );
    if (tests) tools.push(external(word("Kiểm thử", "Tests"), tree(tests)));
    const prerequisite = /^none\.?$/i.test(prerequisites) ? word("Không yêu cầu", "None") : prerequisites;
    render(
      heading(
        name(id),
        id + " · " + phase,
        previous,
        `<p>${esc(english ? type : (types[type] ?? type))} ${esc(meta)} · ${word("Bản dịch tiếng Việt", "English original")}</p>
       <p><strong>${word("Kiến thức cần có", "Prerequisites")}</strong> · ${esc(prerequisite)}</p>
       <div class="study-links">
         ${quiz.length ? jump("quiz", word(`Làm trắc nghiệm · ${quiz.length} câu`, `Take quiz · ${quiz.length} questions`)) : ""}
         ${related.length ? jump("practice", practiceTitle) : ""}
         ${tools.join("")} ${external("GitHub", origin)}
       </div>`,
      ) +
        `<div class="study-paper">
       ${prompt ? `<p class="study-prompt"><strong>${word("Thử sức", "Try it")}</strong> · ${esc(prompt)}</p>` : ""}
       ${body(article + illustration)}
       ${mission ? section(word("Nhiệm vụ thực hành", "Mission"), body(mission)) : ""}
       ${related.length ? `<div data-place="practice"><h2>${practiceTitle}</h2>${list(related.map(exerciseLink))}</div>` : ""}
       ${quiz.length ? '<div data-place="quiz" class="study-quiz"></div>' : ""}
       <label class="study-complete"><input type="checkbox" id="ae-mark" ${done(id) ? "checked" : ""}>${word("Tôi đã hoàn thành bài này", "I completed this lesson")}</label>
       <small>© 2026 Rohit Ghumare · ${external("MIT", new URL("../ai-engineering-LICENSE.txt", new URL(library, document.baseURI)).href)}</small>
       ${pager}
      </div>`,
    );
    const mark = reader.querySelector("#ae-mark");
    mark.onchange = () => {
      original.input.checked = mark.checked;
      original.input.dispatchEvent(new Event("change", { bubbles: true }));
      if (document.querySelector("#ae-storage").dataset.failed && !mark.dataset.warned) {
        mark.dataset.warned = "1";
        mark.parentElement.insertAdjacentText("afterend", document.querySelector("#ae-storage").textContent);
      }
    };
    window.addEventListener(
      "storage",
      () => {
        mark.checked = done(id);
      },
      { signal },
    );
    if (quiz.length) {
      const host = reader.querySelector(".study-quiz");
      quizView(host, quiz, storagePrefix + id, word, signal, (score) => updateScore(id, score));
      if (params.get("quiz") === "1") reader.querySelector('[data-jump="quiz"]').click();
    }
    return;
  }

  if (track) {
    const { lessons, projects, optional } = track;
    const completed = lessons.filter(done).length;
    const next = lessons.find((lesson) => !done(lesson));
    render(
      heading(
        track.title,
        word("Lộ trình", "Learning path"),
        backTo(pathsTitle, "paths"),
        `<p>${completed}/${lessons.length} ${word("bài đã hoàn thành", "lessons completed")}</p>
       ${next ? link(word("Học tiếp", "Continue") + " · " + next, { lesson: next, track: track.id }, "button primary") : ""}`,
      ) +
        `<div class="study-paper">${list(lessons.map((k) => lessonLink(k, track)))}
       ${optional.length ? section(word("Bài tự chọn", "Optional lessons"), list(optional.map((k) => lessonLink(k)))) : ""}
       ${projects.length ? section(workTitle, list(projects.map((k) => projectLink(index.projects.find((p) => p.id === k)))), true) : ""}
       ${external(word("Xem lộ trình gốc", "View original path"), tree("learning-paths/" + track.id + ".json"))}</div>`,
    );
    return;
  }

  if (practice) {
    const item = await fetchRecord("practice-" + practice.id);
    if (signal.aborted) return;
    const code = (value) => `<pre><code>${esc(value)}</code></pre>`;
    render(
      heading(
        practice.title,
        "Python",
        backTo(practiceTitle, "practice"),
        `<p>${practice.minutes} ${minutes} · ${lessonLink(practice.lesson)}</p>`,
      ) +
        `<div class="study-paper">${body(item.article)}
      ${section(word("Mã khởi đầu", "Starter code"), code(item.starter), true)}
      ${section(word("Gợi ý", "Hints"), body(item.hints))}
      ${section(word("Lời giải tham khảo", "Reference solution"), code(item.solution) + body(item.notes))}
      ${external(word("Tệp bài tập và kiểm thử", "Files and tests"), tree("practice/" + practice.id))}</div>`,
    );
    return;
  }

  if (project) {
    const { steps, prerequisites, summary } = await fetchRecord("project-" + project.id);
    if (signal.aborted) return;
    const at = Math.max(0, Math.min(steps.length - 1, Number.parseInt(params.get("step"), 10) - 1 || 0));
    const step = steps[at];
    const url = (_, i) => ({ work: project.id, step: i + 1 });
    const pager = studyPager(
      steps,
      at,
      {
        nav: word("Điều hướng các bước", "Step navigation"),
        prev: word("Bước trước", "Previous step"),
        next: word("Bước tiếp theo", "Next step"),
      },
      (item, i) => ({ query: url(item, i), code: `${i + 1}/${steps.length}`, title: item.name }),
    );
    render(
      heading(project.title, project.languages.join(" · "), backTo(workTitle, "projects"), `<p>${esc(summary)}</p>`) +
        `<div class="study-paper">
        ${prerequisites.length ? section(word("Kiến thức cần có", "Prerequisites"), list(prerequisites.map((r) => (r.lesson ? lessonLink(r.lesson) : esc(r.title))))) : ""}
        ${section(word("Các bước thực hiện", "All steps"), list(steps.map((s, i) => (i === at ? `<strong>${esc(s.name)}</strong>` : link(s.name, url(s, i))))))}
        <h2>${at + 1}/${steps.length} · ${esc(step.name)}</h2>
        <div class="study-links">${external(word("Mã khởi đầu", "Starter code"), tree(step.path + "/starter"))}
          ${external(word("Kiểm thử", "Tests"), tree(step.path + "/tests"))}
          ${external(word("Lời giải", "Solution"), tree("projects/" + project.id + "/solution"))}</div>
        ${body(step.article)}${pager}
      </div>`,
    );
    return;
  }
  const collections = {
    paths: [
      pathsTitle,
      index.paths,
      (p) => [
        p.title,
        { track: p.id },
        `${p.lessons.filter(done).length}/${p.lessons.length} ${word("bài đã học", "lessons completed")}`,
      ],
    ],
    practice: [
      practiceTitle,
      index.practice,
      (p) => [
        p.title,
        { exercise: p.id },
        `${p.lesson} · ${p.minutes} ${minutes} · ${english ? p.difficulty : (difficulties[p.difficulty] ?? p.difficulty)}`,
      ],
    ],
    projects: [
      workTitle,
      index.projects,
      (p) => [
        p.title,
        { work: p.id },
        `${p.languages.join(", ")} · ${p.steps} ${word("bước", "steps")} · ${p.hours} ${word("giờ", "hours")}`,
      ],
    ],
  };
  const groups = {
    cert: word("Ôn chứng chỉ", "Certification prep"),
    sheets: word("Tra cứu nhanh", "Cheat sheets"),
    interview: word("Phỏng vấn", "Interviews"),
    tools: word("Công cụ AI", "AI tools"),
    manuals: word("Sổ tay", "Manuals"),
    skills: word("Kỹ năng cho agent", "Agent skills"),
    planned: word("Dự án dự kiến", "Planned projects"),
    compare: word("So sánh", "Comparisons"),
    reference: word("Sách và thuật ngữ", "Books and terminology"),
  };
  const resources = key === "resources" ? await fetchRecord("resources") : null;
  if (signal.aborted) return;
  if (!resources && !Object.hasOwn(collections, key)) {
    render(heading(word("Không tìm thấy bài học", "Lesson not found"), "AI Engineering"));
    return;
  }
  const [title, items, card] = resources ? [resourceTitle] : collections[key];
  const filters = resources
    ? `<span class="select-field"><select aria-label="${resourceTitle}">${Object.entries(groups)
        .map(([k, label]) => `<option value="${k}">${label} (${resources[k].length})</option>`)
        .join("")}</select></span>`
    : "";
  const placeholder = word("Tìm trong danh sách", "Search this list");
  render(
    heading(
      title,
      "AI Engineering",
      "",
      resources
        ? `<p>${word("Mở tài liệu gốc trên GitHub hoặc xem trang của từng công cụ.", "Open the original GitHub resources or visit each tool’s website.")}</p>`
        : "",
    ) +
      `<div class="study-filters">${filters}<input type="search" placeholder="${placeholder}" aria-label="${placeholder}"><output></output></div>
    <div class="study-grid"></div>`,
  );
  const search = reader.querySelector("input");
  const category = reader.querySelector("select");
  function filter() {
    const terms = searchTerms(searchable(search.value).trim());
    const cards = resources
      ? resources[category.value].map(([label, target]) => {
          if (target.startsWith("https://")) return [label, target, new URL(target).hostname + " ↗"];
          const url =
            target.includes(".md") || target.endsWith(".json") ? `${repo}/blob/${revision}/${target}` : tree(target);
          return [label, url, "GitHub ↗"];
        })
      : items.map(card);
    const filtered = cards.filter(([label, , meta], i) =>
      matches(terms, searchable([label, meta, items?.[i]?.originalTitle ?? ""].join(" "))),
    );
    reader.querySelector("output").textContent = filtered.length + " / " + cards.length;
    reader.querySelector(".study-grid").innerHTML =
      filtered
        .map(
          ([label, query, meta]) =>
            `<a ${resources ? 'target="_blank" rel="noopener noreferrer"' : "data-study"} href="${resources ? esc(query) : localHref(query)}">
        <strong>${esc(label)}</strong><span>${esc(meta)}</span></a>`,
        )
        .join("") || `<p>${word("Không có kết quả phù hợp.", "No results found.")}</p>`;
  }
  search.oninput = filter;
  if (category)
    category.onchange = () => {
      search.value = "";
      filter();
    };
  filter();
}
