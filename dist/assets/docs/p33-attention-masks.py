"""P33. Inspect scaled dot-product attention with tiny, deterministic arrays."""

from math import exp, fsum, sqrt


QUERIES = ((0.0, 1.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0))
KEYS = ((1.0, 1.0), (1.0, 0.0), (0.0, 1.0), (1.0, 1.0))
VALUES = (100.0, 10.0, 20.0, 40.0)
VALID = (False, True, True, True)  # Position zero is left padding.


def masked_softmax(scores, keep):
    visible = [score for score, allowed in zip(scores, keep, strict=True) if allowed]
    if not visible:
        # Zero is this reference implementation's convention for a fully blocked row.
        return [0.0] * len(scores)
    largest = max(visible)
    weights = [exp(score - largest) if allowed else 0.0
               for score, allowed in zip(scores, keep, strict=True)]
    total = fsum(weights)
    return [weight / total for weight in weights]


def attend(query, keep):
    scale = sqrt(len(query))
    scores = [fsum(q * k for q, k in zip(query, key, strict=True)) / scale for key in KEYS]
    weights = masked_softmax(scores, keep)
    output = fsum(weight * value for weight, value in zip(weights, VALUES, strict=True))
    return weights, output


def report(label, masks):
    print(label)
    for index, (query, keep) in enumerate(zip(QUERIES, masks, strict=True)):
        weights, output = attend(query, keep)
        print(f"  q={index} keep={tuple(int(flag) for flag in keep)} "
              f"weights={tuple(round(weight, 3) for weight in weights)} output={output:.3f}")


def main():
    causal_keep = [
        tuple(query_valid and key_valid and key <= query
              for key, key_valid in enumerate(VALID))
        for query, query_valid in enumerate(VALID)
    ]
    padding_keep = [
        tuple(query_valid and key_valid for key_valid in VALID)
        for query_valid in VALID
    ]
    # A True-means-block mask must be inverted before passing it to a True-means-keep API.
    reversed_keep = [tuple(not allowed for allowed in row) for row in causal_keep]
    print("Mask convention here: 1 = keep. Query and key positions start at zero.")
    report("Causal and padding mask", causal_keep)
    report("Padding mask only", padding_keep)
    report("Inverted mask used by mistake", reversed_keep)


if __name__ == "__main__":
    main()
