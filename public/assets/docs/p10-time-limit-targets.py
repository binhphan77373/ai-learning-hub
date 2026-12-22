"""P10. Compare one-step TD targets on synthetic Gymnasium-style transitions."""

from dataclasses import dataclass


DISCOUNT = 0.9


@dataclass(frozen=True)
class Transition:
    label: str
    reward: float
    terminated: bool
    truncated: bool
    final_value: float  # Value of the observation from this step.
    reset_value: float | None = None  # Value of the next episode's initial observation.


TRANSITIONS = (
    Transition("Continuing step", 0.5, False, False, 6.0),
    Transition("True terminal", 0.5, True, False, 6.0, 1.0),
    Transition("External time limit", 0.5, False, True, 6.0, 1.0),
    Transition("Both flags", 0.5, True, True, 6.0, 1.0),
)


def td_target(reward, next_value, *, terminal):
    return reward if terminal else reward + DISCOUNT * next_value


def main():
    print(f"Discount={DISCOUNT}. Reset episodes on terminated or truncated.")
    print("Targets use the final observation unless the column says reset.")
    print(f"{'Transition':21} {'Terminal':>8} {'Truncated':>9} "
          f"{'Correct':>9} {'Stop on either':>14} {'Use reset':>10}")
    for step in TRANSITIONS:
        correct = td_target(step.reward, step.final_value, terminal=step.terminated)
        stop_on_either = td_target(step.reward, step.final_value, terminal=step.terminated or step.truncated)
        from_reset = "n/a"
        if step.reset_value is not None:
            target = td_target(step.reward, step.reset_value, terminal=step.terminated)
            from_reset = f"{target:.2f}"
        print(f"{step.label:21} {str(step.terminated):>8} {str(step.truncated):>9} "
              f"{correct:9.2f} {stop_on_either:14.2f} {from_reset:>10}")


if __name__ == "__main__":
    main()
