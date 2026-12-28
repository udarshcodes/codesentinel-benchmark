# Results ledger

Status: **two deployed runs recorded; full benchmark pending**. Local fixture baseline is recorded in README. Keep all runs, including failures and partial results.

| Run | Profile | CodeSentinel SHA | Fixture SHA | Raw findings | Canonical | Planned | Patch attempts | Applied | Rejected | Scan-cleared | Test-verified | Review | Duration | PR / outcome |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | benchmark-360 (initial) | Not recorded | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; checkout SHA not independently logged) | 76 | 68 | 31 | 35 | 33 | 2 | 0 | 0 | 39 | Not recorded | [Draft #26](https://github.com/udarshcodes/codesentinel-benchmark/pull/26); review required |
| 1b | benchmark-360 (after CodeSentinel PR #35) | 97035f7aed802df4427142776584368348ca0dc4 (merged main; deployed SHA not independently logged) | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; checkout SHA not independently logged) | 77 | 69 | 32 | 34 | 34 | 0 | 17 | 12 | 10 | Not recorded | [Draft #27](https://github.com/udarshcodes/codesentinel-benchmark/pull/27); validation passed; security review required; incorrect PR base |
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

## Post-PR #35 rerun (2026-12-28, user-reported)

- Evidence: user dashboard and validation diagnostics; [draft #27](https://github.com/udarshcodes/codesentinel-benchmark/pull/27), [CodeSentinel #35](https://github.com/udarshcodes/codesentinel/pull/35). 77 raw detections, 69 canonical, 8 grouped duplicates, 0 dismissed/uninvestigated. 32 high/critical, 14 medium, 23 low. 32 automatic repair plan findings, 30 advisories, 7 blocking manual-review plan findings, 1 deferred cycle, 2 batch fallback findings. 34/34 patch attempts applied, 17 files in actual repair commit. Aggregate confidence 60% (heuristic, not correctness probability).
- Verification: TypeScript root build, Python (26 tests), root Node.js (14), nested Node.js (2), Go package, Rust (3), Java harness all passed. Four build commands passed, including nested npm build, Go and Cargo. The two initial per-file deferrals (TypeScript, Rust) were subsequently validated by configured project build/lint. The Rust dead-code warning remains advisory. 45 individually counted runtime tests plus successful Go and Java suites (counts not given in supplied diagnostics). UI reports 17 scan-cleared and 12 test-passed findings; the latter includes a compiler-verified TypeScript finding, not a runtime test. Do not equate 34 patch applications with 34 verified repairs.
- Security review correctly remained required: unresolved Maven and Gradle dependency upgrades, non-cryptographic PRNG review, weak password digest, literal credential and credential fallback, escaping symlink, and retained N+1 compatibility paths (2 findings, 3 residual sites). Structural circular import remains deferred. SonarQube offline/unconfigured and one dependency declaration lacks a concrete version; unused CSS detection skipped due to runtime markup. No claim of exhaustive security coverage.
- Confirmed publication mismatch: GitHub draft #27 targets `main` (base SHA 62895629cc159460313258bfe4afc7410556cd71) and shows 29 changed files; the repair commit d9298183f01ce7375adf0bd2c4549b0e22633c0b contains 17 changed files, no test files. The PR diff additionally includes benchmark fixture files/tests because the base is wrong. **Do not merge this draft into main or the vulnerable benchmark branch.** Correct targeting is a release-blocking publication issue independent of test success.
- Duration, explicit approval/denial evidence, exact deployed SHA and independent clean-control/static-advisory results remain unrecorded. Case-level score is still pending; aggregate counts alone do not establish 360-degree coverage.

- Follow-up: [CodeSentinel PR #36](https://github.com/udarshcodes/codesentinel/pull/36) fixes verified base targeting; 13 targeted local GitHub hardening tests passed. Full CI and deployed rerun pending. Keep the benchmark fixtures unchanged.
