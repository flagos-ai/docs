# Qwen4-35B-A3B Q4_K_M 64K Prefill + Decode (`pp512 / tg128`, No MTP) & Serving on SpacemiT K3

Dual-bucket (`ShapeBucket/v2`: `decode [1, 1]` eager static + `prefill [2, 512]` eager dynamic, **64K context** = 256×256-token KV pages) native **C++/FTT** (`--target spacemit-k3 --codegen-backend cpp`) executable `flagmega.artifact/v3` (and precompiled `flagmega.serve-artifact/v1` published at [`FlagRelease/Qwen4-35B-A3B-FlagMega`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/spacemit-k3-q4-k-m)) for **Qwen4-35B-A3B-Q4_K_M** (30.63 GiB across 3 GGUF shards) on a single **SpacemiT K3** board (`31.3 GiB` RAM + NVMe SSD offloading for `11.5 GiB` `IQ4_NL` PLE tables and `540 MiB` `Q8_0` `token_embd`), **without MTP**.

- **Decode (`tg128` across depths `d64..d512`, 64K context, standard 4 KiB-aligned `assets/rdata.bin`, greedy, no MTP)**:
  - **`k3_runner` (`42b4de98`)**: **`8.6289 tok/s`** median at `d512` (**`115.89 ms/tok`**, `runs = [8.6289, 8.6161, 8.6426] tok/s`, peak RSS `22.31 GiB`) and **`8.7853 tok/s`** at `d64` (**`113.83 ms/tok`**) — **`+1.74%`** faster than our previous published 4K external-GGUF winner (`8.4813 tok/s` @d512) at **16× larger context**, **`+23.62%`** over S1 (`6.9804 tok/s`), **`9.61x`** over S0 (`0.8981 tok/s`), beating **all three `llama.cpp` stacks** across every context depth (`+24.05%` vs `ggml-flagos@fb09cbc` `6.9558 tok/s`, `+25.51%` vs `ggml-flagos-qwen4` `6.8752 tok/s`, `+26.90%` vs `spacemit/llama.cpp` `6.7999 tok/s` at `d512`; `+26.4%..+29.6%` at `d64`).
  - **Unified Python `ArtifactBackend` & `flagmega serve`**: **`8.4212 tok/s`** median (`118.75 ms/tok`, `runs = [8.3710, 8.4388, 8.4212] tok/s`, `pp512 = 78.97 tok/s`) via `ArtifactBackend`, and **`8.675 tok/s`** (`115.28 ms/tok`, `eval_count=128`) over live HTTP `flagmega serve /api/chat` on `baai-k3`.
- **Decode Bandwidth Utilization on `baai-k3` (`tg128@d512`, `115.89 ms/tok`; cold DRAM→TCM peak `31.27 GB/s`, single-op `k3_q8_0_linear` peak `32.23 GB/s`)**:
  - **Original Q4_K_M checkpoint active bytes (`3,363.60 MB/tok`, weights + FP16 GDN state + KV@avg576)**: **`29.02 GB/s`** (**`92.82%`** of `31.27 GB/s`; `90.05%` of `32.23 GB/s`).
  - **Actual packed DRAM bytes in `rdata.bin` (`3,131.10 MB/tok`)**: **`27.02 GB/s`** (**`86.40%`** of `31.27 GB/s`; `83.83%` of `32.23 GB/s`).
- **Prefill (`pp64..pp512`, 64K context, greedy, no MTP)**: **`79.22 tok/s`** median at `pp512` (`runs = [79.20, 79.22, 79.25] tok/s`; `pp256 = 78.26`, `pp128 = 72.68`, `pp64 = 63.97 tok/s`) — **`78.7x`** over S0 (`1.006 tok/s`), **`+9.7%`** over `ggml-flagos@fb09cbc` (`72.21 tok/s`), **`+12.7%`** over `ggml-flagos-qwen4` (`70.28 tok/s`), and **`2.33x`** over official `spacemit-com/llama.cpp@a6d4a24` (`33.96 tok/s`).
- **Numerics, Serving & Claude Code Verification**:
  - **128-token teacher-forced PPL gate**: **`PASS`** on `baai-k3` — `native PPL = 1.078142` vs canonical CPU `llama.cpp` `1.077687` (**`relative_perplexity_delta = 0.0423%`**, `<= 1.0%` limit; `first_logit_cosine = 0.9859`, exact first-token match `15 == 15`, all logits finite).
  - **Real Claude Code `2.1.358` E2E multi-turn + tool calling**: Verified 3 consecutive `--resume` turns (`session_id`, 6/6 HTTP 200 on `/v1/messages?beta=true`) invoking `Read`, `Bash` (`unittest`), and `Edit` against live `flagmega serve` on `baai-k3` (`64–68 °C`, `23 GiB` RAM used / `8.0 GiB` available).
  - **Verification gates**: `flagmega artifact verify` exit `0`, `flagmega lint --json` **`0` findings across `16` rules**, `ruff` / op stubs / docs links all green.

