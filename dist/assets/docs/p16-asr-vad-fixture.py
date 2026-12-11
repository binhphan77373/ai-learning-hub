"""P16 / AU17. Make a speech-and-silence test fixture from two FLEURS clips."""

import argparse
import csv
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import wave


RATE = 16_000
SILENCE_SECONDS = (1, 6, 1)
CONTROL_SECONDS = 4
FIELDS = ["clip_id", "audio_path", "reference"]


def read_clips(manifest):
    with manifest.open(encoding="utf-8", newline="") as source:
        reader = csv.DictReader(source, delimiter="\t")
        if reader.fieldnames != FIELDS:
            raise ValueError("Expected the original P16 TSV manifest.")
        clips = []
        for row in reader:
            if None in row or any(row[key] is None for key in FIELDS):
                raise ValueError(f"Wrong number of fields at line {reader.line_num}.")
            if not all(row[key].strip() for key in FIELDS):
                continue
            row["clip_id"] = row["clip_id"].strip()
            clips.append(row)
            if len(clips) == 2:
                return clips
    raise ValueError("The manifest needs two recordings with nonempty references.")


def prepare(manifest, output):
    import numpy as np
    from faster_whisper.audio import decode_audio

    if output.exists() or not output.parent.is_dir():
        raise ValueError("Choose a new output directory inside an existing directory.")
    clips = read_clips(manifest)
    if clips[0]["clip_id"] == clips[1]["clip_id"]:
        raise ValueError("Use two different clip IDs.")
    signals = []
    for clip in clips:
        path = manifest.parent / clip["audio_path"]
        signal = decode_audio(str(path), sampling_rate=RATE)
        if not signal.size or not np.isfinite(signal).all():
            raise ValueError(f"Invalid or empty audio: {path}")
        signals.append(np.rint(np.clip(signal, -1, 1) * 32767).astype("<i2"))

    timeline = []
    position = 0
    pieces = []
    silences = [np.zeros(seconds * RATE, dtype="<i2") for seconds in SILENCE_SECONDS]
    for clip_id, samples in (
        (None, silences[0]), (clips[0]["clip_id"], signals[0]), (None, silences[1]),
        (clips[1]["clip_id"], signals[1]), (None, silences[2]),
    ):
        end = position + len(samples)
        timeline.append({"source_clip_id": clip_id, "start_sample": position, "end_sample": end})
        position = end
        pieces.append(samples)

    with TemporaryDirectory(dir=output.parent) as temporary:
        stage = Path(temporary) / "fixture"
        stage.mkdir()
        control = np.zeros(CONTROL_SECONDS * RATE, dtype="<i2")
        for filename, samples in (("joined.wav", np.concatenate(pieces)), ("silence.wav", control)):
            with wave.open(str(stage / filename), "wb") as wav:
                wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
                wav.writeframes(samples.tobytes())
        with (stage / "manifest.tsv").open("w", encoding="utf-8", newline="") as target:
            writer = csv.writer(target, delimiter="\t", lineterminator="\n")
            writer.writerow(FIELDS)
            writer.writerow(("joined", "joined.wav", " ".join(row["reference"] for row in clips)))
            writer.writerow(("silence", "silence.wav", ""))
        metadata = {"sample_rate": RATE, "joined": timeline, "silence_samples": len(control)}
        (stage / "timeline.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
        stage.rename(output)
    print(f"Prepared {output / 'manifest.tsv'} and {output / 'timeline.json'}.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="TSV from the eight-clip FLEURS exercise")
    parser.add_argument("output", type=Path, help="New fixture directory")
    args = parser.parse_args()
    try:
        prepare(args.manifest, args.output)
    except (ImportError, OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
