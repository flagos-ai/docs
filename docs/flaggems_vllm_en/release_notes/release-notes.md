# Release Notes

This section includes the release information for FlagGems-vLLM.

## v0.3.0

- **Added features**:

  - EVAS backend: a dedicated FlagGems-vLLM backend with optimized attention and MoE paths.
  - Kunlunxin Runner V2 sampling and grammar operators.
  - Ascend `hc_split_sinkhorn` as a 3D tiled kernel, and a single-kernel `MegaGate` for 910B.
  - Flash Linear Attention: `chunk_kda_fwd` on six vendor backends, `fused_kda_gate` / `fused_kda_gate_beta`, and a packed-decode fused-recurrent variant.
  - Fused norm and RoPE operator; tensorview pack/unpack; `marlin_gemm` for BW1000; `dsv41_o_proj` for MTT S5000.

- **Changed features**:

  - MetaX fused MoE rejects invalid routes safely.
  - `moe_align_block_size` ignores invalid padding expert IDs.
  - T-Head sparse QSA skips unselected tiles with a retuned PPU launch, and the Qwen4 HC combine norm is optimized.
  - Hygon `build_flashinfer_mixed_sparse` gets tuned `@libentry` dispatch and tile configurations.

- **Release status (release manifest)**
  - G1–G4 are implemented. FlagGems exports 295 default operators, three conditional copy overrides and 17 compatibility operators; FlagGems-vLLM exports 79 operators, and each backend has 73 tuning entries.
  - The EPOCH100 reports cover 23 compatibility cases and 36 inference cases.
- Source: `release/2.3/release-2.3.yaml` and FEP-0218.
- **Known issues**
  - G5 lacks matched EPOCH100 wheel hashes and complete CPU-reference results.

## v0.2.0

- **Operator coverage**: 254 registered operators in `conf/operators.yaml` (up from 109 in v0.1.0), covering MoE, Flash Attention (standard, varlen, MLA, sparse, NSA), Flash Linear Attention (FLA/KDA), DSA/deep-sparse attention, quantization (FP8, FP4, INT8, W8A8, MXFP4), fused normalization/RoPE, activation fusions, linear algebra, and model-specific kernels for Qwen4, DeepSeek-v4, RWKV, and MiniMax M3.
- **Hardware backends**: 17 hardware backends supported — NVIDIA, AMD, Ascend, Hygon, MetaX, Moore Threads, Iluvatar, Cambricon, Enflame, Kunlunxin, T-Head, Tsingmicro, Biren, SpacemiT, Sunrise, AIPU, ARM. Driven by the `src/flaggems_vllm/backends.yaml` registry with 21 setup profiles. EVAS/EPOCH100 was **planned at v0.2.0 (FEP-0218, Provisional)** and is delivered in v0.3.0.
- **Installation**: `tools/setup.sh` rewritten to be registry-driven; adds `--no-venv` mode for vendor images, `--list`, `--dry-run`, `--skip-vllm`, `--skip-compiler`, `--skip-smoke`; splits CUDA-only `cupy-cuda12x` into `[test-nvidia]` extra; accepts both `DNN_VENDOR` and `FLAGGEMS_VENDOR`.
- **Compiler support**: OpenAI Triton for NVIDIA/AMD; FlagTree for all 17 backends with TLE (warp-specialization) fast paths.
- **DeepSeek V4 operators**: Mega-MoE input staging, fused Q-norm/RoPE/KV-RoPE/quantize/insert, fused KV compress/norm/RoPE/insert sparse attention (cutedsl), fused Q/KV RMSNorm.
- **Qwen4 operators**: QSA paged attention kernels, grouped Gemma RMSNorm, hyper-connection (HC) gate reduce / inject / combine, PLE state gather/scatter, vendor-specific QSA store and paged-MQA kernels.
- **Flash Linear Attention (FLA)**: Chunk Kimi Delta Attention (KDA) with multiple variants (fused gate, cumulative g, intra, token-parallel, recurrent, packed decode), chunk gated delta rule (forward and Ascend intra-npu), fused recurrent gated delta rule, fused sigmoid-gating delta-rule update, parallel native sparse attention (NSA) and its compression variant.
- **MoE operators**: Generic fused MoE interface, GPTQ INT4/MXFP4 fused MoE (`fused_marlin_moe`), BF16×BF16→FP32 router GEMM, persistent top-K decode, top-k per-row prefill/decode, top-k sigmoid (MiniMax M3), top-k softplus-sqrt, megamoe FP8/INT8 for Hygon, in-place/out-place fused experts.
- **Quantization**: Scaled INT8 quantization extended to MetaX, Hygon, Moore Threads, Iluvatar, Enflame, Ascend, and Kunlunxin; FP8 variable-length FlashAttention-2 with block-wise descales; paged FP8/FP4 multi-query attention logits; dynamic INT8 fusion (opt-in via `FLAG_GEMS_W8A8_QUANT_FUSION=quant|quant_oai`); short INT8 W8A8 reductions.
- **Attention**: FP8 einsum, FP8/FP4 paged MQA logits, parallel slot mapping with Context Parallelism, concat-and-cache MLA.
- **MiniMax M3 operators**: `fp32_router_gemm`, `topk_sigmoid`, `fused_minimax_m3_qknorm_rope_kv_insert`, `vit_flash_attn_wrapper` / `vision_flash_attn_varlen`, OAI MoE (swigluoai_uninterleave), dynamic INT8 fusion, short INT8 reductions. Validated with 214 targeted numerical tests + 3 fullgraph boundary tests + 6 W8A8 regression tests on H100; router GEMM speedups up to 4.06×, per-token INT8 quant up to 7.33×.
- **Performance tuning**: Chunk gated delta rule, chunk KDA, grouped top-K, fused add-RMSNorm, MoE summation, FP8 MQA logits, scaled matrix multiplication, and other core operators.
- **Testing & CI**: Reproducible Ascend dispatch helper (`tools/repro_ascend_dispatch.py`); pytest plugin for vLLM-Ascend custom ops (`tools/ascend/pytest_custom_ops`); log-based dispatch assertions in unit tests (`GEMS` / `GEMS_<VENDOR>` prefix); multi-backend CI driven by `.github/backends.json` and `.github/backend-capabilities.json`.
- **C++ extensions**: Optional pybind11 operators enabled with `USE_C_EXTENSION=1`.

