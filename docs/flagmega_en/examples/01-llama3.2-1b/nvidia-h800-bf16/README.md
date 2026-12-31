# Llama 3.2 1B Instruct BF16 on NVIDIA H800 (Pure Triton-TLE SM90 PDL Decode)

End-to-end and per-operator batch-1 greedy decode optimization of **`meta-llama/Llama-3.2-1B-Instruct`** (`16` layers, `d_model = 2048`, `32` Q / `8` KV heads, `head_dim = 64`, `d_ff = 8192`, `vocab = 128256`, tied LM head) in **strict pure BF16** (zero FP8/INT8/FP4 precision compression, zero gate waivers) on a single **NVIDIA H800 (`80 GB` HBM3, SM90 Hopper, `132` SMs, `3,352.32 GB/s` peak HBM3 bandwidth)** using FlagMega's **pure `triton-tle` backend** (`--target nvidia-sm90 --codegen-backend triton`, `FLAGTREE_TLE=1`, zero `.cu`/`nvcc` C++ kernels).

- **Out-of-the-Box Baseline (`baseline-c58eb3`) -> Final Pure Triton-TLE SM90 PDL**:
  - **FlagMega Out-of-the-Box Baseline (`baseline-c58eb3`)**: **`717.1020 tokens/s`** (`1.3945 ms/tok` median).
  - **Hazy Megakernels SOTA (`sota_e2e-c6e6f8`, `HazyResearch/Megakernels@7309cec8`)**: **`967.5589 tokens/s`** (`1.0335 ms/tok` median on identical checkpoint, prompt, precision, and host-visible boundary).
  - **Together Compiler (`TKCC`, `arXiv:2611.14681` Fig. 6 published reference, `ISL 32 -> OSL 256`, batch 1)**: **`1137.0 tokens/s`**.
  - **FlagMega Stage 1 (`g002`, `candidate-6c09a1`, unwaived `S1` pass)**: **`930.4856 tokens/s`** (`96.17% >= 95.0%` of Hazy SOTA, `6/6` per-operator kernels beating Hazy at `106.8%–146.3%`).
  - **FlagMega Stage 2 Official `1.0%`-Noise-Promoted `best` (`g008`, `candidate-c66403`, independently verified by `final-gpt-verifier`)**: **`1151.5126 tokens/s`** (`0.86842 ms/tok` median; **`+60.58%`** vs baseline, **`+19.01%`** vs Hazy Megakernels, **`+1.28%`** vs TKCC).
  - **FlagMega Stage 2 Highest Verified `top` (`g012`, `candidate-a81124`, bare without `numactl`, independently verified by `final-gpt-verifier`)**: **`1158.7825 tokens/s` median / `1159.3677 tokens/s` peak** (`0.86297 ms/tok` median / `0.86254 ms/tok` min; **`+61.59%`** vs baseline, **`+19.76%`** vs Hazy Megakernels, **`+1.92%`** vs TKCC; `PPL = 18.8309` vs HuggingFace BF16 `18.8707`, `rel_ppl_error = 0.211%`, `32/32` greedy prefix match, `0` register spills, `0` `ttg.convert_layout`).

![Backend throughput comparison on 1x NVIDIA H800 (strict pure BF16)](./figures/comparison.svg)

![Optimization trajectory across S0, S1, and S2 loops](./figures/history.svg)

---

## 1. Environment, Contract, & Measurement Boundary

