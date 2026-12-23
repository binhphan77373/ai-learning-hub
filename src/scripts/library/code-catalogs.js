import { diagramFile } from "../core/routes.js";
import { matches, searchable, searchTerms } from "../search/search-utils.js";

// Các kho dự án có mã nguồn (src/content/code-*.js) cuối trang Dự án thực hành.
// HTML dựng sẵn chỉ chứa vài thẻ đầu mỗi nhóm; dữ liệu đầy đủ nằm trong data-codes và chỉ tải khi người dùng
// lọc hoặc mở rộng một nhóm, nên trang không phình theo số dự án.
const codePreview = 3;
// Nhóm chỉ dư một thẻ so với phần xem trước thì hiện hết, khỏi bắt người dùng bấm để xem thêm đúng một thẻ.
const previewSlack = 1;

const linkLabels = {
  code: ["Xem mã nguồn", "Mã nguồn"],
  colab: ["Mở Colab", "Colab"],
  post: ["Đọc bài viết", "Bài viết"],
};
const external = 'target="_blank" rel="noopener noreferrer"';

// Dữ liệu gửi cho trình duyệt: bỏ thông tin chỉ dùng khi dựng trang, cấp độ đã dịch và gộp vào tag.
export function compactCatalogs(catalogs, { t }) {
  return catalogs.map(({ id, short, icon, groups, items }) => ({
    id,
    short,
    icon,
    groups,
    items: items.map(({ id, group, name, note, meta, tracks, tags, stage, links, work, flow }) => ({
      id,
      group,
      name,
      note,
      meta,
      tracks,
      work,
      flow,
      tags: stage ? [...tags, t(stage)] : tags,
      links: flow ? undefined : links,
    })),
  }));
}

// Nơi đặt mã: owner/repo trên GitHub, hoặc tên miền kèm thư mục đầu (microsoft.github.io/autogen).
function codeHost(url) {
  const { hostname, pathname } = new URL(url);
  const [first, second] = pathname.split("/").filter(Boolean);
  return hostname === "github.com" ? `${first}/${second}` : `${hostname}/${first}`;
}

const itemTexts = new WeakMap();
function itemText(catalog, group, item) {
  if (!itemTexts.has(item)) {
    itemTexts.set(
      item,
      searchable(
        [catalog.short, group.name, item.id, item.name, item.originalTitle, item.note, item.meta, ...item.tags].join(
          " ",
        ),
      ),
    );
  }
  return itemTexts.get(item);
}

// Mọi dự án trong các kho đều có mã nguồn nên ẩn khi chọn "Có kế hoạch thực hành". `query` đã qua searchable().
export function codeMatches(catalogs, { track = "", contents = "", query = "" } = {}) {
  if (contents === "plans") return [];
  const terms = searchTerms(query);
  return catalogs.flatMap((catalog) =>
    catalog.groups
      .filter((group) => !track || group.tracks.includes(track))
      .map((group) => ({
        catalog,
        group,
        items: catalog.items.filter(
          (item) =>
            item.group === group.id &&
            (!track || !item.tracks || item.tracks.includes(track)) &&
            matches(terms, itemText(catalog, group, item)),
        ),
      }))
      .filter(({ items }) => items.length),
  );
}

const codeCount = (matched) => matched.reduce((total, { items }) => total + items.length, 0);

