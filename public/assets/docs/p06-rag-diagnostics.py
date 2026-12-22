"""P06. Diagnose missing evidence and incomplete context use on fixed cases."""

from dataclasses import dataclass


# The fields are annotated from the accompanying mock policy excerpts.
PASSAGES = {
    "S1": ("Có thể gia hạn sách thêm 14 ngày.", {"renewal": "14 ngày"}),
    "S2": ("Lệ phí cấp lại thẻ là 20.000 đồng.", {"replacement": "20.000 đồng"}),
    "S3": ("Cơ sở phụ phát sách đặt trước theo lịch B.", {"annex_schedule": "Lịch B"}),
    "S4": ("Lịch B phát sách vào thứ Sáu lúc 17:00.", {"schedule_b_time": "Thứ Sáu lúc 17:00"}),
    "S5": ("Giờ mở cửa ngày thường bắt đầu từ 08:00.", {"opening_time": "08:00"}),
}


@dataclass(frozen=True)
class Case:
    question: str
    fields: tuple[str, ...]
    retrieved: tuple[str, ...]
    evidence: tuple[str, ...]
    expected_answer: str | None


CASES = [
    Case("Gia hạn sách được thêm bao lâu?", ("renewal",), ("S1", "S5"), ("S1",), "14 ngày"),
    Case("Cấp lại thẻ mất bao nhiêu tiền?", ("replacement",), ("S5", "S1"), ("S2",), "20.000 đồng"),
    Case(
        "Cơ sở phụ nhận sách đặt trước theo lịch nào và vào lúc nào?",
        ("annex_schedule", "schedule_b_time"),
        ("S3", "S4"),
        ("S3", "S4"),
        "Lịch B, Thứ Sáu lúc 17:00",
    ),
    Case("Thư viện có mở dịp Tết không?", ("holiday_hours",), ("S5", "S3"), (), None),
]


def answer_from_context(fields, context):
    available = {}
    for source_id in context:
        _, facts = PASSAGES[source_id]
        for field, value in facts.items():
            available.setdefault(field, (value, source_id))
    if any(field not in available for field in fields):
        return None, ()
    values = [available[field][0] for field in fields]
    citations = tuple(dict.fromkeys(available[field][1] for field in fields))
    return ", ".join(values), citations


def describe_reply(answer, citations):
    return f"{answer or '(abstain)'} | citations: {', '.join(citations) or '(none)'}"


def main():
    for index, case in enumerate(CASES, start=1):
        # The first-passage reader deliberately ignores later retrieved passages.
        answer, citations = answer_from_context(case.fields, case.retrieved[:1])
        full_answer, full_citations = answer_from_context(case.fields, case.retrieved)
        reference_answer, reference_citations = answer_from_context(case.fields, case.evidence)
        if reference_answer != case.expected_answer or set(reference_citations) != set(case.evidence):
            raise AssertionError(f"The reference evidence for Q{index:02} is inconsistent.")

        if case.expected_answer is None:
            finding = "correct abstention" if answer is None else "unsupported answer"
        elif not set(case.evidence).issubset(case.retrieved):
            finding = "retrieval missed required evidence"
        elif answer != reference_answer or set(citations) != set(case.evidence):
            finding = "reader failed with evidence available"
        else:
            finding = "correct answer and evidence"

        print(f"Q{index:02} {case.question}")
        print(f"  Retrieved: {', '.join(case.retrieved)}")
        for source_id in case.retrieved:
            print(f"    {source_id}: {PASSAGES[source_id][0]}")
        print(f"  First passage: {describe_reply(answer, citations)}")
        print(f"  All retrieved passages: {describe_reply(full_answer, full_citations)}")
        print(f"  Labeled evidence: {', '.join(case.evidence) or '(none)'}")
        print(f"  Answer from labeled evidence: {describe_reply(reference_answer, reference_citations)}")
        print(f"  Finding: {finding}\n")


if __name__ == "__main__":
    main()
