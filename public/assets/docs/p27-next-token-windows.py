"""P27. Audit next-token labels and split overlap with synthetic token IDs."""

from dataclasses import dataclass


CONTEXT = 4
STRIDE = 1
DOCUMENTS = {
    "doc-a": (101, 17, 23, 17, 45, 27, 62, 33, 102),
    "doc-b": (101, 28, 17, 63, 40, 19, 44, 17, 102),
}


@dataclass(frozen=True)
class Window:
    document: str
    start: int
    inputs: tuple[int, ...]
    targets: tuple[int, ...]


def make_windows(documents):
    windows = []
    for document, tokens in documents.items():
        for start in range(0, len(tokens) - CONTEXT, STRIDE):
            stop = start + CONTEXT
            windows.append(Window(document, start, tokens[start:stop], tokens[start + 1:stop + 1]))
    return windows


def positions(windows, *, targets_only=False):
    # Distinguish a token's position in the corpus from its vocabulary ID.
    offset = 1 if targets_only else 0
    return {
        (window.document, index)
        for window in windows
        for index in range(window.start + offset, window.start + len(window.targets) + 1)
    }


def report(label, training, validation):
    training_positions = positions(training)
    validation_targets = positions(validation, targets_only=True)
    shared = training_positions & positions(validation)
    shared_targets = training_positions & validation_targets
    print(f"{label}: {len(training)} train windows, {len(validation)} validation windows")
    print(f"  Shared source positions: {len(shared)}")
    print(f"  Validation target positions seen in train: {len(shared_targets)}/{len(validation_targets)}")


def main():
    all_windows = make_windows(DOCUMENTS)
    example = all_windows[0]
    print(f"Input IDs:         {example.inputs}")
    print(f"Next-token labels: {example.targets}")
    print()

    # Alternating neighboring windows deliberately splits shared source text.
    report("Split after windowing", all_windows[::2], all_windows[1::2])
    training = make_windows({"doc-a": DOCUMENTS["doc-a"]})
    validation = make_windows({"doc-b": DOCUMENTS["doc-b"]})
    report("Split by document first", training, validation)


if __name__ == "__main__":
    main()
