"""P16. Score synthetic Vietnamese transcripts with Python's standard library."""

from statistics import mean
from unicodedata import category, normalize


TRANSCRIPTS = (
    ("Unicode", "Tôi yêu Huế.", normalize("NFD", "TÔI YÊU HUẾ")),
    ("Diacritics", "Tôi ở nhà.", "Tôi ơ nha."),
    ("Long clip", "Chiều nay, chúng tôi đi bộ dọc bờ sông.", "chiều nay chúng tôi đi bộ dọc bờ sông"),
    ("Silence with output", "", "Xin chào."),
    ("Silence without output", "", ""),
)


def tokens(text, *, use_nfc):
    text = text.casefold()
    if use_nfc:
        text = normalize("NFC", text)
    text = "".join(" " if category(char).startswith("P") else char for char in text)
    return text.split()


def edit_distance(reference, hypothesis):
    previous = list(range(len(hypothesis) + 1))
    for i, expected in enumerate(reference, start=1):
        current = [i]
        for j, actual in enumerate(hypothesis, start=1):
            current.append(min(
                previous[j] + 1,
                current[j - 1] + 1,
                previous[j - 1] + (expected != actual),
            ))
        previous = current
    return previous[-1]


def score(use_nfc):
    print("NFC, diacritics kept" if use_nfc else "Without Unicode normalization")
    word_edits = char_edits = reference_words = reference_chars = 0
    clip_wers = []
    silent_clips = false_positives = inserted_words = 0

    for label, reference, hypothesis in TRANSCRIPTS:
        ref_words = tokens(reference, use_nfc=use_nfc)
        hyp_words = tokens(hypothesis, use_nfc=use_nfc)
        ref_chars = "".join(ref_words)
        hyp_chars = "".join(hyp_words)
        word_distance = edit_distance(ref_words, hyp_words)
        char_distance = edit_distance(ref_chars, hyp_chars)
        word_edits += word_distance
        char_edits += char_distance
        reference_words += len(ref_words)
        reference_chars += len(ref_chars)

        if ref_words:
            clip_wers.append(word_distance / len(ref_words))
            print(f"  {label}: word edits {word_distance}/{len(ref_words)}, "
                  f"character edits {char_distance}/{len(ref_chars)}")
        else:
            silent_clips += 1
            false_positives += bool(hyp_words)
            inserted_words += word_distance
            print(f"  {label}: inserted words={word_distance}, inserted characters={char_distance}")

    print(f"  Corpus WER: {word_edits}/{reference_words} = {word_edits / reference_words:.1%}")
    print(f"  Corpus CER: {char_edits}/{reference_chars} = {char_edits / reference_chars:.1%}")
    print(f"  Mean clip WER on speech clips: {mean(clip_wers):.1%}")
    print(f"  Silence with output: {false_positives}/{silent_clips} clips, {inserted_words} inserted words")


if __name__ == "__main__":
    print("WER uses whitespace-delimited tokens. CER uses code points without spaces.")
    print("Both runs ignore case and treat punctuation as a token separator.")
    score(use_nfc=False)
    print()
    score(use_nfc=True)
