// Dùng chung giữa modulepreload của trang đích và gợi ý tải trước khi trỏ vào menu.
export function viewAssets(view) {
  if (view === "resources") return ["references", "metadata", "reading"];
  if (["maps", "projects", "table", "planner"].includes(view)) return ["references", "catalog", "details"];
  return [];
}

// Dùng cả khi app.js không tải được, nên hàm này chỉ phụ thuộc vào HTML có sẵn.
export function showStaticView() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showStaticView, { once: true });
    return;
  }
  document.documentElement.classList.remove("js");
  document.querySelector(".board")?.removeAttribute("aria-busy");
  for (const item of document.querySelectorAll("[data-view-controls], [data-view-loading]")) item.hidden = true;
  const status = document.getElementById("page-status");
  if (document.querySelector(".board, .library-filters, .resource-filters")) {
    const message = status.querySelector("span");
    message.textContent = message.dataset.error;
  }
  status.hidden = false;
}

// Hàm độc lập được chèn ngay sau header để đặt đúng vị trí trước khi vẽ trang.
export function positionMenu(nav, initial = false) {
  const frame = nav.parentElement;
  const [back, forward] = frame.querySelectorAll("[data-nav-scroll]");
  const current = nav.querySelector('[aria-current="page"]');
  back.hidden = forward.hidden = nav.scrollWidth <= frame.clientWidth;

  let from;
  if (initial && current) {
    try {
      const saved = JSON.parse(sessionStorage.getItem("roadmap:menu"));
      sessionStorage.removeItem("roadmap:menu");
      if (saved?.url === location.href && Date.now() - saved.time < 10000) {
        nav.scrollLeft = saved.scroll;
        from = nav.children[saved.index];
      }
    } catch {
      /* Vẫn dùng được menu khi trình duyệt chặn lưu trữ. */
    }
  }
  if (!current) return;
  const bounds = nav.getBoundingClientRect();
  let tab = current.getBoundingClientRect();
  if (tab.left < bounds.left - 1 || tab.right > bounds.right + 1) {
    nav.scrollLeft += tab.left - bounds.left - (bounds.width - tab.width) / 2;
    tab = current.getBoundingClientRect();
  }
  if (from && from !== current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const start = from.getBoundingClientRect();
    if (start.left >= bounds.left - 1 && start.right <= bounds.right + 1 && tab.width) {
      current.style.setProperty("--tab-start", start.left - tab.left + "px");
      current.style.setProperty("--tab-scale", start.width / tab.width);
      current.classList.add("arriving");
    }
  }
}

export function initMenu(nav, motion) {
  const frame = nav.parentElement;
  const [back, forward] = frame.querySelectorAll("[data-nav-scroll]");
  function update() {
    back.disabled = nav.scrollLeft <= 1;
    forward.disabled = nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 1;
  }
  function resize() {
    positionMenu(nav);
    update();
  }
  for (const button of [back, forward]) {
    button.addEventListener("click", () =>
      nav.scrollBy({
        left: Number(button.dataset.navScroll) * nav.clientWidth,
        behavior: motion.matches ? "instant" : "smooth",
      }),
    );
  }
  nav.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(resize).observe(frame);
  document.fonts.ready.then(resize);
  update();

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (
      !link ||
      event.defaultPrevented ||
      event.button ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.origin !== location.origin
    )
      return;
    const active = nav.querySelector('[aria-current="page"]');
    try {
      sessionStorage.setItem(
        "roadmap:menu",
        JSON.stringify({
          url: link.href,
          time: Date.now(),
          scroll: nav.scrollLeft,
          index: [...nav.children].indexOf(active),
        }),
      );
    } catch {
      /* Liên kết HTML vẫn hoạt động. */
    }
  });
  prefetchOnIntent(nav);
}

function prefetchOnIntent(nav) {
  const connection = navigator.connection;
  if (connection?.saveData || /2g/.test(connection?.effectiveType)) return;
  const requested = new Set([...document.querySelectorAll('link[rel="modulepreload"]')].map((link) => link.href));
  let timer;
  function hint(url, script = false) {
    if (requested.has(url)) return;
    requested.add(url);
    const resource = document.createElement("link");
    resource.rel = "prefetch";
    resource.href = url;
    resource.fetchPriority = "low";
    if (script) {
      resource.as = "script";
      resource.crossOrigin = "anonymous";
    }
    document.head.append(resource);
  }
  function schedule(link) {
    clearTimeout(timer);
    if (link.origin !== location.origin || link.href === location.href || requested.has(link.href)) return;
    timer = setTimeout(() => {
      hint(link.href);
      for (const key of viewAssets(link.dataset.view)) {
        const path = document.body.dataset[key];
        if (path) hint(new URL(path, document.baseURI).href, true);
      }
    }, 100);
  }
  nav.addEventListener("click", () => clearTimeout(timer));
  for (const link of nav.querySelectorAll("a")) {
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") schedule(link);
    });
    link.addEventListener("pointerleave", () => clearTimeout(timer));
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) schedule(link);
    });
    link.addEventListener("blur", () => clearTimeout(timer));
  }
}
