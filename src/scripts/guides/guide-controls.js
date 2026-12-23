import { readQuery } from "../core/url-state.js";
import { matches, searchable, searchTerms } from "../search/search-utils.js";

// Khớp với @container trong ui.css: từ độ rộng này, mục lục nằm cạnh khung chi tiết.
const wideWidth = 640;
const isPlainClick = (event) =>
  !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

// Mỗi lúc mở một chủ đề. Nội dung chủ đề đang đóng dùng hidden="until-found" để Ctrl+F vẫn tìm thấy và tự mở.
export function initKnowledge(section, t, languageLink) {
  const topics = [...section.querySelectorAll(".knowledge-topic")];
  const links = new Map(
    Array.from(section.querySelectorAll("[data-knowledge-target]"), (link) => [link.dataset.knowledgeTarget, link]),
  );
  const input = section.querySelector("[data-knowledge-search]");
  const status = section.querySelector("[data-knowledge-status]");
  const wide = () => section.clientWidth >= wideWidth;
  let current;
  let visible = topics;
  let index;

  for (const topic of topics) {
    topic
      .querySelector(".knowledge-trigger")
      .setAttribute("aria-controls", topic.querySelector(".knowledge-detail").id);
  }

  function render() {
    // Khung rộng chọn chủ đề bằng mục lục; nút tiêu đề chỉ dùng để mở/đóng trên màn hình hẹp.
    const accordion = !wide();
    for (const topic of topics) {
      const open = topic === current;
      const trigger = topic.querySelector(".knowledge-trigger");
      topic.classList.toggle("is-open", open);
      topic.querySelector(".knowledge-detail").hidden = open ? false : "until-found";
      trigger.disabled = !accordion;
      trigger.setAttribute("aria-expanded", String(open));
      const link = links.get(topic.id);
      if (open) link?.setAttribute("aria-current", "true");
      else link?.removeAttribute("aria-current");
    }
    const position = visible.indexOf(current);
    for (const step of current?.querySelectorAll("[data-knowledge-step]") ?? []) {
      const target = visible[position + Number(step.dataset.knowledgeStep)];
      step.hidden = !target;
      if (target) step.href = links.get(target.id).href;
    }
  }

  function topicUrl(href, slug) {
    const url = new URL(href);
    url.hash = "";
    if (slug) url.searchParams.set("topic", slug);
    else url.searchParams.delete("topic");
    return url;
  }

  function rememberSelection() {
    // Từ khóa chỉ được lưu trong tab này. URL chia sẻ giữ chủ đề đang mở trên bản đồ.
    const url = topicUrl(location.href, current?.dataset.topic);
    history.replaceState({ ...history.state, knowledgeSearch: input.value }, "", url);
    languageLink.href = topicUrl(languageLink.href, current?.dataset.otherTopic);
  }

  function open(topic, { remember = true } = {}) {
    current = topic;
    render();
    if (remember) rememberSelection();
  }

  // Trên màn hình hẹp, giữ tiêu đề vừa bấm đứng yên khi chủ đề phía trên thu lại.
  function openInPlace(topic, anchor) {
    const before = anchor.getBoundingClientRect().top;
    open(topic);
    window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
  }

  section.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;
    const link = event.target.closest("[data-knowledge-target]");
    const step = event.target.closest("[data-knowledge-step]");
    const trigger = event.target.closest(".knowledge-trigger");
    if (link) {
      event.preventDefault();
      open(document.getElementById(link.dataset.knowledgeTarget));
    } else if (step) {
      event.preventDefault();
      const target = visible[visible.indexOf(current) + Number(step.dataset.knowledgeStep)];
      if (!target) return;
      open(target);
      if (!wide()) target.scrollIntoView({ block: "start", behavior: "instant" });
    } else if (trigger && !wide()) {
      const topic = trigger.closest(".knowledge-topic");
      if (topic === current) openInPlace(undefined, trigger);
      else openInPlace(topic, trigger);
    }
  });

  section.addEventListener(
    "beforematch",
    (event) => {
      const topic = event.target.closest(".knowledge-topic");
      if (topic && topic !== current) open(topic);
    },
    true,
  );

  function filterTopics() {
    const terms = searchTerms(searchable(input.value).trim());
    if (terms.length) {
      index ??= topics.map((topic) =>
        searchable(
          Array.from(
            topic.querySelectorAll(".knowledge-name, .knowledge-items li, [data-module]"),
            (item) => item.textContent,
          ).join(" "),
        ),
      );
    }
    visible = topics.filter((topic, position) => {
      const shown = !terms.length || matches(terms, index[position]);
      topic.hidden = !shown;
      links.get(topic.id).parentElement.hidden = !shown;
      for (const item of topic.querySelectorAll(".knowledge-items li")) {
        const text = searchable(item.textContent);
        item.classList.toggle("is-match", shown && terms.length > 0 && terms.some((term) => matches([term], text)));
      }
      return shown;
    });
    if (!visible.includes(current)) open(visible[0], { remember: false });
    else render();
    status.textContent = terms.length
      ? visible.length
        ? t`Hiển thị ${visible.length} trong ${topics.length} chủ đề`
        : t("Không tìm thấy chủ đề")
      : "";
  }

  input.addEventListener("input", () => {
    filterTopics();
    rememberSelection();
  });

  function restoreSelection() {
    const slug = readQuery().get("topic");
    const topic = topics.find((item) => item.dataset.topic === slug);
    input.value = history.state?.knowledgeSearch ?? "";
    current = topic ?? topics[0];
    if (input.value || visible.length !== topics.length) filterTopics();
    else render();
    languageLink.href = topicUrl(languageLink.href, topic?.dataset.otherTopic);
    if (topic && !location.hash) {
      (wide() ? section : topic).scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
  window.addEventListener("popstate", restoreSelection);

  // Khi chuyển sang khung rộng, luôn có một chủ đề hiện trong khung chi tiết.
  let wasWide = wide();
  new ResizeObserver(() => {
    if (wide() === wasWide) return;
    wasWide = wide();
    if (wasWide && !current && visible.length) open(visible[0], { remember: false });
    else render();
  }).observe(section);

  restoreSelection();
  section.classList.add("is-ready");
  section.querySelector(".knowledge-controls").hidden = false;
}
