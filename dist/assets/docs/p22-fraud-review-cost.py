"""P22. Select a fraud-review threshold by cost on synthetic transactions."""

from dataclasses import dataclass


REVIEW_COST = 20


@dataclass(frozen=True)
class Transaction:
    score: int  # Ranking score on a scale from 0 to 100.
    missed_loss: int  # Potential loss if fraud goes unreviewed. Zero for a legitimate case.


DEVELOPMENT = (
    Transaction(99, 120), Transaction(90, 0), Transaction(75, 90), Transaction(60, 0),
    Transaction(57, 0), Transaction(35, 160), Transaction(25, 0), Transaction(10, 15),
)
HOLDOUT = {
    "Month 1": (
        Transaction(95, 110), Transaction(62, 0), Transaction(47, 170),
        Transaction(34, 0), Transaction(22, 25), Transaction(5, 0),
    ),
    "Month 2": (
        Transaction(92, 120), Transaction(72, 0), Transaction(53, 0), Transaction(42, 0),
        Transaction(35, 70), Transaction(28, 0), Transaction(12, 40),
    ),
}


@dataclass(frozen=True)
class Result:
    reviews: int
    fraud_caught: int
    missed_loss: int

    @property
    def cost(self):
        return self.reviews * REVIEW_COST + self.missed_loss


def assess(transactions, threshold):
    reviews = fraud_caught = missed_loss = 0
    for entry in transactions:
        if entry.score >= threshold:
            reviews += 1
            fraud_caught += entry.missed_loss > 0
        else:
            missed_loss += entry.missed_loss
    return Result(reviews, fraud_caught, missed_loss)


def select_threshold(transactions):
    # Candidate 101 represents reviewing none. Prefer fewer reviews when costs tie.
    candidates = {101, *(entry.score for entry in transactions)}
    return min(candidates, key=lambda threshold: (assess(transactions, threshold).cost, -threshold))


def report(label, transactions, selected):
    print(label)
    for threshold in (50, selected):
        result = assess(transactions, threshold)
        print(f"  Threshold={threshold:3} reviews={result.reviews}/{len(transactions)} "
              f"caught={result.fraud_caught} review cost={result.reviews * REVIEW_COST} "
              f"missed loss={result.missed_loss} total={result.cost}")


def main():
    selected = select_threshold(DEVELOPMENT)
    print(f"Review cost={REVIEW_COST}. Each review is assumed to prevent the full loss.")
    print(f"Threshold selected on development: {selected}")
    report("Development", DEVELOPMENT, selected)
    for month, transactions in HOLDOUT.items():
        report(month, transactions, selected)


if __name__ == "__main__":
    main()