| Item | Value |
| --- | --- |
| **GPU** | `1x NVIDIA H800` (`80 GB` HBM3, `nvidia-sm90`, `132` SMs, `3,352.32 GB/s` peak HBM3 bandwidth, `50 MB` L2 cache, application clocks `1980 MHz` SM / `2619 MHz` HBM3, `700 W` power limit) |
| **Driver / CUDA / PyTorch** | NVIDIA Driver `580.173.02`, CUDA `12.8`, PyTorch `2.10.0+cu128` |
| **FlagMega / FlagTree** | FlagMega pure Triton-TLE (`--target nvidia-sm90 --codegen-backend triton`, `FLAGTREE_TLE=1`); FlagTree SM90 TLE worktree `32c8240b9201d92dbe1d39c822543a3869d62334` (`triton 3.6.0`, shared native `libtriton.so` build ID `f9e9dfd969dbbecb206004200ca7f97f1e537fba`) |
| **Checkpoint & Strict Precision** | `meta-llama/Llama-3.2-1B-Instruct` (`/root/models/Llama-3.2-1B-Instruct`): **100% pure BF16** across all `146` packed `rdata` weight tensors (`2,471,628,800` unique weight bytes), model activations, and paged KV cache; FP32 accumulation, RMSNorm, RoPE, softmax, SiLU, and output logits `[1, 128256]`; INT32 `[1]` greedy next-token output. **Zero FP8/INT8/FP4 precision compression; zero gate or trace waivers.** |
| **E2E Timing Boundary** | Host-visible batch-1 greedy decode on `1x NVIDIA H800`, **`ISL 32 -> OSL 256`** (`255` timed decode steps after untimed 32-token prefill and first output token `83017`, CUDA Graph replay enabled, pinned-host token D2H delivery, `stream.synchronize()`, and host scalar readback **included**; checkpoint load, Triton JIT, CUDA Graph capture, `3` warmups, and prefill **excluded**), `5` measured runs per evaluation (`median` primary statistic, `noise_pct = 1.0%`) |
| **Numerical Gate (`ppl_tolerance_vs_hf_bf16`)** | `flagmega artifact verify` exit `0`; finite FP32 logits `[1, 128256]` (`0` NaN, `0` Inf); paged-KV `sequence_length` advancing by `+1` per decode step; teacher-forced perplexity on `benchmark/reference_ppl.json` (`255` predictions, HuggingFace BF16 reference `hf_ppl = 18.870725734023736`) within `rel_ppl_error <= 2.0%` and `\|delta_ppl\| <= 0.20`; first greedy token `83017` |

---

## 2. End-to-End Progression (All Recorded Runs)

Every loop in `S0`, `S1`, and `S2` was evaluated on the exact frozen host-visible `ISL 32 -> OSL 256` boundary after passing `flagmega artifact verify` and `benchmark/numerics.py check`, with all 5 runs recorded verbatim (including ties and the `g010` host-wrapper regression):