![Prefill backend comparison across prompt lengths](./figures/comparison-prefill.svg)

![Decode backend comparison across context depths](./figures/comparison-decode.svg)

![Optimization history](./figures/history.svg)

---

## 1. Quickstart: Serve Directly from Hugging Face Hub

A verified 64K `flagmega.serve-artifact/v1` bundle (`assets/rdata.bin` + `assets/host_tables/{0000,0001}.bin` + compiled `decode`/`prefill` `.so` libraries) is published on the `spacemit-k3-q4-k-m` branch of [`FlagRelease/Qwen4-35B-A3B-FlagMega`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/spacemit-k3-q4-k-m). On a SpacemiT K3 board, `flagmega serve` auto-detects `spacemit-k3`, downloads and SHA-256-verifies the bundle plus shared tokenizer, and serves Ollama (`/api/chat`), OpenAI (`/v1/chat/completions`), and Anthropic Messages (`/v1/messages`) APIs with zero extra CPU flags:

```sh
# Terminal 1 (on SpacemiT K3): download, verify, and serve
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega

# Terminal 2: connect Claude Code directly to FlagMega on K3
ANTHROPIC_BASE_URL=http://127.0.0.1:11434 \
ANTHROPIC_API_KEY=local \
ANTHROPIC_MODEL=FlagRelease/Qwen4-35B-A3B-FlagMega \
claude
```

---

## 2. Hardware, Environment & Measurement Boundary

| Item | Value |
| --- | --- |
| **Board & SoC** | SpacemiT K3 (`baai-k3`), 8× X100 (`policy0`, locked `2.20 GHz`, `userspace`) + 8× A100 with IME2 & 384 KiB TCM/core (`policy8`, locked `1.80 GHz`, `userspace`), `32,828,820 KiB` (`31.3 GiB`) LPDDR5, 931 GB NVMe SSD |
| **OS & Toolchain** | Linux `6.18.3-generic #1.0.5.4 SMP PREEMPT_DYNAMIC riscv64`, `riscv64-linux-gnu-g++-15` (`Bianbu 15.2.0`), `-O3 -march=rv64gcv_zfh_zvfh_zba_zbb_zbs_zicbop_zihintpause_zawrs_zicond_zvbb -ffp-contract=off` (no fast-math), `libspert` resident A100 spin-pool |
| **FlagMega Revision** | `e29409fc9d6c0575947d8cbdad0002ec2aeec9c7` (`--target spacemit-k3 --codegen-backend cpp`) |
| **Checkpoint** | `Qwen4-35B-A3B-Q4_K_M` (3 GGUF shards at `/mnt/nvme/models/ggml-org-Q4_K_M`, `30.63 GiB` total; 40 layers = 30 GDN + 10 QSA, 256 routed `Q4_K` experts Top-8 + shared `Q8_0` expert, 4-stream HC, `IQ4_NL` PLE + `Q8_0` `token_embd` staged from NVMe SSD) |
| **Published Artifact** | 64K standard `rdata.bin` dual-bucket build `qwen4-k3-64k-v2-full` (`flagmega.artifact/v3`, `decode [1,1]` + `prefill [2,512]`, `context = 65536`, `rdata.bin = 21,853,659,136` bytes, `artifact_sha256: 42b4de983a644286ac9772a836aef6c685a94c075dc979219128212a077dcf52`, pinned in [artifacts/published.json](./artifacts/published.json)) and matching `flagmega.serve-artifact/v1` (`4e0b9089...`) on Hugging Face Hub |
| **Boundary** | Warm batch-1 greedy `pp64..512 / tg128@d64..512` (no MTP) on idle `baai-k3` (`55–59 °C`) with NVMe SSD staging enabled, excluding model load, compilation, and 1 warmup run (`3` measured runs). Every FlagMega `tg128@dN` run times 128 decode steps **after** prefilling the `N`-token prompt (`KV = N..N+128`). |

---

## 3. Measured Performance vs `llama.cpp` Stacks on `baai-k3`

### 3.1 Multi-Scenario Prefill & Decode Comparison (`baai-k3`, Locked Clocks `[2.20, 1.80] GHz`, 3 Warm Runs Each)

