"""P35. Review multiple-choice items against synthetic notes and human labels."""

from dataclasses import dataclass
from unicodedata import normalize


SOURCES = {
    "S1": "Thẻ thư viện được cấp lại với phí 20.000 đồng.",
    "S2": "Phòng đọc mở lúc 08:00. Quầy mượn sách mở lúc 09:00.",
}


@dataclass(frozen=True)
class Item:
    title: str
    question: str
    options: tuple[str, ...]
    key: int  # Zero-based index.
    source: str
    quote: str
    fact: str  # Human-assigned concept ID. The exercise keeps one item per fact.
    supported_options: tuple[int, ...]  # Human judgments for the quote and question.


ITEMS = (
    Item("Grounded", "Cấp lại thẻ mất bao nhiêu tiền?",
         ("10.000 đồng", "20.000 đồng", "25.000 đồng", "Miễn phí"), 1,
         "S1", "phí 20.000 đồng", "replacement-fee", (1,)),
    Item("Paraphrased duplicate", "Phí làm lại thẻ là bao nhiêu?",
         ("Miễn phí", "10.000 đồng", "20.000 đồng", "25.000 đồng"), 2,
         "S1", "phí 20.000 đồng", "replacement-fee", (2,)),
    Item("Two supported choices", "Một bộ phận thư viện mở lúc mấy giờ?",
         ("08:00", "09:00", "10:00", "11:00"), 0,
         "S2", SOURCES["S2"], "opening-hours", (0, 1)),
    Item("Mismatch between source and quote", "Quầy mượn sách mở lúc mấy giờ?",
         ("08:00", "09:00", "10:00", "11:00"), 1,
         "S1", "Quầy mượn sách mở lúc 09:00.", "desk-hours", ()),
    Item("Wrong answer key", "Quầy mượn sách mở lúc mấy giờ?",
         ("08:00", "09:00", "10:00", "11:00"), 0,
         "S2", "Quầy mượn sách mở lúc 09:00.", "desk-hours", (1,)),
    Item("Repeated choice", "Quầy mượn sách mở lúc mấy giờ?",
         ("08:00", "09:00", " 09:00 ", "11:00"), 1,
         "S2", "Quầy mượn sách mở lúc 09:00.", "desk-hours", (1, 2)),
    Item("Grounded desk hours", "Quầy mượn sách mở lúc mấy giờ?",
         ("08:00", "09:00", "10:00", "11:00"), 1,
         "S2", "Quầy mượn sách mở lúc 09:00.", "desk-hours", (1,)),
)


def check(item, seen_facts):
    choices = [" ".join(normalize("NFC", option.casefold()).split()) for option in item.options]
    if not (item.question.strip() and len(choices) == 4 and all(choices)
            and len(set(choices)) == 4 and type(item.key) is int and 0 <= item.key < 4):
        return "invalid structure"
    passage = SOURCES.get(item.source)
    if passage is None or not item.quote.strip() or item.quote not in passage:
        return "quote missing from cited passage"
    if len(item.supported_options) > 1:
        return "ambiguous choices"
    if item.supported_options != (item.key,):
        return "unsupported key"
    if item.fact in seen_facts:
        return "duplicate fact"
    seen_facts.add(item.fact)
    return "accepted"


def main():
    seen_facts = set()
    accepted = 0
    for item in ITEMS:
        result = check(item, seen_facts)
        accepted += result == "accepted"
        print(f"{item.title}: {result}")
    print(f"Accepted distinct items: {accepted}/{len(ITEMS)}")


if __name__ == "__main__":
    main()
