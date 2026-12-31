# Qwen4-35B-A3B IQ4_XS on NVIDIA H800 SXM 80GB (`decode-1`, Triton-TLE SM90)

End-to-end and per-operator batch-1 autoregressive decode optimization of sparse hybrid **Qwen4-35B-A3B (`qwen4`, 40 layers = 30 Gated DeltaNet + 10 QSA/DSA Paged Attention layers, 4-stream `8,192`-wide Hyper-Connections, `256` routed experts with Top-8 active + 1 shared expert + Per-Layer Embeddings `PLE`, IQ4_XS / Q5_K / Q6_K)** on a single **NVIDIA H800 SXM 80GB (`nvidia-sm90`, `132` SMs, `3.35232 TB/s` peak HBM3 bandwidth)** using FlagMega's staged Triton-TLE compiler and whole-step CUDA Graph runtime.

- **End-to-End Batch-1 Decode (`Prompt 128`, `64` generated tokens = `63` timed host-visible intervals)**: Starting from the out-of-the-box FlagMega baseline (**`8.0291 tokens/s`**, `124.5511 ms/token`, `baseline-5aed6b`), five staged `flagmega opt` loops (`S1`: `g001 -> g002 -> g003`; `S2`: `g004 -> g005`) reached **`292.0578 tokens/s`** (`3.4240 ms/token`, `runs = [289.4112, 292.0578, 292.6396] tokens/s`, `candidate-38ec3b`) — **`36.38x` faster than the initial baseline** and **`170.68%` of `llama.cpp@dd3417b` CUDA SM90 SOTA** (`171.1141 tokens/s`, `5.8443 ms/token`, `sota_e2e-aaaea3`, **`+70.68%` faster**).
- **Multi-Context Throughput (`Prompts 32 / 128 / 1024 / 2048`)**: Sustains **`291.1376 / 292.0578 / 291.1990 / 270.0928 tokens/s`** across prompt lengths `32`, `128`, `1024`, and `2048` (`3.0930 ms/step` pure GPU device time across `864` launches/step, down from `1,026` launches/step).
- **Zero-Waiver Verification & Numerical Fidelity**: `flagmega artifact verify` exit `0`; **`0` static analyzer findings** and **`0` `ttgir/convert-layout` findings** across all `216` compiled TTGIR dumps; **`0` register spill bytes** and **`0` grid-wide barriers**; byte-for-byte `CUDAGraph` vs eager tensor parity across multi-step decode; Teacher-Forced Perplexity delta vs baseline **`-0.0537%` aggregate** (`32`: `+1.9000%`, `128`: `-0.5443%`, `1024`: `-0.0513%`, `2048`: `-0.0384%`, all within `<= +1.0%` aggregate / `<= +2.0%` per-prompt).

![Backend comparison (`Prompt 128`, batch-1 greedy decode)](./figures/comparison.svg)

![Optimization milestone history (`g001 -> g005`)](./figures/history.svg)

---

## 1. Environment & Measurement Boundaries

