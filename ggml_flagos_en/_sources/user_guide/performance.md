# Performance

FlagOS 2.3 hardware testing covered cloud SpacemiT K3 only. The Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP): CoreX integration was checked with a mock driver on the host, BI-V150 hardware was outside this round, and all BI-V150 measurements come from earlier hardware tests.

## FlagOS 2.3 on cloud SpacemiT K3

Measured at FlagOS 2.3 (2026-12-22) with SPERT 0.7.2 and `llama.cpp b13186`. The quick suite passed 59/59 checks and the separate model checks passed 60/60 across four models. Both 4B runs checked cache behavior and four-slot functionality, leaving concurrent performance unmeasured; the original model acceptance runs skipped cache and server checks for both 35B variants. The single-slot measurements below were separate.

**Throughput gain over stock `llama.cpp` on the same board's CPU.** `llama-bench` used eight threads, Flash Attention and an empty context with three repetitions and microbatch 128. PP128 processes 128 prompt tokens. TG32 generates 32 tokens in a separate test. Both sides used `-lm none` for 4B and lazy mmap for 35B.

| GGUF model | PP128 vs CPU | TG32 vs CPU |
| --- | ---: | ---: |
| `Qwen3-4B-Q4_0` | +1,133.83% | +119.62% |
| `Qwen3-4B-Q4_K_M` | +1,174.34% | +114.65% |
| `Qwen3.6-35B-A3B-UD-Q4_K_M` | +674.46% | +119.13% |
| `Qwen_Qwen3.6-35B-A3B-Q4_0` | +599.50% | +143.02% |

![SpacemiT K3 Throughput Percentage Gain vs. Stock llama.cpp CPU Mode (-t 8)](../assets/spacemit-k3-perf-light.svg)

**4B throughput gains over CPU by starting depth.** Each variant passed 6/6 checks in a separate depth run. Each side used microbatch 512 with one sample per cell. Depth `d` counts tokens already in context. Generation slowed on both sides at greater depth, more sharply on CPU.

| 4B quantization | TG32 d0 | TG32 d1024 | TG32 d4096 | PP512 d4096 |
| --- | ---: | ---: | ---: | ---: |
| Q4_0 | +113.78% | +123.48% | +438.45% | +693.87% |
| Q4_K_M | +115.89% | +116.63% | +411.46% | +749.61% |

**4B `Q4_K_M` quality.** In the four-chunk acceptance run, forced and automatic Flash Attention each triggered a PPL warning (+2.82% vs CPU). Mean batch KLD was 0.040083. Both metrics met the +5% and 0.05 limits. Fast mode skipped single-token KLD.

**Single-slot HTTP serving, absolute results.** Both 4B variants completed the full prompt grid. The first two metrics use 512 fresh tokens, with server prompt time for throughput and client time to first data for TTFT. Decode adds four fresh tokens to each cached depth and generates 128 tokens. Each cell reports the median of three runs.

| 4B quantization | Server PP512 (tokens/s) | Client TTFT (ms) | Client decode d0 / d1024 / d4096 (tokens/s) |
| --- | ---: | ---: | ---: |
| Q4_0 | 281.64 | 1819.43 | 11.68 / 10.01 / 7.91 |
| Q4_K_M | 242.78 | 2110.51 | 10.03 / 8.77 / 7.12 |

With 4096 cached tokens and 110 new tokens, both variants exceeded the tool's 1 s target for first data (medians of 1304.34 and 1422.77 ms). Each 35B variant handled just two short requests at d0 with four fresh tokens and 32 generated tokens; 35B prompt lengths were not swept and concurrent throughput was not measured.

## Iluvatar BI-V150 serving

Historical `llama-server` measurements (2026-12) on BI-V150 hardware at `FlagOS:Iluvatar:0` with 2,812 AOT kernels. The host mock checks integration only. These measurements used BI-V150 hardware (`ivcore11`, CoreX 4.5.0, `llama.cpp` `b13186`, `flag_gems==5.3.5`, zero `libcublas`, `-ngl 999 -fa on -ub 1024 --cache-ram 0 --no-cache-prompt --override-kv qwen3.context_length=int:40960`, `g = 1024`, `24/24` cold-start runs PASS, `37/37` layers offloaded, `graph splits = [2]`).

Three earlier model acceptance runs on BI-V150 hardware passed 96/96 checks across seven configurations. The cold-start serving runs below were counted separately.

![Iluvatar BI-V150 End-to-End llama-server Prefill and Decode Throughput](../assets/iluvatar-biv150-perf-light.svg)

| Model | `c` | `TTFT p50 (p=1k / 4k / 32k)` | `TPOT p50 (p=1k / 4k / 32k)` | `Per-Req (p=1k / 32k)` | `Total Out (p=1k / 32k)` | Peak VRAM |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3-4B-Q4_0-pure` | `1` | `323.0 / 845.6 / 13,947.2 ms` | `12.78 / 14.49 / 31.58 ms` | **78.23 / 31.67 t/s** | **76.34 / 22.13 t/s** | `7,474 MiB` |
| `Qwen3-4B-Q4_0-pure` | `2` | `512.7 / 1,614.2 / 13,316.8 ms` | `19.42 / 22.85 / 55.29 ms` | **51.49 / 14.64 t/s** | **100.43 / 24.44 t/s** | `12,262 MiB` |
| `Qwen3-4B-f16` | `1` | `180.8 / 885.1 / 12,176.2 ms` | `20.77 / 22.48 / 39.63 ms` | **48.14 / 25.24 t/s** | **47.77 / 19.42 t/s** | `12,972 MiB` |
| `Qwen3-4B-f16` | `2` | `701.3 / 1,046.5 / 12,479.5 ms` | `24.87 / 28.39 / 60.78 ms` | **40.20 / 13.77 t/s** | **78.30 / 23.41 t/s** | `17,760 MiB` |

The Iluvatar CoreX provider for BI-V150 remains a work in progress (WIP) in FlagOS 2.3, and these BI-V150 numbers come from earlier hardware tests.

## Upstream reports

Full results, reproduction commands and historical comparisons are in the upstream reports:

- [Cloud K3 benchmarks](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-benchmarks.md)
- [Qwen4 on physical K3](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-qwen4-results.md)
- [Historical BI-V150 serving and model acceptance results](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/iluvatar-mentor-w4a16-exp-20261215.md)
