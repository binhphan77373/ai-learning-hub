"""Run with python3 gradient-descent.py 0.15 0.5 1 1.1 to compare learning rates."""

import argparse
import csv
import math
import sys


def descent(rate, steps=8, start=4.0):
    """Yield (step, weight, loss) for L(w) = w ** 2, including the starting point."""
    weight = start
    for step in range(steps + 1):
        yield step, weight, weight ** 2
        weight -= rate * (2 * weight)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rates", nargs="*", type=float, default=[0.15, 0.5, 1.0, 1.1])
    args = parser.parse_args()
    if not all(math.isfinite(rate) and 0 <= rate <= 1.1 for rate in args.rates):
        parser.error("Choose learning rates between 0 and 1.1.")
    rows = csv.writer(sys.stdout)
    rows.writerow(["rate", "step", "weight", "loss"])
    for rate in args.rates:
        for step, weight, loss in descent(rate):
            rows.writerow([rate, step, weight, loss])