| Item | Value |
| --- | --- |
| **GPU** | NVIDIA H800 SXM 80GB (`nvidia-sm90` / compute capability `9.0`, `132` SMs, `80 GiB` HBM3, `3.35232 TB/s` peak HBM3 bandwidth @ `2619 MHz`, SM clock `1980 MHz`, UUID `GPU-73c1a37e-d3c0-dc24-b81d-6a5563ebe677`) |
| **Driver / CUDA / PyTorch** | Driver `580.173.02`, CUDA `12.8`, PyTorch `2.10.0+cu128` |
| **FlagMega / FlagTree** | FlagMega `30e537ec04c96282df23fd19d62dd970ae2461bb` (`--target nvidia-sm90 --codegen-backend triton`); FlagTree `0.7.0+git6f669963` (`5bb7231e99cebab38d7fe418efdb61084caef0ea`, rebuilt `libtriton.so` overlay `74c0fb6da4b2e26de3b5f40b95744a1e00088cd7`, `triton 3.6.0`) |
| **Checkpoint** | `Qwen4-35B-A3B-IQ4_XS-00001-of-00003.gguf` (3 shards + sidecar `ple-Qwen4-35B-A3B-IQ4_NL.gguf`; 40 layers = 30 Gated DeltaNet + 10 QSA/DSA layers, `d_model=2048`, 4-stream `8192` Hyper-Connections, `256` routed experts / Top-8 active, `d_expert=512`, `vocab=248,320`; total packed readonly image **`19,199,719,424` B** = `19.200 GB`, active weights/token **`2,140,453,792` B** = `2.1405 GB`, active weights + GDN/KV state R+W = **`2.2757 GB/token`** at `Prompt 128`) |
| **SOTA Reference** | `llama.cpp` `1.1.1-dev` build `13059` commit `dd3417bdc5072487e8d3b2e2e631de29eefd3c23` (`-DGGML_CUDA=ON -DCMAKE_CUDA_ARCHITECTURES=90`, Release/Ninja, default `-b 2048 -ub 512`, greedy, PLE shard supplied, `cache_prompt=false`) |
| **E2E Boundary** | Host-visible batch-1 greedy decode, `64` output tokens = `63` decode intervals, median of `(last_token_ts - first_token_ts) / 63`; primary scoring workload `prompt_len = 128`, with `32 / 128 / 1024 / 2048` reported separately |
| **Numerical & Codegen Gate** | `flagmega artifact verify` exit `0`; `0` static and `0` `ttgir/convert-layout` findings (no waivers); `0` register spills; `0` grid-wide barriers; byte-for-byte `CUDAGraph` vs eager parity; finite FP32 logits at every step; Teacher-Forced Perplexity increase vs `iq4-decode-1` (`1.466366`) `<= +1.0%` aggregate and `<= +2.0%` per-prompt |

---

## 2. End-to-End Decode Progression & Multi-Prompt Results

### 2.1 Stage Progression (`Prompt 128`, Batch-1 Greedy Decode, All Recorded Runs)

| Stage / Implementation | Measurement ID | Throughput Median (`tokens/s`) | All Recorded Throughput Runs (`tokens/s`) | Latency Median (`ms/tok`) | All Recorded `runs_ms` (`ms/tok`) | Ratio vs `llama.cpp` SOTA | Agg. PPL Delta |
| --- | --- | ---: | --- | ---: | --- | ---: | ---: |
| **FlagMega Out-of-the-Box Baseline** | `baseline-5aed6b` | `8.0291` | `[7.9871, 8.0710]` | `124.5511` | `[125.2022, 123.9000]` | `4.69%` (`1.00x`) | ref (`0.00%`) |
| **`llama.cpp@dd3417b` (CUDA SM90 SOTA)** | `sota_e2e-aaaea3` | `171.1141` | `[170.0777, 172.1504]` | `5.8443` | `[5.8797, 5.8089]` | `100.00%` (`21.31x`) | — |
| **Stage 1 Loop 1 (`g001`, 7 row-task & MoE/GDN kernels)** | `candidate-f7d65e` | `15.8575` | `[15.8575, 9.9721, 15.8936]` | `63.0615` | `[63.0615, 100.2799, 62.9184]` | `9.27%` (`1.98x`) | `< +1.0%` |
| **Stage 1 Loop 2 (`g002`, zero-barrier GPU graph, eager)** | `candidate-b58638` | `24.7924` | `[25.8386, 24.7924, 23.1045]` | `40.3350` | eager (`4.9086 ms` pure GPU) | `14.49%` (`3.09x`) | `-0.1118%` |
| **Stage 1 Loop 3 (`g003`, `S1` Pass: Whole-Step CUDAGraph + PLE/Argmax)** | `candidate-3530f0` | `235.9674` | `[232.1875, 235.9674, 236.1396]` | `4.2379` | `[4.3069, 4.2379, 4.2348]` | **`137.90%`** (`29.39x`) | `-0.2573%` |
| **Stage 2 Loop 1 (`g004`, FP32-pipelined HC + `redux` Router + GDN `prep_v5`)** | `candidate-506c47` | `258.0676` | `[251.7240, 258.1138, 258.0676]` | `3.8750` | `[3.9726, 3.8743, 3.8750]` | **`150.82%`** (`32.14x`) | `-0.2642%` |
| **Stage 2 Loop 2 (`g005`, Final: MoE `DP4A` Tier `L1` + HC Epilogue Fusion + GDN `v5`)** | **`candidate-38ec3b`** | **`292.0578`** | **`[289.4112, 292.0578, 292.6396]`** | **`3.4240`** | **`[3.4553, 3.4240, 3.4172]`** | **`170.68%` (`36.38x`)** | **`-0.0537%`** |

