"""P36. Evaluate three price baselines on synthetic diamonds."""

from collections import defaultdict
from dataclasses import dataclass
from statistics import mean, median


@dataclass(frozen=True)
class Diamond:
    carat: float
    cut: str | None
    price: int


TRAIN = (
    Diamond(0.5, "Good", 500),
    Diamond(1.0, "Good", 1000),
    Diamond(1.5, "Good", 1500),
    Diamond(0.5, "Ideal", 750),
    Diamond(1.0, "Ideal", 1500),
    Diamond(1.5, "Ideal", 2250),
)
TEST = (
    Diamond(0.8, "Good", 810),
    Diamond(1.2, "Ideal", 1760),
    Diamond(0.9, "Good", 880),
    Diamond(1.4, "Ideal", 2120),
    Diamond(0.9, "Fair", 780),
    Diamond(1.1, "Fair", 1000),
    Diamond(1.0, None, 1300),
)


def fit(training):
    ratios_by_cut = defaultdict(list)
    for row in training:
        if row.cut is not None:
            ratios_by_cut[row.cut].append(row.price / row.carat)
    overall_price = median(row.price for row in training)
    overall_ratio = median(row.price / row.carat for row in training)
    cut_ratios = {cut: median(ratios) for cut, ratios in ratios_by_cut.items()}
    return overall_price, overall_ratio, cut_ratios


def predict(carat, cut, fitted):
    overall_price, overall_ratio, cut_ratios = fitted
    return overall_price, carat * overall_ratio, carat * cut_ratios.get(cut, overall_ratio)


def cut_group(cut, known_cuts):
    if cut is None:
        return "Missing cut"
    if cut in known_cuts:
        return "Seen cut"
    return "Unseen cut"


def report(label, errors):
    # Each row contains the absolute errors of all three baselines.
    maes = tuple(mean(column) for column in zip(*errors))
    print(f"{label:12s} {len(errors):4d}" + "".join(f" {mae:11.1f}" for mae in maes))


def main():
    fitted = fit(TRAIN)
    _, overall_ratio, cut_ratios = fitted
    by_group = defaultdict(list)
    all_errors = []
    for row in TEST:
        predictions = predict(row.carat, row.cut, fitted)
        errors = tuple(abs(prediction - row.price) for prediction in predictions)
        by_group[cut_group(row.cut, cut_ratios)].append(errors)
        all_errors.append(errors)

    print(f"Seen cuts: {', '.join(sorted(cut_ratios))}. Fallback price per carat: {overall_ratio:.1f}.")
    print("Test MAE in synthetic price units")
    print(f"{'Group':12s} {'n':>4s} {'Median':>11s} {'By carat':>11s} {'Carat + cut':>11s}")
    report("All test", all_errors)
    for group, errors in by_group.items():
        report(group, errors)


if __name__ == "__main__":
    main()
