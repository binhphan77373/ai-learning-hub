import { matches, searchable, searchTerms } from "../search/search-utils.js";
import { readFilterQuery, restoreControls, writeQuery } from "../core/url-state.js";

export function descent(rate) {
  const weights = [4];
  for (let step = 1; step <= 8; step++) {
    const w = weights.at(-1);
    weights.push(w - rate * (2 * w));
  }
  return weights;
}

function initLab({ t, english }, $) {
  const format = new Intl.NumberFormat(english ? "en" : "vi", { maximumSignificantDigits: 3 });
  const slider = $("#ae-rate");
  function draw() {
    const rate = slider.valueAsNumber;
    const weights = descent(rate);
    const limit = Math.max(...weights.map(Math.abs));
    const points = weights.map((w, i) => [40 + 41 * i, 43 - (34 * w) / limit]);
    const color = rate > 1 ? "#ae3916" : "var(--blue)";
    $("#ae-chart").innerHTML = `
      <g stroke="var(--line)"><path d="M40 9H368M40 77H368" stroke-dasharray="4 4"/><path d="M40 43H368"/></g>
      <g font-size="12" fill="var(--muted)" text-anchor="end">
        <text x="33" y="13">${format.format(limit)}</text><text x="33" y="47">0</text>
        <text x="33" y="81">${format.format(-limit)}</text>
      </g>
      <polyline points="${points.join(" ")}" fill="none" stroke="${color}" stroke-width="2.5"/>
      ${points
        .map(
          ([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${color}"/>
        <text x="${x}" y="96" font-size="12" text-anchor="middle" fill="var(--muted)">w${i}</text>`,
        )
        .join("")}`;
    $("#ae-eta").value = format.format(rate);
    $("#ae-loss").value = t`L(w) sau 8 bước = ${format.format(weights.at(-1) ** 2)}`;
    const result =
      rate === 0
        ? "Với tốc độ học bằng 0, trọng số luôn bằng 4."
        : rate === 0.5
          ? "Chỉ sau một bước, cả trọng số và giá trị hàm mất mát đều bằng 0."
          : rate < 0.5
            ? "Trọng số giảm dần về 0."
            : rate < 1
              ? "Trọng số đổi dấu sau mỗi bước và tiến dần về 0."
              : rate === 1
                ? "Trọng số dao động giữa 4 và −4. Giá trị L(w) luôn bằng 16."
                : "Trọng số đổi dấu sau mỗi bước và ngày càng xa 0.";
    $("#ae-verdict").value = t(result);
  }
  slider.addEventListener("input", draw);
  draw();
}

export const studyKeys = ["study", "lesson", "quiz", "track", "exercise", "work", "step"];

// template.mjs chèn hàm này vào <head>. Khi mở thẳng một bài, mục lục được ẩn trước lần vẽ đầu và dữ liệu
// tải song song với JavaScript. URL phải trùng với fetchRecord trong engineering-reader.js.
export function preloadStudy(keys, library, version) {
  const params = new URLSearchParams(location.search);
  if (!keys.some((key) => params.has(key))) return;
  document.documentElement.classList.add("study-pending");
  const lesson = params.get("lesson");
  for (const name of /^AE\d{4}$/.test(lesson) ? ["library", lesson] : ["library"]) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = `${library}${name}.json?v=${version}`;
    document.head.append(link);
  }
}

const storageKey = "lo-trinh-ai:ai-engineering:v1";
export function initEngineering(locale, { $ }) {
  const { t } = locale;
  const countText = (count) => (count === 1 ? t("1 bài học") : t`${count} bài học`);
  initLab(locale, $);
  const fields = { q: $("#ae-search"), phase: $("#ae-phase"), status: $("#ae-status") };
  const next = $("#ae-next");
  const phases = Array.from(document.querySelectorAll(".ae-phase"), (element) => {
    const lessons = Array.from(element.querySelectorAll(".ae-lesson"), (row) => {
      const input = row.querySelector("input");
      input.parentElement.hidden = false;
      return {
        row,
        input,
        quiz: row.querySelector(".ae-quiz-link"),
        text: searchable(
          [
            row.dataset.alias,
            row.querySelector(".ae-name").textContent,
            row.querySelector(".lesson-sub").textContent,
          ].join(" "),
        ),
      };
    });
    return { element, lessons, count: element.querySelector(".ae-phase-count") };
  });
  const lessons = phases.flatMap((phase) => phase.lessons);
  let doneIds = new Set();
  let upcoming;
  const storageError = () => {
    $("#ae-storage").dataset.failed = "true";
    $("#ae-storage").textContent = t("Không thể lưu tiến độ. Khi tải lại trang, bạn có thể mất các thay đổi.");
  };
  function loadProgress() {
    try {
      const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
      doneIds = new Set(Array.isArray(ids) ? ids : []);
      for (const { input } of lessons) input.checked = doneIds.has(input.value);
    } catch {
      storageError();
    }
  }

  function renderProgress() {
    const completed = lessons.filter(({ input }) => input.checked).length;
    $("#ae-completed").textContent = t`Đã hoàn thành ${completed}/${lessons.length} bài`;
    $("#ae-meter").value = completed;
    // Ưu tiên bài tiếp sau bài đánh dấu gần nhất, cả khi bắt đầu ở giữa lộ trình.
    const recent = [...doneIds].at(-1);
    const index = lessons.findIndex(({ input }) => input.value === recent);
    upcoming =
      lessons.find(({ input }, i) => i > index && !input.checked) ?? lessons.find(({ input }) => !input.checked);
    next.hidden = !upcoming;
    if (upcoming) {
      next.href = `ai-engineering/?lesson=${upcoming.input.value}`;
      $("#ae-next span:last-child").textContent = completed
        ? t`Học tiếp bài ${upcoming.input.value}`
        : t("Bắt đầu học");
    }
  }

  function render(changeFilter = false) {
    const terms = searchTerms(searchable(fields.q.value).trim());
    const phase = fields.phase.value;
    const status = fields.status.value;
    const filtered = Boolean(terms.length || phase || status);
    let visible = 0;
    for (const { element, lessons, count } of phases) {
      const active = !phase || element.dataset.phase === phase;
      let found = 0;
      let done = 0;
      for (const { row, input, text, quiz } of lessons) {
        if (input.checked) done++;
        const show =
          active &&
          (!status || (status === "quiz" ? quiz : (status === "done") === input.checked)) &&
          matches(terms, text);
        row.hidden = !show;
        if (show) found++;
      }
      count.textContent = filtered ? countText(found) : t`${done}/${lessons.length} bài học`;
      element.hidden = !found;
      if (changeFilter)
        element.open = Boolean(found && (phase || terms.length || status === "done" || status === "quiz"));
      visible += found;
    }
    $("#ae-count").textContent = countText(visible);
    $("#ae-empty").hidden = visible > 0;
    $("#ae-clear").hidden = !filtered;
  }

  $("#ae-phases").addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches("input[type=checkbox]")) return;
    if (input.checked) doneIds.add(input.value);
    else doneIds.delete(input.value);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...doneIds]));
    } catch {
      storageError();
    }
    renderProgress();
    render();
    if (["done", "todo"].includes(fields.status.value) && !overview.hidden) {
      const row = input.closest("li");
      const neighbor = [row.nextElementSibling, row.previousElementSibling].find((item) => item && !item.hidden);
      (neighbor?.querySelector("input") || fields.status).focus();
    }
  });
  function read() {
    restoreControls(fields, readFilterQuery());
    render(true);
  }
  for (const [key, field] of Object.entries(fields)) {
    field.addEventListener(key === "q" ? "input" : "change", () => {
      writeQuery({ [key]: field.value }, { replace: key === "q" });
      render(true);
    });
  }
  $("#ae-clear").addEventListener("click", () => {
    writeQuery({ q: "", phase: "", status: "" });
    read();
    fields.q.focus();
  });
  const overview = $("#ae-overview");
  const reader = $("#ae-reader");
  const originalTitle = document.title;
  const collection = new Map(
    lessons.map(({ row, input, quiz }) => [input.value, { row, input, quiz, link: row.querySelector(".ae-name") }]),
  );
  const activate = (link, id) => {
    link.dataset.original = link.href;
    link.href = `ai-engineering/?lesson=${id}`;
    link.removeAttribute("target");
    link.dataset.study = "";
  };
  for (const [id, { link, quiz }] of collection) {
    activate(link, id);
    if (quiz) quiz.hidden = false;
  }
  for (const link of overview.querySelectorAll(".ae-task p a")) {
    activate(link, link.textContent.match(/AE[0-9]{4}/)[0]);
  }
  next.dataset.study = "";
  const storagePrefix = "lo-trinh-ai:quiz:" + reader.dataset.revision + ":";
  function updateScore(id, score) {
    const quiz = collection.get(id)?.quiz;
    if (!quiz) return;
    quiz.dataset.title ??= quiz.textContent;
    quiz.textContent = quiz.dataset.title + (score ? " · " + score : "");
  }
  function loadScores() {
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(storagePrefix)) continue;
        const { score } = JSON.parse(localStorage.getItem(key)) ?? {};
        if (/^\d+\/\d+$/.test(score)) updateScore(key.slice(storagePrefix.length), score);
      }
    } catch {
      /* Có thể học ngay cả khi bộ nhớ trình duyệt bị khóa. */
    }
  }
  loadScores();
  let request;
  let lastLink;
  async function showPage() {
    request?.abort();
    const params = readFilterQuery();
    const active = studyKeys.some((key) => params.has(key));
    document.documentElement.classList.remove("study-pending");
    overview.hidden = active;
    reader.hidden = !active;
    if (!active) {
      reader.replaceChildren();
      document.title = originalTitle;
      if (lastLink?.isConnected && lastLink.getClientRects().length) {
        lastLink.focus({ preventScroll: true });
        lastLink.scrollIntoView({ block: "center", behavior: "instant" });
      }
      return;
    }
    const { signal } = (request = new AbortController());
    window.scrollTo({ top: 0, behavior: "instant" });
    reader.textContent = locale.english ? "Loading…" : "Đang tải…";
    reader.setAttribute("aria-busy", "true");
    try {
      const { openStudy } = await import("./engineering-reader.js");
      if (!signal.aborted)
        await openStudy({ reader, params, collection, signal, english: locale.english, storagePrefix, updateScore });
    } catch (error) {
      if (signal.aborted) return;
      console.error(error);
      reader.innerHTML = `<p class="empty">${locale.english ? "This page could not be loaded." : "Không tải được nội dung này."}</p>
        <a data-study class="button secondary" href="ai-engineering/">← AI Engineering</a>
        <button type="button" class="button primary">${locale.english ? "Retry" : "Thử lại"}</button>`;
      reader.querySelector("button").onclick = showPage;
      const lesson = collection.get(params.get("lesson"));
      if (lesson) {
        const source = document.createElement("a");
        source.href = lesson.link.dataset.original;
        source.textContent = "GitHub ↗";
        reader.append(" ", source);
      }
    } finally {
      if (!signal.aborted) reader.removeAttribute("aria-busy");
    }
  }
  $("#engineering-view").addEventListener("click", (event) => {
    const link = event.target.closest("a[data-study]");
    if (
      !link ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button ||
      event.defaultPrevented
    )
      return;
    event.preventDefault();
    if (overview.contains(link)) lastLink = link;
    const query = new URL(link.href).searchParams;
    writeQuery(Object.fromEntries(studyKeys.map((key) => [key, query.get(key)])));
    showPage();
  });
  window.addEventListener("popstate", () => {
    const current = readFilterQuery();
    if (Object.entries(fields).some(([k, field]) => field.value !== (current.get(k) || ""))) read();
    showPage();
  });
  window.addEventListener("storage", (event) => {
    if (!event.key || event.key.startsWith(storagePrefix)) {
      for (const id of collection.keys()) updateScore(id, "");
      loadScores();
    }
    if (event.key === storageKey || !event.key) {
      loadProgress();
      renderProgress();
      render();
    }
  });
  loadProgress();
  renderProgress();
  read();
  showPage();
}