Measured on the same `baai-k3` board, same checkpoint (`/mnt/nvme/models/ggml-org-Q4_K_M/Qwen4-35B-A3B-Q4_K_M-00001-of-00003.gguf`), and locked clocks (`policy0 = 2.20 GHz`, `policy8 = 1.80 GHz`, `userspace`) across all 4 prompt lengths (`pp64`, `pp128`, `pp256`, `pp512`) and all 4 decode context depths (`tg128@d64`, `tg128@d128`, `tg128@d256`, `tg128@d512`). These exact measurements back [comparison-prefill.svg](./figures/comparison-prefill.svg) and [comparison-decode.svg](./figures/comparison-decode.svg).

#### Prefill Throughput (`tokens/s`, Median of 3 Warm Runs)

| Backend | `pp64` | `pp128` | `pp256` | `pp512` |
| :--- | ---: | ---: | ---: | ---: |
| **FlagMega 64K `rdata.bin` (`42b4de98`)** | **`63.97`** | **`72.68`** | **`78.26`** | **`79.22`** |
| `ggml-flagos@fb09cbc` (`llama-bench`, `-ub 512`) | `62.46` | `67.18` | `71.62` | `72.21` |
| `ggml-flagos-qwen4` (`llama-bench`, `-ub 512`) | `62.84` | `66.79` | `70.32` | `70.28` |
| `spacemit/llama.cpp` (`llama-bench`, `-ub 128`) | `28.81` | `34.28` | `33.97` | `33.96` |
| **FlagMega vs best `ggml-flagos`** | **`+1.8%`** | **`+8.2%`** | **`+9.3%`** | **`+9.7%`** |
| **FlagMega vs `spacemit/llama.cpp`** | **`2.22x`** | **`2.12x`** | **`2.30x`** | **`2.33x`** |

#### Decode Throughput (`tokens/s`, Median of 3 Warm Runs, `tg128` at Context Depth `d`)

| Backend | `tg128@d64` | `tg128@d128` | `tg128@d256` | `tg128@d512` |
| :--- | ---: | ---: | ---: | ---: |
| **FlagMega 64K `rdata.bin` (`42b4de98`)** | **`8.7853`** | **`8.6982`** | **`8.7423`** | **`8.6289`** |
| `ggml-flagos@fb09cbc` (`llama-bench`) | `6.7791` | `6.7634` | `6.9760` | `6.9558` |
| `ggml-flagos-qwen4` (`llama-bench`) | `6.9477` | `6.9226` | `6.8829` | `6.8752` |
| `spacemit/llama.cpp` (`llama-bench`) | `6.8364` | `6.8076` | `6.8315` | `6.7999` |
| **FlagMega vs best `ggml-flagos`** | **`+26.4%`** | **`+25.6%`** | **`+25.3%`** | **`+24.1%`** |
| **FlagMega vs `spacemit/llama.cpp`** | **`+28.5%`** | **`+27.8%`** | **`+28.0%`** | **`+26.9%`** |

### 3.2 End-to-End `pp512 / tg128` Audit History (No MTP, 3 Measured Runs Each)

| Stack / Run | `pp512` Median (`tok/s`) | `pp512` Runs (`tok/s`) | `tg128` Median (`tok/s`) | `tg128` Runs (`tok/s`) | `tg128` (`ms/tok`) | Numerics |
| :--- | ---: | :--- | ---: | :--- | ---: | :---: |
| Official `spacemit-com/llama.cpp@a6d4a24` (`SPACEMIT0`) | `33.39` | `[33.24, 33.39, 33.43]` | `6.4664` | `[6.469, 6.466, 6.453]` | `154.65` | Ref |
| `ggml-flagos-qwen4 + llama.cpp` (`FlagOS:SpacemiT:0`) | `71.13` | `[71.11, 71.13, 71.22]` | `6.7351` | `[6.735, 6.727, 6.739]` | `148.48` | Ref |
| `ggml-flagos@fb09cbc + llama.cpp` (`sota_e2e-8fed19`) | `68.58` | `[68.58, 68.55, 68.61]` | `6.9037` | `[6.9202, 6.9037, 6.6587]` | `144.85` | Ref |
| FlagMega S0 Native Baseline (`baseline-156681`) | `1.006` | `[1.006, 1.006]` | `0.8981` | `[0.8999, 0.8964]` | `1113.40` | `pass` |
| FlagMega S1 Winner (`candidate-682c3e`, `g001`) | `80.53` | `[80.40, 80.55, 80.53]` | `6.9804` | `[6.9804, 6.9814, 6.9756]` | `143.26` | `pass` (strict) |
| FlagMega BW90 4K External-GGUF (`c66166a7`, `g004`) | `80.01` | `[80.10, 80.01, 79.96]` | `8.5094` | `[8.5094, 8.5171, 8.4868]` | `117.52` | `pass` (PPL 0.149%) |
| **FlagMega 64K `rdata.bin` v2 `k3_runner` (`42b4de98`, `g005`, published)** | **`79.22`** | `[79.20, 79.22, 79.25]` | **`8.6289`** | `[8.6289, 8.6161, 8.6426]` | **`115.89`** | **`pass` (PPL 0.042%)** |
| **FlagMega 64K `rdata.bin` v2 `ArtifactBackend` (`42b4de98`, Python)** | **`78.97`** | `[79.05, 78.71, 78.97]` | **`8.4212`** | `[8.3710, 8.4388, 8.4212]` | **`118.75`** | **`pass` (PPL 0.042%)** |

