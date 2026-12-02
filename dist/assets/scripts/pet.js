"use strict";

(() => {
  const pet = document.querySelector(".roadmap-pet");
  const sprite = pet.querySelector("img");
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
    syncMotion();
    document.addEventListener("visibilitychange", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener("pointermove", (event) => {
      if (reducedMotion.matches || event.pointerType === "touch" || pointerFrame) return;
      if (pet.contains(event.target)) return;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = undefined;
        lookAt(event.clientX, event.clientY);
      });
    }, { passive: true });
    pet.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !reducedMotion.matches && state !== "jump") play("wave");
    });
    pet.addEventListener("click", () => {
      if (state !== "jump") play("jump");
    });
  }

  if (sprite.complete && sprite.naturalWidth) start();
  else sprite.addEventListener("load", start, { once: true });
})();
