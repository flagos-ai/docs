# Qwen-Image-2.1 NVFP4 on NVIDIA GeForce RTX 5060 Ti (100% Pure Triton-TLE Text-to-Image Pipeline)

The benchmark figures document the pre-rebase optimization runs listed below. Those runs used the original artifact revisions. The rebased code was checked with synthetic compiler and GPU regressions.

End-to-end and per-operator compiler/kernel optimization of **`BennyDaBall/Qwen-Image-2.1-NVFP4`** (36-layer **Qwen3-VL-8B NVFP4** text conditioning encoder + 32-layer **Qwen-Image-2.1 NVFP4 Single-Stream DiT** with built-in causal condition prefix KV cache + BF16 **AutoencoderKLQwenImage21** 3D causal VAE decoder, `1024×1024` 40-step FlowMatch Euler `CFG=1.0`) on a single **NVIDIA GeForce RTX 5060 Ti (`16 GB` GDDR7, SM120 Blackwell, `36` SMs, `448.0 GB/s` DRAM bandwidth)** using FlagMega's **100% pure Triton-TLE backend** (`--target nvidia-sm120 --codegen-backend triton`, zero `.cu`/`nvcc` C++ kernels and zero PyTorch/cuDNN/cuBLAS runtime operator overrides).

- **End-to-End Uncached `1024×1024` 40-Step Text-to-Image Throughput**: Starting from the out-of-the-box portable FlagMega Triton baseline (**`1.0703%`** of LightX2V throughput, `2,130,512.97 ms` median E2E in `baseline-1784ad`), two staged `flagmega opt` loops (`S1 / g001` -> **`106.8864%`**, `21,333.794 ms` in `candidate-d84613`; `S2 / g002` -> **`115.7167%`**, `19,705.824 ms` in `candidate-b76bd1`) reached **`115.7167%` of LightX2V SOTA** (`runs = [116.0179%, 115.7167%, 115.4601%]`, `e2e_total_ms = [19654.668, 19705.824, 19749.624] ms`, independently verified on idle hardware at **`115.9404%` / `19,667.809 ms` median** in `j1796956574-720c`) — **`+15.72%` (`1.1572x`) faster than LightX2V's SM120 CUTLASS C++ NVFP4 + cuDNN SDPA stack** (`22,802.932 ms` median in `sota_e2e-6a68a0`, saving **`3,097.11 ms` (`3.10 s`) per image**) and **`108.12x` faster** than the portable baseline.
- **4-of-4 Core Operator Families Beat LightX2V C++/CUTLASS/cuDNN in Pure Triton-TLE**:
  1. **SM120 NVFP4 Block-Scaled GEMM + Dynamic Quantization (`sm120_nvfp4_gemm`)**: **`248.1261 ms`** (`kernel_result-a2c465`) vs LightX2V SM120 CUTLASS `OpClassBlockScaledTensorOp` C++ **`282.1024 ms`** (**`+12.04%` faster**), further accelerated in `g002` by zero-atomic `P=1024` producer-fused FP32 `amax` partial emission (`sm120_fused_producer_nvfp4_quant`: `79.3673 -> 69.9482 ms`, **`-9.4191 ms/step`**, shrinking `dit_denoise_step` from `619` to **`523` programs**).
  2. **Zero-Concat Dual-Stream `[prefix_kv, image_kv]` SM120 FlashAttention-2 (`sm120_flash_attn_v2`)**: **`185.9116 ms`** (`kernel_result-fc296a`) vs LightX2V `torch.cat` + cuDNN C++ SDPA **`194.8550 ms`** (**`+4.59%` faster**, `-8.94 ms/step`, zero KV concatenation buffers).
  3. **Fused DiT AdaLN / QK-RMSNorm+3D-RoPE / Strided SwiGLU (`sm120_dit_fused_norm_rope_swiglu`)**: **`37.0055 ms`** (`kernel_result-e01ea2`) vs LightX2V Triton+PyTorch **`53.9105 ms`** (**`+31.36%` faster**).
  4. **SM120 Implicit-GEMM 3D Causal VAE Convolution (`sm120_vae_implicit_gemm_conv`)**: **`454.1225 ms`** (`kernel_result-1ed15e`) vs LightX2V cuDNN FP16/BF16 Conv **`724.6731 ms`** (**`+37.33%` faster**).

