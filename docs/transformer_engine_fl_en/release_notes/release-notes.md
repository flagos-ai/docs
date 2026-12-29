# Release Notes

This section includes the TransformerEngine-FL release information.

## v0.4.0

TransformerEngine-FL v0.4.0 continues the upstream TransformerEngine synchronization and expands vendor coverage and CI infrastructure.

- **Added Features**

  - Biren SUPA vendor backend.
  - NPU vendor implementations for LayerNorm and `multi_tensor_adam`.
  - Enflame backend modules resolved through a migration provider.
  - MetaX support for the vanilla (>=2.13) TE package layout through `TE_METAX_TE_HOME`.
  - Hygon support for both multi-tensor scale interfaces.
  - Reference fallback for THD partition indices.
  - PPU unit and integration test support.

- **Changed Features**

  - Unified FlagCICD entry with L0–L4 test levels and plan-driven execution, plus platform matrix filtering, a CI-complete gate, bounded retries and a `/ci` run command.
  - Triton dispatch and portability fixes across Triton, NPU and FlagOS backends, driven by the full plugin test suite.
  - MetaX TP overlap compatibility with legacy native Userbuffers.
  - Third-party submodules reverted to the upstream v2.17 baseline.

- **Fixed Issues**

  - Fused cross-entropy precision and memory usage.

- **Release status (release manifest)**

  - The GA manifest pins `v0.4.0` and ships the TE-FL fork with Enflame provider resolution (PR #165). The separately versioned FL plugin and the matching pinned upstream TE release are not part of this release; they are the FlagOS 2.4 scope.
  - The Triton and CUDA FSA backends are not part of `v0.4.0`: no tagged implementation of both kernels together with their TE dispatch selector was identified, and the Megatron context-parallel prototype closed without merge (Megatron-LM-FL #88). Delivery is tracked for FlagOS 2.4 (community #244).
- Source: `release/2.3/release-2.3.yaml` and FEP-0146, FEP-0147.
## v0.3.0

TransformerEngine-FL v0.3.0 synchronizes with upstream NVIDIA TransformerEngine v2.17.

- **Added Features**

  - FlagOS Triton fused RoPE kernels.
  - FlagOS layer normalization operator.
  - Bias support for `generic_gemm`.
  - New vendor backends: Tsingmicro TXDA, Ascend, and KunlunXin.

## v0.2.0

- **Added Features**

  - TE V2.14 Upstream Synchronization — Integrated NVIDIA TransformerEngine upstream v2.14, incorporating MXFP8/NVFP4 quantization, Blackwell (sm120) architecture support, FSDP2 with DTensor-aware optimizer states, fused RMSNorm dLN with add-through, and MoE grouped MLP ops. The FlagOS plugin system is fully preserved with synced OP API signatures and multi-backend compatibility patches.
  - KunlunXin Vendor Backend — Added KunlunXin chip vendor operator support with flash attention and operator registration.
  - Enflame Vendor Backend — Added Enflame chip vendor operator support with flash attention and operator registration.
  - FlagOS Grouped GEMM Operator — Implemented `te_general_grouped_gemm` for the FlagOS backend based on FlagGems Triton kernels, supporting both forward and backward computation.

## v0.1.0

Initial release of TransformerEngine-FL.

- **Added Features**

  - Multi-Backend Plugin Architecture — Plugin-based operator dispatch system (`OpRegistry`, `OpManager`, `SelectionPolicy`) with three backend tiers: FlagOS (default/Triton), Vendor (hardware-specific), and Reference (pure PyTorch).
  - Vendor Backends — Added five hardware vendor backends: Hygon (DCU), MetaX (GPU with flash attention), KunlunXin (flash attention), Iluvatar (Corex GPU), and MUSA (Moore Threads S-series GPU).
  - FlagOS Backend — FlagGems-based unified operator dispatch with FlagCX communication library integration.
  - Attention System — Multi-vendor attention backend framework with flash attention integration.