## v0.1.0

- **Added features**:
  - Initial release of FlagGems-vLLM as part of FlagOS.
  - 105 operators (157 exported ops) optimized for vLLM inference scenarios.
  - 17 backend vendors supported (NVIDIA, AMD, Ascend, Hygon, Iluvatar, and more).
  - MoE operators: `moe_align_block_size`, `grouped_topk`, `fused_experts_impl`, `moe_sum`.
  - Flash Attention: `flash_attention_forward`, `flash_attn_varlen_func`, `flash_mla`, `triton_unified_attention`.
  - Quantization: FP8, INT8, FP4 operators for activation and weight quantization.
  - Fused kernels: RMS norm, RoPE, attention, activation functions.
  - Model-specific operators: Qwen4, DeepSeek-v4, RWKV.
- **Architecture**:
  - Triton-based operator implementations with FlagTree compiler support.
  - Pre-tuned autotune configs for NVIDIA Ampere/Hopper.
  - C++ extension support via pybind11 (optional).
  - Direct invocation interface designed for seamless vLLM plugin integration.
- **Known issues**:
  - Some operators in alpha/beta stage (see [Operator List](../reference/operator_list.md)).
  - Non-NVIDIA backends have less mature autotune configs.
  - C++ extension build requires manual `USE_C_EXTENSION=1` flag.

## Upcoming (planned)

- Additional MoE optimizations.
- Expanded Flash Attention variants.
- Improved multi-backend autotune coverage.
- Performance database integration.
- Enhanced debugging tools.

## Versioning

FlagGems-vLLM follows semantic versioning:
- **Major** (x.0.0): Breaking API changes.
- **Minor** (0.x.0): New operators, features, backward-compatible changes.
- **Patch** (0.0.x): Bug fixes, performance improvements.

Releases are coordinated with **FlagGems** (upstream dependency; the package declares `flag-gems` without a version pin, and the FlagOS release manifest pins `v5.5.0`) and **vllm-plugin-fl** (downstream consumer).
