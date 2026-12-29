# Release Notes

This section includes the Megatron-LM-FL release information.

## v0.4.0

Megatron-LM-FL v0.4.0 stays aligned with upstream Megatron-LM v0.18.2.

- **Added features**

  - Biren SUPA platform backend.
  - DeepSeek-V4 synchronization with upstream: DSA CP/THD support and the core cuDNN backend, mHC with expert-parallel overlap, packed THD context parallelism, and SBHD CSA with DSv4 hybrid attention in the fused kernels.
  - Fused gated normalization (`rmsnorm` + `silu`).
  - TransformerEngine fused cross-entropy through the TE-FL 2.17 backport.
  - Full-scope wheel packaging, so platform builds ship the complete package set.
  - Opt-in deterministic FLA flag.

- **Changed features**

  - Formatting aligned with `core_v0.18.2`, with platform adaptations refined.
  - `jit_fuser` becomes a no-op on MetaX builds to avoid memory leaks.
  - Supervised token projection and packed transformer training optimizations.

- **Release status (release manifest)**

  - The GA manifest pins `v0.4.0`; FlagScale `v2.2.0` carries the training recipes for this release: Qwen3.5-27B, Qwen3.5-35B-A3B and a DeepSeek-V4-Flash smoke configuration. The Enflame Flash throughput recipe uses eight layers.
  - The December 28 Megatron-LM-FL and TransformerEngine-FL tally records 60/60 component checks complete, including tensor-parallel training, checkpoint conversion and checkpoint resume.
  - The tag includes DSA and CSA attention.

- Source: `release/2.3/release-2.3.yaml` and FEP-0144, FEP-0145.
- **Known issues**

  - The nine full-model training and checkpoint-resume results still lack a complete model/platform mapping with recipes, throughput, step time and peak memory (community #240).
  - Colocated-training gradient exchange, checkpoint resume, throughput and peak memory lack release-revision results; independent vision/language placement is scheduled for the next release.
## v0.3.0

Megatron-LM-FL v0.3.0 synchronizes with upstream Megatron-LM v0.18.2 and requires Python >= 3.12.

- **Added features**

  - Upgrade to upstream Megatron-LM v0.18.2.
  - `flag_gems` paged-attention fallback for CUDA-facing accelerator builds, with the paged-attention branch selected by capability rather than device name.
  - Non-CUDA accelerator runtimes supported through the platform abstraction layer.
  - Full-scope wheel packaging restored on the `0.3.0` release-candidate line.

- **Changed features**

  - Platform and device detection prefer the native accelerator instead of a CUDA-specific path.
  - Expert data parallelism uses the process-group world size.
  - Pipeline P2P communicator stage properties are no longer duplicated.
  - Plugin platform and device names corrected; the rerun state machine uses the platform device.
  - `jit_fuser` kept as a no-op on MetaX builds to avoid memory leaks.
  - RL path: restored `NullTokenizer` BOS and the local-implementation `packed_seq` guard.

## v0.2.3

- **Added features**

  - Sunrise PT-PU platform support.
  - Cambricon MLU platform registration.
  - Ascend NPU: paged attention and platform convergence for inference and RL.
  - Full-scope wheel packaging across all four build scenarios, with top-level entry modules.
  - Training and RL runtime extras declared with verified pins; `psutil` declared as a runtime dependency.

- **Changed features**

  - Paged-attention branch picked by capability rather than device name, with non-FlashAttention platforms opting in explicitly.
  - RL hardened for non-NVIDIA platforms; single-sequence `packed_seq_params` built only when RL CUDA graphs are enabled; RL enabled on local-attention (non-TE) backends.
  - Raw `torch.cuda` calls platformized for non-CUDA backends.
  - `jit_fuser` turned into a lazy decorator so `--disable-jit-fuser` takes effect.
  - TXDA reports the true graph-capture state so optimizers can step.
  - Startup timestamp synchronization uses float32, since ECCL rejects fp64/int64 `all_reduce`.
  - `persist_layer_norm` degrades gracefully when unsupported.

## v0.2.2

- **Added features**

  - Chunked cross-entropy to reduce memory usage.
  - Incremental TransformerEngine-FL build and runtime integration in CI.

- **Changed features**

  - Enflame unit-test CI support, retry handling for the TE-FL prepare checkout step, and refreshed platform test images and runner labels.

## v0.2.1

- **Added features**

  - DSA structure support for the `GLM5` / `GLM5.1` / `GLM5.2` model family.
  - Fused DSA kernel for SM90.
  - KunLunXin platform support, with the remaining XME core patches migrated into KunLunXin and Megatron-LM-FL overrides.
  - Enflame backend.
  - Native integration of the MegatronAdaptor module on Ascend.
  - Tsingmicro TXDA platform upgraded to Megatron v0.17.0.
  - Engram sequence parallelism, and compatibility between MoE 1F1B overlap and MHC.
  - Triton MHC fused kernel.

- **Changed features**

  - Override mechanism upgrade.
  - Fixes: Megatron-FSDP cherry-pick, Engram `sequence_parallel` flag, MoE activation and MHC precision against upstream Megatron-LM, `dualpipev` and DSv4, shared storage path, device-type detection, and undefined `tp_cp_size`.

## v0.2.0

- **Added Features**

  - DeepSeek V4 Model Support — Full training support for DeepSeek V4 architecture including CSA/HCA attention variants, Hash Router for MoE token routing, Multi-Head Hyper-Connection (mHC), Engram auxiliary memory module, and Multi-Token Prediction (MTP) enhancements. New fused kernels: `fused_mhc_kernels`, extended `fused_mla_yarn_rope_apply`.

  - TXDA Platform Backend — Added Tsingmicro chip support via `platform_txda.py`, including optimizer and pipeline schedule adaptations for TXDA hardware.

  - NPU Platform Backend — Added Ascend NPU support via `platform_npu.py`, following the existing CUDA/MUSA platform pattern.

  - Multi-Vendor Plugin Dispatch — Extended the `@override` decorator system with runtime vendor selection via `MG_FL_PREFER` environment variable. Four-level fallback: preferred vendor → default vendor → sole vendor → None.

  - Core 0.17.0 Upgrade — Synchronized with upstream Megatron-LM Core 0.17.0, preserving FlagScale-specific patches including Engram DDP buffer separation, hetero pipeline support, `qk_layernorm_hidden_dim` support, and `cur_platform` abstraction.

## v0.1.0

Initial release of Megatron-LM-FL.

- **Added Features**

  - Plugin System — `@overridable` / `@override` decorator mechanism for platform-specific method replacement without modifying upstream code.
  - Multi-Platform Support — Hardware abstraction via `PlatformBase` with implementations for NVIDIA (CUDA), MetaX, Moore Threads (MUSA), TXDA (Tsingmicro), and NPU (Ascend).
  - Full Upstream Compatibility — All upstream Megatron-LM features preserved, including advanced parallelism strategies (TP, PP, DP, EP, CP), mixed precision (FP16, BF16, FP8), and GPU-optimized kernels.
