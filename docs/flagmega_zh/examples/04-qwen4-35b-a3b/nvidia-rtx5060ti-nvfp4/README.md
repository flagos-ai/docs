# Qwen4-35B-A3B NVFP4 Prefill + DFlash2 Speculative Decode (32–256K) on NVIDIA GeForce RTX 5060 Ti 16 GB

Unified 3-bucket (`ShapeBucket/v2`: `small_t [1, 16]` transactional CUDA Graph decode & speculative verify + `prefill_short [17, 2048]` + `prefill [2049, 16384]` dynamic eager prefill) shared `flagmega.artifact/v3` compiled with pure **Triton-TLE** (`--target nvidia-sm120 --topology nvidia-rtx5060ti --placement x=1/b --codegen-backend triton`, zero `.cu` kernels) for **RadixArk/Qwen4-35B-A3B-NVFP4** with **RadixArk/Qwen4-35B-A3B-Dflash2** speculative decoding up to **262,400** context tokens on a single 16 GB **NVIDIA GeForce RTX 5060 Ti**.

- **Standard 7-Workload DFlash2 Suite (`conv, prose, struct, P=32, 128, 1024, 2048`, `gen_len=128`, greedy, `--suffix-draft 0`)**:
  - **vs `llama.cpp@e0c4891`**: **7/7 Prefill wins (`4.9×–8.3×` faster)** and **7/7 Decode wins (`1.5×–3.9×` faster)** — e.g. `P=1024` prefill **`6,863.4`** vs `1,310.4 tok/s`, `struct` decode **`430.5`** vs `110.4 tok/s`.
  - **vs `Basalt@8a71034`**: **7/7 Standard Prefill wins** (`conv 598.5` vs `452.3`, `prose 592.0` vs `379.3`, `struct 1,126.0` vs `492.5`, `P=32 659.4` vs `481.6`, `P=128 1,783.1` vs `532.6`, `P=1024 6,863.4` vs `4,260.1` [`+61.1%`], `P=2048 8,120.7` vs `7,615.6 tok/s`), and **3/13 Decode wins** at both default and strict boundaries (`struct 430.5 / 423.5` vs `421.8`, `64K 123.0 / 116.6` vs `115.1`, `256K 144.9 / 139.1` vs `137.6 tok/s`).
  - **vs FlagMega non-speculative (`--no-dflash2`)**: **`1.6×–4.0×` decode speedup** (`102.4–109.8 -> 171.7–430.5 tok/s`) with **21/21 default + 14/14 strict bit-exact greedy parity**.
- **Long-Context 8K–256K Suite (`P=8K, 16K, 32K, 64K, 128K, 256K`, `gen_len=128`, 256K Elastic-VMM INT8 KV)**: Sustains **`7,349.0–8,541.7 tok/s`** prefill (`+24.6%` faster at 256K than the previous `g019` `5,896.5 tok/s` baseline) and **`123.0–176.3 tok/s`** (`default`) / **`116.6–170.1 tok/s`** (`strict`) decode, with clean post-`256K` `conv` reset and **`15,801 MiB`** peak VRAM.
- **Verification & Precompiled Serving**: `flagmega artifact verify` exit `0` (`artifact_sha256: 68f44e75ede8a375bcaf12122de3460b9200d33cce1090a4b349c49c3277fcdc`), **0 local register spills across 9,036 checked launch bindings**, **`73.472 KB/token`** planned workspace, **13/13 deterministic** at both boundaries, `flagmega lint --json` `0` findings. Precompiled minimal `flagmega.serve-artifact/v1` bundle published on [Hugging Face (`FlagRelease/Qwen4-35B-A3B-FlagMega`, branch `nvidia-rtx5060ti-nvfp4`)](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/nvidia-rtx5060ti-nvfp4).

![Prefill comparison across standard prompts](./figures/comparison-prefill.svg)

![Decode comparison across standard workloads](./figures/comparison-decode.svg)

![Long-context prefill comparison (8K-256K)](./figures/comparison-longctx-prefill.svg)

![Long-context decode comparison (8K-256K)](./figures/comparison-longctx-decode.svg)

![P=1024 Prefill Throughput Progression](./figures/history.svg)

---

## 1. Environment & Measurement Boundary