![Final backend comparison against LightX2V SOTA](./figures/comparison.svg)

![End-to-end optimization history across S0, S1 (g001), and S2 (g002)](./figures/history.svg)

---

## 1. Environment & Measurement Contract

| Item | Value |
| --- | --- |
| **GPU** | NVIDIA GeForce RTX 5060 Ti (`16 GB` GDDR7, SM120 / compute capability `12.0`, `36` SMs, `101,376 B` max shared memory/SM, `32 MiB` L2 cache, `448.0 GB/s` peak DRAM bandwidth, `180 W` power limit, UUID `GPU-0427b8bc-de76-f285-2e6b-c4f4ff1b4531`) |
| **Driver / CUDA / PyTorch** | NVIDIA Driver `580.178.04`, CUDA `12.8`, PyTorch `2.8.0+cu128` |
| **FlagMega / FlagTree** | FlagMega SM120 pure Triton-TLE (`--target nvidia-sm120 --codegen-backend triton`); FlagTree `649f646c0dc5ef4c563f153425113215be359304` (`triton 3.6.0`, local checkout on `PYTHONPATH` with unstripped `libtriton.so`) |
| **Checkpoint** | [`BennyDaBall/Qwen-Image-2.1-NVFP4`](https://huggingface.co/BennyDaBall/Qwen-Image-2.1-NVFP4) @ `9d44d06ee09b57d7e16b984212978e6fffc678bf`: `text_encoders/qwen3vl_8b_nvfp4.safetensors` (`5,152,326,656` B packed `rdata`), `diffusion_models/qwen_image_2.1_nvfp4.safetensors` (`4,059,110,400` B cond-prefill / `4,130,406,400` B denoise-step packed `rdata`), `vae/qwen_image_2.1_vae_bf16.safetensors` (`508,246,016` B packed `rdata`) |
| **SOTA Baseline** | `ModelTC/LightX2V@53979568be1b484f5eedca049d3ee1f7704c1c65` + `lightx2v_kernel` SM120 CUTLASS @ `f3fde58372d33e9a5650ba7b80fc48b3b49d40c8` (`OpClassBlockScaledTensorOp` `mma.sync.aligned.block_scale.m16n8k64.row.col.f32.e2m1.e2m1.f32.ue4m3` NVFP4 CUDA kernels, cuDNN SDPA & 3D Conv, fused Triton RMSNorm/RoPE, built-in causal condition prefix KV cache `causal_condition=true`) |
| **Workload & Boundary** | Batch-1 uncached `1024×1024` (`64×64` = `4,096` visual latent tokens) 40-step FlowMatch Euler (`CFG=1.0`, `enable_cfg=false`, `seed=20260922`, `benchmark/prompts.json` SHA-256 `135d96494206160f26ce8e3c335503ebacc4e670e691dcc27cad0e27b06c50d8`, `104` Qwen3-VL chat tokens / `90` DiT conditioning tokens) executing all 3 components uncached per timed request through `torch.cuda.synchronize`: (1) 36-layer Qwen3-VL-8B NVFP4 text prefill, (2) 32-layer DiT NVFP4 causal condition prefix KV cache prefill + 40 Euler denoise steps reusing cached `(cond_k, cond_v)`, and (3) BF16 3D causal VAE decode to `1024×1024×4` RGBA tensor. Excludes model load, JIT compilation, warmup, and PNG disk encoding |
| **Primary Metric** | `throughput_vs_lightx2v_pct (%) = 100.0 * 22802.932483 / T_e2e_ms` (higher is better; `100.0%` = LightX2V median `22,802.932483 ms`, goal target = `105.0%`); `runs_ms = T_e2e_ms / 4096.0` (ms per generated visual latent token) |
| **16-Check W4A4 Numerical Gate** | `flagmega artifact verify` exit `0` across all 4 artifacts (`text_encoder_prefill`, `dit_cond_prefill`, `dit_denoise_step`, `vae_decode`); 16-check W4A4 reference parity gate (`t2i/numerics_t2i.py`, `reference_tensors_w4a4.pt` SHA-256 `610749eb762391c0770f0c6fe88ddc5524ca70469e270405366aa379289f457e`) verifying exact token/sigma/noise inputs, text conditioning (`cos=0.9614`), Layer-0 `cond_k` (`cos=1.0000`, `rel_rmse=9.39e-8`, `138.98 dB`) & `cond_v` (`max_abs=0.0` exact), 32-layer `cond_k`/`cond_v`, isolated step-1 (`53.58 dB`) & step-40 (`29.00 dB`) denoise, chained 40-step latent (`cos=0.9917`, `rel_rmse=0.1294`, `15.52 dB`), isolated VAE (`59.47 dB`), full E2E decoded RGBA (`cos=0.9945`, `24.80 dB`), RGBA channel distribution, and bit-exact deterministic repeat |

---

## 2. End-to-End Stage Progression (All Recorded Runs)

| Stage / Implementation | Measurement ID | Median vs LightX2V (%) | All Recorded Runs (%) | Median E2E Latency (ms) | All Recorded E2E Latency Runs (ms) | Median `ms/tok` (`4096` visual tok) | Verifier Rerun Median | Numerics |
| --- | --- | ---: | --- | ---: | --- | ---: | ---: | :---: |
| **FlagMega Portable Triton Baseline** (`S0`) | `baseline-1784ad` | `1.0703%` | `[1.070303, 1.070302]` | `2,130,512.97` | `[2130512.41, 2130513.52]` | `520.1448` | Verified (`j1796920292-5701`) | pass |
| **LightX2V SM120 CUTLASS C++ + cuDNN SOTA** (`S0`) | `sota_e2e-6a68a0` | `100.0000%` | `[100.1020, 100.0000, 99.9269]` | `22,802.932` | `[22779.693, 22802.932, 22819.625]` | `5.5671` | `99.96%` (`j1796909033-4133`) | ref |
| **FlagMega Pure Triton-TLE Stage 1 (`g001`)** | `candidate-d84613` | `106.8864%` | `[107.1806, 106.8864, 106.8418]` | `21,333.794` | `[21275.247, 21333.794, 21342.710]` | `5.2084` | `107.0970%` (`j1796946515-e23f`) | pass (`16/16`) |
| **FlagMega Pure Triton-TLE Stage 2 (`g002`, Final)** | **`candidate-b76bd1`** | **`115.7167%`** | **`[116.0179, 115.7167, 115.4601]`** | **`19,705.824`** | **`[19654.668, 19705.824, 19749.624]`** | **`4.8110`** | **`115.9404%`** (`j1796956574-720c`) | **pass (`16/16`)** |

### Per-Component Pipeline Latency Breakdown (`g001` vs `g002` Final)

| Pipeline Phase | Artifacts (`g002` Manifest SHA-256) | Programs (`g001` -> `g002`) | `g001` (`candidate-d84613`) Median (ms) | `g002` (`candidate-b76bd1`) Median (ms) | All 3 `g002` Runs (ms) | Delta (`g002 - g001`) |
| --- | --- | :---: | ---: | ---: | --- | ---: |
| `text_encoder_prefill` (Qwen3-VL-8B NVFP4, `M=104`) | `ced9eeda2750...` | `757` | `49.989` | **`51.147`** | `[51.049, 51.147, 51.158]` | `+1.158 ms` |
| `dit_cond_prefill` (32-layer DiT prefix KV cache, `M=90`) | `efadf94f4262...` | `515` | `85.442` | **`85.702`** | `[88.324, 85.631, 85.702]` | `+0.260 ms` |
| `dit_denoise_step` (40 steps × 32 layers, `M=4096`) | `e46c7b280a8c...` | `619 -> 523` (`-96`) | `20,739.131` (`518.48 ms/step`) | **`19,108.588`** (**`477.71 ms/step`**) | `[19055.549, 19108.588, 19151.719]` | **`-1,630.543 ms` (`-40.76 ms/step`)** |
| `vae_decode` (BF16 3D causal VAE -> `1024×1024×4` RGBA) | `1e109215c309...` | `98` | `458.832` | **`460.043`** | `[459.412, 460.043, 460.625]` | `+1.211 ms` |
| **Full Uncached Request Wall Clock (`e2e_total_ms`)** | — | **`1,893` total** | **`21,333.794`** | **`19,705.824`** | **`[19654.668, 19705.824, 19749.624]`** | **`-1,627.970 ms` (`+8.8303 pp`)** |

![Final `g002` per-operator device time (`dit_denoise_step`)](./figures/operator-latency.svg)

![Final `g002` whole-step execution timeline (`dit_denoise_step`, 523 programs)](./figures/graph-trace.svg)

---

## 3. Per-Operator Benchmarks & Architectural Innovations

### 3.1 Per-Operator Head-to-Head Summary (All Recorded Attempts & Runs)

| Operator Unit & Boundary | LightX2V C++/CUTLASS/cuDNN SOTA (ms) | FlagMega Pure Triton-TLE Result (ms) | All Recorded Triton-TLE Runs (ms) | Speedup vs LightX2V SOTA |
| --- | ---: | ---: | --- | ---: |
| **`sm120_nvfp4_gemm`** (1 step = 192 NVFP4 GEMMs + dynamic activation quant, `g001`) | `282.1024` (`sota-g001-sm120_nvfp4_gemm`: `[281.1130, 282.1024, 282.5797]`) | **`248.1261`** (`kernel_result-a2c465`) | `[248.1261, 248.0750, 248.2583]` | **`+12.04%` faster** (`-33.98 ms/step`) |
| **`sm120_fused_producer_nvfp4_quant`** (32-layer DiT producers + dynamic NVFP4 quant, `g002` vs `g001` `79.3673 ms`) | *(No SOTA fuses zero-atomic producer `amax` partials; unfused `g001`: `79.3673 ms`)* | **`69.9482`** (`kernel_result-fddcb4`; attempt 1 `P=256`: `71.3961` in `kernel_result-337885`) | `[69.9482, 69.9660, 69.9114]` (attempt 1: `[71.4596, 71.3961, 71.3055]`) | **`1.1347x` vs `g001`** (`-9.42 ms/step`, `-96` launches/step) |
| **`sm120_flash_attn` -> `sm120_flash_attn_v2`** (1 step = 32 heads × 32 layers `[90+4096, 128]` BF16 attention) | `194.8550` (`sota-g001-sm120_flash_attn`: `[194.8374, 194.8550, 194.9636]`) | **`185.9116`** (`kernel_result-fc296a`; `g001` a1: `208.3271` in `kernel_result-4fe3c5`, `g001` a2: `201.1962` in `kernel_result-5af8a2`) | `[184.5009, 185.9116, 186.1918]` | **`+4.59%` faster** (`-8.94 ms/step` vs cuDNN; `-15.28 ms/step` vs `g001`) |
| **`sm120_dit_fused_norm_rope_swiglu`** (1 step = 64 AdaLN/residual + 32 QK-RMSNorm-3D-RoPE + 32 SwiGLU) | `53.9105` (`sota-g001-sm120_dit_fused_norm_rope_swiglu`: `[53.9105, 53.8576, 54.0578]`) | **`37.0055`** (`kernel_result-e01ea2`) | `[37.0194, 36.9530, 37.0055]` | **`+31.36%` faster** (`-16.90 ms/step`) |
| **`sm120_vae_implicit_gemm_conv`** (full `1024×1024` 3D causal VAE convolution suite) | `724.6731` (`sota-g001-sm120_vae_implicit_gemm_conv`: `[724.1017, 724.6731, 725.1165]`) | **`454.1225`** (`kernel_result-1ed15e`) | `[449.8227, 454.1225, 455.4455]` | **`+37.33%` faster** (`-270.55 ms/image`) |

![SM120 NVFP4 block-scaled GEMM vs LightX2V CUTLASS](./figures/kernel-sm120_nvfp4_gemm.svg)

![SM120 zero-concat FlashAttention-2 (`g002`) latency progression](./figures/kernel-sm120_flash_attn_v2.svg)

![Producer-fused FP32 `amax` partial emission + dynamic NVFP4 quantization (`g002`)](./figures/kernel-sm120_fused_producer_nvfp4_quant.svg)

![SM120 implicit-GEMM 3D causal VAE convolution vs LightX2V cuDNN](./figures/kernel-sm120_vae_implicit_gemm_conv.svg)

### 3.2 Stage 1 (`g001`): Pure Triton-TLE SM120 Blackwell Tensor-Core Lowering (`1.07%` -> `106.89%`)

1. **Hardware Block-Scaled `tl.dot_scaled` (`e2m1 × e2m1`, `ue4m3` scales) + Offline Scale Swizzling (`targets/nvidia/sm120/passes/lower_nvfp4.py`, `microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py`)**:
   - Replaced portable FP32 dequantize+SIMT fallback projections (`2,130.5 s` E2E) with native SM120 Blackwell tensor-core `tl.dot_scaled` tiles (`nvfp4_wide: 128×256×128, 8 warps, 3 stages, GROUP_M=8` at `56,320 B` SMEM; `nvfp4: 128×128×128, 4 warps, 3 stages`) paired with packed `rdata` offline block-scale layout swizzling and exact FP32 `M=1` `dense_gemv_sm120` for timestep/AdaLN modulation (`1` ULP, `0` spills, `0` `ttg.convert_layout`).
2. **Compound DiT Tensor Block Fusion (`fuse_static_tensor_blocks.py`) & Implicit-GEMM VAE Conv (`implicit_gemm_conv.py`)**:
   - Fused DiT LayerNorm+AdaLN scale/shift/gate+residual chains (`nn.row_norm_scale`, `nn.gated_residual_norm_scale`, `nn.gated_residual_add`), dual-stream Q/K RMSNorm + 3-axis `(t, h, w)` RoPE (`nn.qk_rms_norm_rope`), and interleaved gate/up `nn.strided_swiglu` (`37.01 ms` vs `53.91 ms` LightX2V).
   - Lowered 3D causal VAE `hwio` convolutions to `tl.dot` implicit-GEMM tiles (`454.12 ms` vs `724.67 ms` LightX2V cuDNN) with device-window readonly `rdata` staging (`source_rdata.py`).
3. **Zero-Concat Dual-Stream `[prefix_kv, image_kv]` SM120 FlashAttention & Exact Short-Sequence Prefill (`platforms/nvidia/sm120/flash.py.jinja`)**:
   - Eliminated LightX2V's 64 per-step `torch.cat([cond_kv, img_kv])` global-memory allocations by streaming cached `[90, 32, 128]` condition K/V and live `[4096, 32, 128]` image K/V across two in-register online-softmax phases (`0` `ttg.convert_layout`), while preserving exact short-sequence causal GQA (`M=104`, `BN=64`, reverse-K/V traversal: `0` differing BF16 elements on Layer 0) and non-causal MHA condition prefill (`M=90`, `BN=128`, natural `tl.exp`: `cond_v_layer0` exact `0.0`, `cond_k_layer0` `138.98 dB`).

### 3.3 Stage 2 (`g002`): Producer-Fused Zero-Atomic `amax` + High-Occupancy `BN=64` FlashAttention-2 & Serial `ProgramDAG` Carveout Fix (`106.89%` -> `115.72%`)

1. **Zero-Atomic `P=1024` Producer-Fused FP32 `amax` Partial Emission (`sm120_fused_producer_nvfp4_quant`)**:
   - Every SOTA NVFP4 stack (LightX2V, vLLM, SGLang, TensorRT-LLM) launches a standalone reduction or `atomicMax` pass that re-reads the full BF16 activation tensor from DRAM before `e2m1` quantization. In `g002`, `targets/nvidia/sm120/passes/lower_nvfp4.py` fuses deterministic `P=1024` per-CTA FP32 `amax` partial outputs (computed on the rounded BF16 value for `0 ULP` bit-exact scale parity and `0.0` GEMM RMSE) directly into `1× nn.row_norm_scale`, `63× nn.gated_residual_norm_scale`, and `32× nn.strided_swiglu` (`96/128` DiT producers), paired with a non-persistent `groups_per_cta=64, max_ctas=0` `nn.nvfp4_quantize_activation` kernel. This eliminates **`96` kernel launches per step (`3,840` launches/image)** and **`~5.0 GiB/step` (`200 GiB/image`)** of redundant GDDR7 reads (`amax` `14.127 -> 2.784 ms/step`, total `79.367 -> 69.948 ms/step`).
2. **High-Reuse `BN=64` `sm120_flash_attn_v2` with Hoisted Accumulator Rescaling (`185.91 ms` vs `194.86 ms` cuDNN)**:
   - Upgraded long-sequence DiT `sm120_flash` (`Q=4096, KV=90+4096, D=128`) from `BM=64, BN=32` (`131` inner iterations) to `BM=64, BN=64, WM=4, WN=1, hoist_acc_scale=True` (`66` inner iterations, `40,960 B` SMEM, `212` regs, `0` spills, `0` `ttg.convert_layout`), hoisting `acc = acc * alpha[:, None]` ahead of the `V`-wait `bar.sync` to overlap FP32 accumulator rescaling with `cp.async` `V` loads (`201.20 -> 185.91 ms/step`, beating LightX2V cuDNN C++ `194.86 ms`).
3. **Diagnostic Discovery & Resolution — Serial `ProgramDAG` Shared-Memory Carveout Clamping (`program_dag.py`)**:
   - *Investigated Regression (`j1796950478-a6a0` & `j1796952109-8c9f`)*: Initial `g002` integration with `P=256`, strided persistent `max_ctas=288` quantization, and `BN=64` measured `104.1315%` (`21,898.20 ms` E2E; `530.88 ms/step` warm `dit_denoise_step`). Paired ablations in `j1796952109-8c9f` isolated two causes: (a) `P=1024` + non-persistent `groups_per_cta=64, max_ctas=0` preserved warm `32 MiB` L2 locality and eliminated `256 = 7×36 + 4` tail-wave stragglers on 36 SMs (`516.00 -> 505.93 ms/step` even with `BN=32`), and (b) `ProgramDAG.__init__` previously called `configure_joint_shared_carveout(..., percentage=57%)` whenever `len(prepared) > 1`, even for purely **serial single-stream (`streams == 1`) non-grid-sync** DAGs! Setting `57%` forced SM120's `64 KiB` shared-memory carveout step onto every kernel in `dit_denoise_step`, starving `BN=64` (`40,960 B` SMEM, needing `81,920 B` for `2 CTAs/SM`) down to `1 CTA/SM`.
   - *Fix (`j1796954892-726e`)*: Guarding `configure_joint_shared_carveout` on `not self.serial or any(s["requires_grid_wide_sync"] for s in specs)` (covered by `test_serial_independent_dag_keeps_native_carveout`) restored native driver carveout and **`2 CTAs/SM`** residency for `BN=64` inside the 523-program DAG, dropping warm `dit_denoise_step` to **`475.52 ms/step`** in the paired shootout (vs `493.70 ms/step` for `BN=32` and `501.97 ms/step` for `g001`) and propelling full uncached E2E throughput to **`115.7167%`** (`19,705.824 ms`).

![Pinned device swimlane for `sm120_flash_attn_v2` (32 DiT attention launches)](./figures/kernel-swimlane-sm120_flash_attn_v2.svg)

![Pinned device swimlane for `sm120_fused_producer_nvfp4_quant` (256 producer & quantizer launches)](./figures/kernel-swimlane-sm120_fused_producer_nvfp4_quant.svg)

---

## 4. Verification, Hygiene & Lightweight Published Artifacts

- **Compiler & Static TTGIR Analysis**: All 4 executable `bufferized_tir` artifacts pass `python -m flagmega artifact verify --json`; `python -m flagmega analyze --ttgir-evidence` across all `523` compiled `dit_denoise_step` programs reports **`0` artifact findings and `0` TTGIR findings** (`0` register spills, `0` `ttg.convert_layout`).
- **Generalization & CPU Test Suite**: `0` source hygiene violations, `6/6` compiler generalization cases, `3/3` topology checks, and **`9,337 passed, 35 skipped, 1 xfailed, 0 failed`** in the full non-GPU CPU `pytest` suite (`j1796954892-726e`).
- **Artifact export**: Build and verify the four phase artifacts with the commands below. Use `python -m flagmega opt artifact publish` to export lightweight IR and generated source from an optimization run.

---

## 5. Reproducing Compilation, Numerical Verification & Benchmarks

All compiler actions use the FlagMega CLI (`python -m flagmega`) targeting `nvidia-sm120` with `--codegen-backend triton`:

```bash
export PATH="/home/sunnycase/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/mnt/home-nas/work/repo/FlagMega/src:/mnt/home-nas/work/repo/flagtree/python:${PYTHONPATH:-}"
CHECKPOINT_ROOT="/var/tmp/flagmega-models/BennyDaBall-Qwen-Image-2.1-NVFP4"
WORK_DIR="/mnt/home-nas/work/repo/FlagMega/examples/05-qwen-image-2.1-nvfp4/nvidia-rtx5060ti"

# 1. Import, compile, and CLI-verify all 4 pure Triton-TLE SM120 executable artifacts
python "$WORK_DIR/t2i/build_t2i_suite.py" \
  --checkpoint-root "$CHECKPOINT_ROOT" \
  --output "$WORK_DIR/.local/repro_t2i_suite" \
  --profile-reference "$WORK_DIR/.local/sota-reference/reference_tensors_w4a4.pt"

# 2. Run the 16-check W4A4 numerical parity & determinism gate (must report "ok": true before timing)
python "$WORK_DIR/t2i/numerics_t2i.py" \
  --suite "$WORK_DIR/.local/repro_t2i_suite" \
  --reference "$WORK_DIR/.local/sota-reference/reference_tensors_w4a4.pt" \
  --activation-precision w4a4 \
  --output "$WORK_DIR/.local/repro_numerics.json" \
  --image-output "$WORK_DIR/.local/repro_ember.png"

# 3. Run the 3-round warm uncached 1024x1024 40-step E2E benchmark against LightX2V SOTA
python "$WORK_DIR/t2i/benchmark_t2i.py" \
  --suite "$WORK_DIR/.local/repro_t2i_suite" \
  --reference "$WORK_DIR/.local/sota-reference/reference_tensors_w4a4.pt" \
  --numerics "$WORK_DIR/.local/repro_numerics.json" \
  --output "$WORK_DIR/.local/repro_runs.json" \
  --warmup 1 --runs 3

# 4. Standalone per-operator microbenchmarks & LightX2V SOTA harnesses
python "$WORK_DIR/benchmark/kernels/bench_nvfp4_gemm.py" --runs 3
python "$WORK_DIR/benchmark/kernels/bench_fused_producer_nvfp4_quant.py" --dit-step --runs 3
python "$WORK_DIR/benchmark/kernels/bench_dit_flash_attn.py" --mode flagmega-denoise-step --runs 3
python "$WORK_DIR/benchmark/kernels/bench_dit_fused_norm_rope_swiglu.py" --runs 3
python "$WORK_DIR/benchmark/kernels/bench_vae_conv.py" --runs 3
```
