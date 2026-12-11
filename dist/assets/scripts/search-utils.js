function normalized(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
}

export function searchable(text) {
  return normalized(text).replace(/[^a-z0-9]+/g, " ");
}

export function searchTerms(query) {
  return query ? query.split(/\s+/) : [];
}

export function matches(terms, index) {
  return terms.every((term) =>
    /^[a-z]{1,3}$/.test(term)
      ? index.startsWith(term) || index.includes(` ${term}`)
      : index.includes(term),
  );
}

export function searchIndex(items, describe) {
  let index;
  return () => index ??= new Map(items.map((item) => [item.id, { text: searchable(describe(item)) }]));
}

// Thứ hạng kết quả: trùng mã, tên bắt đầu bằng từ khóa, khớp đầu một từ trong tên,
// khớp đầu một từ trong nội dung, cuối cùng là khớp chuỗi con với từ khóa dài hơn.
function relevance(key, word, item, entry) {
  const id = entry.id ??= normalized(item.id);
  if (key === id) return 0;
  const names = entry.names ??= [item.name, ...(item.aliases ?? [])].map(searchable);
  if (names.some((name) => name.startsWith(key))) return 1;
  if (names.some((name) => name.includes(word))) return 2;
  if (entry.text.startsWith(key) || entry.text.includes(word)) return 3;
  return 4;
}

export function rankMatches(items, index, key, limit = items.length) {
  const terms = searchTerms(key);
  const word = ` ${key}`;
  const ranks = [[], [], [], [], []];
  let total = 0;
  for (const item of items) {
    const entry = index.get(item.id);
    if (!matches(terms, entry.text)) continue;
    total++;
    const group = ranks[relevance(key, word, item, entry)];
    if (group.length < limit) group.push(item);
  }
  return { total, score: ranks.findIndex((group) => group.length), items: ranks.flat().slice(0, limit) };
}
