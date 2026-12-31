# Quantization & Checkpoint Formats

**Outcome and time.** In 15 minutes you will review how FlagMega models weight and KV-cache quantization as first-class typed IR contracts—from declarative `specs/quant_formats.toml` and checkpoint import through Block-FP8, NVFP4, GGUF/K-Quants, IQ4_XS, edge integer group quantization, and INT8 KV cache.

**Prerequisites.** See [Targets & Codegen](../design/03-targets-and-codegen.md) for capability-driven lowering and [Numerical Contracts & Gates](../design/05-numerics-and-gates.md) for rounding and activation-quantization boundaries.

```{mermaid}
flowchart LR
  CKPT["L0/L4 · Safetensors / GGUF / ONNX"] --> IMP["compiler/core/importer/core/ Dispatch"]
  IMP --> IR["L1 · Typed IR & Weight Encodings\nspecs/quant_formats.toml"]
  IR --> SEL["L3/L4 · supported_quant_encodings()"]
  SEL --> TRI["L4 · Triton / TLE Microkernels\n& Portable Fallback"]
  SEL --> FTT["L4 · C++ / FTT Quant Codecs\n& Edge Matrix ISA"]
```

## Backend Support & Generalization Matrix

Support below reflects each target's registered `supported_quant_encodings()` and kernel catalogs.

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Safetensors & GGUF Import (BF16 / FP16 / FP32)**](#checkpoint-import) | **High · Zero-effort** (no per-backend code needed) | Hardware-agnostic L0/L4 importers (`llama3`, `qwen3`, `qwen3.5`, `qwen3.5_moe`, `qwen4`, `qwen4_moe`, `glm5_moe`, `minicpm5_moe`, `dflash`, `dflash2`, `qwen3_vl`, `qwen_image_21_dit`, `qwen_image_21_vae`) | Importers dispatch by explicit `config.json` `architectures`/`model_type` (unregistered architectures require adding an importer); no ONNX/TorchExport generic graph import. | `tests/features/quantization/test_checkpoint_import.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (Small static models) |
| [**Block-FP8**](#block-fp8) (`block_fp8`) | **Good · Config / Params** (register `block_fp8` for portable Triton path; add `fp8_mma` microkernel for peak speed) | Requires `block_fp8` encoding in target + FP8 dequant or `fp8_mma` capability | Assumes block-wise FP8 scaling layout; hardware FP8 MMA is only used where `fp8_mma` is present (`sm90`/`sm120`/`gfx1201`), while other targets dequantize in software; absent on edge/CPU targets. | `tests/features/quantization/test_block_fp8.py` | ✓ (`sm89`, `sm90`, `sm120`) | ✓ (`gfx1100`, `gfx1151`, `gfx1201`; native `fp8_mma` on `gfx1201`) | ✓ (`ascend-910`) | ✓ (`bi-v150`; ✗ on `mr100` — not in `supported_quant_encodings`) | ✓ (`gcu400`) | ✗ (Not in Hexagon quant encodings; no FP8 hardware) | ✗ (Not in `cpu-aarch64` quant encodings) | ✗ (Not in `spacemit-k3` quant encodings) | ✗ (No FP8 support) |
| [**NVFP4**](#nvfp4) (`nvfp4`) | **Low · Hardware-Bound** (Blackwell FP4 tensor core format) | Requires `nvfp4` encoding + Blackwell FP4 microkernels | Strictly limited to `nvidia-sm120` Triton; no software-dequant fallback on `sm89`/`sm90` or non-NVIDIA GPUs; no C++/FTT NVFP4 microkernel. | `tests/features/quantization/test_nvfp4.py` | ✓ (`sm120` only; ✗ on `sm89`/`sm90` — lacks Blackwell FP4 hardware) | ✗ (No NVFP4 hardware/kernels) | ✗ (No NVFP4 hardware/kernels) | ✗ (No NVFP4 hardware/kernels) | ✗ (No NVFP4 hardware/kernels) | ✗ (No NVFP4 hardware/kernels) | ✗ (No NVFP4 kernels) | ✗ (No NVFP4 kernels) | ✗ (No NVFP4 kernels) |
| [**GGUF Legacy & K-Quants**](#gguf-quants) (`q4_0`, `q8_0`, `q4_k`, `q5_k`, `q6_k`, `q8_1`) | **Medium · Kernel / HAL** (register encodings + supply or inherit FTT/Triton dequant microkernels) | Requires target quant encoding registration + dequant/dot microkernels | Coverage is fragmented across targets (`q4_k`/`q5_k` missing on NVIDIA, AMD, Ascend, Enflame, Hexagon, K3; `sm89`/`sm90` only register `q8_0`); no AWQ/GPTQ/EXL2 checkpoint importers. | `tests/features/quantization/test_gguf_quants.py` | ✓ (`sm120`: `q4_0`/`q6_k`/`q8_0`/`q8_1`; `sm89`/`sm90`: `q8_0` only) | ✓ (`q4_0`, `q6_k`, `q8_0`, `q8_1`; ✗ `q4_k`/`q5_k` not registered) | ✓ (`q4_0`, `q8_0`; ✗ K-quants not registered) | ✓ (`q4_0`, `q4_k`, `q5_k`, `q6_k`, `q8_0`) | ✓ (`q4_0`, `q8_0`; ✗ K-quants not registered) | ✓ (`q4_0`, `q8_0`; ✗ K-quants not registered) | ✓ (`q4_0`, `q4_k`, `q5_k`, `q6_k`, `q8_0`) | ✓ (`q4_0`, `q8_0`; ✗ K-quants not registered) | ✓ (`q4_0`, `q8_0`; ✗ K-quants not registered) |
| [**IQ4_XS Importance Quantization**](#iq4-xs) (`iq4_xs`, `iq4_xs_q8_1`) | **Medium · Kernel / HAL** (portable Triton codebook exists; peak speed needs vendor codebook/dot kernel) | Requires `iq4_xs` encoding + codebook lookup / warp-row dot kernels | Registered only on `nvidia-sm120`, AMD RDNA, and `cpu-aarch64`; peak throughput relies on target-specific codebook/dot paths (SM120 PTX / RDNA native GGUF). | `tests/features/quantization/test_iq4_xs.py` | ✓ (`sm120` with PTX codebook; ✗ on `sm89`/`sm90` — not registered) | ✓ (RDNA native GGUF codebook) | ✗ (Not in `ascend-910` quant encodings) | ✗ (Not in Iluvatar quant encodings) | ✗ (Not in Enflame quant encodings) | ✗ (Not in Hexagon quant encodings) | ✓ (`cpu-aarch64`) | ✗ (Not in K3 quant encodings) | ✗ (Not in ESP32-P4 quant encodings) |
| [**Edge Integer Group Quantization**](#edge-int-quant) (`int4_gs32` / `fp16_hmx` / `w8a8_hmx` / `int16_block32`) | **Low · Hardware-Bound** (Hexagon HMX / SpacemiT IME2 matrix instructions) | Requires `int4_gs32` encoding + `hmx_u8i8`/`hmx_fp16` or `ime2` microkernels | Edge-only formats with fixed group size 32; Hexagon prefill requires `FLAGMEGA_HEXAGON_W8A8_HMX=1`; no GPU counterpart. | `tests/features/quantization/test_edge_int_quant.py` | ✗ (Not registered on GPU targets) | ✗ (Not registered on GPU targets) | ✗ (Not registered) | ✗ (Not registered) | ✗ (Not registered) | ✓ (`int4_gs32`, `hmx_fp16`, `hmx_u8i8`) | ✗ (Uses GGUF formats instead) | ✓ (`int4_gs32` + `ime2` Q4 kernels) | ✗ (Uses `q4_0`/`q8_0`) |
| [**Quantized KV Cache (`INT8`)**](#int8-kv-cache) | **Good · Config / Params** on Triton (portable fallback built-in); **Medium · Kernel / HAL** on C++ | Requires INT8 KV pack/unpack in `update_paged_attention_kv_cache` + attention reader | Only INT8 KV is supported (no FP8 or 4-bit KV cache); non-NVIDIA Triton targets use portable software rounding fallback (slower than NVIDIA `pack_int8` PTX); C++/Hexagon/CPU/K3 readers remain FP16/BF16 only. | `tests/features/quantization/test_int8_kv_cache.py` | ✓ (NVIDIA `pack_int8` PTX helper + portable fallback) | ✓ (Portable Triton INT8 KV fallback) | ✓ (Portable Triton INT8 KV fallback) | ✓ (Portable Triton + BI-V150 DSA phases) | ✓ (Portable Triton INT8 KV fallback) | ✗ (Hexagon KV cache uses FP16 token/cell-major layout) | ✗ (CPU native paged attention uses FP16/BF16 KV) | ✗ (Not wired on K3) | ✗ (No KV cache) |

### Target Encoding Registration (`supported_quant_encodings()`)

| Target(s) | Registered `quant_encodings` | Quantization Matrix / ISA Features |
| --- | --- | --- |
| `nvidia-sm89`, `nvidia-sm90` | `q8_0`, `block_fp8` | `dp4a`, `bf16_mma`, `fp8_mma` (`sm90` hardware WGMMA) |
| `nvidia-sm120` | `q4_0`, `q6_k`, `iq4_xs`, `q8_0`, `q8_1`, `nvfp4`, `block_fp8` | `dp4a`, `bf16_mma`, `fp8_mma`, `fp4_mma` |
| `amd-gfx1100`, `amd-gfx1151`, `amd-gfx1201` | `q4_0`, `q6_k`, `iq4_xs`, `q8_0`, `q8_1`, `block_fp8` | `wmma`, `dp4a`, `fp8_mma` (`gfx1201`) |
| `ascend-910`, `enflame-gcu400` | `q4_0`, `q8_0`, `block_fp8` | Cube/Vector (`c220`), `gcu_gemm` (`gcu400`) |
| `iluvatar-bi-v150` / `mr100` | `q4_0`, `q4_k`, `q5_k`, `q6_k`, `q8_0` (`+ block_fp8` on `bi-v150`) | `warp_specialize`, BI-V150 SME GEMV |
| `cpu-aarch64` | `q4_0`, `q4_k`, `q5_k`, `q6_k`, `iq4_xs`, `q8_0` | NEON / SVE / i8mm C++/FTT codecs |
| `hexagon-v73`, `hexagon-v81` | `int4_gs32`, `q4_0`, `q8_0` | HVX, `hmx_fp16`, `hmx_u8i8` (`v81` `w8a8_hmx`) |
| `spacemit-k3` | `q4_0`, `q8_0`, `int4_gs32` | `rvv`, `ime2` (`vmadotsu`/`vmadotu`) |
| `espressif-esp32p4` | `q4_0`, `q8_0` | Scalar C++/FTT static bFLT runner |

---

<a id="checkpoint-import"></a>
## 1. Safetensors & GGUF Checkpoint Import

### Background & Motivation
Production checkpoints arrive as sharded Hugging Face Safetensors directories, single or split GGUF files, or edge INT4 ONNX packages. Importing them through a unified lazy storage layer avoids eager dequantization, preserves native packed byte ranges for zero-copy artifacts, and pins numerical rounding contracts before any compiler pass runs.

### Implementation Architecture
- **Core storage & dispatch (`src/flagmega/compiler/core/importer/core/`)**: `checkpoint_from_path()` in `checkpoint.py` selects the checkpoint reader automatically based on path shape and format:

| Storage Class | Backing Module | Input Format & Storage Behavior |
| --- | --- | --- |
| `DirectoryCheckpoint` | `io/safetensors_storage.py` | Sharded or single Safetensors + `config.json`; detects NVFP4 keys via `compiler/core/importer/formats/nvfp4.py` |
| `GGUFCheckpoint` | `io/gguf_storage.py` | Single or split `.gguf` via read-only `GGUFReader` memmap; packs native byte ranges into `rdata` |
| `InPlaceGGUFCheckpoint` | `compiler/core/importer/gguf_in_place.py` | Zero-copy `.gguf` referenced by absolute path, row-sliced virtual views, byte range, and SHA-256 |
| `OnnxInt4Checkpoint` | `compiler/core/importer/formats/onnx_int4.py` | Edge INT4 ONNX checkpoint directory with external initializers |

- **13 registered importers**: `ModelImporterRegistry` (`registry.py`) and lazy auto-discovery in `compiler/models/__init__.py` dispatch by `config.json` `architectures` / `model_type` or GGUF `general.architecture`: `llama3`, `qwen3`, `qwen3.5`, `qwen3.5_moe`, `qwen4`, `qwen4_moe`, `glm5_moe`, `minicpm5_moe`, `dflash`, `dflash2`, `qwen3_vl`, `qwen_image_21_dit`, and `qwen_image_21_vae`. Numerical profiles (`vllm-493bd8323-inductor-level3`, `vllm-ae10e855a-inductor-level3`) attach at the import boundary via `apply_numerical_profile()`.
- **GGUF metadata, split shards & PLE sidecars**: `gguf_checkpoint.py` maps `blk.<layer>.*` names to Hugging Face keys, reverses `conv1d` axes (`[out, kernel]` to `[out, 1, kernel]`), applies explicit transforms (`log_neg` for `A_log`, `subtract_one` for norm weights), and creates virtual `weight_scale_inv` placeholders. `GgufStorage` resolves `<stem>-00001-of-0000N.gguf` shards, verifies `split.no`, `split.count`, and `split.tensors.count`, and for `qwen4exp` automatically loads companion PLE sidecars (`per_layer_token_embd.weight`) that `ple_staging.py` binds into host-staged lookup metadata.

### Generalization & Limitations
Rated **High · Zero-effort** across all 9 backends. Importers require explicit registration per model architecture (`architectures` / `model_type`); generic ONNX or TorchExport graph import is not supported.

---

<a id="block-fp8"></a>
## 2. Block-FP8 (`block_fp8`)

### Background & Motivation
Block-scaled FP8 (E4M3 weights paired with block-wise FP32 inverse scales) halves weight bandwidth relative to BF16 while avoiding per-tensor outlier collapse in large MoE and dense transformers. Keeping block scale geometry and activation quantization explicit in IR lets hardware with native FP8 MMA share the same graph as GPUs that dequantize in software.

### Implementation Architecture
- **Encoding layout & numerical contract**: `QUANT_FORMAT_SPECS["block_fp8"]` (`ftt::quant::block_fp8`) defines 128-element blocks (`block_bytes = 132`: 4-byte FP32 scale + 128 FP8 E4M3 codes). In typed IR, `math.matmul` carries explicit `activation_quantization` modes (`dynamic_fp8`, `dynamic_fp8_sm90`, or `none`) described in [Numerical Contracts](../design/05-numerics-and-gates.md), with shared PyTorch reference semantics in `src/flagmega/ir/formats/block_scaled.py`.
- **Target registration**: Registered in `supported_quant_encodings()` on `nvidia-sm89`, `nvidia-sm90`, `nvidia-sm120`, `amd-gfx1100`, `amd-gfx1151`, `amd-gfx1201`, `ascend-910`, `iluvatar-bi-v150`, and `enflame-gcu400`.
- **Codegen path (`fp8_mma` vs software dequant)**: Hardware FP8 MMA is gated by the `fp8_mma` capability (`nvidia-sm90`, `nvidia-sm120`, `amd-gfx1201`; `sm89` has FP8 storage/convert without Hopper WGMMA). During candidate proposal, `without_untemplated_fp8_mma()` (`src/flagmega/compiler/core/codegen/triton/families/selection/loader.py`) checks the `(family, variant)` pairs registered via `register_platform_templated_variant` in `src/flagmega/compiler/ops/matmul/codegen/triton/quantized/cost.py` (`("block_fp8", "mma")`, `("matmul_glu", "mma")`) and drops unavailable MMA entries so selection cleanly falls back to SIMT/software-dequant Triton kernels (`compiler/ops/matmul/codegen/triton/templates/quantized_matmul/local.py.jinja` and platform SIMT variants). C++/FTT exposes decoding via `ftt::quant::detail::decode<block_fp8>`.

### Generalization & Limitations
Rated **Good · Config / Params**: adding `"block_fp8"` to a Triton target unlocks the portable software-dequant path immediately, while peak throughput requires a platform `fp8_mma` template. Absent on edge/CPU targets (`hexagon-*`, `cpu-aarch64`, `spacemit-k3`, `espressif-esp32p4`) and `iluvatar-mr100`.

---

<a id="nvfp4"></a>
## 3. NVFP4 (`nvfp4`)

### Background & Motivation
Blackwell SM120 introduces native FP4 E2M1 tensor-core arithmetic with 16-element micro-blocks scaled in FP8 E4M3FN, cutting memory footprint by 4× versus BF16 while preserving MoE model accuracy under ModelOpt calibration. FlagMega pairs NVFP4 compute microkernels with an expert-bank memory layout to run giant sparse MoE models on single-GPU VRAM budgets.

### Implementation Architecture
- **Encoding & packing layout**: `QUANT_FORMAT_SPECS["nvfp4"]` (`ftt::quant::nvfp4`) specifies `block_elements = 16`, `block_bytes = 9` (1 FP8 E4M3FN scale byte + 8 UINT8 nibble-pair bytes encoding 16 FP4 E2M1 values `{±0, ±0.5, ±1, ±1.5, ±2, ±3, ±4, ±6}`), combined with a per-tensor FP32 global scale (dynamic range `6 × 448 = 2688.0`; reference quantization/decoding in `src/flagmega/ir/formats/nvfp4.py`). Static materialization uses `Repack` transforms (`swap_nibbles`, `unswizzle_block_scale`), and `verify_native_scale_type()` enforces `block_n = 1, block_k = 16`, UINT8 codes, UINT8 E4M3FN scales, and `activation_quantization = "none"`.
- **Target registration & codegen**: Only `nvidia-sm120` registers `"nvfp4"` in `quant_encodings` alongside `fp4_mma`. On SM120 Triton, `routed_experts_nvfp4_gate_up`, `routed_experts_nvfp4_down`, and `nvfp4_gemv_schedule` (`src/flagmega/compiler/core/codegen/triton/programs/kernel_programs.py`) emit native Blackwell FP4 microkernels with optional gather overlap (`sm120_nvfp4_overlap_gather`). Generic `tensors.quantize(..., encoding="nvfp4")` IR compiled for `nvidia-sm90` degrades to `tir.quantized_matmul.local` without emitting `nvfp4_*` native microkernels.
- **Expert-bank integration**: `NVFP4ExpertLayout` (`src/flagmega/ir/bufferization/memory_pool.py`, schema `flagmega.modelopt-expert-bank/v1`, `NVFP4_ENCODING_ID = 1001`) packs each expert's gate/up/down codes, E4M3FN scales, and 4-byte global scale into 128-byte aligned slots (`component_bytes = align128(rows * (width / 2 + width / 16) + 4)`). `supports_expert_bank(target)` gates cold-expert pinned host offloading and device LRU caching (`src/flagmega/runtime/offload/expert_bank.py`) strictly to `nvidia-sm120` Triton (`False` on C++).

### Generalization & Limitations
Rated **Low · Hardware-Bound**. Native NVFP4 microkernels and expert-bank offloading are restricted to `nvidia-sm120` Triton; no Blackwell FP4 hardware path exists on `sm89`/`sm90` or non-NVIDIA GPUs, and no C++/FTT NVFP4 microkernel is implemented.

---

<a id="gguf-quants"></a>
## 4. GGUF Legacy & K-Quants

### Background & Motivation
The GGUF/GGML ecosystem provides widely distributed 4-bit to 8-bit quantized checkpoints (legacy 32-element blocks and 256-element K-quant superblocks) with mixed-precision layer recipes. Supporting native UINT8 GGML blocks end to end lets FlagMega execute off-the-shelf GGUF files without repacking loss or checkpoint duplication.

### Implementation Architecture
- **Block layouts (`quant_specs.py`, `ir/formats/quantized.py`, `ir/formats/block_formats.py`)**:

| Encoding | Elements | Bytes | Wire Layout & Quantization Scheme |
| --- | --- | --- | --- |
| `q4_0` | 32 | 18 | FP16 `d` (2 B) + 16 B split low/high 4-bit nibbles, symmetric (`code - 8`) |
| `q8_0` | 32 | 34 | FP16 `d` (2 B) + 32 B signed INT8 codes |
| `q8_1` | 32 | 36 | FP16 `d` (2 B) + FP16 block sum `s` (2 B) + 32 B INT8 codes (DP4A activation format) |
| `q4_0x8` | 256 | 144 | 8 regrouped `Q4_0` blocks: 8 FP16 scales (16 B) + Q4_K-ordered 4-bit codes (128 B) |
| `q4_k` | 256 | 144 | FP16 `d`, FP16 `dmin`, 12 B packed 6-bit scales/mins, 128 B 4-bit codes (8×32 sub-blocks) |
| `q5_k` | 256 | 176 | `q4_k` header (16 B) + 32 B high-bit plane `qh` + 128 B low nibbles |
| `q6_k` | 256 | 210 | 128 B `ql` + 64 B `qh` + 16 B signed INT8 scales + 2 B FP16 `d` (`code - 32`) |

- **Target registration**: `supported_quant_encodings()` reflects per-target coverage: `nvidia-sm120` (`q4_0`, `q6_k`, `q8_0`, `q8_1`), `nvidia-sm89`/`sm90` (`q8_0`), AMD RDNA (`q4_0`, `q6_k`, `q8_0`, `q8_1`, plus `Q4_0X8` DP4A/WMMA variants on `gfx1151`), Iluvatar (`bi-v150`/`mr100`) and `cpu-aarch64` (`q4_0`, `q4_k`, `q5_k`, `q6_k`, `q8_0`), and `ascend-910`, `enflame-gcu400`, `hexagon-*`, `spacemit-k3`, `espressif-esp32p4` (`q4_0`, `q8_0`).
- **FTT & Triton paths**: C++/FTT defines block traits and codecs in `src/ftt/include/ftt/quant/` (`encoding.h`, `codec.h`, `ggml_encoding.h`, `q8_packed_codec`) specialized per architecture (`arch/<vendor>/quant_codec.h`). Triton shares portable dequant helpers in `src/flagmega/compiler/core/codegen/triton/kernels/_shared/jit/portable/ggml_dequant.py` and `quantized_matmul/local.py.jinja`, alongside platform-tuned GEMV/DP4A microkernels (e.g., Ascend planar `q4_0`, AMD `q4_0x8`, NVIDIA/AMD `q6_k` + `ggml_q8_1`).

### Generalization & Limitations
Rated **Medium · Kernel / HAL**. Coverage is uneven across targets (`q4_k`/`q5_k` are unregistered on NVIDIA, AMD, Ascend, Enflame, Hexagon, and K3; `sm89`/`sm90` register only `q8_0`), and AWQ/GPTQ/EXL2 checkpoint formats are not imported.

---

<a id="iq4-xs"></a>
## 5. IQ4_XS Importance Quantization (`iq4_xs`, `iq4_xs_q8_1`)

### Background & Motivation
Uniform 4-bit quantization wastes dynamic range on heavy-tailed LLM weights. GGML's `IQ4_XS` maps 4-bit indices through a non-linear 16-entry importance-weighted codebook (`IQ4_NL`) with 6-bit per-sub-block scales, achieving near-4.25 bpw compression with significantly lower perplexity than `Q4_0`.

### Implementation Architecture
- **Encoding layout & codebook**: `QUANT_FORMAT_SPECS["iq4_xs"]` defines 256-element superblocks of `136` bytes: FP16 `d` (2 B), 2-byte high scale bits `scales_h`, 4-byte low scale nibbles `scales_l` combining into eight signed 6-bit sub-block scales `(low | (high << 4)) - 32`, and 128 bytes of split low/high 4-bit indices into the fixed codebook `[-127, -104, -83, -65, -49, -35, -22, -10, 1, 13, 25, 38, 53, 69, 89, 113]`. The paired `iq4_xs_q8_1` graph contract (`src/flagmega/ir/formats/iq4_xs_q8_1.py`) pins `SCHEMA = "flagmega.iq4-q8-graph/r003-v2"`, `INTERFACE = "K4L32-Q8_1-DP4A/r003-v2"`, and `ABI = "Q8_1-bytes36-le/v1"`.
- **Target registration & backend execution paths** (`supported_quant_encodings()` on `nvidia-sm120`, AMD RDNA, `cpu-aarch64`):

| Execution Path | Codebook / Dot Primitive | Activation Contract | Primary Source |
| --- | --- | --- | --- |
| NVIDIA SM120 PTX | Inline `prmt.b32` against 4 packed 32-bit immediates + DP4A / `fp32_simt` | `ggml_q8_1_fp32` / `none` | `ggml/platforms/nvidia/iq4_codebook.py.jinja`, `jit/nvidia/common/iq4_xs_dispatch.py` |
| AMD RDNA native GGUF | Inline `v_perm_b32` (`_flagmega_amd_iq4_nl_lookup`) + 8-row GEMV | `q8_1_rne` ([Numerics](../design/05-numerics-and-gates.md)) | `ggml/platforms/amd/native_gguf.py.jinja` |
| Portable Triton fallback | Binary `tl.where` decision tree (`iq4_value`) | Configurable per IR attr | `jit/portable/ggml_dequant.py`, `quantized_matmul/local.py.jinja` |
| CPU AArch64 C++/FTT | `ftt::quant::detail::decode<iq4_xs>` (`iq4_level` LUT) | Scalar / FTT dot path | `ftt/include/ftt/quant/codec.h` |

### Generalization & Limitations
Rated **Medium · Kernel / HAL**. Registered only on `nvidia-sm120`, AMD RDNA, and `cpu-aarch64`; peak throughput depends on target-specific byte-permute codebook and dot microkernels (`sm89`/`sm90`, Ascend, Iluvatar, Enflame, Hexagon, K3, and ESP32-P4 do not register `iq4_xs`).

---

<a id="edge-int-quant"></a>
## 6. Edge Integer Group Quantization

### Background & Motivation
Mobile DSPs and RISC-V edge SoCs rely on fixed-point matrix units (Qualcomm Hexagon HMX, SpacemiT K3 IME2) rather than floating-point FP8/FP4 tensor cores. Group-32 integer weight and activation formats align directly with VTCM/TCM tile widths and DSP integer multiply-accumulate pipelines.

### Implementation Architecture
- **Formats & activation contracts** (`src/flagmega/ir/formats/block_scaled.py`, `quantized.py`, `ftt/quant/encoding.h`):

| Format / Mode | Group Size & Representation | Target Hardware & Activation Gate |
| --- | --- | --- |
| `int4_gs32` | 32-elem symmetric linear weights (18 B: FP16 `d` + 16 B nibbles) | Registered on `hexagon-v73`, `hexagon-v81`, `spacemit-k3` |
| `int16_block32` | 32-elem INT16 activations (`d = FP32(amax / 32767)`, clamped `±32767`) | W8A16 DSP dot products (`NATIVE_ACTIVATION_QUANTIZATIONS`) |
| `fp16_hmx` | FP16 activations + sub-block weights rounded to FP16 (`decode_native_rows_fp16_hmx`) | Hexagon HMX FP16 matrix unit (`hmx_f16_tile`, 32×32 VTCM) |
| `w8a8_hmx` | Unsigned 8-bit activations + INT8 weight panels (`hmx_i8_tile`, 64×32) | Hexagon v79+/v81 (`FLAGMEGA_HEXAGON_W8A8_HMX=1` / `-DFTT_HEXAGON_W8A8_HMX=1`) |

- **Hexagon HMX microkernels**: `src/ftt/include/ftt/arch/hexagon/ukernels_hmx.h` implements `hmx_f16_tile` (32×32 FP16 VTCM tiles using `mxmem` / `hmx_deep_mm` via HexKL or the native inline-asm shim on v73–v81) and `hmx_i8_tile` (64×32 fixed-point tiles on `__HEXAGON_ARCH__ >= 79` under `FTT_HEXAGON_W8A8_HMX`).
- **SpacemiT K3 IME2 microkernels**: `spacemit-k3` declares `rvv` and `ime2` capabilities. `src/ftt/include/ftt/arch/spacemit/ukernels_ime_q4.h` implements `q4_ime2_dot_impl` over `Q4PanelV2` weight panels and 32-element `ActivationBlock`s using RISC-V IME2 `vmadotsu`/`vmadotu ..., i4` instructions (complemented by `q8_ime2_dot` and `bf16_ime2_decode_dot` in `ukernels_ime.h`).

### Generalization & Limitations
Rated **Low · Hardware-Bound**. Fixed group size 32 and matrix-tile layouts target Hexagon HMX and SpacemiT K3 IME2 exclusively; Hexagon v81 prefill mandates `FLAGMEGA_HEXAGON_W8A8_HMX=1`, and no GPU backend registers `int4_gs32` or HMX/IME2 forms.

---

<a id="int8-kv-cache"></a>
## 7. Quantized KV Cache (`INT8`)

### Background & Motivation
Long-context decode is memory-bandwidth and capacity bound by the paged KV cache. Quantizing K/V planes per 64-element head-dimension group into signed INT8 with FP16 group scales nearly halves KV cache footprint and HBM traffic while keeping attention error small enough for lossless greedy decode.

### Implementation Architecture
- **Storage layout (`int8_g64`)**: Enabled in model importers (such as `qwen4_moe`) via `kv_quant="int8_g64"`, switching the KV cache tensor dtype to `UINT8`. Within each physical page and plane, `update_paged_attention_kv_cache/decode.py.jinja` reshapes each KV head vector into `(head_dim // 64, 64)`, computes `amax = max(|x|, 1e-12)` and `scale = fp16(amax / 127.0)`, stores bitcast INT8 codes at `[tok_in_pg, h, d]`, and writes FP16 scales into the trailing metadata region at `plane + scales_row_offset`.
- **NVIDIA PTX vs portable Triton fallback**: Template rendering in `src/flagmega/compiler/ops/attention/codegen/triton/templates/update_paged_attention_kv_cache/decode.py.jinja` conditionally imports `pack_int8_template`:
  - **NVIDIA fast path (`platforms/nvidia/pack_int8.py.jinja`)**: Emits single-instruction inline PTX `cvt.rni.sat.s8.f32 $0, $1;` via `tl.inline_asm_elementwise` for round-to-nearest-even saturating INT8 conversion.
  - **Portable Triton fallback (AMD, Ascend, Enflame, Iluvatar)**: Clamps `x / scale` to `[-128.0, 127.0]` (mapping NaNs to `0.0`) and applies explicit IEEE round-to-nearest-even (`round_up = (fraction > 0.5) | ((fraction == 0.5) & ((lower.to(tl.int32) & 1) != 0))`) in pure Triton IR, verified across platforms by `tests/features/quantization/test_int8_kv_cache.py`.

### Generalization & Limitations
Rated **Good · Config / Params** on Triton and **Medium · Kernel / HAL** on C++. Only `INT8` (`int8_g64`) KV quantization is supported (no FP8 or 4-bit KV cache); non-NVIDIA Triton targets pay software rounding overhead versus NVIDIA PTX; C++/FTT, Hexagon, CPU, and SpacemiT K3 attention readers remain FP16/BF16 only.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/quantization/ -q
python scripts/generate_quant_specs.py --check
```

- [Core Foundations: Targets & Codegen](../design/03-targets-and-codegen.md) · [Numerical Contracts & Gates](../design/05-numerics-and-gates.md)
- [Code Atlas: Weight Quantization](../atlas/subsystems/weight_quantization.md) · [Importers](../atlas/subsystems/importer.md)
