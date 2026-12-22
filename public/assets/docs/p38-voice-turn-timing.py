"""P38. Compare turn timing and interruptions on prerecorded event traces."""

from dataclasses import dataclass
from math import ceil


STOP_DEADLINE_MS = 200


@dataclass(frozen=True)
class Reference:
    end_ms: int
    interrupt_ms: int | None = None


@dataclass(frozen=True)
class Events:
    # Milliseconds on one shared timeline per simulated replay.
    commit_ms: int
    first_played_ms: int | None
    interruption_stop_ms: int | None = None


REFERENCES = {
    "normal": Reference(1000, interrupt_ms=2000),
    "mid-sentence pause": Reference(1800),
    "interruption": Reference(1400, interrupt_ms=2450),
    "filler during playback": Reference(1000),
    "slow response": Reference(2000),
}
SILENCE = {
    "normal": Events(1500, 1800, 2240),
    "mid-sentence pause": Events(1200, 1480),
    "interruption": Events(1900, 2300),
    "filler during playback": Events(1500, 1840, 2120),
    "slow response": Events(2500, None),
}
TURN_DETECTOR = {
    "normal": Events(1200, 1570, 2070),
    "mid-sentence pause": Events(1950, 2300),
    "interruption": Events(1600, 1900, 2570),
    "filler during playback": Events(1220, 1560),
    "slow response": Events(2200, 2570),
}


def first_audio_delays(trace):
    return {
        turn: events.first_played_ms - REFERENCES[turn].end_ms
        for turn, events in trace.items()
        if events.commit_ms >= REFERENCES[turn].end_ms and events.first_played_ms is not None
    }


def latency_summary(delays):
    ordered = sorted(delays)
    if not ordered:
        return "n=0, p50=n/a, p95=n/a"
    median = ordered[ceil(0.50 * len(ordered)) - 1]
    tail = ordered[ceil(0.95 * len(ordered)) - 1]
    return f"n={len(ordered)}, p50={median} ms, p95={tail} ms"


def report(label, trace):
    if trace.keys() != REFERENCES.keys():
        raise ValueError("Each policy must include the same reference turns.")
    early = missing_audio = on_time = false_stops = 0
    real_interruptions = sum(ref.interrupt_ms is not None for ref in REFERENCES.values())
    print(label)
    for turn, ref in REFERENCES.items():
        events = trace[turn]
        commit_delay = events.commit_ms - ref.end_ms
        early += commit_delay < 0
        missing_audio += events.first_played_ms is None
        stop = events.interruption_stop_ms
        stop_summary = "none"
        if stop is not None and ref.interrupt_ms is None:
            false_stops += 1
            stop_summary = "false stop"
        elif stop is not None and ref.interrupt_ms is not None:
            delay = stop - ref.interrupt_ms
            on_time += 0 <= delay <= STOP_DEADLINE_MS
            stop_summary = f"{delay} ms"
        print(f"  {turn}: commit delta={commit_delay:+d} ms, "
              f"first played={events.first_played_ms}, interruption stop={stop_summary}")
    print(f"  Early commits: {early}/{len(REFERENCES)} | no client audio: {missing_audio}/{len(REFERENCES)}")
    print(f"  Timely stops: {on_time}/{real_interruptions} within {STOP_DEADLINE_MS} ms | "
          f"false stops: {false_stops}/{len(REFERENCES) - real_interruptions}")
    delays = first_audio_delays(trace)
    print(f"  First-audio latency on valid turns: {latency_summary(delays.values())}")
    return delays


def main():
    print("Synthetic traces. Percentiles use nearest rank.")
    silence = report("Silence timeout", SILENCE)
    detector = report("Turn detector", TURN_DETECTOR)
    common = silence.keys() & detector.keys()
    print("First-audio latency on turns valid in both traces")
    print(f"  Silence timeout: {latency_summary(silence[turn] for turn in common)}")
    print(f"  Turn detector:   {latency_summary(detector[turn] for turn in common)}")


if __name__ == "__main__":
    main()