// Thẻ gọn trên một dòng vì có hàng trăm thẻ: không xuống dòng thừa, không icon SVG lặp lại trên nút.
function cardLinks({ esc, t, href, sourceUrl, english }, item) {
  if (item.flow) {
    const file = sourceUrl(diagramFile(item.id, english));
    const target = href(`so-do/quy-trinh/${item.flow}/`);
    const view = t("Xem sơ đồ mẫu");
    const download = t("Tải mã HTML");
    return `<a class="button secondary" href="${target}" aria-label="${view} · ${item.id}">${view}</a>
      <a class="code-alt" download href="${file}" aria-label="${download} · ${item.id}">${download}</a>`;
  }
  const [main, extra] = item.links;
  const label = t(linkLabels[main.kind][0]);
  const guide =
    item.work &&
    `<a class="code-alt" href="ai-engineering/?work=${encodeURIComponent(item.work)}">${t("Hướng dẫn")} →</a>`;
  const second = extra
    ? `<a class="code-alt" href="${esc(extra.url)}" ${external} aria-label="${esc(`${t(linkLabels[extra.kind][1])}: ${item.name}`)}">${esc(
        t(linkLabels[extra.kind][1]),
      )}</a>`
    : guide || `<span class="code-host">${esc(codeHost(main.url))}</span>`;
  return `<a class="button secondary" href="${esc(main.url)}" ${external} aria-label="${esc(`${label}: ${item.name}`)}">${esc(label)}</a>${second}`;
}

function renderCard(model, item) {
  const { esc } = model;
  const tags = item.tags.map((tag) => `<span class="source-tag">${esc(tag)}</span>`).join("");
  return `<article class="card code-card">${tags ? `<div class="resource-tags">${tags}</div>` : ""}<h3>${esc(item.name)}</h3>${
    item.note ? `<p>${esc(item.note)}</p>` : ""
  }<div class="card-meta"><span class="lesson-id">${item.id}</span>${
    item.meta ? ` · ${esc(item.meta)}` : ""
  }</div><div class="card-footer">${cardLinks(model, item)}</div></article>`;
}

const groupKey = (catalog, group) => `${catalog.id}-${group.id}`;

// Các kho nối tiếp các nhóm dự án ở trên nên tên nhóm là h2, tên dự án là h3. `expanded` chứa groupKey các nhóm đang mở rộng.
export function renderCodeCatalogs(model, matched, expanded = new Set()) {
  const catalogs = new Map();
  for (const entry of matched) {
    if (!catalogs.has(entry.catalog)) catalogs.set(entry.catalog, []);
    catalogs.get(entry.catalog).push(entry);
  }
  return [...catalogs]
    .map(
      ([catalog, entries]) =>
        `<div class="code-catalog" id="catalog-${catalog.id}">${entries
          .map((entry) => renderGroup(model, entry, expanded))
          .join("")}</div>`,
    )
    .join("");
}

function renderGroup(model, { catalog, group, items }, expanded) {
  const { esc, t } = model;
  const key = groupKey(catalog, group);
  const open = expanded.has(key);
  const folds = items.length > codePreview + previewSlack;
  const shown = folds && !open ? items.slice(0, codePreview) : items;
  const toggle = folds
    ? `<button type="button" class="button secondary code-more" aria-expanded="${open}" aria-controls="code-${key}-cards" data-group="${key}">${
        open ? esc(t("Thu gọn")) : esc(t`Xem thêm ${items.length - codePreview} dự án`)
      }</button>`
    : "";
  return `<section class="code-group" aria-labelledby="code-${key}">
        <h2 id="code-${key}"><span class="code-source">${esc(catalog.short)}</span> ${esc(group.name)} <span class="code-group-count">${items.length}</span></h2>
        <p class="code-group-about">${esc(group.about)}</p>
        <div class="card-grid" id="code-${key}-cards">${shown.map((item) => renderCard(model, item)).join("")}</div>${toggle}
      </section>`;
}