| Item | Value |
| --- | --- |
| **GPU & Host** | NVIDIA GeForce RTX 5060 Ti 16 GB (`nvidia-sm120`, `36` SMs, `16,311 MiB` GDDR7, `448 GB/s`), `PCIe 4.0 x8` |
| **Software** | NVIDIA Driver `580.178.04`, PyTorch `2.8.0+cu128`, FlagTree `649f646c0dc5ef4c563f153425113215be359304` (Triton `3.6.0`), FlagMega `--target nvidia-sm120 --topology nvidia-rtx5060ti --placement x=1/b --codegen-backend triton` |
| **Checkpoint & Drafter** | Target: `RadixArk/Qwen4-35B-A3B-NVFP4@b5e5f103d041` (40 layers = 30 GDN + 10 QSA, 256 routed NVFP4 experts Top-8 + 1 shared expert, 4-stream `8,192` HC, Layer-2 `Q8_0` PLE, `256K` INT8-g64 paged KV); Drafter: `RadixArk/Qwen4-35B-A3B-Dflash2@162f0a55c9d0` (block size `8`, adaptive verify window) |
| **Published Artifact** | `artifact-j23a` (`flagmega.artifact/v3`, buckets `small_t [1, 16]`, `prefill_short [17, 2048]`, `prefill [2049, 16384]`, `artifact_sha256: 68f44e75ede8a375bcaf12122de3460b9200d33cce1090a4b349c49c3277fcdc`, pinned in [artifacts/published.json](./artifacts/published.json)) |
| **Boundary** | Host-visible batch-1 greedy prefill + decode with DFlash2 (`--spec 8 --suffix-draft 0`, no prompt cache), `gen_len = 128` (`127` timed decode intervals), excluding model load, JIT, CUDA Graph capture, and warmup. Both `default` (post-prefill handoff excluded from decode) and `strict` (`--strict-first-to-last`, full first-to-last host-visible token interval matching Basalt/llama.cpp stdin servers) are reported. Raw run-level numbers are recorded in local `figures/data/dflash2-j23a-results.json` (reproducible from the commands in Section 4). |

---

## 2. Measured Performance (13 Workloads: 7 Standard + 6 Long-Context 8K–256K)

### 2.1 Prefill Throughput (`tokens/s`, Median Across Measured Runs)

| Workload | Prompt (`P`) | FlagMega (`default`) | FlagMega (`strict`) | Basalt@`8a71034` | llama.cpp@`e0c4891` | vs Basalt | vs llama.cpp |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `conv` | `38` | **`598.5`** | **`596.2`** | `452.3` | `105.2` | **`+32.3%`** | **`5.69×`** |
| `prose` | `19` | **`592.0`** | **`592.5`** | `379.3` | `71.6` | **`+56.1%`** | **`8.27×`** |
| `struct` | `98` | **`1,126.0`** | **`1,127.0`** | `492.5` | `200.8` | **`+128.6%`** | **`5.61×`** |
| `p32` | `32` | **`659.4`** | **`599.3`** | `481.6` | `131.1` | **`+36.9%`** | **`5.03×`** |
| `p128` | `128` | **`1,783.1`** | **`1,705.9`** | `532.6` | `356.1` | **`+234.8%`** | **`5.01×`** |
| `p1024` | `1,024` | **`6,863.4`** | **`6,857.8`** | `4,260.1` | `1,310.4` | **`+61.1%`** | **`5.24×`** |
| `p2048` | `2,048` | **`8,120.7`** | **`8,060.4`** | `7,615.6` | `1,445.9` | **`+6.6%`** | **`5.62×`** |
| `p8k` | `8,192` | `8,283.1` | `8,281.6` | **`8,498.8`** | *(OOM/timeout)* | `-2.5%` | — |
| `p16k` | `16,384` | `8,537.8` | `8,541.7` | **`10,749.5`** | *(OOM/timeout)* | `-20.6%` | — |
| `p32k` | `32,768` | `8,336.9` | `8,347.2` | **`10,468.0`** | *(OOM/timeout)* | `-20.4%` | — |
| `p64k` | `65,536` | `8,087.6` | `8,091.5` | **`10,189.6`** | *(OOM/timeout)* | `-20.6%` | — |
| `p128k` | `131,072` | `7,785.5` | `7,793.7` | **`9,623.3`** | *(OOM/timeout)* | `-19.1%` | — |
| `p256k` | `262,144` | `7,349.0` | `7,340.6` | **`8,828.4`** | *(OOM/timeout)* | `-16.8%` | — |

### 2.2 Decode Throughput (`tokens/s`, `gen_len=128`, Greedy DFlash2)