### 2.2 Multi-Context Performance & Teacher-Forced Perplexity (`g005` Final `candidate-38ec3b`)

| Prompt Length | Run 1 (`tok/s`) | Run 2 (`tok/s`) | Run 3 (`tok/s`) | **Median Throughput (`tok/s`)** | **Median Interval (`ms/tok`)** | `g004` Median (`tok/s`) | Gain vs `g004` | Baseline PPL (`iq4-decode-1`) | **`g005` Relative PPL Delta** | Gate Limit |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **`32`** | `181.0574` | `291.1376` | `291.9781` | **`291.1376`** | **`3.4348`** | `258.1177` | **`+12.79%`** | `49.7427` | **`+1.9000%`** | `<= +2.0%` |
| **`128`** *(primary)* | `289.4112` | `292.0578` | `292.6396` | **`292.0578`** | **`3.4240`** | `258.0676` | **`+13.17%`** | `3.5729` | **`-0.5443%`** | `<= +2.0%` |
| **`1024`** | `194.6166` | `291.1990` | `291.2400` | **`291.1990`** | **`3.4341`** | `256.1433` | **`+13.69%`** | `1.1799` | **`-0.0513%`** | `<= +2.0%` |
| **`2048`** | `241.7292` | `270.5099` | `270.0928` | **`270.0928`** | **`3.7024`** | `239.5299` | **`+12.76%`** | `1.0909` | **`-0.0384%`** | `<= +2.0%` |
| **Aggregate (`32+128+1024`, `1,181` target tokens)** | — | — | — | — | — | — | — | `1.4664` | **`-0.0537%`** | **`<= +1.0%`** |

