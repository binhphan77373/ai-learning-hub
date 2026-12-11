"""P29. Check schema, source evidence, and arithmetic on synthetic OCR output."""

from decimal import Decimal
import json
import re


AMOUNT = re.compile(r"[0-9]{1,8}\.[0-9]{2}")
FINAL_TOTAL = re.compile(r"Amount due: (?P<amount>[0-9]{1,8}\.[0-9]{2}) USD")


class DuplicateField(ValueError):
    """A repeated field makes the source object ambiguous."""


def is_amount(value):
    return isinstance(value, str) and AMOUNT.fullmatch(value) is not None


def unique_object(pairs):
    result = dict(pairs)
    if len(result) != len(pairs):
        raise DuplicateField
    return result


def validate(raw_json, ocr_lines):
    try:
        invoice = json.loads(raw_json, object_pairs_hook=unique_object)
    except DuplicateField:
        return "duplicate field", "not checked", "not checked"
    except ValueError:
        return "invalid JSON", "not checked", "not checked"

    required = {"currency", "subtotal", "tax", "total", "evidence_id"}
    if not isinstance(invoice, dict) or set(invoice) != required:
        return "invalid schema", "not checked", "not checked"

    subtotal, tax = invoice["subtotal"], invoice["tax"]
    total, evidence_id = invoice["total"], invoice["evidence_id"]
    total_fields_valid = (
        (total is None and evidence_id is None)
        or (is_amount(total) and isinstance(evidence_id, str) and bool(evidence_id))
    )
    if (
        invoice["currency"] != "USD"
        or not is_amount(subtotal)
        or not is_amount(tax)
        or not total_fields_valid
    ):
        return "invalid schema", "not checked", "not checked"

    if total is None:
        return "valid", "missing total", "not checked"

    cited_line = FINAL_TOTAL.fullmatch(ocr_lines.get(evidence_id, ""))
    valid_evidence = cited_line is not None and Decimal(cited_line["amount"]) == Decimal(total)
    balanced = Decimal(subtotal) + Decimal(tax) == Decimal(total)
    evidence = "supported" if valid_evidence else "unsupported"
    arithmetic = "balanced" if balanced else "mismatch"
    return "valid", evidence, arithmetic


def main():
    ocr_lines = {
        "L1": "Subtotal: 12.00 USD",
        "L2": "Tax: 0.00 USD",
        "L3": "Amount due: 12.00 USD",
    }
    cropped = {line_id: text for line_id, text in ocr_lines.items() if line_id != "L3"}
    invoice = {"currency": "USD", "subtotal": "12.00", "tax": "0.00", "total": "12.00", "evidence_id": "L3"}
    # The valid amount comes last, so a parser that overwrites fields would accept it.
    duplicate_total = '{"total": "900.00", ' + json.dumps(invoice)[1:]
    cases = [
        ("Correct extraction", json.dumps(invoice), ocr_lines),
        ("Correct value, wrong line", json.dumps(invoice | {"evidence_id": "L1"}), ocr_lines),
        ("Filled total after crop", json.dumps(invoice), cropped),
        ("Null total after crop", json.dumps(invoice | {"total": None, "evidence_id": None}), cropped),
        ("Correct source, wrong subtotal", json.dumps(invoice | {"subtotal": "11.00"}), ocr_lines),
        ("Amount as JSON number", json.dumps(invoice | {"total": 12.00}), ocr_lines),
        ("Conflicting duplicate total", duplicate_total, ocr_lines),
    ]
    for title, raw_json, lines in cases:
        schema, evidence, arithmetic = validate(raw_json, lines)
        print(f"{title}: schema={schema}, evidence={evidence}, arithmetic={arithmetic}")


if __name__ == "__main__":
    main()
