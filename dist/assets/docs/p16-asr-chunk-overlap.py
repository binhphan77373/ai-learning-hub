"""P16 / AU05. Inspect overlap stitching on synthetic timed Vietnamese tokens."""

from dataclasses import dataclass, replace
from itertools import groupby


@dataclass(frozen=True)
class Token:
    text: str
    start_ms: int
    end_ms: int


@dataclass(frozen=True)
class Chunk:
    start_ms: int
    end_ms: int
    keep_from_ms: int
    keep_until_ms: int
    tokens: tuple[Token, ...]


CHUNKS = (
    Chunk(0, 4000, 0, 3300, (
        Token("vâng", 500, 800), Token("dạ", 2880, 3150),
        Token("dạ", 3410, 3630), Token("mai", 3690, 3900),
    )),
    Chunk(2600, 6500, 3300, 6500, (
        Token("dạ", 295, 545), Token("dạ", 830, 1040),
        Token("mai", 1095, 1305), Token("em", 1480, 1650), Token("đến", 2080, 2340),
    )),
)
REFERENCE = ("vâng", "dạ", "dạ", "mai", "em", "đến")


def stitch(chunks, *, owned_only):
    words = []
    for chunk in chunks:
        for token in chunk.tokens:
            if not 0 <= token.start_ms < token.end_ms <= chunk.end_ms - chunk.start_ms:
                raise ValueError(f"Invalid local timestamps for {token.text!r}")
            start = chunk.start_ms + token.start_ms
            end = chunk.start_ms + token.end_ms
            # Compare twice the midpoint to avoid rounding at interval boundaries.
            if owned_only and not 2 * chunk.keep_from_ms <= start + end < 2 * chunk.keep_until_ms:
                continue
            words.append(Token(token.text, start, end))
    return sorted(words, key=lambda token: token.start_ms)


def show(label, tokens):
    print(f"{label}: {' '.join(token.text for token in tokens)} ({len(tokens)} tokens)")
    print("  " + ", ".join(f"{token.text}@{token.start_ms}–{token.end_ms}" for token in tokens))


def main():
    print("Reference:", " ".join(REFERENCE))
    print("Chunk ownership [0, 3300) and [3300, 6500) ms on the file timeline.")
    merged = stitch(CHUNKS, owned_only=False)
    show("All chunk outputs", merged)
    show("Collapse adjacent identical text",
         [next(group) for _, group in groupby(merged, key=lambda token: token.text)])
    show("Keep owned midpoints", stitch(CHUNKS, owned_only=True))

    # The first spoken "dạ" gets shifted toward the boundary in both outputs.
    # Their predicted midpoints now fall on opposite sides of the boundary.
    left, right = CHUNKS
    shifted = (
        replace(left, tokens=(left.tokens[0], Token("dạ", 3190, 3390), *left.tokens[2:])),
        replace(right, tokens=(Token("dạ", 610, 810), *right.tokens[1:])),
    )
    show("Keep owned midpoints after timestamp jitter", stitch(shifted, owned_only=True))


if __name__ == "__main__":
    main()
