# Features

- **Drop-in backend for stock `llama.cpp`**

Builds out-of-tree against unmodified `llama.cpp` (`v1.2.0`) and loads into stock binaries via `GGML_BACKEND_PATH`. No forked runtime or custom model loader.

- **Plugin boundary with zero vendor SDKs in the core**

`libggml-fl.so` contains the FlagOS registry, the shared L0 backend/plan/diagnostics/loader layer and thin vendor adapters. Vendor libraries (`libspert`, CoreX `libcuda`) link only into sibling `dlopen` plugins.

- **Native and FlagGems AOT execution**

**SpacemiT K3** executes RVV 1.0 + IME2 kernels (plugin ABI v4, one launch per graph split by default) on A100 AI cores via `spine-runtime`. **Iluvatar BI-V150** dispatches [FlagGems](https://github.com/flagos-ai/FlagGems) (`_iluvatar`) plus optional `FlagGems-vllm` and local Triton kernels compiled offline via [FlagTree](https://github.com/flagos-ai/FlagTree) `triton.compile(ASTSource)` with autotuning and CoreX graph capture.

- **Extensible provider model**

Adding a FlagOS target is a thin adapter plus a `libflagos-provider-<vendor>.{so,dylib}` plugin behind the C11 `dlopen` ABI, with no `llama.cpp` changes and no coupling of the shared core to vendor toolchains. See [Repository layout](directory-layout.md) for the repository layout.

- **Host-testable without hardware**

Both providers ship host test devices — a multi-tile K3 simulator and a below-plugin `PROT_NONE` mock CoreX driver that catches any accidental host dereference of device memory — so core, loader and op-dispatch tests run on any Linux or macOS machine.

- **Reproducible acceptance harnesses**

Provider scripts (`spacemit_check.py`, `spacemit_ttft.py`, `iluvatar_check.py`) run operator checks, compare perplexity and KLD against CPU results, check multi-slot `llama-server` responses and measure throughput. See [Testing](../user_guide/testing.md) for the pass criteria.

- **Works together with FlagMega on SpacemiT K3**

On SpacemiT K3, ggml-fl can be used together with [FlagMega](https://github.com/flagos-ai/FlagMega), the staged model compiler and runtime for FlagTree.

- **Two providers, two maturity levels**

SpacemiT K3 passed ggml-fl v0.1.0 hardware acceptance; the Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP). See [Supported hardware, models and operators](supported-hardware.md) for provider and operator coverage.

For the build and install flow, see [Installation](../getting_started/install.md). For core and provider switches, see [Runtime configuration](../user_guide/runtime-configuration.md).
