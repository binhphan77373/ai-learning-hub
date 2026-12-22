"""P19. Keep citations current with Python 3.10+ and SQLite 3.24+."""

from contextlib import closing
import re
import sqlite3
from unicodedata import normalize


SCHEMA = """
CREATE TABLE note_versions (
    note_id TEXT PRIMARY KEY,
    revision INTEGER NOT NULL
);
CREATE TABLE passages (
    note_id TEXT NOT NULL,
    paragraph INTEGER NOT NULL,
    excerpt TEXT NOT NULL,
    PRIMARY KEY (note_id, paragraph)
);
"""

CARD_V1 = "Phí cấp lại thẻ là 20.000 đồng.\n\nMang ảnh thẻ khi đến quầy."
CARD_V2 = "Phí cấp lại thẻ là 30.000 đồng."
HOURS = "Giờ mở cửa thư viện là 8:00."


def sync_note(db, note_id, revision, markdown):
    """Apply a full snapshot, with None representing a deletion."""
    with db:
        # Retain the highest revision even after removing the note's text.
        updated = db.execute("""
            INSERT INTO note_versions (note_id, revision)
            VALUES (?, ?)
            ON CONFLICT(note_id) DO UPDATE SET revision = excluded.revision
            WHERE excluded.revision > note_versions.revision
        """, (note_id, revision))
        if updated.rowcount == 0:
            return False

        db.execute("DELETE FROM passages WHERE note_id = ?", (note_id,))
        if markdown is not None:
            paragraphs = [part.strip() for part in re.split(r"\n\s*\n", markdown) if part.strip()]
            db.executemany(
                "INSERT INTO passages (note_id, paragraph, excerpt) VALUES (?, ?, ?)",
                ((note_id, index, text) for index, text in enumerate(paragraphs, start=1)),
            )
    return True


def words(text):
    return set(re.findall(r"\w+", normalize("NFC", text.casefold())))


def find_passages(db, query):
    """Find current passages containing every query token."""
    query_tokens = words(query)
    if not query_tokens:
        return []
    return [
        (note_id, revision, paragraph, excerpt)
        for note_id, revision, paragraph, excerpt in db.execute("""
            SELECT p.note_id, v.revision, p.paragraph, p.excerpt
            FROM passages AS p JOIN note_versions AS v USING (note_id)
            ORDER BY p.note_id, p.paragraph
        """)
        if query_tokens <= words(excerpt)
    ]


def show_passages(db, query):
    results = find_passages(db, query)
    print(f"  {query}: ", end="")
    if not results:
        print("no current evidence")
        return
    print(" | ".join(
        f"[{note_id}@v{revision}#{paragraph}] {excerpt}"
        for note_id, revision, paragraph, excerpt in results
    ))


def main():
    with closing(sqlite3.connect(":memory:")) as db:
        db.executescript(SCHEMA)
        sync_note(db, "library-hours", 1, HOURS)
        updates = (
            ("Add v1", 1, CARD_V1),
            ("Replace with v2", 2, CARD_V2),
            ("Repeat v2", 2, CARD_V2),
            ("Delete at v3", 3, None),
            ("Replay v2 after deletion", 2, CARD_V2),
        )
        for label, revision, text in updates:
            applied = sync_note(db, "library-card", revision, text)
            print(f"{label}: {'applied' if applied else 'ignored'}")
            show_passages(db, "phí thẻ")
            show_passages(db, "ảnh thẻ")
        print("Unrelated note after deletion:")
        show_passages(db, "giờ mở cửa")


if __name__ == "__main__":
    main()
