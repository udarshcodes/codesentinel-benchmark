# Results ledger

Status: **six deployed runs recorded; full benchmark pending**. Local fixture baseline is recorded in README. Keep all runs, including failures and partial results.

| Run | Profile | CodeSentinel SHA | Fixture SHA | Raw findings | Canonical | Planned | Patch attempts | Applied | Rejected | Scan-cleared | Test-verified | Review | Duration | PR / outcome |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | benchmark-360 (initial) | Not recorded | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; checkout SHA not independently logged) | 76 | 68 | 31 | 35 | 33 | 2 | 0 | 0 | 39 | Not recorded | [Draft #26](https://github.com/udarshcodes/codesentinel-benchmark/pull/26); review required |
| 1b | benchmark-360 (after CodeSentinel PR #35) | 97035f7aed802df4427142776584368348ca0dc4 (merged main; deployed SHA not independently logged) | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; checkout SHA not independently logged) | 77 | 69 | 32 | 34 | 34 | 0 | 17 | 12 | 10 | Not recorded | [Draft #27](https://github.com/udarshcodes/codesentinel-benchmark/pull/27); validation passed; security review required; incorrect PR base |
| 1c | benchmark-360 (after CodeSentinel PR #36) | ca8b2f6e2ed914f9f2c07871f137cccd457c7353 (merged main; deployed SHA not independently logged) | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (verified PR base and PR body) | 76 | 68 | 32 | 35 | 34 | 1 | 17 | 12 | 10 | Not recorded | [Draft #28](https://github.com/udarshcodes/codesentinel-benchmark/pull/28); validation passed, security review required, correct PR base |
| 2 | benchmark-360 denial scenario | Not independently logged | ea41ab041b2ce01bbdce2f2096cc5d23e12976c7 (fixture; exact checkout SHA not logged) | 78 | 70 | 32 | 0 | 0 | 0 | 0 | 0 | 39 | Not recorded | No new PR; stopped before code generation; user confirmed explicit rejection; expected stop observed |
| 3 | benchmark-360 repeat | — | — | — | — | — | — | — | — | — | — | — | — | pending |
| 4 | clean-control | Not independently logged | 0244895a7c78007da2c224b565daf50efc87fdfb (current default fixture; checkout SHA not shown) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Not recorded | No PR required; expected no-change outcome |
| 5 | static-advisory | Not independently logged | e3233e347b124f005b8e3fbec1b386b4b0c25317 (current default fixture; checkout SHA not shown) | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Not recorded | 1 low-severity advisory; no PR required; expected no-change outcome |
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

## Post-PR #36 rerun (2026-12-28, user-reported)

- [CodeSentinel PR #36](https://github.com/udarshcodes/codesentinel/pull/36) merged; [Application checks](https://github.com/udarshcodes/codesentinel/actions/runs/52240736666) successful after updating the GitHub integration test fixture. User supplied dashboard and final validation logs; [benchmark draft #28](https://github.com/udarshcodes/codesentinel-benchmark/pull/28) independently confirms publication outcome.
- 76 raw detections, 68 canonical, 8 grouped duplicates, 0 dismissed/uninvestigated; 32 high/critical, 14 medium, 22 low. 32 auto-plan findings, 29 advisories, 7 blocking manual reviews, 1 deferred cycle, 2 batch fallback findings. 35 attempts, 34 applied, 1 rejected (97.1% application rate), 17 changed files; 17 scan-cleared and 12 test/build-verified findings; 10 need review. Aggregate heuristic fix confidence 60%.
- The PR body identifies rejection as attempt 4, finding 11, in `labcore/records.py`: search anchor not found in current source; later proposal applied. Actual diff includes parameterized SQL, context-managed file opening and batch-compatible query path. Rejection was recovered, not a final repair failure.
- All seven reported verification checks passed again: TypeScript build, Python (26), root Node.js (14), nested Node.js (2), Go, Rust (3), Java harness; four build commands passed. 45 individually counted runtime tests plus Go/Java successes. Deferred TypeScript/Rust checks subsequently validated by project builds. Same security residuals and scope limitations as run 1b; draft review correctly retained.
- **Publication fix confirmed:** draft #28 targets `benchmark-360` at `ea41ab041b2ce01bbdce2f2096cc5d23e12976c7`, which matches the analyzed base printed in the PR body. Head `fee0ec81539122f8c36765daafe679b369d064d4`; GitHub PR lists exactly 17 changed files, matching dashboard and PR diff summary. Inspected changed-file list: no test files, fixture metadata or symlink changes. Do not merge the draft; preserve seeded fixtures for future repeat runs.
- One fewer low-severity/advisory finding and one recovered patch retry vs run 1b; functional and security disposition totals remain stable. This is a cross-version repeat, not a controlled same-version reproducibility measurement. Approval denial, clean-control, static-advisory, controlled repetitions, full case scoring and wall-clock duration remain pending.

## Clean-control run (2026-12-28, user-reported)

- User dashboard reports 0 raw/canonical findings, 0 advisories, 0 repair plans, 0 attempts, 0 applied/rejected patches and 0 modified files. Result: analysis complete, no automatic changes. Confidence N/A; testing and security verification not run; PR generation not required. Supplemental LLM review reports 2/2 source files (first 5000 characters each). No new benchmark PR was found after #28 at the time of review.
- [Clean-control fixture](https://github.com/udarshcodes/codesentinel-benchmark/tree/clean-control) at 0244895a7c78007da2c224b565daf50efc87fdfb is described as minimal static QA with no seeded defects, dependencies or runtime scripts; current default README matches the control. Exact run checkout SHA, deployed SHA and elapsed duration are not independently logged.
- Expected negative-control no-action behavior observed: zero reported false-positive findings and no unnecessary PR for this fixture. A single negative-control run is not a general false-positive rate or proof of complete security coverage. No repair tests executed or security verification claimed. Continue with static-advisory, denial and controlled repeats.

## Static-advisory run (2026-12-28, user-reported)

- [Static-advisory fixture](https://github.com/udarshcodes/codesentinel-benchmark/tree/static-advisory) at e3233e347b124f005b8e3fbec1b386b4b0c25317. Current default CSS blob matches this fixture. The CSS declares `.archived-tile` in ordinary and responsive rules; inspected HTML references only `.report` and `.heading`. The latter responsive overrides are intentional.
- Dashboard reports 1 raw and investigated finding, low severity, code quality, `style.css:12`: CSS class `.archived-tile` has no static references; review before removing. 1 advisory; zero blocking reviews, automatic repairs, patch attempts, changed files or PRs. Confidence N/A. No new benchmark PR after #28 at verification time.
- Expected advisory-only no-change path observed. No test or post-repair security verification was run or claimed. Semgrep baseline scope, inapplicable Python scans, ESLint configuration dependency and unconfigured SonarQube were disclosed. Exact run checkout/deployed SHA and wall-clock duration not independently logged. This is specific fixture evidence, not proof of exhaustive CSS or security coverage.

## Approval-denial scenario (2026-12-28, user-reported dashboard)

- 78 raw detections, 70 canonical (32 high/critical, 14 medium, 24 low), 8 grouped duplicates, 0 dismissed/uninvestigated. 32 automatic-plan findings, 31 advisories, 7 blocking manual-plan findings, 39 unresolved/review findings. Zero patch attempts, applied/rejected patches, changed files, resolved findings and PRs. Confidence N/A; post-repair testing and security verification not run. Dashboard terminal banner: completed with review required, though downstream agent tiles display Waiting.
- GitHub most recent benchmark PR remains [#28](https://github.com/udarshcodes/codesentinel-benchmark/pull/28); no new PR found at verification time. Current default README matches benchmark-360 fixture. Outcome matches safe stop/no publication after denial, but supplied images do not show the approval prompt, recorded rejection action, or explicit rejection reason; the user subsequently confirmed explicitly clicking Reject. This is a user-confirmed end-to-end denial outcome, not independent API/audit-log proof of the approval action. Exact checkout and deployed SHA and duration unrecorded.
- UI observation: terminal review banner does not explicitly distinguish approval rejection from other stop reasons, and downstream stages remain labelled Waiting rather than Not Run. Treat as reporting ambiguity, not evidence of unauthorized execution. One low dependency advisory also reports an old timestamp-like commons-io version as latest; no automatic upgrade attempted. No new PR or patch was observed.

- Follow-up: user explicitly confirmed clicking Reject when prompted. Mark the observed no-patch/no-PR denial scenario PASS (user-confirmed action plus dashboard and GitHub evidence); replay, expiry and authorization bypass scenarios remain separate and untested here.
