# CodeSentinel benchmark — extended fixture

A versioned, deliberately faulty, synthetic QA target. **Never deploy this repository or merge a generated repair PR into the benchmark baseline.** No real credentials, production data, install hooks, servers, or automatic workflows are included. HTTP calls in tests are mocked, and scanner-only functions must not be invoked with untrusted input.

The target includes Python, JavaScript, TypeScript, HTML/CSS, Go, Rust, Java, nested Node packages, and multiple dependency manifests. A separate evaluator branch contains the answer key and run protocol; do not pass that branch to the analysis service.

For a local baseline in an isolated environment using trusted toolchains:
- `python -m unittest discover -s tests -v` (requires a trusted installed requests package; HTTP is mocked)
- `node --test tests/*.test.js`
- `npm --prefix packages/labels test`
- `npm run build` (requires locked TypeScript compiler in a disposable environment)
- `go test ./...`
- `cargo test --offline`
- `javac -d /tmp/codesentinel-benchmark-java javaexamples/*.java && java -cp /tmp/codesentinel-benchmark-java ReportTest`
- `uv lock --check --offline` (registry metadata must already be cached)

Baseline failures are deliberate. Dependency versions are intentionally old and should never be installed into a production environment. Nested Maven and Gradle files are metadata-only scanner inputs, not executable suites.