| Stage / Loop | Measurement ID | Artifact SHA-256 | Median `tokens/s` | All 5 Recorded `tokens/s` Runs | Median `ms/tok` | Teacher-Forced PPL (`ΔPPL`) | vs Hazy (`967.56`) | vs TKCC (`1137.0`) |
| --- | --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| **FlagMega Baseline (`S0`)** | `baseline-c58eb3` | — | `717.1020` | `[715.5358, 717.3821, 717.1020, 713.9134, 719.0053]` | `1.3945` | `18.8707` (`0.0000`) | `74.11%` | `63.07%` |
| **Hazy Megakernels (`S0` SOTA)** | `sota_e2e-c6e6f8` | `7309cec8` (CUDA) | `967.5589` | `[966.6611, 968.6259, 961.1514, 968.8739, 967.5589]` | `1.0335` | ref BF16 | `100.00%` | `85.10%` |
| **`S1` Loop 1 (`g001`)** | `candidate-dd34e9` | `b0c8e807f6b1` | `889.7771` | `[892.2681, 889.7771, 886.9549, 892.3994, 886.3205]` | `1.1239` | `18.8707` (`-0.0000`) | `91.96%` | `78.26%` |
| **`S1` Loop 2 (`g002`, `s1_pass`)** | `candidate-6c09a1` | `fb15ccfa613e` | `930.4856` | `[930.4856, 931.6454, 928.5175, 929.3528, 931.7663]` | `1.0747` | `18.8707` (`-0.0000`) | `96.17%` | `81.84%` |
| **`S2` Loop 3 (`g003`)** | `candidate-acea50` | `518781c61c66` | `1091.8282` | `[1091.8282, 1084.2056, 1093.1585, 1092.0701, 1087.2181]` | `0.9159` | `18.8436` (`-0.0271`) | **`+12.84%`** | `96.03%` |
| **`S2` Loop 4 (`g004`)** | `candidate-a5ca2c` | `9c6d5c0c723a` | `1118.9544` | `[1118.7287, 1121.2879, 1117.6875, 1121.3951, 1118.9544]` | `0.8937` | `18.8436` (`-0.0271`) | **`+15.65%`** | `98.41%` |
| **`S2` Loop 5 (`g005`)** | `candidate-8a0f60` | `599cd449d857` | `1117.1690` | `[1114.6830, 1120.0625, 1115.5444, 1117.1690, 1120.4286]` | `0.8951` | `18.8414` (`-0.0293`) | **`+15.46%`** | `98.26%` |
| **`S2` Loop 6 (`g006`)** | `candidate-de9879` | `f5cc2e351c12` | `1120.4601` | `[1118.9391, 1120.5271, 1119.5328, 1120.5634, 1120.4601]` | `0.8925` | `18.8240` (`-0.0467`) | **`+15.80%`** | `98.55%` |
| **`S2` Loop 7 (`g007`)** | `candidate-d2d8f4` | `acafa4130bd4` | `1125.3498` | `[1125.7699, 1125.0905, 1125.3498, 1125.4065, 1125.2908]` | `0.8886` | `18.8414` (`-0.0293`) | **`+16.31%`** | `98.98%` |
| **Together Compiler (`TKCC`)** | `arXiv:2611.14681` | Published Fig. 6 | `1137.0000` | Published paper point (`ISL 32 -> OSL 256`, batch 1) | `0.8795` | — | `+17.51%` | `100.00%` |
| **`S2` Loop 8 (`g008`, `best`)** | **`candidate-c66403`** | **`e9e99480cd41`** | **`1151.5126`** | **`[1151.5126, 1152.0761, 1151.1724, 1151.6308, 1151.3980]`** | **`0.8684`** | **`18.8407` (`-0.0301`)** | **`+19.01%`** | **`+1.28%`** |
| **`S2` Loop 9 (`g009`)** | `candidate-25cabc` | `8d7179b2e2b2` | `1158.5625` | `[1158.4632, 1158.0964, 1158.6636, 1158.5625, 1159.0434]` | `0.8631` | `18.8436` (`-0.0271`) | **`+19.74%`** | **`+1.90%`** |
| **`S2` Loop 10 (`g010`, regression)** | `candidate-14ec22` | `35fa1a349d21` | `1136.6263` | `[1137.0589, 1132.7454, 1136.1581, 1137.0252, 1136.6263]` | `0.8798` | `18.8611` (`-0.0096`) | `+17.47%` | `-0.03%` |
| **`S2` Loop 11 (`g011`, bare NUMA)** | `candidate-346b14` | `381d76ddb3d0` | `1158.0420` | `[1158.6953, 1158.6215, 1157.7386, 1158.0420, 1157.6166]` | `0.8635` | `18.8330` (`-0.0377`) | **`+19.69%`** | **`+1.85%`** |
| **`S2` Loop 12 (`g012`, `top`)** | **`candidate-a81124`** | **`cbffca0c9455`** | **`1158.7825`** | **`[1158.7825, 1158.4583, 1158.4455, 1159.1555, 1159.3677]`** | **`0.8630`** | **`18.8309` (`-0.0398`)** | **`+19.76%`** | **`+1.92%`** |

