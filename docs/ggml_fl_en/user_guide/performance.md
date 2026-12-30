# Performance

ggml-fl v0.1.0 hardware acceptance covered cloud SpacemiT K3 only. The Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP): CoreX integration was checked with a mock driver on the host, BI-V150 hardware was outside this round, and all BI-V150 measurements come from earlier hardware tests.

## ggml-fl v0.1.0 on cloud SpacemiT K3

Measured for ggml-fl v0.1.0 (2026-12-22) with SPERT 0.7.2 and `llama.cpp b13186`. The quick suite passed 59/59 checks and the separate model checks passed 60/60 across four models. Both 4B runs checked cache behavior and four-slot functionality, leaving concurrent performance unmeasured; the original model acceptance runs skipped cache and server checks for both 35B variants. The single-slot measurements below were separate.

**Throughput gain over stock `llama.cpp` on the same board's CPU.** `llama-bench` used eight threads, Flash Attention and an empty context with three repetitions and microbatch 128. PP128 processes 128 prompt tokens. TG32 generates 32 tokens in a separate test. Both sides used `-lm none` for 4B and lazy mmap for 35B.

| GGUF model | PP128 vs CPU | TG32 vs CPU |
| --- | ---: | ---: |
| `Qwen3-4B-Q4_0` | +1,133.83% | +119.62% |
| `Qwen3-4B-Q4_K_M` | +1,174.34% | +114.65% |
| `Qwen3.6-35B-A3B-UD-Q4_K_M` | +674.46% | +119.13% |
| `Qwen_Qwen3.6-35B-A3B-Q4_0` | +599.50% | +143.02% |

**4B throughput gains over CPU by starting depth.** Each variant passed 6/6 checks in a separate depth run. Each side used microbatch 512 with one sample per cell. Depth `d` counts tokens already in context. Generation slowed on both sides at greater depth, more sharply on CPU.

| 4B quantization | TG32 d0 | TG32 d1024 | TG32 d4096 | PP512 d4096 |
| --- | ---: | ---: | ---: | ---: |
| Q4_0 | +113.78% | +123.48% | +438.45% | +693.87% |
| Q4_K_M | +115.89% | +116.63% | +411.46% | +749.61% |

**Throughput vs FlagOS `afcde02`.** Nine depth-zero `llama-bench` comparisons covered four variants with lazy mmap. On 4B, `Q4_0` PP512 rose 8.41% and `Q4_K_M` PP128 rose 17.29%. TG32 was effectively flat (+0.27% and −0.08%, respectively). On 35B, PP128 rose 26.07% for `UD-Q4_K_M` and 11.23% for `Q4_0`.

**Process time.** In a separate 35B `Q4_0` probe, time outside the timed PP128 sample averaged 49.7 s on `afcde02` and 57.9 s on `5e89a45`. The cause remains open.

**4B `Q4_K_M` quality.** In the four-chunk acceptance run, forced and automatic Flash Attention each triggered a PPL warning (+2.82% vs CPU). Mean batch KLD was 0.040083. Both metrics met the +5% and 0.05 limits. Fast mode skipped single-token KLD. A separate eight-chunk check covered microbatches of 512 and 1. At 512, PPL on `5e89a45` was +1.62% relative to the CPU's final PPL (10.4350) and +3.53% relative to the KL tool's reconstructed reference (10.242750); the acceptance script uses the CPU's final PPL as its denominator.

**Single-slot HTTP serving, absolute results.** Both 4B variants completed the full prompt grid. The first two metrics use 512 fresh tokens, with server prompt time for throughput and client time to first data for TTFT. Decode adds four fresh tokens to each cached depth and generates 128 tokens. Each cell reports the median of three runs.

| 4B quantization | Server PP512 (tokens/s) | Client TTFT (ms) | Client decode d0 / d1024 / d4096 (tokens/s) |
| --- | ---: | ---: | ---: |
| Q4_0 | 281.64 | 1819.43 | 11.68 / 10.01 / 7.91 |
| Q4_K_M | 242.78 | 2110.51 | 10.03 / 8.77 / 7.12 |

With 4096 cached tokens and 110 new tokens, both variants exceeded the tool's 1 s target for first data (medians of 1304.34 and 1422.77 ms). Each 35B variant handled just two short requests at d0 with four fresh tokens and 32 generated tokens; 35B prompt lengths were not swept and concurrent throughput was not measured. Five supplemental functional checks are separate from model acceptance.

## Historical SpacemiT K3 results

These `b13186` results come from `spacemit_check.py --depth` at `eef0d2c` on K3 (`FlagOS:SpacemiT:0`, ABI v4, full offload, one graph split). Gains compare `llama-bench` throughput with the same board's CPU; `d` is the initial context depth in tokens, and the last column gives the change in perplexity.

