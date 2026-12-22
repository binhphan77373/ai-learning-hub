"use strict";

window.AI_LOCALE = (() => {
  const placeholder = /\{X(\d+)\}/g;
  const markupToken = /<!--[^]*?-->|<[^>]*>|[^<]+/g;
  const textAttribute =
    /((?:^|\s)(?:aria-label|label|placeholder|title|content|alt|data-loading|data-error)=")([^"]*)(")/g;
  const stableFields = new Set([
    "id",
    "englishId",
    "url",
    "track",
    "icon",
    "tone",
    "project",
    "flow",
    "stage",
    "kind",
    "origin",
    "aliases",
  ]);
  const vietnamese = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  const normalize = (text) => text.trim().replace(/\s+/g, " ");
  const escape = (text) =>
    text.replace(
      /[&<>"']/g,
      (mark) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[mark],
    );

  function fill(text, values) {
    return text.replace(placeholder, (_, index) => values[index]);
  }

  function withPlaceholders(parts) {
    return parts.map((part, index) => (index ? `{X${index - 1}}${part}` : part)).join("");
  }

  function translatedPart(source, messages, escaped) {
    const slots = [];
    const key = normalize(source).replace(placeholder, (marker) => {
      const slot = slots.length;
      slots.push(marker);
      return `{X${slot}}`;
    });
    if (!Object.hasOwn(messages, key)) return source;
    const translated = fill(messages[key], slots);
    return source.match(/^\s*/)[0] + (escaped ? escape(translated) : translated) + source.match(/\s*$/)[0];
  }

  // The app's HTML templates have quoted text attributes and contain no inline scripts.
  function translateMarkup(markup, messages) {
    return markup.replace(markupToken, (token) => {
      if (token.startsWith("<!--")) return token;
      if (token.startsWith("<")) {
        return token.replace(
          textAttribute,
          (_, opening, value, closing) => opening + translatedPart(value, messages, true) + closing,
        );
      }
      return translatedPart(token, messages, true);
    });
  }

  function create(messages, catalog) {
    const markupCache = new WeakMap();
    const textCache = new WeakMap();
    function text(source, ...values) {
      if (typeof source === "string") return messages && Object.hasOwn(messages, source) ? messages[source] : source;
      if (!messages) return String.raw({ raw: source }, ...values);
      if (!textCache.has(source)) textCache.set(source, translatedPart(withPlaceholders(source), messages, false));
      return fill(textCache.get(source), values);
    }
    function html(parts, ...values) {
      if (!messages) return String.raw({ raw: parts }, ...values);
      if (!markupCache.has(parts)) markupCache.set(parts, translateMarkup(withPlaceholders(parts), messages));
      return fill(markupCache.get(parts), values);
    }
    function localize(value) {
      if (!catalog) return value;
      if (typeof value === "string") return Object.hasOwn(catalog, value) ? catalog[value] : value;
      if (Array.isArray(value)) return value.map(localize);
      if (value && typeof value === "object") {
        return Object.fromEntries(
          Object.entries(value).map(([key, entry]) => [key, stableFields.has(key) ? entry : localize(entry)]),
        );
      }
      return value;
    }
    return { text, html, localize };
  }

  function contentStrings(value) {
    const fields = new Set();
    function collect(entry) {
      if (typeof entry === "string" && vietnamese.test(entry)) fields.add(entry);
      if (entry && typeof entry === "object") {
        for (const [key, child] of Object.entries(entry)) {
          if (!stableFields.has(key)) collect(child);
        }
      }
    }
    collect(value);
    return [...fields];
  }

  return { create, translateMarkup, contentStrings };
})();
