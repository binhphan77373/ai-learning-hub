"""AU20. Compare partial transcript revisions on a synthetic Vietnamese stream."""

from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Update:
    at_ms: int  # Consumer-visible delivery time on the replay timeline.
    tokens: tuple[str, ...]
    final: bool = False


SPEECH_END_MS = 1200
UPDATES = (
    Update(300, ("tôi",)),
    Update(600, ("tôi", "ở", "hà")),
    Update(900, ("tôi", "ở", "huế")),
    Update(1150, ("tôi", "ở", "huế", "hôm")),
    Update(1400, ("tôi", "ở", "huế", "hôm", "nay"), final=True),
)
REFERENCE = ("tôi", "ở", "huế", "hôm", "nay")
PREFIX_TO_TRACK = REFERENCE[:3]


def shared_prefix_size(first, second):
    size = 0
    for left, right in zip(first, second):
        if left != right:
            break
        size += 1
    return size


def display_updates(updates, *, two_agree):
    previous = ()
    for update in updates:
        shown = update.tokens
        if two_agree and not update.final:
            shown = shown[:shared_prefix_size(previous, shown)]
        yield replace(update, tokens=shown)
        previous = update.tokens


def stable_prefix_time(updates, prefix):
    # This diagnostic uses later updates to tell whether a displayed prefix stayed visible.
    since = None
    for update in updates:
        if update.tokens[:len(prefix)] != prefix:
            since = None
        elif since is None:
            since = update.at_ms
    return since


def report(label, updates):
    removed = revision_events = 0
    previous = ()
    first_visible = next((update.at_ms for update in updates if update.tokens), None)
    print(label)
    for update in updates:
        retracted = len(previous) - shared_prefix_size(previous, update.tokens)
        removed += retracted
        revision_events += retracted > 0
        text = " ".join(update.tokens) or "(empty)"
        print(f"  {update.at_ms:4} ms | removed={retracted} | {text}")
        previous = update.tokens
    final = updates[-1]
    print(f"  Removed tokens={removed}; revision events={revision_events}")
    print(f"  First visible tokens at {first_visible} ms; stable reference prefix at "
          f"{stable_prefix_time(updates, PREFIX_TO_TRACK)} ms")
    print(f"  Finalization lag={final.at_ms - SPEECH_END_MS} ms; final exact match={final.tokens == REFERENCE}")


def main():
    print("Tracked reference prefix:", " ".join(PREFIX_TO_TRACK))
    report("Show every update", tuple(display_updates(UPDATES, two_agree=False)))
    report("Show the prefix shared by two consecutive updates",
           tuple(display_updates(UPDATES, two_agree=True)))


if __name__ == "__main__":
    main()
