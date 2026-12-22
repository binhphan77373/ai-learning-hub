"""AU02. Check times and four-digit IDs in synthetic Vietnamese transcripts."""

from dataclasses import dataclass
import re
from unicodedata import normalize


DIGITS = {word: str(i) for i, word in enumerate(
    "không một hai ba bốn năm sáu bảy tám chín".split()
)}
DIGIT_WORD = "(?:" + "|".join(DIGITS) + ")"
CLOCK_PART = rf"(?:[0-9]{{1,2}}|{DIGIT_WORD})"
CLOCK = re.compile(rf"\blúc (?P<hour>{CLOCK_PART})(?::| giờ )(?P<minute>{CLOCK_PART})\b")
ORDER_ID = re.compile(rf"\bmã đơn (?P<code>[0-9]+|{DIGIT_WORD}(?: {DIGIT_WORD})*)\b")


@dataclass(frozen=True)
class Case:
    label: str
    reference: str
    predicted: str
    time: str | None = None  # Human-labeled expected field values.
    order_id: str | None = None


CASES = (
    Case("Equivalent formats", "Hẹn lúc chín giờ năm với mã đơn không một hai ba.",
         "Hẹn lúc 09:05 với mã đơn 0123.", "09:05", "0123"),
    Case("Wrong minute", "Hẹn lúc 09:05 với mã đơn 0123.", "Hẹn lúc 09:50 với mã đơn 0123.",
         "09:05", "0123"),
    Case("Lost leading zero", "Mã đơn 0123.", "Mã đơn 123.", order_id="0123"),
    Case("Omitted order code", "Hẹn lúc 09:05 với mã đơn 0123.", "Hẹn lúc 09:05.", "09:05", "0123"),
    Case("Inserted order code", "Hẹn lúc 09:05.", "Hẹn lúc 09:05 với mã đơn 0123.", "09:05"),
    Case("Conflicting times", "Hẹn lúc 09:05.", "Hẹn lúc 09:05 hoặc lúc 09:50.", "09:05"),
)


def canonical_time(hour, minute):
    hour = int(DIGITS.get(hour, hour))
    minute = int(DIGITS.get(minute, minute))
    if 0 <= hour < 24 and 0 <= minute < 60:
        return f"{hour:02d}:{minute:02d}"
    return None


def canonical_id(code):
    digits = "".join(DIGITS.get(part, part) for part in code.split())
    return digits if len(digits) == 4 else None


def extract(text):
    text = " ".join(normalize("NFC", text.casefold()).split())
    return (
        {canonical_time(hour, minute) for hour, minute in CLOCK.findall(text)},
        {canonical_id(code) for code in ORDER_ID.findall(text)},
    )


def grade(expected, values):
    if len(values) > 1:
        return "ambiguous"
    if not values:
        return "correctly absent" if expected is None else "missing"
    value = next(iter(values))
    if value is None:
        return "invalid"
    if expected is None:
        return "unexpected"
    return "correct" if value == expected else "incorrect"


def main():
    # This small grammar covers the fixture's labeled time and order-code phrases.
    print("Case | exact transcript | time value | order-ID value")
    for case in CASES:
        times, ids = extract(case.predicted)
        print(f"{case.label} | {case.predicted == case.reference} | "
              f"{grade(case.time, times)} | {grade(case.order_id, ids)}")


if __name__ == "__main__":
    main()
