# Release Notes

This section includes the TransformerEngine-FL release information.

## 2.3 (planned)

The 2.3 release carries the TransformerEngine-FL architecture upgrade to **TE-Plugin-FL**. Everything in this section is planned work for 2.3, not shipped behaviour; the sections below describe the released versions.

- **Planned — TE-Plugin-FL architecture upgrade (high risk).** With the TE plugin pull request merged into the NVIDIA upstream repository, the code base moves to a plugin-only layout: generic capabilities converge upstream in NVIDIA TransformerEngine, and this repository keeps only the self-developed plugin code. The goal is lower long-term maintenance cost, faster synchronization with upstream releases, and shorter iteration cycles for plugin capabilities.
- **Planned — version upgrade.** TransformerEngine-FL moves to the next release line together with the architecture upgrade.
- **Planned — FSA sparse attention backend.** A new sparse attention backend, FSA, with both a Triton implementation and a CUDA implementation. The Triton implementation targets the FlagOS operator tier; the CUDA implementation targets the CUDA vendor tier. No sparse attention backend is present in the repository yet.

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
