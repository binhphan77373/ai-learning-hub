"""P16. Prepare and score paired clean/noisy Vietnamese ASR recordings."""

import argparse
import csv
import json
from math import isfinite
from pathlib import Path
from tempfile import TemporaryDirectory
import wave


RATE = 16000
FIELDS = ("clip_id", "audio_path", "reference")


def mix_pair(signal, rng, snr_db):
    import numpy as np

    signal = np.asarray(signal, dtype=np.float64)
    if signal.ndim != 1 or signal.size < 2 or not np.isfinite(signal).all():
        raise ValueError("Expected finite mono audio with at least two samples.")
    speech_power = np.mean(signal ** 2)
    if speech_power == 0:
        raise ValueError("Use a clip with speech when calculating SNR.")

    noise = rng.standard_normal(signal.shape)
    noise -= noise.mean()
    noise *= np.sqrt(speech_power / np.mean(noise ** 2)) * 10 ** (-snr_db / 20)
    mixture = signal + noise
    peak = max(np.max(np.abs(signal)), np.max(np.abs(mixture)))
    gain = min(1.0, 0.99 / peak)
    clean_pcm = np.rint(signal * gain * 32767).astype("<i2")
    noisy_pcm = np.rint(mixture * gain * 32767).astype("<i2")

    clean_float = clean_pcm.astype(np.float64)
    difference = noisy_pcm.astype(np.float64) - clean_float
    noise_power = np.mean(difference ** 2)
    clean_power = np.mean(clean_float ** 2)
    if not clean_power or not noise_power:
        raise ValueError("Quantization erased the audio or noise. Use a larger signal level.")
    measured = 10 * np.log10(clean_power / noise_power)
    return clean_pcm, noisy_pcm, float(measured), float(gain)


def write_wave(path, samples):
    with wave.open(str(path), "wb") as audio:
        audio.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        audio.writeframes(samples.tobytes())


def prepare(args):
    import numpy as np
    from faster_whisper.audio import decode_audio

    if args.output.exists() or not args.output.parent.is_dir():
        raise ValueError("Choose a new output directory inside an existing directory.")
    if not isfinite(args.snr) or not -30 <= args.snr <= 40:
        raise ValueError("Choose a finite SNR between -30 and 40 dB.")
    with args.manifest.open(encoding="utf-8", newline="") as source:
        reader = csv.reader(source, delimiter="\t")
        header = next(reader, ())
        rows = list(reader)
    if tuple(header) != FIELDS or not rows or any(len(row) != 3 for row in rows):
        raise ValueError("Use the P16 TSV format with clip_id, audio_path, and reference.")
    seen = {row[0].strip() for row in rows}
    if "" in seen or len(seen) != len(rows):
        raise ValueError("Use unique, nonempty clip IDs.")

    rng = np.random.default_rng(args.seed)
    with TemporaryDirectory(dir=args.output.parent) as temporary:
        stage = Path(temporary) / "pairs"
        measurements = []
        for condition in ("clean", "noisy"):
            (stage / condition).mkdir(parents=True)
        manifest_rows = []
        for index, (clip_id, source_path, reference) in enumerate(rows):
            clip_id = clip_id.strip()
            if not source_path.strip() or not reference.strip():
                raise ValueError(f"{clip_id}: a source file and speech reference are required.")
            signal = decode_audio(str(args.manifest.parent / source_path), sampling_rate=RATE)
            clean, noisy, snr, gain = mix_pair(signal, rng, args.snr)
            name = f"{index:04d}.wav"
            write_wave(stage / "clean" / name, clean)
            write_wave(stage / "noisy" / name, noisy)
            manifest_rows.append((clip_id, name, reference))
            measurements.append({"clip_id": clip_id, "saved_snr_db": snr, "common_gain": gain})
        for condition in ("clean", "noisy"):
            with (stage / condition / "manifest.tsv").open("w", encoding="utf-8", newline="") as output:
                writer = csv.writer(output, delimiter="\t", lineterminator="\n")
                writer.writerow(FIELDS)
                writer.writerows(manifest_rows)
        metadata = {
            "sample_rate": RATE, "noise": "white Gaussian", "numpy": np.__version__,
            "seed": args.seed, "target_snr_db": args.snr, "clips": measurements,
        }
        (stage / "mixing.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
                                           encoding="utf-8")
        stage.rename(args.output)
    print(f"Prepared {len(rows)} pairs. See {args.output / 'mixing.json'}.")


def compare(args):
    clean = json.loads(args.clean.read_text(encoding="utf-8"))
    noisy = json.loads(args.noisy.read_text(encoding="utf-8"))
    if clean["settings"] != noisy["settings"]:
        raise ValueError("Use the same decoder and scoring settings in both reports.")
    for left, right in zip(clean["models"], noisy["models"], strict=True):
        if left["model"] != right["model"]:
            raise ValueError("Load the same models in the same order.")
        clips = list(zip(left["clips"], right["clips"], strict=True))
        if any((a["clip_id"], a["reference"], a["audio_seconds"]) !=
               (b["clip_id"], b["reference"], b["audio_seconds"]) for a, b in clips):
            raise ValueError("Reports must contain the same ordered clips, durations, and references.")
        print(left["model"])
        for key, label in (("word_error", "WER"), ("character_error", "CER")):
            a, b = left[key]["rate"], right[key]["rate"]
            print(f"  {label}: {a:.2%} -> {b:.2%} ({(b - a) * 100:+.2f} pp)")
        for a, b in clips:
            print(f"  {a['clip_id']}: {a['words']['errors']} -> {b['words']['errors']} word edits "
                  f"over {a['words']['units']} reference tokens")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    prep = commands.add_parser("prepare", help="Build paired WAVs and two benchmark manifests")
    prep.add_argument("manifest", type=Path)
    prep.add_argument("output", type=Path)
    prep.add_argument("--snr", type=float, default=10)
    prep.add_argument("--seed", type=int, default=16)
    prep.set_defaults(run=prepare)
    cmp = commands.add_parser("compare", help="Compare reports from p16-whisper-benchmark.py")
    cmp.add_argument("clean", type=Path)
    cmp.add_argument("noisy", type=Path)
    cmp.set_defaults(run=compare)
    args = parser.parse_args()
    try:
        args.run(args)
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
