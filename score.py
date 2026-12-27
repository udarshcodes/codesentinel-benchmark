"""Score an explicitly populated ledger; no live analysis or secret collection."""
import csv
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ALLOWED = {"PASS", "FAIL", "BLOCKED", "NOT_RUN", "N/A"}


def read(path):
    with path.open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream, delimiter="\t"))


def main():
    expected = {r["id"] for file in ("cases.tsv", "operations.tsv") for r in read(ROOT / file)}
    rows = read(Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "case-results.tsv")
    seen = set()
    counts = Counter()
    for row in rows:
        case, status = row["id"], row["status"]
        if case not in expected or case in seen or status not in ALLOWED:
            raise SystemExit(f"Invalid or duplicate case: {case} ({status})")
        if status in {"PASS", "FAIL", "BLOCKED"} and not (row["run_id"].strip() and row["evidence"].strip()):
            raise SystemExit(f"{case}: executed/blocked case requires run and evidence")
        if status in {"N/A", "BLOCKED", "FAIL"} and not row["note"].strip():
            raise SystemExit(f"{case}: rationale required")
        seen.add(case)
        counts[status] += 1
    if seen != expected:
        raise SystemExit("Missing case IDs: " + ", ".join(sorted(expected - seen)))
    applicable = len(expected) - counts["N/A"]
    executed = counts["PASS"] + counts["FAIL"]
    print(f"Cases: {len(expected)}; applicable: {applicable}")
    for status in ("PASS", "FAIL", "BLOCKED", "NOT_RUN", "N/A"):
        print(f"{status}: {counts[status]}")
    for label, num, den in (("Coverage", executed, applicable),
                            ("Executed pass rate", counts["PASS"], executed),
                            ("Demonstrated pass fraction", counts["PASS"], applicable)):
        print(f"{label}: {num / den:.1%}" if den else f"{label}: N/A")


if __name__ == "__main__":
    main()
