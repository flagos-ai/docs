# Reference

Measurement reports and investigation notes maintained in the upstream repository. The entries below link to the source files; their contents are not copied into this site.

| Document | What it covers |
| --- | --- |
| [SpacemiT K3 benchmarks and reproduction](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-benchmarks.md) | Cloud and historical K3 throughput, accuracy, single-slot serving, operator and model coverage records, and the commands that reproduce the measurements. |
| [Qwen4-35B-A3B on physical K3](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-qwen4-results.md) | Verification, acceptance, KLD isolation probes and operator profiling across the Qwen4 optimization phases. |
| [SpacemiT K3 FlagGems AOT investigation](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-flaggems-aot-investigation.md) | Whether AOT-compiled FlagGems Triton kernels can complement or replace the native RVV/IME2 kernels, and the decision not to adopt AOT for this release. |
| [Iluvatar BI-V150 long-context serving and acceptance](https://github.com/flagos-ai/ggml-fl/blob/main/docs/iluvatar-biv150-benchmarks.md) | BI-V150 serving measurements, CoreX `ivcore11` AOT engineering rules and the historical 96/96 model acceptance checks. |
| [K3 test results (CSV)](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-test-results.csv) | Raw per-run test results behind the K3 tables. |

Summaries of these measurements are on [Performance](../user_guide/performance.md).
