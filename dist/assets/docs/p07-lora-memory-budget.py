"""P07. Itemize illustrative training storage for a synthetic LoRA configuration."""

from dataclasses import dataclass


MIB = 1024 ** 2
BASE_PARAMETERS = 100_000_000
LAYERS = 12
WIDTH = 768
BUDGET_MIB = 196


@dataclass(frozen=True)
class Storage:
    weights: int
    gradients: int
    adam_moments: int
    master_weights: int

    @property
    def total(self):
        return self.weights + self.gradients + self.adam_moments + self.master_weights


def adapter_parameters(rank, targets_per_layer):
    # Each target is a WIDTH by WIDTH projection, with no trainable bias.
    return LAYERS * targets_per_layer * rank * (WIDTH + WIDTH)


def estimate_storage(total_parameters, trainable_parameters):
    # Illustrative FP16 weights and gradients, two FP32 Adam moments,
    # and a separate FP32 master copy of every trainable weight.
    return Storage(
        weights=2 * total_parameters,
        gradients=2 * trainable_parameters,
        adam_moments=8 * trainable_parameters,
        master_weights=4 * trainable_parameters,
    )


def report(label, trainable_parameters, storage):
    remaining = BUDGET_MIB - storage.total / MIB
    print(f"{label:26} {trainable_parameters:>12,d} {storage.weights / MIB:10.2f} "
          f"{storage.gradients / MIB:9.2f} {storage.adam_moments / MIB:9.2f} "
          f"{storage.master_weights / MIB:9.2f} {storage.total / MIB:10.2f} {remaining:10.2f}")


def main():
    print(f"Synthetic model: {BASE_PARAMETERS:,} base parameters. Budget={BUDGET_MIB} MiB.")
    print("Byte counts cover weights, gradients, Adam moments, and FP32 master weights.")
    print("Activations, workspaces, and allocator overhead still need memory.")
    print(f"{'Configuration':26} {'Trainable':>12} {'Weights':>10} {'Grads':>9} "
          f"{'Moments':>9} {'Master':>9} {'Total':>10} {'Remaining':>10}")
    report("Full fine-tuning", BASE_PARAMETERS, estimate_storage(BASE_PARAMETERS, BASE_PARAMETERS))
    for label, rank, targets in (("LoRA r=8 on Q,V", 8, 2),
                                  ("LoRA r=16 on Q,V", 16, 2),
                                  ("LoRA r=8 on Q,K,V,O", 8, 4)):
        adapters = adapter_parameters(rank, targets)
        report(label, adapters, estimate_storage(BASE_PARAMETERS + adapters, adapters))
    print("Storage columns are in MiB. Measure peak memory with a real training step.")


if __name__ == "__main__":
    main()
