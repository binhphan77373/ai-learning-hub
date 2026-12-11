"""P15. Compare uint8 calibration ranges on synthetic activations."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Example:
    group: str
    activation: float
    threshold: float
    positive: bool


# The calibration sets and test examples are separate.
CALIBRATION = {
    "Common range": (0.0, 0.7, 1.2, 2.0),
    "Expanded range": (0.0, 0.7, 1.2, 10.0),
}
TEST = (
    Example("Common", 0.48, 0.50, False),
    Example("Common", 0.84, 0.80, True),
    Example("Common", 1.012, 1.015, False),
    Example("Edge", 7.9, 6.0, True),
    Example("Edge", 8.1, 9.0, False),
    Example("Edge", 9.7, 9.0, True),
)


def reconstruct(activation, scale):
    quantized = round(activation / scale)
    return max(0, min(255, quantized)) * scale


def report(title, scale=None):
    if scale is None:
        print(f"{title} | reference")
    else:
        print(f"{title} | scale={scale:.6f} (zero point=0)")
    for group in ("Common", "Edge"):
        examples = [sample for sample in TEST if sample.group == group]
        correct = outside_range = 0
        errors = []
        changed = []
        for sample in examples:
            original = sample.activation
            restored = original if scale is None else reconstruct(original, scale)
            prediction = restored >= sample.threshold
            correct += prediction == sample.positive
            outlier = scale is not None and not 0.0 <= original <= 255 * scale
            outside_range += outlier
            if prediction != (original >= sample.threshold):
                changed.append((original, restored, sample.threshold, "saturation" if outlier else "rounding"))
            errors.append(abs(restored - original))
        print(f"  {group:6} | correct={correct}/{len(examples)} | "
              f"outside range={outside_range} | flips={len(changed)} | max error={max(errors):.4f}")
        for original, restored, threshold, reason in changed:
            print(f"    Flip: {original:.4f} -> {restored:.4f}, threshold={threshold:.4f} ({reason})")


def main():
    # Nonnegative activations, with a fixed zero point and a positive calibration maximum.
    # Only the activation is quantized. The comparison threshold stays at full precision.
    report("Full precision")
    for title, values in CALIBRATION.items():
        report(title, scale=max(values) / 255)


if __name__ == "__main__":
    main()
