import { readQuery, writeQuery } from "../core/url-state.js";

// Validate one frozen checkpoint. Moving the slider never changes past training decisions.
export function replayPlan(scores, threshold) {
  const failed = scores.map(([reference, current]) => reference - current > threshold);
  const count = failed.filter(Boolean).length;
  return failed.map((replay) => (replay ? 180 / count : 0));
}

export function initReplayGate(gate, languageLink) {
  const slider = gate.querySelector("input");
  const rows = [...gate.querySelectorAll("[data-reference]")];
  const scores = rows.map((row) => [Number(row.dataset.reference), Number(row.dataset.current)]);
  const presets = gate.querySelectorAll("button");

  function draw() {
    const samples = replayPlan(scores, slider.valueAsNumber);
    gate.querySelector("output").textContent = slider.value;
    for (const button of presets) button.setAttribute("aria-pressed", String(button.value === slider.value));
    for (const [i, row] of rows.entries()) {
      row.classList.toggle("is-replayed", samples[i] > 0);
      row.querySelector("strong").textContent = samples[i];
    }
    const active = samples.some(Boolean);
    gate.querySelector("[data-replay]").hidden = !active;
    gate.querySelector("[data-skip]").hidden = active;
  }
  function restore() {
    const value = readQuery().get("threshold");
    slider.value = /^(?:[0-9]|[1-9][0-9]|100)$/.test(value) ? value : slider.defaultValue;
    draw();
  }
  function update() {
    draw();
    writeQuery({ threshold: slider.value }, { replace: true });
  }
  for (const button of presets)
    button.onclick = () => {
      slider.value = button.value;
      update();
    };
  slider.oninput = update;
  // Keep the experiment in view when switching languages from the slider.
  languageLink.addEventListener("click", () => {
    const rect = gate.getBoundingClientRect();
    const url = new URL(languageLink.href);
    if (rect.bottom > 0 && rect.top < innerHeight) url.searchParams.set("section", gate.id);
    else url.searchParams.delete("section");
    languageLink.href = url.href;
  });
  window.addEventListener("popstate", restore);
  restore();
  gate.hidden = false;
  if (readQuery().get("section") === gate.id) gate.scrollIntoView({ block: "start", behavior: "instant" });
}
