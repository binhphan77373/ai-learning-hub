"""P17. Retrieve answers and their evidence paths from synthetic library facts."""

from collections import defaultdict
from dataclasses import dataclass


@dataclass(frozen=True)
class Fact:
    subject: str
    relation: str
    object: str
    source: str


FACTS = (
    Fact("BK17", "shelf", "New display", "catalog-17-shelf"),
    Fact("New display", "display_days", "7 days", "display-rules-2"),
    Fact("BK17", "category", "Standard", "catalog-17-category"),
    Fact("Standard", "loan_days", "14 days", "loan-rules-1"),
    Fact("BK21", "category", "Standard", "catalog-21-category-a"),
    Fact("BK21", "category", "Course material", "catalog-21-category-b"),
    Fact("Course material", "loan_days", "14 days", "loan-rules-2"),
    Fact("BK42", "category", "Standard", "catalog-42-category-a"),
    Fact("BK42", "category", "Short loan", "catalog-42-category-b"),
    Fact("Short loan", "loan_days", "7 days", "loan-rules-3"),
    Fact("BK99", "category", "Archive", "catalog-99-category"),
)


def follow(index, start, relations):
    """Return every answer and path of the specified length and relationship sequence."""
    paths = [(start, ())]
    for relation in relations:
        paths = [
            (fact.object, path + (fact,))
            for node, path in paths
            for fact in index.get(node, ())
            if relation is None or fact.relation == relation
        ]
    answers = defaultdict(list)
    for node, path in paths:
        answers[node].append(path)
    return dict(answers)


def report(label, answers):
    if not answers:
        print(f"  {label}: no complete evidence path")
        return
    verdict = "single answer" if len(answers) == 1 else "multiple candidates"
    print(f"  {label}: {verdict}")
    for value, paths in sorted(answers.items()):
        for path in paths:
            chain = " ".join(f"-{edge.relation}[{edge.source}]-> {edge.object}" for edge in path)
            origin = path[0].subject if path else value
            print(f"    {value} via {origin} {chain}".rstrip())


def main():
    index = defaultdict(list)
    for fact in FACTS:
        index[fact.subject].append(fact)
    for book in ("BK17", "BK21", "BK42", "BK99"):
        print(f"How long can {book} be borrowed?")
        report("Any two hops", follow(index, book, (None, None)))
        report("Category then loan period", follow(index, book, ("category", "loan_days")))


if __name__ == "__main__":
    main()
