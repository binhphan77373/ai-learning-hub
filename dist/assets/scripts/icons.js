"use strict";

// SVG 24 × 24 dùng chung cho trang tĩnh và nội dung tạo trong trình duyệt.
// CSS quy định nét vẽ, màu nhấn (accent), nền nhạt (tint) và mảng đặc (solid).
window.AI_ICONS = {
  graduation: `
    <path class="tint" d="m2 8 10-5 10 5-10 5z"/>
    <path d="M5.5 10v6.5Q12 21 18.5 16.5V10"/>
    <path class="accent" d="m12 8 9.5 4v6"/>
    <circle class="solid accent" cx="21.5" cy="19" r="1.5"/>`,
  terminal: `
    <rect class="tint" x="2" y="4" width="20" height="16" rx="4"/>
    <path d="m6.5 9 3.5 3-3.5 3"/>
    <path class="accent" d="M13 15h4.5"/>`,
  math: `
    <path d="M2 12h3l3.5 8L13 4h9"/>
    <path class="accent" d="m14 11 7 8m0-8-7 8"/>`,
  chess: `
    <path class="tint" d="M6 18c3.4-2.3 5-4.1 5.5-7L6 13l-2.5-2.5 6-6L9 2c7.3.3 10.5 4.5 10.5 12.5V18Z"/>
    <circle class="solid" cx="11" cy="7" r="1.15"/>
    <path class="accent" d="M5 21.5h15"/>`,
  scatter: `
    <path d="M3 3v16a2 2 0 0 0 2 2h16"/>
    <path class="accent" d="m7 16 13-11"/>
    <g class="solid"><circle cx="8" cy="9" r="1.75"/><circle cx="13" cy="5" r="1.6"/><circle cx="15" cy="16" r="1.7"/><circle cx="20" cy="12" r="1.6"/></g>`,
  brain: `
    <path class="tint" d="M12 5a3 3 0 0 0-6-.2 4 4 0 0 0-2.7 5.3A4.3 4.3 0 0 0 4.5 17 3.8 3.8 0 0 0 12 18Zm0 0a3 3 0 0 1 6-.2 4 4 0 0 1 2.7 5.3 4.3 4.3 0 0 1-1.2 6.9A3.8 3.8 0 0 1 12 18Z"/>
    <path class="accent" d="M12 9H9L7.5 7.5M12 15H9l-1.5 1.5M12 12h3a2 2 0 0 0 2-2V8.5m-1 6.5 1.5 1.5"/>`,
  camera: `
    <path class="accent" d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2M3 17v2a2 2 0 0 0 2 2h2m10 0h2a2 2 0 0 0 2-2v-2"/>
    <path class="tint" d="M2 12Q12 0 22 12 12 24 2 12Z"/>
    <circle class="solid" cx="12" cy="12" r="3"/>`,
  robot: `
    <path d="M7 12 6 8l6-3m4 2 3 8m-5-6 1 6m-4 6h11"/>
    <circle class="tint" cx="14.5" cy="5" r="2.75"/>
    <path class="tint" d="M13 21v-3a3.5 3.5 0 0 1 7 0v3Z"/>
    <path class="accent" d="M3 18 2 14l4.5-2 3 3-2 3.5"/>`,
  chat: `
    <path class="tint" d="M7 3.5h10a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-6l-5 3v-3.1a5 5 0 0 1-4-4.9v-5a5 5 0 0 1 5-5Z"/>
    <g class="solid"><circle cx="7.5" cy="11" r="1.3"/><circle class="accent" cx="12" cy="11" r="1.3"/><circle cx="16.5" cy="11" r="1.3"/></g>`,
  retrieval: `
    <circle class="tint" cx="10" cy="10" r="8"/>
    <path class="solid accent" d="M10 4.5Q11 9 15.5 10 11 11 10 15.5 9 11 4.5 10 9 9 10 4.5Z"/>
    <path d="m16 16 5.5 5.5" stroke-width="2.5"/>`,
  agent: `
    <path d="M12 6V3M2 11v4m20-4v4"/>
    <circle class="solid accent" cx="12" cy="2.5" r="1.7"/>
    <rect class="tint" x="4" y="6" width="16" height="14" rx="5"/>
    <path d="M9 12v2m6-2v2" stroke-width="2.5"/>`,
  spark: `
    <path class="tint" d="M10 3Q11.5 10.5 18 12 11.5 13.5 10 21 8.5 13.5 2 12 8.5 10.5 10 3Z"/>
    <path class="accent" d="M19 2v5m-2.5-2.5h5M19.5 17v4m-2-2h4"/>`,
  game: `
    <path class="tint" d="M7 5h10c3.5 0 4 4 5 11 .5 4-3.2 5-5 2L15 15H9l-2 3c-1.8 3-5.5 2-5-2C3 9 3.5 5 7 5Z"/>
    <path d="M6 10.5h4m-2-2v4"/>
    <g class="solid accent"><circle cx="15" cy="11.5" r="1.25"/><circle cx="17.5" cy="9" r="1.25"/></g>`,
  chart: `
    <path class="accent" d="M4 20v-4m5 4v-8m5 8v-5m5 5v-9" stroke-width="2.8"/>
    <path d="m3 11 6-5 5 3 7-6h-5m5 0v5"/>`,
  rocket: `
    <path class="tint" d="M6 14C9 6 15 2 22 2c0 7-4 13-12 16Z"/>
    <path d="M10 7C6 7 4 8 2 12l4 1m11 1c0 4-1 6-5 8l-1-4"/>
    <circle class="solid" cx="15.5" cy="8.5" r="2.2"/>
    <path class="accent" d="m6.5 17.5-4 4"/>`,
  microscope: `
    <path class="tint" d="m10 2 4.5 2-4 9L6 11Z"/>
    <path d="m8 12-.5 1M14 7c7 1 7 14-1 14H3m10 0h7"/>
    <path class="accent" d="M4 16h8"/>`,
  database: `
    <path d="M4 6v12a8 3.5 0 0 0 16 0V6"/>
    <ellipse class="tint" cx="12" cy="6" rx="8" ry="3.5"/>
    <path class="accent" d="M4 12a8 3.5 0 0 0 16 0"/>`,
  chip: `
    <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>
    <rect class="tint" x="5" y="5" width="14" height="14" rx="3"/>
    <rect class="solid accent" x="9" y="9" width="6" height="6" rx="1.5"/>`,
  wave: `
    <g stroke-width="2.5"><path d="M2.5 10v4m9.5-7v10m9.5-7v4"/>
    <path class="accent" d="M7.25 4v16m9.5-18v20"/></g>`,
  graph: `
    <path d="m9.5 5-4 9m8.5-8 4 5m-10 6 9-2"/>
    <circle class="tint" cx="12" cy="4" r="2.5"/>
    <circle class="tint" cx="5" cy="17.5" r="3"/>
    <circle class="solid accent" cx="19" cy="14" r="3.5"/>`,
  scale: `
    <path d="M12 2v18m-5 1h10M4.5 6.5l7.5-2 7.5 2"/>
    <path class="accent tint" d="m5 7-3.5 8Q5 19 8.5 15Zm14 0-3.5 8q3.5 4 7 0Z"/>`,
  shield: `
    <path class="tint" d="M12 2c3 2 5.5 3 8.5 3v6c0 5-3.5 9-8.5 11-5-2-8.5-6-8.5-11V5C6.5 5 9 4 12 2Z"/>
    <path class="accent" d="m8 12 2.75 2.75L16 9.5" stroke-width="2.3"/>`,
  dna: `
    <g transform="rotate(40 12 12)">
      <path class="accent" d="M7 1.5C7 13 17 11 17 22.5M7 4h10M7 20h10"/>
      <path d="M17 1.5C17 13 7 11 7 22.5M9 8h6M9 16h6"/>
    </g>`,
  briefcase: `
    <rect class="tint" x="2" y="6.5" width="20" height="14" rx="3.5"/>
    <path d="M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2M2 11q10 5 20 0"/>
    <path class="accent" d="M12 12v3" stroke-width="2.6"/>`,
  radar: `
    <path d="M21.5 10a9.75 9.75 0 1 1-7.5-7.5"/>
    <path class="accent" d="M17 12a5 5 0 1 1-5-5"/>
    <path d="m12 12 9-9"/>
    <circle class="solid" cx="12" cy="12" r="1.8"/>`,

  // Điều hướng và thao tác
  search: `
    <circle cx="10.5" cy="10.5" r="7.5"/>
    <path d="m16 16 5 5" stroke-width="2.5"/>`,
  route: `
    <path d="M7.5 18.5h9a3.25 3.25 0 0 0 0-6.5h-9a3.25 3.25 0 0 1 0-6.5H11"/>
    <circle class="tint" cx="5" cy="18.5" r="2.5"/>
    <path class="accent tint" d="M21.5 5.5c0 2.5-3.5 5-3.5 5s-3.5-2.5-3.5-5a3.5 3.5 0 1 1 7 0Z"/>`,
  network: `
    <rect class="tint" x="9" y="2" width="6" height="6" rx="1.8"/>
    <path d="M12 8v4m-7 4v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/>
    <g class="accent tint"><rect x="2" y="16" width="6" height="6" rx="1.8"/><rect x="16" y="16" width="6" height="6" rx="1.8"/></g>`,
  layers: `
    <path class="tint" d="m2 7 10-5 10 5-10 5Z"/>
    <path class="accent" d="m2 12 10 5 10-5"/>
    <path d="m2 17 10 5 10-5"/>`,
  book: `
    <path class="tint" d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Z"/>
    <path d="M12 6v15"/>
    <path class="accent" d="M6 9h2m8 0h2"/>`,
  flask: `
    <path d="M8 3h8m-6 0v6L3.5 18A2 2 0 0 0 5 21h14a2 2 0 0 0 1.5-3L14 9V3"/>
    <path class="accent" d="M7 13.5c4-2 6 2 10 0"/>`,
  upload: `
    <path d="M12 15V3m-5 5 5-5 5 5"/>
    <path d="M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>`,
  download: `
    <path d="M12 3v12m-5-5 5 5 5-5"/>
    <path class="accent" d="M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>`,
  all: `
    <g class="tint"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g>
    <g class="accent"><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></g>`,
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  "arrow-up": '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  "chevron-left": '<path d="m15 5-7 7 7 7"/>',
  "chevron-right": '<path d="m9 5 7 7-7 7"/>',
  external: '<path d="M14 3h7v7m0-7L11 13M9 5H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/>',
  compass: `
    <circle cx="12" cy="12" r="9.75"/>
    <path class="accent tint" d="m16.5 7.5-3 6-6 3 3-6Z"/>`,
  list: `
    <path d="M9 5h12M9 12h12M9 19h12"/>
    <path class="accent" d="M3.5 5h.1m-.1 7h.1m-.1 7h.1" stroke-width="3.2"/>`,
};
