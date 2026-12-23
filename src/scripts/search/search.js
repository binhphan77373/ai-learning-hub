import { codeExerciseHref, moduleHref, projectHref } from "../core/routes.js";
import { matches, rankMatches, searchable, searchIndex, searchTerms } from "./search-utils.js";

export function createSearch(model, { $, onModule }, { topics, trends, lessons }) {
  const {
    t,
    esc,
    href,
    icon,
    tracks,
    modules,
    projects,
    resources,
    trackById,
    moduleIndex,
    projectIndex,
    resourceIndex,
    sourceUrl,
  } = model;
  const topicList = topics;
  const topicIndex = searchIndex(
    topicList,
    (topic) => `${topic.name} ${topic.items.join(" ")} ${topic.track} ${trackById.get(topic.track).name}`,
  );

  const searchDialog = $("#search-dialog");
  const searchInput = $("#global-search");
  const trackIndex = searchIndex(tracks, ({ id, name, aliases, description }) =>
    [id, name, ...aliases, description].join(" "),
  );
  const trendIndex = searchIndex(trends, (trend) =>
    [trend.name, trend.summary, trend.track, ...trend.study.flat()].join(" "),
  );
  // Bài có sơ đồ mở đúng thẻ thực hành. Các kho khác mở mã nguồn bên ngoài.
  // Dữ liệu này đến sau qua addCodes() để ô tìm kiếm mở được ngay.
  const codeType = { kind: "code", title: t("Dự án có mã nguồn"), items: [], index: () => new Map(), limit: 4 };
  const lessonItems = lessons.map(([id, name, alias, phase]) => ({ id, name, aliases: [alias], phase }));
  const lessonIndex = searchIndex(lessonItems, ({ id, name, aliases }) =>
    [id, name, ...aliases, "AI Engineering from Scratch"].join(" "),
  );
  const searchTypes = [
    { kind: "track", title: t("Chuyên ngành"), items: tracks, index: trackIndex, limit: 5 },
    { kind: "module", title: t("Học phần"), items: modules, index: moduleIndex, limit: 8 },
    { kind: "topic", title: t("Chủ đề"), items: topicList, index: topicIndex, limit: 5 },
    { kind: "project", title: t("Dự án"), items: projects, index: projectIndex, limit: 4 },
    { kind: "trend", title: t("Xu thế AI"), items: trends, index: trendIndex, limit: 4 },
    { kind: "lesson", title: "AI Engineering", items: lessonItems, index: lessonIndex, limit: 4 },
    codeType,
    { kind: "resource", title: t("Tài liệu"), items: resources, index: resourceIndex, limit: 6 },
  ];
  const searchFilters = $("#search-filters");
  const searchStatus = $("#search-status");
  const clearSearch = $("#clear-search");
  const searchBody = $(".search-body");
  const searchResults = $("#global-results");
  const focusSearch = () => searchInput.focus({ preventScroll: true });
  searchFilters.innerHTML = [{ kind: "", title: t("Tất cả") }, ...searchTypes]
    .map(({ kind, title }) => `<button type="button" data-search-kind="${kind}" aria-pressed="false">${title}</button>`)
    .join("");
  let visibleResults = 0;
  let activeResult = 0;
  let searchKey = "";
  let searchKind = "";

  function searchGroups() {
    if (!searchKey) return [{ ...searchTypes[0], total: tracks.length }];
    return searchTypes
      .filter(({ kind }) => !searchKind || kind === searchKind)
      .map(({ kind, title, items, index, limit }) => ({
        kind,
        title,
        ...rankMatches(items, index(), searchKey, searchKind ? 32 : limit),
      }))
      .filter(({ total }) => total)
      .sort((left, right) => left.score - right.score);
  }

  function searchOption(kind, item, index) {
    const attributes = `id="search-option-${index}" class="search-option" role="option" aria-selected="false" tabindex="-1" data-index="${index}"`;
    const text = (title, detail) =>
      `<span class="search-option-text"><strong>${title}</strong><span>${esc(detail)}</span></span>`;
    const code = (id, name) => `<span class="lesson-id">${id}</span> ${esc(name)}`;
    if (kind === "track") {
      return `<a ${attributes} href="${href(`chuyen-nganh/${item.id}/`)}"><span class="search-option-icon tone-${item.tone}">${icon(item.icon)}</span>${text(esc(item.name), item.description)}</a>`;
    }
    if (kind === "trend") {
      const track = trackById.get(item.track);
      return `<a ${attributes} href="${href(`xu-the/${item.id}/`)}"><span class="search-option-icon tone-${track.tone}">${icon(track.icon)}</span>${text(esc(item.name), item.summary)}</a>`;
    }
    if (kind === "topic") {
      const track = trackById.get(item.track);
      const terms = searchTerms(searchKey);
      const hits = item.items.filter((entry) => matches(terms, searchable(entry)));
      const detail = `${track.name} · ${(hits.length ? hits : item.items).slice(0, 2).join(", ")}`;
      return `<a ${attributes} href="${item.href}"><span class="search-option-icon tone-${track.tone}">${icon("list")}</span>${text(esc(item.name), detail)}</a>`;
    }
    if (kind === "module" || kind === "project") {
      const track = trackById.get(item.track);
      const module = kind === "module";
      const detail = module ? `${track.name} · ${t(item.stage)}` : t`Dự án · ${track.name}`;
      const content = `<span class="search-option-icon tone-${track.tone}">${icon(module ? track.icon : "flask")}</span>${text(code(item.id, item.name), detail)}`;
      const destination = module ? moduleHref(item.id) : projectHref(item.id);
      return `<a ${attributes} data-search-${kind}="${item.id}" href="${href(destination)}">${content}</a>`;
    }
    if (kind === "lesson") {
      return `<a ${attributes} href="ai-engineering/?lesson=${item.id}"><span class="search-option-icon">${icon("terminal")}</span>${text(code(item.id, item.name), item.phase)}</a>`;
    }
    if (kind === "code") {
      const content = `<span class="search-option-icon">${icon(item.icon)}</span>${text(code(item.id, item.name), item.detail)}`;
      return item.url
        ? `<a ${attributes} href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${content}${icon("external")}</a>`
        : `<a ${attributes} href="${href(codeExerciseHref(item.id))}">${content}</a>`;
    }
    return `<a ${attributes} href="${esc(sourceUrl(item.url))}" target="_blank" rel="noopener noreferrer"><span class="search-option-icon">${icon("book")}</span>${text(esc(item.name), `${t(item.kind)} · ${trackById.get(item.track).name}`)}${icon("external")}</a>`;
  }

  function revealResult(option) {
    const scroller = getComputedStyle(searchBody).overflowY === "auto" ? searchBody : searchResults;
    const frame = scroller.getBoundingClientRect();
    const row = option.getBoundingClientRect();
    if (row.top < frame.top || row.height > frame.height) scroller.scrollTop += row.top - frame.top;
    else if (row.bottom > frame.bottom) scroller.scrollTop += row.bottom - frame.bottom;
  }

  function highlightResult(reveal = false) {
    const previous = document.getElementById(searchInput.getAttribute("aria-activedescendant"));
    const active = document.getElementById(`search-option-${activeResult}`);
    if (previous && previous !== active) previous.setAttribute("aria-selected", "false");
    if (active) {
      active.setAttribute("aria-selected", "true");
      searchInput.setAttribute("aria-activedescendant", active.id);
      if (reveal) revealResult(active);
    } else {
      searchInput.removeAttribute("aria-activedescendant");
    }
  }

  function renderSearch() {
    searchKey = searchable(searchInput.value).trim();
    if (!searchKey) searchKind = "";
    clearSearch.hidden = !searchInput.value;
    searchFilters.hidden = !searchKey;
    for (const button of searchFilters.children) {
      button.setAttribute("aria-pressed", String(button.dataset.searchKind === searchKind));
    }
    const groups = searchGroups();
    const total = groups.reduce((sum, group) => sum + group.total, 0);
    visibleResults = groups.reduce((sum, group) => sum + group.items.length, 0);
    activeResult = Math.min(activeResult, Math.max(visibleResults - 1, 0));
    searchStatus.hidden = !searchKey || !total;
    searchStatus.textContent =
      visibleResults < total ? t`Hiện ${visibleResults} trong ${total} kết quả` : t`${total} kết quả`;
    let index = 0;
    searchResults.innerHTML = groups.length
      ? groups
          .map(
            (group) =>
              `<div class="search-group" role="group" aria-label="${group.title}"><p class="search-group-title" aria-hidden="true">${group.title}</p>${group.items
                .map((item) => searchOption(group.kind, item, index++))
                .join("")}</div>`,
          )
          .join("")
      : `<p class="search-empty" role="status">${
          searchKind
            ? t("Không có kết quả trong mục này. Chọn “Tất cả” để tìm ở các mục khác.")
            : t("Không tìm thấy kết quả. Thử tìm theo mã như “MA02” hoặc theo tên ngắn như “ROS 2”.")
        }</p>`;
    searchResults.scrollTop = 0;
    searchBody.scrollTop = 0;
    highlightResult(true);
  }

  function open(resume = false) {
    if (!searchDialog.open) return;
    if (!resume) activeResult = 0;
    renderSearch();
  }

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    activeResult = 0;
    renderSearch();
    focusSearch();
  });
  searchFilters.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-search-kind]");
    if (!filter) return;
    if (searchKind !== filter.dataset.searchKind) {
      searchKind = filter.dataset.searchKind;
      activeResult = 0;
      renderSearch();
    }
    focusSearch();
  });
  searchDialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    searchDialog.close();
  });
  searchInput.addEventListener("input", () => {
    activeResult = 0;
    renderSearch();
  });
  searchInput.addEventListener("keydown", (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!visibleResults) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      activeResult = (activeResult + step + visibleResults) % visibleResults;
      highlightResult(true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      searchResults.querySelector('[aria-selected="true"]')?.click();
    }
  });
  searchResults.addEventListener("pointermove", (event) => {
    const option = event.target.closest(".search-option");
    if (option && Number(option.dataset.index) !== activeResult) {
      activeResult = Number(option.dataset.index);
      highlightResult();
    }
  });
  searchResults.addEventListener("click", (event) => {
    const option = event.target.closest(".search-option");
    if (!option || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      focusSearch();
      return;
    }
    const { searchModule } = option.dataset;
    activeResult = Number(option.dataset.index);
    searchDialog.close();
    if (searchModule) {
      event.preventDefault();
      onModule(searchModule, option.href);
    }
  });
  searchResults.addEventListener("auxclick", (event) => {
    if (event.button === 1 && event.target.closest(".search-option")) focusSearch();
  });

  function addCodes(codeCatalogs) {
    codeType.items = codeCatalogs.flatMap(({ short, icon: codeIcon, groups, items }) => {
      const groupName = new Map(groups.map(({ id, name }) => [id, name]));
      return items.map(({ id, group, name, originalTitle, note, meta, tags, links }) => ({
        id,
        name,
        url: links?.[0].url,
        icon: codeIcon,
        detail: [short, groupName.get(group), ...tags].join(" · "),
        text: [id, name, originalTitle, note, meta, ...tags].join(" "),
      }));
    });
    codeType.index = searchIndex(codeType.items, (code) => `${code.text} ${code.detail}`);
    if (searchDialog.open && searchKey) renderSearch();
    else warmIndexes([codeType]);
  }

  // Chỉ mục tìm kiếm được dựng khi cần. Dựng sẵn từng loại kết quả lúc trình duyệt rảnh, mỗi loại một tác vụ ngắn,
  // để lần gõ đầu không phải chờ dựng tất cả cùng lúc.
  function warmIndexes(types) {
    const idle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 50));
    const next = () => {
      const type = types.shift();
      if (!type) return;
      type.index();
      idle(next);
    };
    idle(next);
  }
  warmIndexes([...searchTypes]);

  return { open, addCodes };
}
