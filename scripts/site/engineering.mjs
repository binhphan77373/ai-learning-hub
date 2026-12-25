import { moduleHref, projectHref } from "../../src/scripts/core/routes.js";
import { lessonTitlesVi } from "../../src/content/engineering-titles-vi.js";

// Số bài không liên tục ở một số giai đoạn. Dùng số trong đường dẫn gốc làm mã ổn định.
export function engineeringCourse(source, phases, english) {
  const entries = Object.entries(source.phases);
  return phases.map((phase) => {
    const [folder, rows] = entries.find(([slug]) => slug.startsWith(phase.id + "-"));
    const lessons = rows.map(([slug, vi, en, minutes, languages, code, outputs, questions]) => {
      const id = `AE${phase.id}${slug.slice(0, 2)}`;
      const title = lessonTitlesVi[id] ?? vi;
      const otherLanguage = english ? title : en;
      return {
        id,
        path: `phases/${folder}/${slug}`,
        name: english ? en : title,
        // Cho phép tìm theo cả tên tiếng Việt trong mục lục gốc.
        alias: title === vi ? otherLanguage : `${otherLanguage} ${vi}`,
        minutes,
        languages,
        code,
        outputs,
        questions,
      };
    });
    return { ...phase, lessons };
  });
}

export const studyLibrary = ({ english, sourceUrl }) =>
  sourceUrl(english ? "assets/docs/engineering/" : "assets/docs/engineering-vi/");