![SpacemiT K3 Throughput Percentage Gain vs. Stock llama.cpp CPU Mode (-t 8)](../assets/spacemit-k3-perf-light.svg)

| Model | `pp128 @ d0` | `pp512 @ d4096` | `tg128 @ d0` | `tg32 @ d1024` | `tg32 @ d4096` | PPL Δ vs. CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3-0.6B-Q4_0` | **+715%** | **+294%** | **+113%** | **+89%** | **+378%** | `-0.06%` |
| `Qwen3-4B-Q4_0` | **+1,111%** | **+477%** | **+123%** | **+126%** | **+454%** | `-0.39%` |
| `Qwen3-4B-Q4_K_M` | **+996%** | **+494%** | **+105%** | **+120%** | **+405%** | `+2.94%` |

**Historical K3 `llama-server` serving (`c = 1`, `FlagOS:SpacemiT:0`).** The `b13186` runs used `spacemit_ttft.py` with `-t 8 -np 1 -c 8704 --cache-ram 0`, full offload, one split and three repeats (`grid` 239/239, `decode` 9/9). Both `Q4_0` rows were measured on 2026-12-18 at `0ba8905`; the `UD-Q4_K_M` row dates to 2026-12-16–17, before native 3-D `Q4_K` and chunk-32 Gated DeltaNet. Prompt rates use median server `prompt_ms` at depth zero. Decode uses a four-token tail, 128 generated tokens, prompt caching and `ignore_eos`.

| Model | `llama.cpp` | `pp128` | `pp512` | `pp2048` | `pp4095` | `tg128 (d0)` | `tg128 @ d1024` | `tg128 @ d4096` | KV Buffer | Peak SoC |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3-4B-Q4_0` | `b13186` | **253.1 t/s** | **268.1 t/s** | **176.7 t/s** | **119.4 t/s** | **11.52 t/s** | **9.89 t/s** | **7.82 t/s** | `1,224.0 MiB` | `60.0 °C` |
| `Qwen3.6-35B-A3B-Q4_0` | `b13186` | **87.1 t/s** | **120.2 t/s** | **121.6 t/s** | **117.9 t/s** | **10.59 t/s** | **10.42 t/s** | **10.09 t/s** | `170.0 MiB` | `58.0 °C` |
| `Qwen3.6-35B-A3B-UD-Q4_K_M` | `b13186` | **59.2 t/s** | **73.1 t/s** | **74.1 t/s** | **72.8 t/s** | **8.45 t/s** | **8.37 t/s** | **8.15 t/s** | `170.0 MiB` | `57.0 °C` |

| Model | `TPOT p50 (d0 / d1k / d4k)` | `ITL p50 / p95 / p99 @ d4k` | `E2E p50 (d0 / d1k / d4k)` | `TTFT p50 (d4k t=38 / d8k t=110)` |
| --- | ---: | ---: | ---: | ---: |
| `Qwen3-4B-Q4_0` | `86.79 / 101.07 / 127.93 ms` | `127.7 / 132.6 / 133.8 ms` | `11.14 / 12.99 / 16.51 s` | `824.4 / 3,005.5 ms` |
| `Qwen3.6-35B-A3B-Q4_0` | `94.39 / 95.97 / 99.15 ms` | `97.8 / 102.6 / 105.2 ms` | `12.18 / 12.43 / 12.85 s` | `950.1 / 1,816.0 ms` |
| `Qwen3.6-35B-A3B-UD-Q4_K_M` | `118.29 / 119.53 / 122.66 ms` | `121.5 / 126.3 / 130.1 ms` | `15.26 / 15.46 / 15.89 s` | `1,130.7 / 2,433.0 ms` |

**Historical model acceptance (`b13186`).** Model results distinguish two K3 environments; the percentages compare PP128 and TG32 with stock CPU (`-t 8`), respectively.

- **Cloud K3** (`34eec88` / `c18c26f`, SPERT 0.6.3). `Qwen3.6-35B-A3B` passed 11/11 checks for each model. `Q4_0` recorded +512% / +110% and mean KLD 0.0065; `UD-Q4_K_M` recorded +517% / +131% and mean KLD 0.0117.
- **Physical 32 GB K3** (`83e735e`, `--lazy-mmap`). `Qwen4-35B-A3B` (`qwen4exp`) passed 11/11 checks for each model. `Q4_0` recorded +688% / +117%, PPL −0.57% and mean KLD 0.0399; `Q4_K_M` recorded +747% / +105%, PPL −1.04% and mean KLD 0.0239.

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

The Iluvatar CoreX provider for BI-V150 remains a work in progress (WIP) in ggml-fl v0.1.0, and these BI-V150 numbers come from earlier hardware tests.

## Reference

Full results, reproduction commands and the investigation notes are listed in [Reference](../reference/reference.md).
