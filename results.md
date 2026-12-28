# Results ledger

Status: **initial deployed run recorded; full benchmark pending**. Local fixture baseline is recorded in README. Keep all runs, including failures and partial results.

| Run | Profile | CodeSentinel SHA | Fixture SHA | Raw findings | Canonical | Planned | Patch attempts | Applied | Rejected | Scan-cleared | Test-verified | Review | Duration | PR / outcome |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | benchmark-360 (initial) | Not recorded | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; checkout SHA not independently logged) | 76 | 68 | 31 | 35 | 33 | 2 | 0 | 0 | 39 | Not recorded | [Draft #26](https://github.com/udarshcodes/codesentinel-benchmark/pull/26); review required |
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

## Initial run observations (2026-12-28)

- Evidence: user dashboard screenshots and [benchmark draft #26](https://github.com/udarshcodes/codesentinel-benchmark/pull/26). 8 grouped duplicate detections, 0 dismissed or uninvestigated; 29 advisories and 8 blocking manual-review plan findings. 16 files changed. Aggregate confidence 20%; patch application rate 94.3%, **not verified repair rate**. Duration and deployed CodeSentinel SHA not supplied. Approval path not evidenced.
- Root `npm run build` failed; final test suites skipped, security verification not run. Nested Node build, Go build and Rust build passed. TypeScript fixture had no mapped compiler finding; build stdout absent in PR diagnostics. Go search anchors rejected twice and a later attempt applied. PR correctly stayed draft but targeted `main` rather than the analyzed branch; do not merge.
- Credential-file path and non-security sampling were sent to review; actual secret fallback and escaping symlink remained visible; nested Gradle and Maven findings were attributed to `pom.xml`. The exact case ledger remains unscored until evidence per individual case is collected.
- Follow-up [CodeSentinel PR #35](https://github.com/udarshcodes/codesentinel/pull/35) addresses compiler mapping, independent suite execution, build diagnostics, nested manifest paths and pathlib filename classification. Rerun after CI, merge and deployment; do not replace this failed/partial observation with a later run.
