"use strict";

(() => {
  const pet = document.querySelector(".roadmap-pet");
  const sprite = pet.querySelector("img");
  const floatingAnchor = pet.nextElementSibling;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  // Atlas: 8 cột, 5 hàng theo thứ tự nghỉ, chào, nhảy và 16 hướng nhìn.
  const animations = {
    idle: { row: 0, delays: [2400, 110, 110, 140, 140, 320] },
    wave: { row: 1, delays: [140, 140, 140, 280] },
    jump: { row: 2, delays: [140, 140, 140, 140, 280] },
  };
  let state = "idle";
  let timer;
  let pointerFrame;
  let docks = [];
  const visibleDocks = new Set();
  const dockObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.9) visibleDocks.add(entry.target);
        else visibleDocks.delete(entry.target);
      }
      placePet(docks.find((dock) => visibleDocks.has(dock)));
    },
    { rootMargin: "-90px 0px 0px", threshold: 0.9 },
  );

  function placePet(dock) {
    if (dock ? pet.parentElement === dock : pet.nextElementSibling === floatingAnchor) return;
    const focused = document.activeElement === pet;
    if (dock) dock.append(pet);
    else floatingAnchor.before(pet);
    if (focused) pet.focus({ preventScroll: true });
  }

  function watchDocks() {
    dockObserver.disconnect();
    dockObserver.takeRecords();
    visibleDocks.clear();
    docks = [...document.querySelectorAll(".view:not([hidden]) .roadmap-pet-dock, .footer-bottom .roadmap-pet-dock")];
    placePet();
    for (const dock of docks) dockObserver.observe(dock);
  }

  function showFrame(row, column) {
    sprite.style.transform = `translate(${-column * 12.5}%, ${-row * 20}%)`;
  }

  function play(name) {
    clearTimeout(timer);
    state = name;
    if (document.hidden || reducedMotion.matches) {
      showFrame(0, 0);
      return;
    }
    const { row, delays } = animations[name];
    let column = 0;
    const advance = () => {
      showFrame(row, column);
      timer = setTimeout(() => {
        column += 1;
        if (column < delays.length) advance();
        else play("idle");
      }, delays[column]);
    };
    advance();
  }

  function lookAt(x, y) {
    if (state !== "idle" && state !== "look") return;
    const bounds = pet.getBoundingClientRect();
    const dx = x - (bounds.left + bounds.width / 2);
    const dy = y - (bounds.top + bounds.height / 2);
    const direction = (Math.round(Math.atan2(dx, -dy) / (Math.PI / 8)) + 16) % 16;
    clearTimeout(timer);
    state = "look";
    showFrame(3 + Math.floor(direction / 8), direction % 8);
    timer = setTimeout(() => play("idle"), 1600);
  }

  function syncMotion() {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = undefined;
    pet.disabled = reducedMotion.matches;
    play("idle");
  }

  function start() {
    pet.hidden = false;
    watchDocks();
    syncMotion();
    document.addEventListener("roadmap-view-change", watchDocks);
    document.addEventListener("visibilitychange", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener(
      "pointermove",
      (event) => {
        if (reducedMotion.matches || event.pointerType === "touch" || pointerFrame) return;
        if (pet.contains(event.target)) return;
        pointerFrame = requestAnimationFrame(() => {
          pointerFrame = undefined;
          lookAt(event.clientX, event.clientY);
        });
      },
      { passive: true },
    );
    pet.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !reducedMotion.matches && state !== "jump") play("wave");
    });
    pet.addEventListener("click", () => {
      if (state !== "jump") play("jump");
    });
  }

  // Linh vật chỉ để trang trí: tải ảnh sau khi app.js báo nội dung chính đã sẵn sàng
  // để không tranh băng thông với dữ liệu trang trên mạng chậm, và bỏ qua khi người dùng bật Tiết kiệm dữ liệu.
  document.addEventListener(
    "roadmap-content-ready",
    () => {
      if (navigator.connection?.saveData) return;
      sprite.addEventListener("load", start, { once: true });
      // <source> AVIF nhẹ bằng nửa WebP; trình duyệt không đọc được AVIF sẽ dùng data-src của <img>.
      for (const source of pet.querySelectorAll("source[data-srcset]")) source.srcset = source.dataset.srcset;
      sprite.src = sprite.dataset.src;
    },
    { once: true },
  );
})();
