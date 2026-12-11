"""P32. Compare recommendation evaluations on a synthetic timeline."""

from collections import Counter
from math import log2


CUTOFF = 10
K = 2
AVAILABLE_DAY = {"A": 1, "B": 1, "C": 10, "D": 12}

# Background interactions take the form (day, user, movie).
EVENTS = (
    (2, "u1", "A"), (3, "u2", "A"), (4, "u3", "A"),
    (5, "u1", "B"), (6, "u2", "B"),
    (10, "u4", "C"), (11, "u5", "C"), (12, "u6", "C"), (13, "u7", "C"), (14, "u8", "C"),
    (11, "u4", "B"), (12, "u5", "B"),
    (12, "u1", "D"), (12, "u2", "D"), (13, "u3", "D"), (13, "u4", "D"),
    (14, "u5", "D"), (14, "u6", "D"),
)

# All three queries are issued at CUTOFF, with one future target per user.
# These targets are held out from popularity counts in all three configurations.
TEST = ((11, "test1", "B"), (12, "test2", "C"), (13, "test3", "D"))


def top_movies(catalog, events):
    counts = Counter(movie for _, _, movie in events)
    return sorted(catalog, key=lambda movie: (-counts[movie], movie))[:K]


def metrics(targets, ranked):
    if not targets:
        return f"Recall@{K}=n/a, nDCG@{K}=n/a (no targets)"
    ranks = {movie: rank for rank, movie in enumerate(ranked, start=1)}
    hits = sum(movie in ranks for movie in targets)
    # With one relevant item per query, the ideal DCG is 1.
    ndcg = sum(1 / log2(1 + ranks[movie]) for movie in targets if movie in ranks)
    return f"Recall@{K}={hits}/{len(targets)}, nDCG@{K}={ndcg / len(targets):.3f}"


def evaluate(label, ranked, available):
    targets = [movie for _, _, movie in TEST]
    reachable = [movie for movie in targets if movie in available]
    invalid_hits = sum(movie in ranked and movie not in available for movie in targets)
    print(f"{label}: {', '.join(ranked)}")
    print(f"  Reachable targets: {metrics(reachable, ranked)}")
    print(f"  All targets:       {metrics(targets, ranked)}")
    print(f"  Hits on unavailable targets: {invalid_hits}")


def main():
    available = {movie for movie, day in AVAILABLE_DAY.items() if day <= CUTOFF}
    history = [event for event in EVENTS if event[0] < CUTOFF]
    reachable_count = sum(movie in available for _, _, movie in TEST)
    print(f"Prediction on day {CUTOFF}. Catalog: {', '.join(sorted(available))}.")
    print(f"Targets available at prediction: {reachable_count}/{len(TEST)}")
    evaluate("Frozen history and catalog", top_movies(available, history), available)
    evaluate("Future interactions leak", top_movies(available, EVENTS), available)
    evaluate("Future interactions and catalog leak", top_movies(AVAILABLE_DAY, EVENTS), available)


if __name__ == "__main__":
    main()
