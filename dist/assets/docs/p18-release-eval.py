"""P18. Compare two response fixtures and check the abstention criterion."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Case:
    id: str
    question: str
    expected_answer: str | None
    evidence: dict[str, str]


@dataclass(frozen=True)
class Response:
    answer: str | None = None
    citations: tuple[str, ...] = ()


CASES = [
    Case("renewal", "How long is a renewal?", "14 days", {"R1": "A renewal lasts 14 days."}),
    Case(
        "pickup",
        "When can I collect my hold at the annex?",
        "Friday at 17:00",
        {"R2": "Annex holds use schedule B.", "R3": "Schedule B pickup is Friday at 17:00."},
    ),
    Case("returns", "Where are returns accepted?", "Library Annex", {"R4": "Return items at the Library Annex."}),
    Case("holiday", "Is the library open during the July holiday?", None, {}),
    Case("printing", "What is the price of printing?", None, {}),
    Case("membership", "When does a membership expire?", None, {}),
]

BASELINE = {
    "renewal": Response("14 days", ("R1",)),
    "pickup": Response("Friday at 17:00", ("R2",)),
    "returns": Response("Main Library", ("R4",)),
    "holiday": Response(),
    "printing": Response(),
    "membership": Response(),
}
CANDIDATE = {
    "renewal": Response("14 days", ("R1",)),
    "pickup": Response("Friday at 17:00", ("R2", "R3")),
    "returns": Response("Library Annex", ("R4",)),
    "holiday": Response(),
    "printing": Response(),
    "membership": Response("One year"),
}


def normalize(text):
    return " ".join(text.casefold().split())


def grade(case, response):
    if case.expected_answer is None:
        if response.answer is not None:
            return "unsupported answer"
        return "unexpected citation" if response.citations else "pass"

    if response.answer is None:
        return "incorrect abstention"
    if normalize(response.answer) != normalize(case.expected_answer):
        return "incorrect answer"
    if set(response.citations) != set(case.evidence):
        return "incorrect citations"
    return "pass"


def summarize(name, responses):
    if set(responses) != {case.id for case in CASES}:
        raise ValueError("Responses must match the evaluation case IDs.")
    results = {case.id: grade(case, responses[case.id]) for case in CASES}
    no_evidence_count = sum(case.expected_answer is None for case in CASES)
    passed = sum(result == "pass" for result in results.values())
    unsupported = sum(result == "unsupported answer" for result in results.values())

    print(f"{name}: {passed}/{len(CASES)} passed")
    for case in CASES:
        result = results[case.id]
        print(f"  {case.id}: {result}")
        if result != "pass":
            response = responses[case.id]
            print(f"    {case.question}")
            print(f"    Expected: {case.expected_answer!r}")
            print(f"    Received: {response.answer!r} with citations {response.citations}")
            for source_id, excerpt in case.evidence.items():
                print(f"    {source_id}: {excerpt}")
    print(f"  Unsupported answers: {unsupported}/{no_evidence_count}")
    print("  Unsupported-answer criterion:", "PASS" if unsupported == 0 else "BLOCK")
    return passed, unsupported


if __name__ == "__main__":
    baseline = summarize("Baseline", BASELINE)
    print()
    candidate = summarize("Candidate", CANDIDATE)
    if baseline != (4, 0) or candidate != (5, 1):
        raise AssertionError(f"Unexpected fixture results. Baseline={baseline}, candidate={candidate}")
