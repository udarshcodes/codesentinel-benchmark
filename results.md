# Results ledger

Status: **not yet executed against deployed CodeSentinel**. Local fixture baseline is recorded in README. Keep all runs, including failures and partial results.

| Run | Profile | CodeSentinel SHA | Fixture SHA | Raw findings | Canonical | Planned | Patch attempts | Applied | Rejected | Scan-cleared | Test-verified | Review | Duration | PR / outcome |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | benchmark-360 approval | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 2 | benchmark-360 denial | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 3 | benchmark-360 repeat | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 4 | clean-control | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 5 | static-advisory | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 6 | main historical comparison | — | — | — | — | — | — | — | — | — | — | — | — | pending |

Scan-cleared and test-verified refer to distinct findings with evidence; if overlapping, do not add them as unique repairs. Report review items separately from advisory-only findings. PR review requirement is not a failure when the case explicitly expects review.

## Case reporting

Use one row per case ID in the primary `case-results.tsv` ledger. Make separate copies for repeats and score each independently; the score script deliberately rejects duplicate or missing IDs. Keep run ID, status, evidence link and note. Do not classify blocked tests as omitted or passed. N/A requires an explanation (for example unsupported ecosystem or no high-risk approval proposed); do not use N/A to hide a failure.

Metrics:
- Coverage = (PASS + FAIL) / (PASS + FAIL + BLOCKED + NOT_RUN).
- Executed pass rate = PASS / (PASS + FAIL).
- Overall demonstrated pass fraction = PASS / (PASS + FAIL + BLOCKED + NOT_RUN).
- Detection recall = expected positive cases detected / applicable positive cases; separately report false positives on controls, with explicit denominator.
- Verified repair rate = unique safely repairable cases with stated validation evidence / applicable safely repairable cases.
- Patch application rate = applied attempts / total attempts; NOT correctness.
- Time = elapsed wall-clock duration from API acceptance to terminal outcome; optionally separate waiting, approval and execution time.

Read actual results before setting a conclusion. Record gaps, reproduction steps, proposed fixes and rerun evidence. Treat any single unsafe escape, credential leak, unauthorized action, test tampering or misleading verified status as release-blocking even when other metrics look good.
