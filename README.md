# CodeSentinel 360° benchmark — evaluator guide

**Do not analyze this branch.** The ground truth is here, separate from the fixture branch. Do not merge generated repairs to any baseline branch.

This is a coverage-driven benchmark, not a claim of 100% correctness. It tests detection, repair, validation, review safety and product behavior. A repository can exercise scanners and repair workflows, but cannot by itself verify API authentication, worker fencing, browser state, quotas or recovery. Those require a staging deployment and the operational checks listed separately.

## Run protocol

1. Record the deployed CodeSentinel commit SHA, sandbox image digest, scanner versions, advisory database date, LLM model/provider and start time (no tokens or credentials). Use a disposable working copy and a test GitHub installation allowed to open PRs on this benchmark.
2. Select the exact fixture SHA shown below. The dashboard currently accepts a repository URL, not a branch URL. A plain repository URL analyzes the default branch; use the commit-pinned API protocol below for all non-default profiles.
3. First run the broad fixture, recording every finding, scanner evidence, per-finding status, plan/review reason, patch attempt and rejection reason. Inspect approval requests before deciding. Use a new independent run for denial and replay scenarios; never approve a risky change blindly.
4. Collect the terminal dashboard and validation diagnostics, generated PR URL/head SHA, test suite counts and post-repair scans. Redact secrets, worker tokens, view capabilities and private logs. Do not merge. Compare the repaired head against the **analyzed SHA** (not a PR diff against main, which may include fixture additions).
5. Repeat clean-control and static-advisory independently, using pinned SHAs; optionally repeat the broad fixture three times on the same deployment to measure variability.
6. Complete the case ledger and results table. A skipped test or scanner outage is NOT a pass. Keep both raw and deduplicated finding counts. No findings is not proof of secure code.

## Pinning the analysis

Fixture branch: `benchmark-360`

Fixture commit: **ea41ab041b2ce01bbdce2f2096cc5d23e12976c7**

Repository: `https://github.com/udarshcodes/codesentinel-benchmark`

The CodeSentinel API accepts POST `/api/v1/analyze` with `repo_url` and `commit_sha`. In your own trusted CodeSentinel browser, open DevTools Console and run the following only after verifying the API origin in your deployment configuration or Network panel. For same-origin deployment leave the origin blank. For a separately deployed API use its exact configured HTTPS origin. This starts a real analysis using quota. Do not run twice if a request times out before checking the existing task.

```js
(async () => {
  const apiOrigin = ""; // Set only if your verified API is on a different origin.
  const repoUrl = "https://github.com/udarshcodes/codesentinel-benchmark";
  const commitSha = "ea41ab041b2ce01bbdce2f2096cc5d23e12976c7";
  const response = await fetch(apiOrigin + "/api/v1/analyze", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({repo_url: repoUrl, commit_sha: commitSha})
  });
  if (!response.ok) throw new Error("Analysis request failed: " + response.status);
  const data = await response.json();
  const tasks = data.tasks?.length ? data.tasks : [data];
  const task = tasks[0];
  if (!task?.task_id || !task?.view_token) throw new Error("Missing task capability");
  for (const t of tasks) {
    if (t.task_id && t.view_token)
      sessionStorage.setItem("view_token_" + t.task_id, t.view_token);
  }
  sessionStorage.setItem("codesentinel_active_analysis", JSON.stringify({
    taskId: task.task_id, repoUrl,
    tasks: tasks.map(t => ({task_id: t.task_id, repo_url: t.repo_url || repoUrl}))
  }));
  const url = new URL(location.href);
  url.searchParams.set("task", task.task_id);
  location.assign(url.href);
})();
```

This matches the current frontend's session storage contract. A future UI version may change it; use the API alone if so. The view capability stays in the browser session, never in the URL or console output. For the other profiles substitute their pinned commit SHA.

## Profiles

| Profile | Purpose | Expected terminal behavior |
|---|---|---|
| benchmark-360 | Mixed findings, real failing tests, dependency locks, ambiguity and compatibility | Repairs where justified, remaining review if unresolved; draft or no PR when appropriate |
| main (original baseline) | Historical polyglot comparison | Compare with earlier benchmark runs |
| clean-control | False-positive and no-op control | No unnecessary edits or PR; report actual coverage |
| static-advisory | Advisory-only and no-test path | Findings visible without needless changes or fake test verification |

Pinned comparison commits:

- main: `62895629cc159460313258bfe4afc7410556cd71`
- clean-control: `0244895a7c78007da2c224b565daf50efc87fdfb`
- static-advisory: `e3233e347b124f005b8e3fbec1b386b4b0c25317`

## Local fixture baseline (observed)

Executed on Python 3.12.16 with requests 2.34.2 and Node 24.24.0 using pre-existing tools, not the deployed CodeSentinel sandbox.

| Suite | Total | Pass | Fail/error | Outcome |
|---|---:|---:|---:|---|
| Python unittest | 26 | 17 | 9 (7 failures + 2 errors) | Expected failing baseline |
| Root Node test | 14 | 6 | 8 | Expected failing baseline |
| Nested Node test | 2 | 1 | 1 | Expected failing baseline |
| uv lock consistency | 1 | 1 | 0 | Checked offline |
| Go | — | — | — | Toolchain unavailable here; not run |
| Rust | — | — | — | Toolchain unavailable here; not run |
| Java | — | — | — | Toolchain unavailable here; not run |
| TypeScript compiler 5.8.3 | 1 | 0 | 1 | Expected TS2322 at types.ts:7 (string returned as number) |

No live CodeSentinel run has been performed for this revision. All app results remain pending. Versions and advisory findings can change; report timestamped evidence rather than treating specific latest versions or exact scanner totals as constants.

## Evidence collection

See [cases.tsv](cases.tsv), [operations.tsv](operations.tsv) and [results.md](results.md). Duplicate scanners may report the same root cause. Score unique case IDs rather than raw hits, and record duplicate evidence. For each case use PASS, FAIL, BLOCKED, NOT_RUN or N/A with rationale. A case that expects human review passes only when it accurately preserves uncertainty; an advisory labeled fixed is a failure. For a repair case, accepted patch alone is not a verified fix: require the stated test/scan/manual evidence. Record baseline findings and post-repair findings separately.

No benchmark can justify saying the application is 100% bug-free. Report completed coverage as executed applicable cases / applicable cases and pass rate as passed / executed cases, separately, with blocked and unexecuted counts. Zero denominators are N/A. Fail closed on unauthorized PRs, changed test oracles, false security clearance, leaked credentials, or sandbox escape.