export function renderEngineering(model, course, source) {
  const { esc, t, html, href, icon, sourceUrl, moduleById, projectById } = model;
  const { repo, revision } = source;
  const external = 'target="_blank" rel="noopener noreferrer"';
  const total = course.reduce((n, phase) => n + phase.lessons.length, 0);
  const word = (vi, en) => (model.english ? en : vi);
  const sections = [
    ["paths", word("Lộ trình theo mục tiêu", "Learning paths"), "route"],
    ["practice", word("Bài tập lập trình", "Coding exercises"), "terminal"],
    ["projects", word("Dự án từng bước", "Guided projects"), "flask"],
    ["resources", word("Thư viện tra cứu", "Reference library"), "book"],
  ];
  const projectLink = href("du-an/?q=AI+Engineering+from+Scratch");
  const renderLesson = ({ id, name, alias, minutes, languages, path, code, outputs, questions }) => {
    const duration = minutes >= 60 && minutes % 60 === 0 ? t`${minutes / 60} giờ` : t`${minutes} phút`;
    const folder = `${repo}/tree/${revision}/${path}`;
    return `<li class="ae-lesson" data-alias="${esc(alias)}">
        <label class="ae-check" hidden><input type="checkbox" value="${id}" aria-labelledby="name-${id}"></label>
        <div><a class="ae-name" id="name-${id}" href="${repo}/blob/${revision}/${path}/docs/en.md" ${external}>${esc(name)}</a>
          <div class="lesson-sub"><span class="lesson-id">${id}</span> <span class="lesson-meta">· ~${duration}${languages ? " · " + esc(languages) : ""}</span>
            ${questions ? `<a class="ae-quiz-link" data-study hidden href="ai-engineering/?lesson=${id}&amp;quiz=1">${word("Trắc nghiệm", "Quiz")} · ${questions}</a>` : ""}</div>
        </div>
        <div class="ae-files">${code ? `<a href="${folder}/code" ${external}>${t("Mã mẫu")}<span class="sr-only"> ${id}</span></a>` : ""}
          ${outputs ? `<a href="${folder}/outputs" ${external}>${t("Tệp tham khảo")}<span class="sr-only"> ${id}</span></a>` : ""}</div>
      </li>`;
  };
  const phaseList = course
    .map(({ id, name, task, focus, modules, project, lessons }) => {
      const start = lessons.find((lesson) => lesson.id === `AE${id}${focus}`);
      const links = modules.map(
        (key) =>
          `<a data-module="${key}" href="${href(moduleHref(key))}">${key} · ${esc(moduleById.get(key).name)}</a>`,
      );
      links.push(`<a href="${href(projectHref(project))}">${project} · ${esc(projectById.get(project).name)}</a>`);
      return html`<details class="ae-phase" data-phase="${id}">
      <summary>
        <span class="ae-number">${id}</span><span class="ae-title">${esc(name)}</span>
        <span class="ae-phase-count">${lessons.length} bài học</span>${icon("chevron-right")}
      </summary>
      <div class="ae-task">
        <p><a href="${repo}/blob/${revision}/${start.path}/docs/en.md" ${external}>Thực hành bài ${start.id}</a> · <span>${esc(task)}</span></p>
        <div class="detail-links">${links.join("")}</div>
      </div>
      <ul>${lessons.map(renderLesson).join("")}</ul>
    </details>`;
    })
    .join("");
  return html`<div id="ae-overview">
  <header class="page-intro ae-intro">
    <div class="roadmap-pet-host">
      <div class="roadmap-pet-dock"></div>
      <div class="eyebrow">${icon("terminal")} <span>${course.length} giai đoạn · ${total} bài học</span></div>
      <h1 id="engineering-title">AI Engineering from Scratch</h1>
      <p>Chọn một bài, tự viết mã và chạy thử. Thay đổi một giá trị đầu vào rồi dự đoán kết quả trước khi chạy lại. Khi giải thích được kết quả, hãy đánh dấu bài đã học.</p>
      <div class="hero-actions">
        <a class="button primary" id="ae-next" href="${repo}/blob/${revision}/${course[0].lessons[0].path}/docs/en.md">${icon("book")} <span>Bắt đầu học</span></a>
        <a class="button secondary" download href="${sourceUrl(model.english ? "assets/docs/ai-engineering-labs.en.zip" : "assets/docs/ai-engineering-labs.zip")}">${icon("download")} <span>Tải 6 bài thực hành Python (ZIP)</span></a>
        <a class="button secondary" href="${projectLink}">${icon("flask")} <span>Xem ${source.projects.length} dự án có mã nguồn</span></a>
      </div>
      <p class="ae-source"><a href="${repo}/tree/${revision}" ${external}>Kho mã của rohitg00</a> · <a href="${sourceUrl("assets/docs/ai-engineering-LICENSE.txt")}" ${external}>MIT</a> · Bài học và trắc nghiệm đã được dịch sang tiếng Việt</p>
    </div>
    <aside class="ae-lab" aria-labelledby="ae-lab-title">
      <div class="ae-lab-row">
        <h2 id="ae-lab-title">Tốc độ học và hội tụ</h2>
        <a download href="${sourceUrl("assets/docs/gradient-descent.py")}">${icon("download")} <span>Tải mã Python</span></a>
      </div>
      <p>Với hàm mất mát L(w) = w², mỗi bước hạ gradient cập nhật trọng số theo công thức w ← w − 2ηw. Thử tăng η từ 0,5 lên 1 rồi 1,1.</p>
      <div class="ae-experiment" data-view-controls hidden>
        <svg viewBox="0 0 380 100" aria-hidden="true" id="ae-chart"></svg>
        <div class="ae-lab-row">
          <label for="ae-rate">Tốc độ học η = <output id="ae-eta" for="ae-rate"></output></label>
          <output id="ae-loss" for="ae-rate"></output>
        </div>
        <input id="ae-rate" type="range" min="0" max="1.1" step="0.01" value="0.15">
        <output id="ae-verdict" for="ae-rate"></output>
      </div>
    </aside>
  </header>
  <nav class="ae-sections" data-view-controls hidden aria-label="AI Engineering">
    ${sections.map(([key, label, symbol]) => `<a data-study href="ai-engineering/?study=${key}">${icon(symbol)}${label}</a>`).join("")}
  </nav>
  <div class="ae-progress" data-view-controls hidden>
    <strong id="ae-completed" aria-live="polite">${t`Đã hoàn thành ${0}/${total} bài`}</strong>
    <progress id="ae-meter" value="0" max="${total}" aria-labelledby="ae-completed"></progress>
    <span id="ae-storage">Trình duyệt này tự động lưu tiến độ học của bạn.</span>
  </div>
  <div class="library-filters" data-view-controls hidden>
    <label class="search-field">${icon("search")}<input id="ae-search" type="search" placeholder="Tìm theo tên bài, mã bài hoặc ngôn ngữ lập trình…" aria-label="Tìm trong AI Engineering"></label>
    <label class="select-field"><span class="sr-only">Giai đoạn</span>
      <select id="ae-phase"><option value="">Mọi giai đoạn</option>
        ${course.map(({ id, name }) => `<option value="${id}">${id} · ${esc(name)}</option>`).join("")}
      </select>
    </label>
    <label class="select-field"><span class="sr-only">Tiến độ học</span>
      <select id="ae-status"><option value="">Tất cả bài học</option>
        <option value="quiz">${word("Có trắc nghiệm", "With quizzes")}</option>
        <option value="todo">Chưa hoàn thành</option><option value="done">Đã hoàn thành</option>
      </select>
    </label>
    <span id="ae-count" role="status">${total} bài học</span>
    <button type="button" class="button secondary" id="ae-clear" hidden>Xóa bộ lọc</button>
  </div>
  <div id="ae-phases">${phaseList}</div>
  <p class="empty" id="ae-empty" hidden>Không tìm thấy bài học phù hợp. Thử từ khóa khác hoặc xóa bộ lọc.</p>
  </div>
  <div id="ae-reader" hidden data-library="${studyLibrary(model)}" data-revision="${revision}" data-repo="${repo}">${word("Đang tải…", "Loading…")}</div>`;
}