### 3.3 Optimization Progression Across Loops (`S0 -> g001 -> g002 -> g003 -> g004 -> g005`)

| Stage / Milestone | `pp512` (`tok/s`) | `tg128@d512` (`tok/s`) | Numerics | Primary Architectural Wins |
| :--- | ---: | ---: | :---: | :--- |
| **S0 Baseline** (`baseline-156681`) | `1.006` | `0.8981` | `pass` | Native C++/FTT dual-bucket + NVMe SSD offloading (`15.3 GiB` RSS) |
| **Loop 1 (`g001`, S1 Winner)** | `80.53` | `6.9804` | `pass` (strict) | `Q8PanelV2`, lossless `Q4PanelV2`, `BF16PanelV2`, 8×A100 IME2+TCM 4-stream stagger, pure-A100 GDN (`-20.6 ms/tok`), paired GQA, subnormal-safe BF16 IME2 prefill, F1–F6 fusions |
| **Loop 2 (`g002`, BW90 Sprint 8)** | `80.58` | `7.9470` | `pass` | 40/40 `moe_super_block` + `attn_hc_pre_block` + `mlp_hc_pre_block`, 30/30 `gdn_conv_recurrent_out` (FP16 state), 10/10 `qsa_bf16_pair_cached`, `BindingCache` |
| **Loop 3 (`g003`, BW90 Sprint 12)** | `77.12` | `8.4175` | `pass` (PPL) | Q8 compaction (`panels-v9`) for router + 4 BF16 shapes + 2-tile shared-`pa` `q4_ime2_dot2_tcm_prepacked` |
| **Loop 4 (`g004`, BW90 Final 4K)** | `80.20` | `8.4813` (`8.5094` standalone) | `pass` (PPL 0.149%) | BF16 dual panels (`panels-v8`) restoring `pp512` + `vle8` `u2` TCM copy + `100 KiB` Q8 burst budget |
| **Loop 5 (`g005`, 64K `rdata.bin` v2, Published `42b4de98`)** | **`79.22`** | **`8.6289`** (`115.89 ms/tok`, `d64 = 8.7853`, **92.82%** ckpt / **86.40%** packed BW) | **`pass` (PPL 0.042%)** | **16× context (64K)** over standard **4 KiB page-aligned `assets/rdata.bin`** (`-2.5..3.0 ms/tok` TLB/bank-conflict recovery), 2 MiB-aligned anonymous THP streaming with per-chunk `POSIX_FADV_DONTNEED` (`100%` 2 MiB THP), packed epilogue `hc_projection` GEMVs (`n348`/`n355`), `q8_compact_tails` binding fix, zero-miss CPU `BindingCache`, and vectorized NumPy `IQ4_NL` + LRU host staging (`0.15 ms/tok`) |

---

## 4. Execution Graph & Kernel Profiles

![Per-operator device time](./figures/operator-latency.svg)

![Execution graph trace](./figures/graph-trace.svg)

![Q8_0 dense linear microbenchmark](./figures/kernel-k3_q8_0_linear.svg)

![Q8_0 dense linear swimlane](./figures/kernel-swimlane-k3_q8_0_linear.svg)

![Q4_K MoE routed GEMV microbenchmark](./figures/kernel-k3_q4k_moe.svg)

![Q4_K MoE swimlane](./figures/kernel-swimlane-k3_q4k_moe.svg)

![GDN and QSA sequence swimlane](./figures/kernel-swimlane-k3_gdn_qsa_seq.svg)

