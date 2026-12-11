"""P28. Compare localization baselines in a simulated one-dimensional corridor."""

from dataclasses import dataclass
from itertools import accumulate
from math import sqrt
from random import Random
from statistics import mean


SEED = 28
STEPS = 36
OUTAGE = range(13, 24)
OUTLIER_STEP = 27
ODOMETRY_STD = 0.20
FIX_STD = 0.45
Q = ODOMETRY_STD ** 2
R = FIX_STD ** 2
NIS_LIMIT = 6.635  # Approximate 99th percentile of chi-square with one degree of freedom.


@dataclass(frozen=True)
class Sample:
    step: int
    truth: float
    odometry: float
    fix: float | None


def simulate():
    rng = Random(SEED)
    samples = []
    for step in range(1, STEPS + 1):
        truth = float(step)  # One metre per step.
        odometry = 1.0 + rng.gauss(0.0, ODOMETRY_STD)
        position_reading = truth + rng.gauss(0.0, FIX_STD)
        fix = None
        if step % 3 == 0 and step not in OUTAGE:
            fix = position_reading
            if step == OUTLIER_STEP:
                fix += 8.0
        samples.append(Sample(step, truth, odometry, fix))
    return samples


def kalman(samples, *, nis_limit):
    position = 0.0
    variance = 0.0  # The simulated starting position is known.
    estimates = []
    decisions = {}
    for sample in samples:
        position += sample.odometry
        variance += Q
        if sample.fix is not None:
            innovation = sample.fix - position
            innovation_variance = variance + R
            nis = innovation ** 2 / innovation_variance
            accepted = nis_limit is None or nis <= nis_limit
            decisions[sample.step] = nis, accepted
            if accepted:
                gain = variance / innovation_variance
                position += gain * innovation
                variance *= 1.0 - gain
        estimates.append(position)
    return estimates, decisions


def report(label, estimates, samples):
    squared_errors = [(position - sample.truth) ** 2
                      for position, sample in zip(estimates, samples, strict=True)]
    outage_errors = [squared_errors[step - 1] for step in OUTAGE]
    print(f"{label:24s} {sqrt(mean(squared_errors)):9.3f} m {sqrt(mean(outage_errors)):10.3f} m")


def main():
    samples = simulate()
    odometry_only = list(accumulate(sample.odometry for sample in samples))
    all_fixes, all_decisions = kalman(samples, nis_limit=None)
    gated, gated_decisions = kalman(samples, nis_limit=NIS_LIMIT)
    print(f"Seed {SEED}. No position fixes on steps {OUTAGE.start}–{OUTAGE.stop - 1}.")
    print(f"Injected an 8 m outlier at step {OUTLIER_STEP}.")
    print(f"{'Estimator':24s} {'All RMSE':>11s} {'Outage RMSE':>12s}")
    report("Odometry only", odometry_only, samples)
    report("Kalman, all fixes", all_fixes, samples)
    report("Kalman, NIS gate", gated, samples)
    for label, decisions in (("All fixes", all_decisions), ("NIS gate", gated_decisions)):
        nis, accepted = decisions[OUTLIER_STEP]
        print(f"{label}: outlier NIS={nis:.2f}, {'accepted' if accepted else 'rejected'}")


if __name__ == "__main__":
    main()