*(Note: Under `task.frozen.yaml`'s `noise_pct: 1.0%` rule, `run.json` retains `g008` `candidate-c66403` (`1151.5126 tokens/s`, published under [`artifacts/`](./artifacts/published.json)) as `measurements.best` because `g009` (`+0.612%`), `g011` (`+0.567%`), and `g012` (`+0.631%`, `measurements.top = 1158.7825 tokens/s`, peak `1159.3677 tokens/s`) lie within `+1.0%` (`1163.0277 tokens/s`) of `g008`. Both `candidate-c66403` and `candidate-a81124` were independently audited and verified by the GPT Reviewer job `final-gpt-verifier`.)*

![Per-operator device latency breakdown on the pinned best artifact](./figures/operator-latency.svg)

![Recorded SM90 PDL decode execution timeline](./figures/graph-trace.svg)

---

## 3. Architecture & Optimization Highlights

### 3.1 Stage 1 (`g001`–`g002`): 128-CTA Persistent Megakernel Per-Operator Qualification (`717.10 -> 930.49 tokens/s`)

In `S1`, all **6 of 6** Llama-1B operator families in the 128-CTA cooperative megakernel were benchmarked head-to-head against `HazyResearch/Megakernels@7309cec8` on the same H800 and qualified unwaived (`96.17% >= 95.0%` E2E gate):

| Operator Family | Hazy Megakernels SOTA (ms) | FlagMega Triton-TLE `S1` (ms) | Ratio vs SOTA | Status |
| --- | ---: | ---: | ---: | :---: |
| `paged_attention_decode` (16 layers) | `0.1853` | **`0.1267`** | **`146.3%`** | qualified |
| `o_proj_residual_norm_stats` (16 layers) | `0.1433` | **`0.1009`** | **`142.0%`** | qualified |
| `down_proj_residual_norm_stats` (16 layers) | `0.2898` | **`0.2139`** | **`135.5%`** | qualified |
| `rms_lm_head_greedy` (`128256 × 2048`) | `0.2208` | **`0.1915`** | **`115.3%`** | qualified |
| `rms_mlp_gate_up_silu` (16 layers) | `0.4751` | **`0.4181`** | **`113.6%`** | qualified |
| `rms_qkv_rope_append` (16 layers) | `0.1918` | **`0.1796`** | **`106.8%`** | qualified |

### 3.2 Stage 2 (`g003`–`g012`): 82-Launch SM90 Hopper PDL + CUDA Graph Pipeline (`930.49 -> 1158.78 tokens/s`)

Consistent with prior cooperative-megakernel profiling (~`193–295 us/tok` of 128-CTA grid-wide rendezvous + HBM partition skew), `S2` replaced the 96-barrier cooperative megakernel with an **82-launch ordinary multi-CTA SM90 Programmatic Dependent Launch (`griddepcontrol.wait` / `griddepcontrol.launch_dependents`) CUDA Graph pipeline** (`0` register spills, `0` `ttg.convert_layout` across all `10` compiled SM90 cubins):

1. **Startup-Fused Register-Norm `rms_qkv_proj` + Pre-`ACQBULK` 128B Streaming Weight Prefetch (`flagmega_main_rms_qkv_proj`)**:
   - Fuses Layer-0 token embedding lookup + bounded-accurate RoPE table publication + sharded-`sum_sq` RMSNorm + Q/K/V projection + RoPE rotation + paged KV cache write into 1 kernel (`768` CTAs, `block_k = 512`, `prefetch_k = 2`, `qkv_release_mode = 'mid_k'`, `ld.global.L1::no_allocate.L2::evict_first.L2::128B.v4.b32`).
2. **Adaptive-Prefix 1D Split-free Grouped GQA Decode (`flagmega_main_rope_kv_cache_gqa_decode`)**:
   - `32` CTAs (1 CTA per query head, `8` warps, `2d_1d_tail` online softmax), issuing `griddepcontrol.launch_dependents()` before `griddepcontrol.wait()` so `o_proj_res` prefetches all `4` `512`-wide `W_o` tiles into registers concurrently with GQA, with `three_tiles` adaptive KV bounds and `specialize_advance = True` removing arrival atomics/barriers from Layers `0..14`.
3. **Near-Roofline Sharded-Norm Backend GEMV Chain (`90.1%–93.4%` Sustained H800 HBM3 Peak, `0.751872 ms` 50-Launch Median in `g012`)**:
   - **`o_proj_res` (`program_3`, `134.22 MB`)**: `256` CTAs, `TN = 8, BK = 512, W = 4, pf = 4`, `100%` pre-`gdc_wait` weight + residual prefetch, `release_mode = 'early'`, `sharded_sum_output` (`59.59 us`, `2,252 GB/s`).
   - **`rms_dense_matmul_glu` (`program_4`, `1,073.74 MB`)**: `1,024` non-persistent 8-warp CTAs (`4` CTAs/SM × `64` regs), `smem_1bar` sharded-`sum_sq` RMSNorm, `L1::no_allocate` + fractional `L2::evict_first` (`no_alloc_ef_128b`), and Wave-2-aligned **`release_mode = 'k6'` (`steps - 2`)** eliminating L2/HBM3 row-buffer thrash (`349.98 us`, **`3,068 GB/s` = `91.5%` HBM3 peak**, `+20.5 tok/s` E2E gain over `final_tile`).
   - **`down_proj_res` (`program_5`, `536.87 MB`)**: `1,024` single-wave co-resident collaborative 4-warp CTAs (`8` CTAs/SM × `64` regs, `TN = 2, BK = 1024, pf = 3, release_mode = 'mid_k'`), streaming `3,099 GB/s` (**`92.5%` HBM3 peak**, `173.22 us`) while accumulating sharded `sum_sq` for the next layer's `rms_qkv_proj`.
   - **`rms_lm_head_argmax + merge` (`program_6`, `525.34 MB`)**: `764` persistent 4-warp CTAs (`6` CTAs/SM × `80` regs, `TN = 8, BK = 256, pf = 3`, dynamic atomic tail queue + `no_alloc_ef_128b` preserving the `5.24 MB` `evict_last` KV cache in H800's `50 MB` L2 across steps), sustaining **`3,130 GB/s` (`93.4%` HBM3 peak, `167.85 us`)**.
4. **Zero-Subclass C++ `Tensor.fill_` + PCIe-Local `libnuma` Affinity & Page Migration (`src/flagmega/serving/backend.py`)**:
   - Eliminated Python `__torch_function__` / `cuStreamWriteValue32` overhead (`+16 us/tok` in `g010`) and added automatic sysfs PCIe `local_cpulist` CPU affinity + `libnuma` `numa_set_preferred` / `numa_migrate_pages` during untimed `ArtifactBackend` initialization, achieving `1158.78 tokens/s` median (`1159.37 tokens/s` peak) on bare `python benchmark/benchmark.py` runs without `numactl`.

![SM90 PDL backend swimlane trace (`g012`)](./figures/kernel-swimlane-sm90_pdl_full_slot_lm_head_and_fine_k_handoff_pipeline.svg)

![SM90 PDL frontend swimlane trace](./figures/kernel-swimlane-sm90_pdl_startup_fused_128b_qkv_and_adaptive_gqa_frontend.svg)

---

## 4. Independent Verification & Test Coverage

- **Independent GPT Reviewer (`final-gpt-verifier`, `codex exec gpt-6.2-sol high`)**:
  - Independently verified `flagmega artifact verify --json` (`exit 0`, `"ok": true`), `146` non-overlapping pure-BF16 weight tensors (`2,471,628,800` B, zero compression, zero waivers), `benchmark/numerics.py check` (`g008` `PPL = 18.8240`, `g012` `PPL = 18.8417` vs HF BF16 `18.8707`, `first_token = 83017`), exact `runs.json` match, and independent 5-run bare timing rerun on `GPU-5b5e235a-09a2-fe8b-7754-916b7eb85976` (`g008` `1151.1741 tok/s`, `-0.029%` vs recorded; `g012` `1152.9527 tok/s`, `-0.503%` vs recorded — both well inside the `1.0%` band, `verdict: "verified"`).
- **Regression & Generalization Suites**:
  - Full 32-worker CPU suite: **`10,597 passed, 68 skipped, 1 xfailed, 0 failed`** (`tests/optimize/`: `764 passed`).
  - Generalization & hygiene gate: **`0` source hygiene violations, `6/6` compiler cases, `3/3` SM topology checks (`132 / 40 / 16` SMs) passed**.

---

### CI decode gate with random weights

The NVIDIA FlagMega test workflow selects `llama` in the shared
[example gate runner](../../../ci/run-performance-gates.py). The gate generates a seeded BF16
safetensors checkpoint for the full 16-layer model, compiles batch-one decode for `nvidia-sm90`,
and verifies the executable and its PDL launches. It checks finite logits, greedy token selection,
and KV cache lengths over 128 prompt tokens and 100 greedy decode steps.

After those checks pass, five samples measure synchronized host time for 100 greedy decode steps
with GPU token selection and feedback. Each sample starts after the same 128 prompt tokens.
Checkpoint generation, compilation, loading, JIT, and prompt ingestion occur before timing.
The gate compares the median with the [recorded baseline](benchmark/random_weights_baseline.json)
for the same GPU, SM count, application clocks, and power cap when the baseline records it.
The limit is 10% median slowdown. The original H800 baseline did not record the power cap.
Other SM90 configurations report their measured latency in the CI table. The catalog result above
uses the Instruct checkpoint and measures CUDA Graph replay with host token delivery.

Run the gate from the repository root with FlagTree, FlagMega, PyTorch, and `safetensors` installed:

```sh
CUDA_VISIBLE_DEVICES=0 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python ci/run-performance-gates.py --model llama --candidate-revision "$FLAGTREE_COMMIT" \
  --candidate-flagmega "$(git rev-parse HEAD)"
```

Run the command twice for local comparisons and retain both logs. Each log includes the five
samples, median throughput in tokens/s, artifact hash, workload, hardware, power cap, driver,
PyTorch, CUDA, and both source revisions.
Use `--record-baseline --result-json <path>` on `benchmark/random_weights_gate.py` to collect
samples for a new SM90 configuration. Record the FlagTree build and power cap with the baseline.

## 5. Reproduction

Install FlagTree with TLE for NVIDIA, then FlagMega — [Installation](../../../docs/start/installation.md). Run these commands from the **repository root** with an idle NVIDIA H800 selected via `CUDA_VISIBLE_DEVICES`:

```sh
export CUDA_VISIBLE_DEVICES=0
export FLAGTREE_TLE=1

CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

# 1) Out-of-the-box CLI compile and verify (or use examples/01-llama3.2-1b/nvidia-h800-bf16/compile.py)
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --codegen-backend triton --emit-executable \
    --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact" --json

# 2) Run one decode step via CLI and verify finite FP32 logits + device-computed next_token
python - "$WORK_DIR/input.pt" <<'PYTHON'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PYTHON
flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
python - "$WORK_DIR/output.pt" <<'PYTHON'
import sys, torch
output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("Next token ID:", output["next_token"].item())
PYTHON

# 3) Run the teacher-forced BF16 perplexity gate and 5-run host-visible benchmark (ISL 32 -> OSL 256)
python examples/01-llama3.2-1b/nvidia-h800-bf16/benchmark/numerics.py check "$WORK_DIR/artifact"
python examples/01-llama3.2-1b/nvidia-h800-bf16/benchmark/benchmark.py "$WORK_DIR/artifact" \
    --device cuda:0 --runs 5 --warmups 3 --runs-json "$WORK_DIR/runs.json"
```

## Published Files

- [`compile.py`](./compile.py) — repeatable pure-BF16 SM90 Triton-TLE artifact build and checkpoint-integrity audit script.
- [`artifacts/published.json`](./artifacts/published.json) — published reviewable IR checkpoints and generated Triton-TLE kernels (`generated/generated_kernels.py`, `ir/bufferized_tir/final.script`).
- [`benchmark/benchmark.py`](./benchmark/benchmark.py) & [`benchmark/numerics.py`](./benchmark/numerics.py) — frozen host-visible `ISL 32 -> OSL 256` CUDA Graph benchmark and teacher-forced BF16 perplexity gate.
- [`figures/`](./figures/) — self-contained SVG figures published by `flagmega opt figures publish`.

## Next

- [Qwen3 1.7B on AMD RDNA](../../02-qwen3-1.7b/amd-rdna-bf16/README.md) — the AMD path.
- [Qwen3.8 27B IQ4_XS on RTX 5060 Ti](../../03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) — quantized streaming and MTP.
- [Qwen4 35B A3B IQ4_XS on NVIDIA H800](../../04-qwen4-35b-a3b/nvidia-h800-iq4/README.md) — tuned MoE decode on SM90.
- [First model](../../../docs/start/first-model.md) — the generic end-to-end walkthrough.
- [Artifacts](../../../docs/guides/artifacts.md) — what is inside the artifact directory.