### Key SpacemiT K3 Engineering Takeaways
1. **Even/Odd 4-Stream TCM Staging (`q8_kernels.h`, `q4_kernels.h`, `bf16_kernels.h`)**: On K3 LPDDR5, 16 concurrent memory streams thrash row buffers (`17–25 GB/s`). Staging weights into each A100 core's 384 KiB TCM using 2×-unrolled `RVV e8, m8` loads with 4-stream pair staggering (`pair_turn[4]`) hides 100% of compute behind DRAM transfers, sustaining **`31.0–32.2 GB/s`** (`k3_q8_0_linear`: **`0.8296 ms`**, beating `ggml-flagos` `0.894 ms` by **`-7.2%`** with `max_abs = 0.0`).
2. **4 KiB Page-Aligned `rdata.bin` & 2 MiB THP Streaming (`plan_builder.py`, `machine.py`, `runtime.h`)**: Aligning every `rdata` weight entry to 4 KiB (only `+1.2 MiB` out of `21.85 GB`) eliminates LPDDR5 sub-page/row-buffer misalignment across all 40 layers + `lm_head` (`-2.5 to -3.0 ms/tok`), while streaming `rdata.bin` in 64 MiB chunks into a 2 MiB-aligned `MAP_PRIVATE | MAP_ANONYMOUS` THP arena with per-chunk `POSIX_FADV_DONTNEED` achieves **100.0% 2 MiB THP** coverage (`22.3 GiB` RSS at 64K context) with zero ext4 page-cache bloat.
3. **Eliminating X100-to-A100 Dirty-State Coherency Thrashing (`-20.6 ms/tok`)**: Running `gdn_recurrent` on X100 (`2.1 MiB` state/layer) penalized every downstream A100 GEMV in all 30 linear layers by `25–64%`. Moving all 32 GDN heads onto A100 (`FLAGMEGA_K3_GDN_A100_HEADS=32`) eliminated the cross-cluster coherency stall immediately, while tiny scalar/streaming ops (`staged_routing`, `hc_post_inject_add`) run inline on caller CPU 0 (`2.2 GHz`) with zero dispatch overhead.
4. **Zero-Miss Serving Path (`host_staging.py`, `backend.py`, `launch.cpp.jinja`)**: Disabling ping-pong buffer swaps on CPU and copying `next_history -> history` in-place keeps every decode pointer invariant so `BindingCache` achieves 100% hits across all decode steps (eliminating `117,376` C→Python callbacks per `tg128`), while pure-NumPy vectorized `IQ4_NL` decoding (`92.5x` faster than 16× PyTorch calls) with 64K/4K row LRUs holds NVMe host staging to **`0.15 ms/tok`**.

---

## 5. Reproducing Compilation, Verification & Benchmarks

```bash
export PATH="$PWD/.venv/bin:$PATH"
WORK_DIR="examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m"
OUT_DIR="$WORK_DIR/.local/repro-artifact"

# When compiling/running from a non-RISC-V host, point to your SpacemiT K3 SSH host:
export FLAGMEGA_K3_BUILD_HOST="<your-k3-ssh-host>"
export FLAGMEGA_K3_HOST="<your-k3-ssh-host>"

# 1. Compile self-contained 64K dual-bucket C++/FTT executable targeting SpacemiT K3
#    (packs all K3 hardware panels into 4 KiB-aligned assets/rdata.bin and PLE/token_embd into assets/host_tables/*.bin)
FLAGMEGA_K3_Q8_BF16_PANELS=1 FLAGMEGA_K3_Q8_ROUTER_PANEL=1 FLAGMEGA_QWEN4_MAX_CONTEXT=65536 \
  python "$WORK_DIR/compile.py" \
    --checkpoint "/mnt/nvme/models/ggml-org-Q4_K_M/Qwen4-35B-A3B-Q4_K_M-00001-of-00003.gguf" \
    --output "$OUT_DIR"

# 2. Verify executable artifact integrity (assets/rdata.bin, host_tables, and IR buffer plan)
flagmega artifact verify "$OUT_DIR" --json

# 3. Benchmark warm pp512 / tg128 on SpacemiT K3 (PPL-verified 0.0423% delta vs canonical CPU llama.cpp;
#    8.63 tok/s @d512, 8.79 tok/s @d64, 79.22 tok/s pp512)
"$OUT_DIR/k3_runner" "$OUT_DIR" "<prompt-token-ids>" --steps 128 --runs 3 --warmup 1

# 4. Serve directly via FlagMega's unified Ollama/OpenAI/Anthropic HTTP server on SpacemiT K3:
flagmega serve "$OUT_DIR" \
  --checkpoint "/mnt/nvme/models/ggml-org-Q4_K_M"
```
