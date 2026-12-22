// Chỉ cập nhật bề mặt dưới con trỏ, kể cả các thẻ được tạo sau khi lọc.
const surfaces = [
  ".guide-card",
  ".trend-card",
  ".card",
  ".reading-sequence",
  ".ae-lab",
  ".ae-phase summary",
  ".ae-sections a",
  ".study-grid > a",
  ".trend-preview",
  ".trend-project-link",
  ".trend-feature-button",
  ".main-nav a",
  ".map-tabs a",
  ".button",
  ".search-trigger",
  ".language-switch",
  ".nav-scroll",
  ".to-top",
  ".select-field",
  ".select-field option",
  ".search-field",
  ".study-filters input",
  ".search-box",
  ".search-option",
  ".search-filters button",
  "#upload-form input[type=text]",
  "#upload-form textarea",
  ".guide-aside > nav",
  ".guide-aside > section",
  ".guide-resources a",
  ".foundation-links a",
  ".related-links a",
  ".knowledge-toc a",
  ".knowledge-trigger",
  ".trend-toc a",
  ".detail-links :is(a,button)",
  ".gate-controls button",
  ".plan-phase summary",
  ".plan-item",
  ".research-topic summary",
  ".study-panel summary",
  ".trend-example summary",
  ".map-stage summary",
  ".prerequisite-chain summary",
  ".branch-link",
  ".map-lesson",
  ".goal-module",
  ".dependency-link",
  ".map-search-match",
  ".track-filter",
  ".sheet tbody tr",
  ".ae-lesson",
  ".study-quiz label",
  ".study-complete",
  ".icon-button",
  ".detail-back",
  ".search-clear",
  ".upload-picker",
  ".study-links a",
  ".study-list a",
  "[data-jump]",
  ".text-button",
  ".footer-nav a",
  ".footer-to-top",
].join(",");
const tracking = matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none) and (not (prefers-reduced-transparency: reduce))",
);

let active;
let frame;
let latest;

function clearLight() {
  if (frame !== undefined) cancelAnimationFrame(frame);
  frame = latest = undefined;
  active?.style.removeProperty("--glass-at");
  active = undefined;
}

function reflect() {
  frame = undefined;
  const { target, clientX, clientY } = latest;
  latest = undefined;
  const surface = target.closest(surfaces);
  if (!surface?.isConnected || surface.matches(":disabled, :is(.select-field, .study-quiz label):has(> :disabled)")) {
    if (active) clearLight();
    return;
  }
  const rect = surface.getBoundingClientRect();
  // Tọa độ nền CSS bắt đầu từ mép trong của đường viền.
  const x = Math.round(clientX - rect.left - surface.clientLeft);
  const y = Math.round(clientY - rect.top - surface.clientTop);
  if (active && active !== surface) clearLight();
  surface.style.setProperty("--glass-at", `${x}px ${y}px`);
  active = surface;
}

function onMove(event) {
  if (event.pointerType === "touch") return;
  latest = event;
  frame ??= requestAnimationFrame(reflect);
}

let controller;
function syncTracking() {
  controller?.abort();
  clearLight();
  if (!tracking.matches) return;
  controller = new AbortController();
  const { signal } = controller;
  document.addEventListener("pointermove", onMove, { signal, passive: true });
  document.addEventListener("pointerleave", clearLight, { signal });
  document.addEventListener("scroll", clearLight, { signal, capture: true, passive: true });
  window.addEventListener("blur", clearLight, { signal });
}

tracking.addEventListener("change", syncTracking);
syncTracking();