| Workload | FlagMega (`default`) | FlagMega (`strict`) | Basalt@`8a71034` (`strict`) | llama.cpp@`e0c4891` (`strict`) | FlagMega Plain (`--no-dflash2`) | Parity & Determinism |
| :--- | ---: | ---: | ---: | ---: | ---: | :---: |
| `conv` | `174.4` | `173.2` | **`180.5`** | `58.6` | `104.9` | `exact` / `det=True` |
| `prose` | `184.1` | `182.5` | **`186.5`** | `62.6` | `109.8` | `exact` / `det=True` |
| `struct` | **`430.5`** | **`423.5`** | `421.8` | `110.4` | `106.1` | `exact` / `det=True` |
| `p32` | `215.8` | `214.3` | **`227.1`** | `75.1` | `107.2` | `exact` / `det=True` |
| `p128` | `244.1` | `242.7` | **`254.8`** | `72.4` | `106.4` | `exact` / `det=True` |
| `p1024` | `207.3` | `201.8` | **`233.1`** | `101.6` | `104.9` | `exact` / `det=True` |
| `p2048` | `171.7` | `167.7` | **`196.1`** | `108.9` | `102.4` | `exact` / `det=True` |
| `p8k` | `176.3` | `170.1` | **`212.4`** | *(OOM/timeout)* | — | `det=True` |
| `p16k` | `159.0` | `151.5` | **`178.9`** | *(OOM/timeout)* | — | `det=True` |
| `p32k` | `157.4` | `153.1` | **`181.2`** | *(OOM/timeout)* | — | `det=True` |
| `p64k` | **`123.0`** | **`116.6`** | `115.1` | *(OOM/timeout)* | — | `det=True` |
| `p128k` | `157.4` | `150.0` | **`158.9`** | *(OOM/timeout)* | — | `det=True` |
| `p256k` | **`144.9`** | **`139.1`** | `137.6` | *(OOM/timeout)* | — | `det=True` |

- **Coherence & Reset**: All 5 coherence prompts (`conv, prose, struct, p32, p1024`) match exact first-token logits (`min cosine >= 0.9999999`), all `21/21` default and `14/14` strict runs match `--no-dflash2` greedy tokens bit-for-bit, and the post-`p256k` `conv` reset matches plain greedy exactly.
- **Note on `llama.cpp@e0c4891` long-context**: At `262,400`-token capacity, `llama-server` failed with CUDA OOM allocating its `9,000 MiB` MoE cache buffer.

---

## 3. Historical Prefill Kernel Profile (`g019` Reference)

The figures below preserve the per-operator latency breakdown and swimlane traces captured for the earlier `g019` tri-bucket prefill milestone (`P=1024` baseline `4,662.61 tok/s`, superseded by `artifact-j23a` at `6,863.4 tok/s`, `+47.2%`).

![Per-operator latency profile](./figures/operator-latency.svg)

![Execution graph trace](./figures/graph-trace.svg)

| Historical Kernel Suite (`g019`, `T=1024`) | Median Latency (`ms`) | All 5 Runs (`ms`) | Highlights |
| --- | ---: | --- | --- |
| `prefill-gdn-chunked-wy` (30 layers) | `18.33` | `[18.09, 18.50, 18.33, 18.32, 18.37]` | `sm120_chunked_wy` `tl.dot` + `num_stages=3`, zero register spills |
| `prefill-qsa-flash-attn` (10 layers) | `4.91` | `[4.89, 4.93, 4.93, 4.91, 4.90]` | 128B-stride pooled INT8 QSA indexer + 128-bin packed radix top-K + register-cached `QPT=4` union FlashAttention |
| `prefill-q6k-mma` (40 layers, 160 proj) | `70.63` | `[71.18, 70.66, 70.63, 70.57, 70.56]` | Affine INT8 `Q6_K` Tensor Core MMA (`tile_n` tuned, 0 spills) |
| `prefill-hc8-residual-mma` (40 layers) | `76.96` | `[76.95, 76.94, 76.96, 76.96, 76.96]` | Outer-`g` `hc8` MMA + fused `hyper_inject + hc_pre_norm` + batched `MADV_WILLNEED` PLE host staging |
| `prefill-nvfp4-moe-and-dual-bucket` (40 layers) | `63.60` | `[63.50, 63.53, 63.63, 63.65, 63.60]` | Grouped NVFP4 MoE + async `ColdExpertPrefillStager` + tail-slot workspace/KV borrowing |

![GDN Chunked WY kernel](./figures/kernel-prefill-gdn-chunked-wy.svg)

![Q6_K MMA kernel](./figures/kernel-prefill-q6k-mma.svg)

![HC8 Residual MMA kernel](./figures/kernel-prefill-hc8-residual-mma.svg)

![NVFP4 MoE kernel](./figures/kernel-prefill-nvfp4-moe-and-dual-bucket.svg)

![QSA FlashAttention kernel](./figures/kernel-prefill-qsa-flash-attn.svg)

---

## 4. Serving from Hugging Face, Compiling & Reproducing Benchmarks

### 4.1 Direct Serving from Precompiled Hugging Face Artifact (`flagmega serve`)

The server launches the target model's precompiled cubins directly:

```bash
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware nvidia-rtx5060ti \
  --device cuda:0 \
  --fast-load
```

A bundle exported with DFlash2 assets requires `temperature=0` and uses speculative
decoding for eligible requests. The drafter requires FlagTree/Triton on the serving host.

### 4.2 Compiling & Verifying Locally

