"""P01. Choose a churn alert threshold on development scores, then freeze it."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Customer:
    id: str
    cohort: str
    score: int  # Fixed risk score on a 0–100 scale.
    churned: bool


DEVELOPMENT = [
    Customer("D01", "established", 94, True),
    Customer("D02", "new", 90, True),
    Customer("D03", "new", 82, False),
    Customer("D04", "established", 82, True),
    Customer("D05", "established", 75, False),
    Customer("D06", "new", 69, True),
    Customer("D07", "established", 55, False),
    Customer("D08", "new", 42, False),
]
TEST = [
    Customer("T01", "established", 99, True),
    Customer("T02", "new", 97, False),
    Customer("T03", "established", 95, True),
    Customer("T04", "new", 92, True),
    Customer("T05", "established", 90, False),
    Customer("T06", "new", 79, True),
    Customer("T07", "new", 67, False),
    Customer("T08", "established", 53, False),
    Customer("T09", "new", 25, False),
    Customer("T10", "established", 14, False),
]
CAPACITY = 3


def threshold_alerts(customers, threshold):
    return {customer.id for customer in customers if customer.score >= threshold}


def choose_threshold(customers, capacity):
    positives = {customer.id for customer in customers if customer.churned}
    # Include a threshold above 100 so zero alerts is a feasible choice.
    candidates = []
    for threshold in {101, *(customer.score for customer in customers)}:
        alerts = threshold_alerts(customers, threshold)
        if len(alerts) <= capacity:
            # Maximize true positives, then prefer fewer alerts.
            candidates.append((len(alerts & positives), -len(alerts), threshold))
    return max(candidates)[2]


def format_rate(numerator, denominator):
    if not denominator:
        return "n/a (0 eligible)"
    return f"{numerator / denominator:.1%} ({numerator}/{denominator})"


def report(name, customers, alerts):
    print(name)
    for label in ("all", "new", "established"):
        rows = [c for c in customers if label == "all" or c.cohort == label]
        selected = [c for c in rows if c.id in alerts]
        positives = sum(c.churned for c in rows)
        true_positives = sum(c.churned for c in selected)
        precision = format_rate(true_positives, len(selected))
        recall = format_rate(true_positives, positives)
        print(f"  {label:11} alerts={len(selected):2} precision={precision} recall={recall}")


def main():
    threshold = choose_threshold(DEVELOPMENT, CAPACITY)
    print(f"Development threshold: {threshold} | alert capacity: {CAPACITY}")
    report("Development, selected threshold", DEVELOPMENT, threshold_alerts(DEVELOPMENT, threshold))

    available_alerts = threshold_alerts(TEST, threshold)
    print(f"Test alerts above capacity: {max(0, len(available_alerts) - CAPACITY)}")
    report("Test, frozen threshold", TEST, available_alerts)
    report("Test, reference threshold of 50", TEST, threshold_alerts(TEST, 50))

    # A predeclared capacity policy ranks current scores without reading outcomes.
    top = sorted(TEST, key=lambda customer: (-customer.score, customer.id))[:CAPACITY]
    report(f"Test, top {CAPACITY} by score", TEST, {customer.id for customer in top})


if __name__ == "__main__":
    main()
