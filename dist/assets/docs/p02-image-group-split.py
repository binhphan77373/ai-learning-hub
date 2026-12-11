"""P02. Compare splits on the same test items using synthetic image features."""

from dataclasses import dataclass
from statistics import mean


@dataclass(frozen=True)
class Frame:
    session: str
    number: int
    label: str
    background: float
    object_signal: float


SESSIONS = {
    "S00": (0, "mug"),
    "S01": (1, "bottle"),
    "S10": (10, "mug"),
    "S11": (11, "bottle"),
    "S20": (20, "mug"),
    "S21": (21, "bottle"),
    "S30": (30, "mug"),
    "S31": (31, "bottle"),
}
HELD_OUT = {"S00", "S11", "S20", "S31"}
LABELS = ("mug", "bottle")


def make_frames():
    frames = []
    for session, (background, label) in SESSIONS.items():
        object_signal = 0.2 if label == "mug" else -0.2
        for number, jitter in enumerate((-0.03, -0.01, 0.01, 0.03), start=1):
            frames.append(Frame(session, number, label, background + jitter, object_signal + jitter))
    return frames


def predict_nearest(sample, training, *, use_background):
    def distance(example):
        object_gap = abs(example.object_signal - sample.object_signal)
        background_gap = abs(example.background - sample.background) if use_background else 0
        return object_gap + background_gap

    return min(training, key=distance).label


def evaluate(title, training, test, *, use_background):
    seen_sessions = {frame.session for frame in training}
    shared = seen_sessions & {frame.session for frame in test}
    counts = {(actual, predicted): 0 for actual in LABELS for predicted in LABELS}
    for frame in test:
        predicted = predict_nearest(frame, training, use_background=use_background)
        counts[frame.label, predicted] += 1

    per_label = []
    for actual in LABELS:
        true_positive = counts[actual, actual]
        support = sum(counts[actual, predicted] for predicted in LABELS)
        predicted_count = sum(counts[label, actual] for label in LABELS)
        per_label.append(2 * true_positive / (support + predicted_count))

    print(f"{title} | train={len(training)} test={len(test)} shared sessions={len(shared)}")
    print(f"  Macro-F1: {mean(per_label):.3f}")
    for actual in LABELS:
        print(f"  Actual {actual}: " + ", ".join(
            f"predicted {predicted}={counts[actual, predicted]}" for predicted in LABELS
        ))


def main():
    frames = make_frames()
    test = [frame for frame in frames if frame.session in HELD_OUT and frame.number >= 3]
    by_frame = [frame for frame in frames if frame.number <= 2]
    by_session = [frame for frame in frames if frame.session not in HELD_OUT]
    evaluate("Frame split", by_frame, test, use_background=True)
    evaluate("Session split", by_session, test, use_background=True)
    evaluate("Session split, object feature only", by_session, test, use_background=False)


if __name__ == "__main__":
    main()