// Điều khiển phần kho trên trang: initProjects gọi prepare() mỗi khi bộ lọc đổi.
export function createCodeCatalogs(model, { siteRoot }, root) {
  const total = Number(root.dataset.total);
  const expanded = new Set();
  let state = {};
  let loading;
  let catalogs;
  const load = () => {
    loading ??= import(new URL(document.body.dataset.codes, siteRoot).href)
      .then(({ default: data }) => {
        catalogs = data;
      })
      .catch((error) => {
        loading = undefined;
        throw error;
      });
    return loading;
  };
  const isDefault = ({ track, contents, query }) => !track && !contents && !query;
  const settle = (hidden) => {
    root.hidden = hidden;
    root.removeAttribute("aria-busy");
  };
  // Bộ lọc và các nhóm mở rộng mà HTML đang hiện; ban đầu là HTML dựng sẵn với bộ lọc mặc định.
  const viewKey = ({ track = "", contents = "", query = "" }) => [track, contents, query, ...expanded].join("|");
  let painted = viewKey({});
  const render = (matched, shownState) => {
    // Giữ nguyên phần tử đích khi chuyển giữa các kho có cùng bộ lọc.
    const key = viewKey(shownState);
    if (key !== painted) {
      root.innerHTML = renderCodeCatalogs(model, matched, expanded);
      painted = key;
    }
    settle(!matched.length);
  };

  // Tải sẵn dữ liệu khi trình duyệt rảnh sau khi trang tải xong, để lần lọc đầu không phải chờ mạng.
  // Người dùng bật chế độ tiết kiệm dữ liệu thì chỉ tải khi họ chạm vào bộ lọc.
  if (!navigator.connection?.saveData) {
    const prefetch = () =>
      window.requestIdleCallback
        ? requestIdleCallback(() => load().catch(() => {}), { timeout: 3000 })
        : setTimeout(() => load().catch(() => {}), 1000);
    if (document.readyState === "complete") prefetch();
    else window.addEventListener("load", prefetch, { once: true });
  }

  root.addEventListener("click", async (event) => {
    const button = event.target.closest(".code-more");
    if (!button) return;
    const key = button.dataset.group;
    const opening = button.getAttribute("aria-expanded") !== "true";
    try {
      await load();
    } catch (error) {
      console.error(error);
      return;
    }
    const current = painted === viewKey(state);
    if (opening) expanded.add(key);
    else expanded.delete(key);
    // Chỉ vẽ lại nhóm vừa bấm. Khi HTML chưa theo kịp bộ lọc mới nhất thì vẽ lại toàn bộ.
    const matched = codeMatches(catalogs, state);
    const entry = matched.find(({ catalog, group }) => groupKey(catalog, group) === key);
    const section = button.closest(".code-group");
    if (current && entry && section) {
      section.outerHTML = renderGroup(model, entry, expanded);
      painted = viewKey(state);
    } else {
      render(matched, state);
    }
    // Mở rộng thì đưa focus tới thẻ mới đầu tiên; thu gọn thì giữ focus trên nút vừa bấm.
    const grid = document.getElementById(`code-${key}-cards`);
    const target = opening
      ? grid?.children[codePreview]?.querySelector("a")
      : grid?.parentElement.querySelector(".code-more");
    target?.focus();
  });

  return {
    // Bắt đầu tải sớm khi người dùng chạm vào bộ lọc để lần lọc đầu không phải chờ.
    preload: () => load().catch(() => {}),
    // Có trả lời ngay được không, hay phải chờ tải dữ liệu.
    ready: (next) => Boolean(catalogs) || isDefault(next),
    // Trả về [số dự án khớp, hàm vẽ]. Hàm vẽ tách riêng để initProjects bỏ được kết quả cũ khi bộ lọc đổi liên tiếp.
    async prepare(next) {
      state = next;
      if (!catalogs && isDefault(state)) {
        // HTML dựng sẵn đã đúng với bộ lọc mặc định, khỏi tải dữ liệu.
        return [total, () => settle(false)];
      }
      // Phần kho đang hiện kết quả cũ: làm mờ cho tới khi có kết quả mới.
      if (!catalogs) root.setAttribute("aria-busy", "true");
      try {
        await load();
      } catch (error) {
        console.error(error);
        return [0, () => settle(true)];
      }
      const matched = codeMatches(catalogs, next);
      return [codeCount(matched), () => render(matched, next)];
    },
  };
}
