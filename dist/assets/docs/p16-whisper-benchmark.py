"""P16. Run paired Vietnamese ASR evaluation from a UTF-8 TSV manifest."""

import argparse
import csv
from dataclasses import asdict, dataclass
from importlib.metadata import PackageNotFoundError, version
import json
from pathlib import Path
from time import perf_counter
from unicodedata import category, normalize


@dataclass(frozen=True)
class Clip:
    clip_id: str
    audio_path: Path
    reference: str


@dataclass(frozen=True)
class Edits:
    units: int
    substitutions: int
    deletions: int
    insertions: int

    @property
    def errors(self):
        return self.substitutions + self.deletions + self.insertions


def normalize_transcript(text):
    text = normalize("NFC", text.casefold())
    text = "".join(" " if category(char).startswith("P") else char for char in text)
    return " ".join(text.split())


def read_manifest(path):
    with path.open(encoding="utf-8", newline="") as manifest:
        reader = csv.DictReader(manifest, delimiter="\t")
        if reader.fieldnames != ["clip_id", "audio_path", "reference"]:
            raise ValueError("Expected TSV columns: clip_id, audio_path, reference.")
        clips = []
        seen = set()
        for row in reader:
            if None in row or any(value is None for value in row.values()):
                raise ValueError(f"Wrong number of fields at line {reader.line_num}.")
            clip_id = row["clip_id"].strip()
            if not clip_id or clip_id in seen or not row["audio_path"].strip():
                raise ValueError(f"Invalid or duplicate clip ID or audio path at line {reader.line_num}.")
            audio = path.parent / row["audio_path"]
            if not audio.is_file():
                raise ValueError(f"Audio file not found: {audio}")
            clips.append(Clip(clip_id, audio, row["reference"]))
            seen.add(clip_id)
    if not any(normalize_transcript(clip.reference) for clip in clips):
        raise ValueError("The manifest must contain at least one clip with a speech reference.")
    return clips


def score_pair(reference, hypothesis):
    from jiwer import process_characters, process_words

    ref = normalize_transcript(reference)
    hyp = normalize_transcript(hypothesis)
    word_result = process_words(ref, hyp)
    ref_chars = ref.replace(" ", "")
    char_result = process_characters(ref_chars, hyp.replace(" ", ""))
    return (
        Edits(len(ref.split()), word_result.substitutions, word_result.deletions, word_result.insertions),
        Edits(len(ref_chars), char_result.substitutions, char_result.deletions, char_result.insertions),
        bool(hyp),
    )


def aggregate(rows, key):
    units = errors = 0
    for row in rows:
        units += row[key]["units"]
        errors += row[key]["errors"]
    return {"units": units, "errors": errors, "rate": errors / units}


def evaluate(clips, model_id, cpu_threads, beam_size=1, *, warmup=False, vad=False):
    from faster_whisper import WhisperModel

    start = perf_counter()
    model = WhisperModel(model_id, device="cpu", compute_type="int8", cpu_threads=cpu_threads)
    load_seconds = perf_counter() - start

    def decode(clip):
        segments, info = model.transcribe(str(clip.audio_path), language="vi", task="transcribe",
                                          beam_size=beam_size, temperature=0.0, vad_filter=vad)
        hypothesis = " ".join(filter(None, (segment.text.strip() for segment in segments)))
        return hypothesis, info

    warmup_seconds = None
    if warmup:
        start = perf_counter()
        decode(clips[0])
        warmup_seconds = perf_counter() - start

    rows = []
    silent_clips = silent_with_output = 0
    audio_seconds = decode_seconds = 0.0
    for clip in clips:
        start = perf_counter()
        hypothesis, info = decode(clip)
        elapsed = perf_counter() - start
        words, chars, has_output = score_pair(clip.reference, hypothesis)
        silent_clips += words.units == 0
        silent_with_output += words.units == 0 and has_output
        rows.append({
            "clip_id": clip.clip_id,
            "reference": clip.reference,
            "hypothesis": hypothesis,
            "words": {**asdict(words), "errors": words.errors},
            "characters": {**asdict(chars), "errors": chars.errors},
            "audio_seconds": info.duration,
            "audio_after_vad_seconds": info.duration_after_vad,
            "decode_seconds": elapsed,
        })
        audio_seconds += info.duration
        decode_seconds += elapsed
    return {
        "model": model_id,
        "word_error": aggregate(rows, "words"),
        "character_error": aggregate(rows, "characters"),
        "silent_clips": silent_clips,
        "silent_with_output": silent_with_output,
        "model_load_seconds": load_seconds,
        "warmup_seconds": warmup_seconds,
        "decode_rtf": decode_seconds / audio_seconds,
        "clips": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="UTF-8 TSV with clip_id, audio_path and reference")
    parser.add_argument("output", type=Path, help="Path to a new JSON report")
    parser.add_argument("--model", action="append", help="Repeat for each model alias or local checkpoint")
    parser.add_argument("--threads", type=int, default=2, help="CPU threads per model")
    parser.add_argument("--beam-size", type=int, default=1, help="Beam size at temperature 0")
    parser.add_argument("--warmup", action="store_true", help="Decode the first clip once before timing")
    parser.add_argument("--vad", action="store_true", help="Apply the built-in VAD filter before transcription")
    args = parser.parse_args()
    if args.threads < 1:
        parser.error("--threads must be at least 1.")
    if args.beam_size < 1:
        parser.error("--beam-size must be at least 1.")
    if args.output.exists():
        parser.error(f"Report already exists: {args.output}")
    if not args.output.parent.is_dir():
        parser.error(f"Report directory not found: {args.output.parent}")
    try:
        clips = read_manifest(args.manifest)
    except (OSError, ValueError) as error:
        parser.error(str(error))
    models = args.model or ["tiny", "base"]
    if len(models) != len(set(models)):
        parser.error("Specify each model only once.")
    try:
        versions = {package: version(package) for package in ("faster-whisper", "ctranslate2", "jiwer")}
    except PackageNotFoundError:
        parser.exit(1, "Install with python -m pip install faster-whisper==1.2.1 jiwer==4.0.0.\n")

    report = {
        "manifest": args.manifest.name,
        "settings": {
            "language": "vi", "device": "cpu", "compute_type": "int8", "threads": args.threads,
            "beam_size": args.beam_size, "temperature": 0, "vad_filter": args.vad,
            "word_units": "whitespace tokens after NFC, casefold, and punctuation separation",
            "character_units": "Unicode code points after the same normalization, excluding spaces",
            "versions": versions,
        },
        "models": [],
    }
    for model in models:
        result = evaluate(clips, model, args.threads, args.beam_size, warmup=args.warmup, vad=args.vad)
        report["models"].append(result)
        print(f"{model} | WER {result['word_error']['rate']:.2%} | CER {result['character_error']['rate']:.2%} "
              f"| decode RTF {result['decode_rtf']:.3f}", flush=True)
    with args.output.open("x", encoding="utf-8") as output:
        json.dump(report, output, ensure_ascii=False, indent=2)
        output.write("\n")


if __name__ == "__main__":
    main()
