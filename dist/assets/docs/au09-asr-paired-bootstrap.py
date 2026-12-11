"""AU09. Resample paired ASR edit counts by session on a synthetic benchmark."""

from random import Random
from statistics import quantiles


# Each clip has (reference tokens, baseline word edits, candidate word edits).
# Clips in one session share recording conditions and tend to change together.
SESSIONS = (
    ((35, 10, 5), (40, 12, 7), (30, 9, 4)),
    ((40, 10, 7), (35, 11, 7), (35, 9, 5)),
    ((20, 5, 9), (25, 6, 10)),
    ((55, 11, 11), (60, 12, 12)),
    ((15, 4, 6), (16, 5, 7), (20, 4, 5)),
    ((80, 18, 14),),
)
REPLICATES = 4000
SEED = 42


def totals(rows):
    reference = baseline = candidate = 0
    for tokens, baseline_edits, candidate_edits in rows:
        reference += tokens
        baseline += baseline_edits
        candidate += candidate_edits
    return reference, baseline, candidate


def paired_difference(rows):
    tokens, baseline, candidate = totals(rows)
    if tokens == 0:
        raise ValueError("The sample needs reference tokens to compute WER.")
    return (candidate - baseline) / tokens


def interval(resampling_units):
    rng = Random(SEED)
    draws = [paired_difference(rng.choices(resampling_units, k=len(resampling_units)))
             for _ in range(REPLICATES)]
    cuts = quantiles(draws, n=40, method="inclusive")
    return cuts[0], cuts[-1]


def main():
    clips = tuple(clip for session in SESSIONS for clip in session)
    session_totals = [totals(session) for session in SESSIONS]
    tokens, baseline, candidate = totals(clips)
    print(f"References: {tokens} tokens in {len(clips)} clips across {len(SESSIONS)} sessions.")
    print(f"Baseline WER={baseline}/{tokens}={baseline / tokens:.2%}")
    print(f"Candidate WER={candidate}/{tokens}={candidate / tokens:.2%}")
    print(f"Candidate minus baseline: {100 * paired_difference(clips):+.2f} pp")
    for name, units in (("Clip-level comparison", clips), ("Session-level bootstrap", session_totals)):
        low, high = interval(units)
        print(f"{name}: 95% percentile interval [{100 * low:+.2f}, {100 * high:+.2f}] pp")
    print(f"Illustration only. {REPLICATES} resamples with seed {SEED} from six synthetic sessions.")


if __name__ == "__main__":
    main()