*(Note: Run 1 on newly encountered bucket lengths warms CUDA Graph capture/allocator state on the first call; all 3 timed runs are reported verbatim per `AGENTS.md` Rule #6.)*

![Final `g005` per-operator device time breakdown](./figures/operator-latency.svg)

![Recorded single-step execution timeline (`g005`, `864` launches)](./figures/graph-trace.svg)

---

## 3. HBM3 Bandwidth Analysis & Architectural Highlights

### 3.1 Active HBM3 Traffic & Per-Subsystem Bandwidth on NVIDIA H800 (`3.35232 TB/s` Peak)

Each batch-1 decode step of **Qwen4-35B-A3B IQ4_XS** touches **`2.1405 GB`** of active packed weights (`1,599.13 MB` dense weights + `541.33 MB` Top-8/256 active routed expert weights + `1.1 KB` token/PLE row lookup out of the `19.200 GB` image) plus **`135.22 MB`** of state R+W (`125.83 MB` across 30 layers of `[32, 128, 128]` FP32 GDN recurrent state + `9.39 MB` GDN conv & 10-layer QSA KV/Indexer cache at `Prompt 128`), totaling **`2.2757 GB/token`**:

| Subsystem | Launches / Step | GPU Device Time (`ms/step`) | Active Traffic (`MB/step`) | Sustained HBM3 BW (`TB/s`) | `%` of H800 `3.352 TB/s` Peak |
| --- | ---: | ---: | ---: | ---: | ---: |
| `lm_head` (`Q6_K [248320, 2048]`) | `1` | `0.1484` | `417.18` | **`2.812 TB/s`** | **`83.9%`** |
| GDN `in_proj_qkvz` (30 layers `Q5_K [12288, 2048]`) | `30` | `0.2927` | `519.05` | **`1.773 TB/s`** | **`52.9%`** |
| GDN `recurrent_core` (30 layers `[32, 128, 128]` FP32 state R+W) | `30` | `0.0801` | `125.83` | **`1.571 TB/s`** | **`46.8%`** |
| MoE `routed_bank_gate_up` (40 layers Top-8/256 `IQ4_XS` fused SwiGLU) | `40` | `0.2456` | `356.52` | **`1.452 TB/s`** | **`43.3%`** |
| Attn / GDN `output_proj` (40 layers `IQ4_XS [2048, 4096]` + PLE gate) | `39` | `0.1757` | `178.26` | **`1.015 TB/s`** | **`30.3%`** |
| MoE `routed_bank_down` (35 `IQ4_XS` + 5 `Q5_K` layers Top-8/256) | `40` | `0.1904` | `184.81` | **`0.971 TB/s`** | **`29.0%`** |
| Remaining small-payload stages (80 HC blocks, 40 Routers/Shared/Inject/PLE, GDN Prep/Norm, QSA) | `~684` | `1.9601` | `~494.0` | `0.252 TB/s` | `7.5%` |
| **Full Step (Pure GPU Device Time)** | **`864`** | **`3.0930`** | **`2,275.67`** | **`0.736 TB/s`** (`0.692` W-only) | **`21.95%`** (`20.64%` W-only) |
| **Full Step (Host-Visible E2E @ `292.06 tok/s`, vs `llama.cpp` `11.62%`)** | **`864`** | **`3.4240`** | **`2,275.67`** | **`0.665 TB/s`** (`0.625` W-only) | **`19.83%`** (`18.65%` W-only) |

Because `2.28 GB` at `3.352 TB/s` corresponds to an ideal single-stream transfer floor of `0.679 ms`, batch-1 latency across 40 hybrid MoE + 4-stream Hyper-Connection layers is governed jointly by HBM3 bandwidth on large projections (`lm_head` at `83.9%`, `qkvz` at `52.9%`) and serial CUDAGraph launch/tail latency across ~700 sub-2 MB dependent kernels.

### 3.2 Per-Operator SOTA Qualification (`Phase S1`) & Free Optimization (`Phase S2`)

Every operator family with a standalone `llama.cpp@dd3417b` CUDA SM90 counterpart exceeded SOTA in `S1`, followed by cross-operator fusion and SM90 `DP4A` / occupancy tuning in `S2`:

| Kernel Unit | Loop | `llama.cpp@dd3417b` SOTA (`ms`) | **FlagMega SM90 (`ms`)** | Measurement ID | All Recorded FlagMega Runs (`ms`) | vs SOTA / Prior |
| --- | :---: | ---: | ---: | --- | --- | ---: |
| `lm-head-row-tasks` (`Q6_K [248320, 2048]`) | `g001` | `0.22971` | **`0.16112`** | `kernel_result-293ce3` | `[0.161026, 0.161217]` | **`142.6%` of SOTA** (`1.43x`) |
| `gdn-in-projection-row-tasks` (`Q5_K [12288, 2048]`) | `g001` | `0.01217` | **`0.008952`** | `kernel_result-13c1ce` | `[0.008952, 0.008966, 0.008944]` | **`135.9%` of SOTA** (`1.36x`) |
| `attention-output-projection-row-tasks` (`IQ4_XS [2048, 4096]`) | `g001` | `0.00491` | **`0.003230`** | `kernel_result-9913f4` | `[0.003235, 0.003230, 0.003229]` | **`152.0%` of SOTA** (`1.52x`) |
| `attention-qkv-projection-row-tasks` (`Q5_K` QKV) | `g001` | `0.00679` | **`0.005375`** | `kernel_result-d984a8` | `[0.005393, 0.005375, 0.005362]` | **`126.3%` of SOTA** (`1.26x`) |
| `routed-expert-gate-up-direct` (Top-8 `IQ4_XS` SwiGLU) | `g001` | `0.00552` | **`0.004160`** | `kernel_result-308a0e` | `[0.004160, 0.004159, 0.004163]` | **`132.7%` of SOTA** (`1.33x`) |
| `routed-expert-down-direct` (Top-8 `IQ4_XS`/`Q5_K` down) | `g001` | `0.00976` | **`0.005487`** | `kernel_result-d5324e` | `[0.005487, 0.005486, 0.005492]` | **`177.9%` of SOTA** (`1.78x`) |
| `gdn-recurrent-whole-head` (`[32, 128, 128]` delta recurrence) | `g001` | `0.00231` | **`0.002282`** | `kernel_result-035cb3` | `[0.002282, 0.002283, 0.002278]` | **`101.2%` of SOTA** (`1.01x`) |
| `dsa-paged-attention-decode` (SM90 GQA split-KV paged decode) | `g002` | `0.02763` | **`0.007916`** | `kernel_result-ff3907` | `[0.007916, 0.007917, 0.007916]` | **`349.0%` of SOTA** (`3.49x`) |
| `ple-parallel-and-cudagraph-runtime` + `vocab-argmax-parallel` | `g003` | — | **`0.008436` / `0.004660`** | `kernel_result-ff0c76` / `8af6a6` | `[0.008382, 0.008474, 0.008436]` | Enabled whole-step CUDAGraph (`24.8 -> 236.0 tok/s`) |
| `hc-fp32-pipelined-gemv` + `fused-router-gemv-topk` + `gdn-recurrent-prep-fusion` | `g004` | — | **`0.4470` / `0.1405` / `0.1351`** | `kernel_result-68665b` / `fb5030` / `48e717` | `-33.0%` HC, `-25.7%` router, `-18.2%` GDN | Lifted E2E `235.97 -> 258.07 tok/s` (`+9.37%`) |
| `routed-gate-up-dp4a` (register-only `Q8_1` `DP4A` `t16w16.maxnreg-40`) | `g005` | — | **`0.215247`** (`program_69+92`) | `kernel_result-3ef345` | `[0.215409, 0.214924, 0.215247]` | **`-29.6%`** vs `g004` (`0.3059 ms/step`) |
| `routed-down-dp4a-and-inject` (`dp4a_iq4_xs_v4` / `q5_k_v4` `t8w16` + `local_c32w8`) | `g005` | — | **`0.139779`** (`program_70+93`) | `kernel_result-5006d4` | `[0.139779, 0.139880, 0.139563]` | **`-39.6%`** vs `g004` (`0.2313 ms/step`; Tier `L1` keeps 9 QSA layers `n1269` on `simt_v4 t8w16` for Prompt-32 PPL) |
| `hc-epilogue-fusion-and-norm` (post-partition `hc_down+gate` & `hc_up+collapse` fusion) | `g005` | — | **`0.493986`** (6 HC progs) | `kernel_result-e84397` | `[0.493986, 0.494586, 0.493827]` | **Removed `162` launches/step** (`1,026 -> 864`), `+18.7 tok/s` standalone |
| `gdn-recurrent-norm-fusion` (`prep_v5` `96x4` + `core` `.L2::256B`/`.cs` `maxnreg=32` + `norm_v5`) | `g005` | — | **`0.126714`** (`58_prep+core`) | `kernel_result-cb9aa8` | `[0.127143, 0.126714, 0.126679]` | **`-6.3%`** vs `g004` (`0.1353 ms/step`) |

---

## 4. Reproducing Compilation, Verification & Benchmarks

All commands use the FlagMega CLI (`python -m flagmega`) and target
`nvidia-sm90` with `--codegen-backend triton`. The tuned plan pins an edited
Python IR checkpoint. Restore it from the trusted FlagMega commit below or
supply your copy with `compile.py --ir PATH`.

```bash
export PATH="/root/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/root/repos/FlagMega/src:${PYTHONPATH:-}"
CHECKPOINT="/root/models/Qwen4-35B-A3B-IQ4_XS/Qwen4-35B-A3B-IQ4_XS-00001-of-00003.gguf"
WORK_DIR="/root/repos/FlagMega/examples/04-qwen4-35b-a3b/nvidia-h800-iq4"

# 1. Fetch the 3-shard Qwen4-35B-A3B IQ4_XS GGUF + PLE IQ4_NL sidecar (if not cached locally)
bash "$WORK_DIR/fetch_checkpoint.sh" /root/models/Qwen4-35B-A3B-IQ4_XS

# 2. Restore the tuned decision input from the repository root
mkdir -p "$WORK_DIR/.local"
git show 1fc8128edeeb530d1fc08d611101b3e634db4b7d:examples/04-qwen4-35b-a3b-iq4/nvidia-h800/artifacts/ir/unused_functions_removed/final.py \
  > "$WORK_DIR/.local/h800-boundary.py"

# 3. Compile & verify the g005 Tier-L1 executable artifact (applies tir_decisions.py + flagmega artifact verify)
python "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --ir "$WORK_DIR/.local/h800-boundary.py" \
  --output "$WORK_DIR/.local/repro-artifact"

# 4. Verify zero static analyzer findings on the compiled artifact
python -m flagmega analyze \
  --artifact "$WORK_DIR/.local/repro-artifact" \
  --format json

# 5. Run the Teacher-Forced Perplexity & finite-logits numerical gate (32 / 128 / 1024 prompts)
python "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --decisions none \
  --output "$WORK_DIR/.local/repro-baseline"

python "$WORK_DIR/numerics.py" perplexity "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/prompts.json" \
  --baseline-artifact "$WORK_DIR/.local/repro-baseline" \
  --device cuda:0 \
  --output "$WORK_DIR/.local/repro-perplexity.json"

# 6. Run the 3-round host-visible greedy decode benchmark across Prompts 32 / 128 / 1024 / 2048
python "$WORK_DIR/benchmark.py" "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/prompts.json" \
  --device cuda:0 \
  --runs 3 \
  --output "$WORK_DIR/.local/repro-benchmark.json"
```

### Full-model random-weight decode performance gate

The gate generates the 40-layer Qwen4-35B-A3B IQ4_XS GGUF and its IQ4_NL PLE
sidecar locally with seed 2026. The checkpoint uses the same tensor shapes and
quantization layout as the example and needs no model download.

From the repository root with the NVIDIA FlagTree build and `flagmega[gguf]` installed:

```bash
CUDA_VISIBLE_DEVICES=0 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python -m tests.integration.qwen4.performance_gate \
  --candidate-revision "$FLAGTREE_REVISION" \
  --candidate-flagmega "$(git rev-parse HEAD)"
```

The default [H100 baseline](../../../tests/integration/qwen4/performance_baseline.json) is
measured on the FlagTree CI runner. To measure a matching baseline on an H800,
use `--record-baseline /path/to/baseline.json --flagtree-build "build details"`
and then pass the recorded file to `--baseline`.

The gate checks finite logits and greedy token selection for 228 steps before
timing. Each of five runs measures 100 batch-one decode steps after 128 warmup
steps, including PLE staging and GPU synchronization. The gate fails if the
candidate median exceeds the matching baseline by more than 10%.

---

## 5. Committed Directory Layout

- `compile.py` — Standalone `decode-1` compiler entrypoint. It starts from the trusted local Python IR checkpoint, applies the TIR decisions, and uses the supplied GGUF checkpoint to pack weights before verifying the executable. Use `--decisions none` to compile the baseline directly from the GGUF checkpoint.
- `tir_decisions.py` — Sanitized 173-record `SelectionPlan` reproducing the winning `g005` Tier-`L1` `nvidia-sm90` TIR & launch geometry selections.
- `benchmark.py` — Multi-prompt (`32 / 128 / 1024 / 2048`) host-visible batch-1 greedy decode benchmark (`64` generated tokens = `63` timed intervals per run).
- `numerics.py` — Finite-logits check and Teacher-Forced Perplexity evaluation harness.
- `prompts.json` — Fixed benchmark & perplexity prompt suite (`32`, `128`, `1024`, `2048` tokens).
- `fetch_checkpoint.sh` — Checkpoint downloader for the 3-shard Qwen4-35B-A3B IQ4_XS GGUF and `ple-Qwen4-35B-A3B-IQ4_NL.gguf` sidecar.
- `tools/perf_case.py` — Per-operator microbenchmark case runner.
- `artifacts/` — Lightweight reviewable compiler outputs (`ir/unused_functions_removed/final.{py,il}`, `ir/bufferized_tir/final.script`, `generated/generated_kernels.py`) exported locally without binary `.bin` weights via `flagmega opt artifact publish` and SHA-256 pinned in `artifacts/published.json`.
- `figures/` — Single-snapshot provenance-pinned SVG figures (`comparison.svg`, `history.svg`, `operator-latency.svg`, `graph-trace.svg`, plus 22 `kernel-*.svg` and 22 `kernel-swimlane-*.svg` charts) and local JSON sources published by `flagmega opt figures publish --clean`.
