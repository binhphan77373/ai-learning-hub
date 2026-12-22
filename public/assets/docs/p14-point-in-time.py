"""P14. Rebuild historical features from an append-only revision log."""

import sqlite3
from contextlib import closing


# All timestamps in this fixture are UTC times on the same day.
REVISIONS = [
    ("meter-a", "08:00", "08:02", 1, 20),
    ("meter-a", "08:00", "11:00", 2, 26),
    ("meter-a", "09:20", "12:00", 1, 35),
    ("meter-b", "09:15", "09:20", 1, 99),
]
PREDICTIONS = [
    ("meter-a", "08:01"),
    ("meter-a", "09:30"),
    ("meter-a", "11:30"),
    ("meter-a", "12:30"),
    ("meter-a", "13:30"),
    ("meter-b", "09:30"),
]
LATER_REVISION = ("meter-a", "09:20", "13:00", 2, 40)


def build_features(connection, *, enforce_availability):
    return {
        (entity, timestamp): value
        for entity, timestamp, value in connection.execute(
            """
            SELECT p.entity, p.prediction_at, (
                SELECT feature_value
                FROM revisions AS r
                WHERE r.entity = p.entity
                  AND r.event_at <= p.prediction_at
                  AND (:enforce_availability = 0 OR r.available_at <= p.prediction_at)
                ORDER BY r.event_at DESC, r.available_at DESC, r.revision DESC
                LIMIT 1
            )
            FROM predictions AS p
            """,
            {"enforce_availability": enforce_availability},
        )
    }


def main():
    with closing(sqlite3.connect(":memory:")) as connection:
        connection.executescript(
            """
            CREATE TABLE revisions (
                entity TEXT NOT NULL,
                event_at TEXT NOT NULL,
                available_at TEXT NOT NULL,
                revision INTEGER NOT NULL,
                feature_value INTEGER NOT NULL,
                PRIMARY KEY (entity, event_at, available_at, revision)
            );
            CREATE TABLE predictions (
                entity TEXT NOT NULL,
                prediction_at TEXT NOT NULL,
                PRIMARY KEY (entity, prediction_at)
            );
            """
        )
        connection.executemany("INSERT INTO revisions VALUES (?, ?, ?, ?, ?)", REVISIONS)
        connection.executemany("INSERT INTO predictions VALUES (?, ?)", PREDICTIONS)

        baseline = build_features(connection, enforce_availability=False)
        before = build_features(connection, enforce_availability=True)
        connection.execute("INSERT INTO revisions VALUES (?, ?, ?, ?, ?)", LATER_REVISION)
        after = build_features(connection, enforce_availability=True)

    expected_before = dict(zip(PREDICTIONS, [None, 20, 26, 35, 35, 99]))
    expected_after = expected_before | {("meter-a", "13:30"): 40}
    if before != expected_before or after != expected_after:
        raise AssertionError(f"Unexpected feature values. Before={before}, after={after}")
    if baseline != dict(zip(PREDICTIONS, [26, 35, 35, 35, 35, 99])):
        raise AssertionError(f"The event-time-only baseline should expose leakage. Got {baseline}")

    print("Entity   UTC    Event-time only   Point-in-time   After late revision")
    for entity, timestamp in sorted(before):
        key = entity, timestamp
        print(f"{entity}  {timestamp}  {str(baseline[key]):>15}   {str(before[key]):>13}   {str(after[key]):>19}")
    print("Checks passed. The 13:00 revision only changes meter-a's 13:30 feature.")


if __name__ == "__main__":
    main()
