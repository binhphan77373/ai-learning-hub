"""P41. Domain-incremental learning with a validation gate (Python 3.10+).

Tune: python3 p41-continual-learning.py --seed 42 --threshold 10 --validation-only
Test: python3 p41-continual-learning.py --seed 42 --threshold 10
Check: python3 -B -m doctest p41-continual-learning.py

This CPU exercise trains a binary logistic classifier on synthetic data.
It illustrates the replay decision in AI VIET NAM's Continual Learning
reading (2026, pp. 43–46). It does not reproduce the TRACE experiment.
"""
import argparse
import math
import random

DOMAINS = (1.5, -1.5, 0.8, -1.8)
BUFFER_SIZE = 60  # training examples retained per past domain
STEPS = 30
MAX_ROUNDS = 3


def dataset(seed):
    """The first feature is stable. The second changes correlation with y."""
    rng = random.Random(seed)

    def split(size, correlation):
        rows = []
        for i in range(size):
            y = i % 2
            sign = 2 * y - 1
            rows.append((rng.gauss(sign, 1.1), rng.gauss(sign * correlation, 1), y))
        rng.shuffle(rows)
        return rows

    return [(split(240, c), split(100, c), split(200, c)) for c in DOMAINS]


def update(weights, batch):
    """One gradient step on mean binary cross-entropy."""
    a, b = weights
    da = db = 0.0
    for x, z, y in batch:
        prediction = 1 / (1 + math.exp(-(a * x + b * z)))
        da += (prediction - y) * x
        db += (prediction - y) * z
    return a - 0.2 * da / len(batch), b - 0.2 * db / len(batch)


def accuracy(weights, rows):
    a, b = weights
    correct = sum((a * x + b * z >= 0) == y for x, z, y in rows)
    return 100 * correct / len(rows)


def failed_tasks(reference, current, threshold):
    """A drop equal to the threshold does not trigger replay.

    >>> failed_tasks([85, 80, 90], [65, 70, 74], 10)
    [0, 2]
    """
    return [i for i, (start, now) in enumerate(zip(reference, current, strict=True))
            if start - now > threshold]


def fit(domains, seed, threshold, *, gate=False, extra_rounds=None):
    """Use training and validation only. The matched control gets the same
    number of extra batches as replay, but trains solely on the current task.

    >>> data = dataset(42)
    >>> sequential = fit(data, 42, 100)
    >>> fit(data, 42, 100, gate=True) == sequential
    True
    >>> fit(data, 42, 100, extra_rounds=sequential[1]) == sequential
    True
    """
    weights = (0.0, 0.0)
    references, buffers, checkpoints, rounds = [], [], [], []
    for t, (train, valid, _) in enumerate(domains):
        rng = random.Random(seed * 10 + t)
        for start in range(0, len(train), 8):
            weights = update(weights, train[start:start + 8])

        count = 0
        # Check again after the last permitted round so the log shows any remaining drop.
        while True:
            if gate:
                scores = [accuracy(weights, domains[i][1]) for i in range(t)]
                failed = failed_tasks(references, scores, threshold)
                if not failed or count == MAX_ROUNDS:
                    if count:
                        status = "within threshold"
                        if failed:
                            status = f"limit reached, still below target: {[i + 1 for i in failed]}"
                        print(f"  T{t + 1} validation {scores} -> {status}")
                    break
                print(f"  T{t + 1} reference {references}, validation {scores}"
                      f" -> replay {[i + 1 for i in failed]}")
            elif not extra_rounds or count >= extra_rounds[t]:
                break
            for _ in range(STEPS):
                # Six old and two current samples per replay batch, with replacement.
                batch = rng.choices(train, k=2 if gate else 8)
                if gate:
                    batch.extend(rng.choice(buffers[failed[i % len(failed)]]) for i in range(6))
                weights = update(weights, batch)
            count += 1
        if gate and t + 1 < len(domains):
            references.append(accuracy(weights, valid))
            buffers.append(rng.sample(train, BUFFER_SIZE))
        checkpoints.append(weights)
        rounds.append(count)
    return checkpoints, rounds


def metrics(matrix):
    """AA in percent, FM (best score including final minus final) and
    BWT (final minus first) in percentage points. Exclude the newest task
    from both FM and BWT. Each row contains all tasks seen so far.

    >>> metrics([[80], [90, 70], [85, 65, 90]])
    (80.0, 5.0, 0.0)
    """
    final = matrix[-1]
    old = len(final) - 1
    peak = [max(row[i] for row in matrix[i:]) for i in range(old)]
    fm = sum(peak[i] - final[i] for i in range(old)) / old
    bwt = sum(final[i] - matrix[i][i] for i in range(old)) / old
    return sum(final) / len(final), fm, bwt


def report(label, evaluation_sets, run):
    checkpoints, rounds = run
    print(f"\n{label} | extra steps: {sum(rounds) * STEPS}")
    matrix = []
    for t, weights in enumerate(checkpoints):
        row = [accuracy(weights, rows) for rows in evaluation_sets[:t + 1]]
        matrix.append(row)
        print(f"T{t + 1}", *(f"{score:5.1f}" for score in row))
    aa, fm, bwt = metrics(matrix)
    print(f"AA={aa:.2f}%  FM={fm:.2f} pp  BWT={bwt:+.2f} pp")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--threshold", type=int, default=10, help="drop in percentage points")
    parser.add_argument("--validation-only", action="store_true",
                        help="compare thresholds on validation data without scoring test examples")
    args = parser.parse_args()
    if not 0 <= args.threshold <= 100:
        parser.error("threshold must be between 0 and 100")
    data = dataset(args.seed)
    print(f"seed={args.seed}  threshold={args.threshold} pp")
    params = (data, args.seed, args.threshold)
    baseline = fit(*params)
    replay = fit(*params, gate=True)
    matched = fit(*params, extra_rounds=replay[1])
    if args.validation_only:
        print("\nValidation scores for threshold selection")
        evaluation_sets = [valid for _, valid, _ in data]
    else:
        print("\nHeld-out test scores")
        evaluation_sets = [test for _, _, test in data]
    for label, run in [("Sequential", baseline), ("Extra current only", matched), ("Gated replay", replay)]:
        report(label, evaluation_sets, run)
