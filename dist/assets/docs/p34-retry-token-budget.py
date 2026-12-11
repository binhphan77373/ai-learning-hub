"""P34. Compare retry policies on prerecorded answers under a hard token budget."""

from dataclasses import dataclass


CALL_RESERVATION = 70  # Maximum input plus output tokens per simulated call.


@dataclass(frozen=True)
class Attempt:
    total: int | None
    parts: tuple[int, ...]
    tokens: int


@dataclass(frozen=True)
class Case:
    label: str
    expected_total: int
    attempts: tuple[Attempt, ...]


CASES = (
    Case("Correct first answer", 30, (Attempt(30, (10, 20), 44),)),
    Case("Missing total", 17, (Attempt(None, (), 32), Attempt(17, (8, 9), 56))),
    Case("Incorrect sum", 24, (Attempt(22, (10, 14), 48), Attempt(24, (10, 14), 57))),
    Case("Consistent but incorrect parts", 21, (Attempt(20, (9, 11), 41),)),
    Case("Correct total, inconsistent parts", 29,
         (Attempt(29, (12, 16), 46), Attempt(28, (12, 16), 54))),
)


def evaluate_attempts(attempts, *, budget, check_parts):
    """Select an answer using its fields and cost, without the test answer key."""
    calls = tokens = 0
    for attempt in attempts:
        if tokens + CALL_RESERVATION > budget:
            break
        if not 0 < attempt.tokens <= CALL_RESERVATION:
            raise ValueError("The recorded cost must be positive and within the reserved call limit.")
        calls += 1
        tokens += attempt.tokens
        has_total = attempt.total is not None
        consistent = bool(attempt.parts) and sum(attempt.parts) == attempt.total
        if has_total and (not check_parts or consistent):
            return attempt.total, calls, tokens
    return None, calls, tokens


def report(label, *, budget, check_parts):
    correct = calls_total = tokens_total = abstained = 0
    print(f"{label} | cap={budget} tokens per question")
    for case in CASES:
        answer, calls, tokens = evaluate_attempts(case.attempts, budget=budget, check_parts=check_parts)
        match = answer == case.expected_total
        correct += match
        abstained += answer is None
        calls_total += calls
        tokens_total += tokens
        print(f"  {case.label}: selected={answer}, expected={case.expected_total}, "
              f"calls={calls}, tokens={tokens}")
    print(f"  Exact totals: {correct}/{len(CASES)} | abstained={abstained} | "
          f"total calls={calls_total}, total tokens={tokens_total}")


def main():
    report("One call", budget=CALL_RESERVATION, check_parts=False)
    report("Retry if total is missing", budget=2 * CALL_RESERVATION, check_parts=False)
    report("Retry if total is missing or parts disagree", budget=2 * CALL_RESERVATION, check_parts=True)


if __name__ == "__main__":
    main()
