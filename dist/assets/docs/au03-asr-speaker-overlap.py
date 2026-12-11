"""AU03. Assign synthetic timed ASR tokens to already aligned speaker IDs."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Word:
    text: str
    start_ms: int
    end_ms: int
    speaker: str


TRACKS = {
    # The two neighboring A segments overlap slightly.
    "A": ((0, 960), (950, 1600), (2400, 2600)),
    "B": ((1100, 2200),),
}
WORDS = (
    Word("tôi", 100, 280, "A"),
    Word("ở", 700, 800, "A"),
    Word("Huế", 1150, 1350, "B"),
    Word("vâng", 1450, 1750, "B"),
    Word("mai", 1750, 2000, "B"),
    Word("đến", 2550, 2830, "B"),
    Word("nhé", 2850, 3000, "B"),
)


def speaker_overlap(word, segments):
    covered = 0
    previous_end = word.start_ms
    for start, end in sorted(segments):
        start = max(start, previous_end)
        end = min(end, word.end_ms)
        if start < end:
            covered += end - start
            previous_end = end
    return covered


def attribute(word, tracks, *, conservative):
    scores = {speaker: speaker_overlap(word, spans) for speaker, spans in tracks.items()}
    candidates = sorted((speaker for speaker in scores if scores[speaker] > 0),
                        key=lambda speaker: (-scores[speaker], speaker))
    if not candidates:
        return None, "no intersecting track", scores
    best = candidates[0]
    if conservative:
        if len(candidates) > 1:
            return None, "multiple intersecting tracks", scores
        if 2 * scores[best] < word.end_ms - word.start_ms:
            return None, "less than half the token covered", scores
    return best, "assigned", scores


def report(label, *, conservative):
    print(label)
    assigned = correct = 0
    for word in WORDS:
        speaker, reason, scores = attribute(word, TRACKS, conservative=conservative)
        assigned += speaker is not None
        correct += speaker == word.speaker
        durations = ", ".join(f"{key}={value} ms" for key, value in scores.items())
        print(f"  {word.text:4} | reference={word.speaker} | assigned={speaker or '—'} | {durations} | {reason}")
    assigned_accuracy = f"{correct}/{assigned}" if assigned else "n/a (no assignments)"
    print(f"  Coverage={assigned}/{len(WORDS)}, correct among assigned={assigned_accuracy}")
    print(f"  Wrong assignments={assigned - correct}, unassigned={len(WORDS) - assigned}")


def main():
    print("Reference tokens and speaker IDs are fixed for both rules.")
    report("Largest intersection, with ties resolved by ID", conservative=False)
    report("Single intersecting speaker with at least half the token covered", conservative=True)


if __name__ == "__main__":
    main()
