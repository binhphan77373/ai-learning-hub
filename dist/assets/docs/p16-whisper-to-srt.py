"""P16. Transcribe a Vietnamese audio file on CPU and export JSON and SRT."""

import argparse
from dataclasses import asdict, dataclass
from importlib.metadata import version
import json
from math import isfinite
from pathlib import Path
from time import perf_counter


@dataclass(frozen=True)
class Cue:
    start_ms: int
    end_ms: int
    text: str


def timestamp_ms(seconds, duration):
    if not isfinite(seconds):
        raise ValueError("The recognizer returned a nonfinite timestamp.")
    return round(1000 * min(duration, max(0.0, seconds)))


def to_cues(segments, duration):
    if not isfinite(duration) or duration <= 0:
        raise ValueError("The audio duration must be positive and finite.")
    cues = []
    for segment in segments:
        text = " ".join(segment.text.split())
        if not text:
            continue
        start = timestamp_ms(segment.start, duration)
        end = timestamp_ms(segment.end, duration)
        if start >= end or (cues and start < cues[-1].start_ms):
            raise ValueError(f"Invalid cue times: {start}–{end} ms.")
        cues.append(Cue(start, end, text))
    return cues


def srt_timestamp(milliseconds):
    seconds, millis = divmod(milliseconds, 1000)
    minutes, seconds = divmod(seconds, 60)
    hours, minutes = divmod(minutes, 60)
    return f"{hours:02}:{minutes:02}:{seconds:02},{millis:03}"


def as_srt(cues):
    return "".join(
        f"{index}\n{srt_timestamp(cue.start_ms)} --> {srt_timestamp(cue.end_ms)}\n{cue.text}\n\n"
        for index, cue in enumerate(cues, start=1)
    )


def positive_int(text):
    value = int(text)
    if value < 1:
        raise argparse.ArgumentTypeError("Use a positive integer.")
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audio", type=Path, help="Local input audio, for example a WAV file")
    parser.add_argument("output_dir", type=Path, help="A new directory for transcript.json and transcript.srt")
    parser.add_argument("--model", default="tiny", help="A multilingual model alias or local CTranslate2 path")
    parser.add_argument("--threads", type=positive_int, default=2, help="Number of CPU inference threads")
    parser.add_argument("--vad", action="store_true", help="Enable the built-in VAD filter")
    args = parser.parse_args()
    if not args.audio.is_file():
        parser.error(f"Audio file not found: {args.audio}")
    if args.output_dir.exists():
        parser.error(f"Output directory already exists: {args.output_dir}")

    try:
        from faster_whisper import WhisperModel
    except ImportError as error:
        parser.exit(1, f"Cannot import faster-whisper ({error}). Install with python -m pip install faster-whisper==1.2.1.\n")

    model_start = perf_counter()
    model = WhisperModel(args.model, device="cpu", compute_type="int8", cpu_threads=args.threads)
    model_load_seconds = perf_counter() - model_start
    decode_start = perf_counter()
    segments, info = model.transcribe(str(args.audio), language="vi", task="transcribe",
                                      beam_size=1, temperature=0.0, vad_filter=args.vad)
    cues = to_cues(segments, info.duration)
    decode_seconds = perf_counter() - decode_start
    rtf = decode_seconds / info.duration
    result = {
        "file": args.audio.name,
        "model": args.model,
        "faster_whisper_version": version("faster-whisper"),
        "ctranslate2_version": version("ctranslate2"),
        "language": info.language,
        "device": "cpu",
        "compute_type": "int8",
        "threads": args.threads,
        "beam_size": 1,
        "temperature": 0.0,
        "vad_filter": args.vad,
        "duration_ms": round(info.duration * 1000),
        "duration_after_vad_ms": round(info.duration_after_vad * 1000),
        "model_load_seconds": round(model_load_seconds, 3),
        "decode_seconds": round(decode_seconds, 3),
        "rtf": round(rtf, 4),
        "segments": [asdict(cue) for cue in cues],
    }
    json_text = json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    srt_text = as_srt(cues)
    args.output_dir.mkdir(parents=True)
    json_path = args.output_dir / "transcript.json"
    srt_path = args.output_dir / "transcript.srt"
    try:
        json_path.write_text(json_text, encoding="utf-8")
        srt_path.write_text(srt_text, encoding="utf-8")
    except OSError:
        json_path.unlink(missing_ok=True)
        srt_path.unlink(missing_ok=True)
        args.output_dir.rmdir()
        raise
    print(f"Saved {len(cues)} cues to {args.output_dir} | decode RTF={rtf:.3f}")


if __name__ == "__main__":
    main()
