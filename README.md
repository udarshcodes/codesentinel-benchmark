# CodeSentinel Benchmark

A deliberately faulty, synthetic, offline QA target for the CodeSentinel analysis and repair pipeline. **Not an application or a production template. Do not deploy it, expose it as a service, or install its deliberately old dependencies into a real environment.**

The repository contains small independent Python, JavaScript, TypeScript, HTML/CSS, Go, Java and Rust examples. All data is synthetic. No valid credentials, remote endpoints, production infrastructure or real user data are included. No GitHub Actions, install hooks or servers run automatically.

Start a fresh CodeSentinel analysis on the default branch. Inspect findings, patch proposals, approval requests, validation logs and PR creation. Review any generated PR without merging it; keeping the default branch faulty preserves the benchmark.

Local baseline checks (run with trusted toolchains, in an isolated temporary checkout):
- `python -m unittest discover -s tests -v`
- `node --test tests/*.test.js`
- `go test ./...`
- `cargo test --offline` (if Rust is available)
- `javac -d /tmp/codesentinel-benchmark-java javaexamples/*.java && java -cp /tmp/codesentinel-benchmark-java ReportTest` (if Java is available)

The baseline intentionally has failing assertions. Some examples are scanner-only and must not be executed with untrusted data. Java and TypeScript examples are independent standalone compilation fixtures. Dependency manifests are scanner inputs; the application tests use only built-in libraries and should not install the old dependencies.

The benchmark answer key is maintained separately, so the analyzer cannot infer expected findings from an issue list.