All compiler actions use the FlagMega CLI (`python -m flagmega`) targeting `nvidia-sm120` with `--codegen-backend triton`.

```bash
export CUDA_VISIBLE_DEVICES=0
WORK_DIR="examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4"
CHECKPOINT="/path/to/RadixArk-Qwen4-35B-A3B-NVFP4"
DRAFTER="/path/to/RadixArk-Qwen4-35B-A3B-Dflash2"
DRAFT_VOCAB="$DRAFTER/draft_vocab.txt"
EXPERT_PROFILE="/path/to/qwen4exp-40x256.prof"
OUT_ROOT="/path/to/scratch-volume"

# 1. Compile & verify the unified 3-bucket Artifact/v3 (small_t [1,16] + prefill_short [17,2048] + prefill [2049,16384], 256K INT8 KV)
FLAGMEGA_QWEN4_KV_QUANT=int8_g64 \
FLAGMEGA_QWEN4_MAX_CONTEXT=262400 \
FLAGMEGA_QWEN4_PREFILL_MAX_TOKENS=16384 \
FLAGMEGA_HOST_Q8_CACHE_DIR="$OUT_ROOT/host-q8-tables" \
  python3 "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --expert-profile "$EXPERT_PROFILE" \
  --hybrid-q6k-q8 \
  --enable-dflash2-verify \
  --screen-dp4a3 \
  --output "$OUT_ROOT/qwen4-sm120-256k"

python3 -m flagmega artifact verify "$OUT_ROOT/qwen4-sm120-256k" --json

# 2. Measure DFlash2 standard 7 workloads (strict host-visible first-to-last boundary)
FLAGMEGA_PLE_RAM=1 \
FLAGMEGA_PREFILL_LOOKAHEAD_THRESHOLD=8192 \
FLAGMEGA_PREFILL_ADMIT_MAX_TOKENS=512 \
FLAGMEGA_PREFILL_CPU_COLD_SHARE=0 \
FLAGMEGA_PREFILL_CLOCK_WARMUP=0 \
FLAGMEGA_VERIFY_PREFILL_MAX_TOKENS=19 \
FLAGMEGA_DFLASH2_ADAPTIVE_WINDOW=1 \
FLAGMEGA_DFLASH2_DEFER_COMMIT=1 \
FLAGMEGA_DFLASH2_PDL=1 \
FLAGMEGA_SMALL_T_CPU_COLD=0 \
FLAGMEGA_EXPERT_PROFILE="$EXPERT_PROFILE" \
  python3 "$WORK_DIR/dflash2/benchmark_dflash2.py" \
  "$OUT_ROOT/qwen4-sm120-256k" \
  --dflash2-checkpoint "$DRAFTER" \
  --draft-vocab "$DRAFT_VOCAB" \
  --prompts "$WORK_DIR/dflash2/prompts_dflash2.json" \
  --strict-first-to-last \
  --device cuda:0 \
  --runs 2 \
  --output "$OUT_ROOT/dflash2-strict.json"

# 3. Export a serve-only artifact with direct-launch cubins and DFlash2 assets
python3 -m flagmega artifact export-serve \
  "$OUT_ROOT/qwen4-sm120-256k" \
  --precompile-cubins \
  --dflash2-checkpoint "$DRAFTER" \
  --dflash2-vocab "$DRAFT_VOCAB" \
  --device cuda:0 \
  --output "$OUT_ROOT/qwen4-sm120-256k-serve" \
  --json
python3 -m flagmega artifact verify "$OUT_ROOT/qwen4-sm120-256k-serve" --json
```

---

## 5. Directory Layout

- `compile.py` — Unified `nvidia-sm120` Triton-TLE compiler entrypoint (`--enable-dflash2-verify` builds `small_t [1, 16]` + `prefill_short [17, 2048]` + `prefill [2049, 16384]`).
- `dflash2/` — DFlash2 speculative decode + prefill benchmark harnesses (`benchmark_dflash2.py`, `benchmark_sota_basalt_dflash2.py`, `benchmark_sota_llamacpp_dflash2.py`), fixed prompt suites (`prompts_dflash2.json`, `prompts_longctx.json`), parity references, and unit tests.
- `benchmark/` — Non-speculative prefill/decode benchmark harnesses, prompts, unit tests, and standalone SM120 Triton-TLE kernel microbenchmarks (`benchmark/kernels/`).
- `artifacts/` — Weight-free published `Artifact/v3` compiler outputs (`ir/bufferized_tir/final.script`, per-bucket `ir/buckets/{small_t,prefill_short,prefill}/bufferized_tir/final.script`, and `artifacts/published.json`).
- `figures/` — Provenance-pinned reproducible SVG figures and raw measurement data (`figures/data/dflash2-j23a-results.json`).
