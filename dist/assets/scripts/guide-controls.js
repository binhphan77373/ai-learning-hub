import { matches, searchable, searchTerms } from "./search-utils.js";

export function initKnowledge(section, t) {
  const cards = [...section.querySelectorAll(".knowledge-topic")];
  const input = section.querySelector("[data-knowledge-search]");
  const toggle = section.querySelector("[data-knowledge-toggle]");
  const status = section.querySelector("[data-knowledge-status]");
  let visibleCards = cards;
  let index;
  const allOpen = () => visibleCards.every((card) => card.firstElementChild.open);

  function updateToggle() {
    toggle.disabled = !visibleCards.length;
    toggle.textContent = t(visibleCards.length && allOpen() ? "Thu gọn tất cả" : "Mở tất cả");
  }

  input.addEventListener("input", () => {
    const terms = searchTerms(searchable(input.value).trim());
    if (terms.length) {
      index ??= cards.map((card) => searchable(
        Array.from(card.querySelectorAll("summary, .knowledge-items li, [data-module]"), (item) => item.textContent).join(" "),
      ));
    }
    visibleCards = cards.filter((card, position) => {
      card.hidden = terms.length > 0 && !matches(terms, index[position]);
      return !card.hidden;
    });

    status.textContent = terms.length
      ? visibleCards.length
        ? t`Hiển thị ${visibleCards.length} trong ${cards.length} chủ đề`
        : t("Không tìm thấy chủ đề")
      : "";
    updateToggle();
  });

  section.addEventListener("toggle", updateToggle, true);
  toggle.addEventListener("click", () => {
    const open = !allOpen();
    for (const card of visibleCards) card.firstElementChild.open = open;
    updateToggle();
  });
  section.querySelector(".knowledge-controls").hidden = false;
}
