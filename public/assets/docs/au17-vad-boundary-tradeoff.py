"""AU17. Compare thresholds and padding on synthetic 100 ms VAD scores."""

from dataclasses import dataclass


FRAME_MS = 100
SCORES = (
    .05, .12, .08, .42, .86, .92, .43, .12, .61, .08,
    .31, .82, .88, .70, .39, .18, .55, .17, .10, .04,
)
REFERENCE = ((300, 700), (1000, 1500))
DURATION_MS = len(SCORES) * FRAME_MS


@dataclass(frozen=True)
class Counts:
    speech_ms: int
    nonspeech_ms: int
    missed_ms: int
    false_alarm_ms: int


def union(intervals):
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            previous_start, previous_end = merged[-1]
            merged[-1] = previous_start, max(previous_end, end)
        else:
            merged.append((start, end))
    return merged


def retained_intervals(scores, threshold, padding_ms):
    duration = len(scores) * FRAME_MS
    return union(
        (max(0, frame * FRAME_MS - padding_ms), min(duration, (frame + 1) * FRAME_MS + padding_ms))
        for frame, score in enumerate(scores)
        if score >= threshold
    )


def count_time(reference, predicted, duration):
    reference = union(reference)
    predicted = union(predicted)
    speech = sum(end - start for start, end in reference)
    retained = sum(end - start for start, end in predicted)
    matched = sum(max(0, min(r_end, p_end) - max(r_start, p_start))
                  for r_start, r_end in reference for p_start, p_end in predicted)
    return Counts(speech, duration - speech, speech - matched, retained - matched)


def report(threshold, padding_ms):
    intervals = retained_intervals(SCORES, threshold, padding_ms)
    counts = count_time(REFERENCE, intervals, DURATION_MS)
    missed = counts.missed_ms / counts.speech_ms
    false_alarm = counts.false_alarm_ms / counts.nonspeech_ms
    print(f"threshold={threshold:.2f}, padding={padding_ms} ms | retained={intervals}")
    print(f"  Missed speech: {counts.missed_ms}/{counts.speech_ms} ms ({missed:.1%})")
    print(f"  False alarm: {counts.false_alarm_ms}/{counts.nonspeech_ms} ms ({false_alarm:.1%})")


def main():
    print(f"Synthetic {DURATION_MS} ms recording. Reference speech={REFERENCE}.")
    print("Intervals are [start, end) on the original timeline.")
    for threshold, padding in ((.50, 0), (.80, 0), (.50, 100)):
        report(threshold, padding)


if __name__ == "__main__":
    main()
