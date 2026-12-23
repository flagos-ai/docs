# Overview

## What ggml-flagos is

`ggml-flagos` builds a single dynamically loaded ggml backend (`libggml-flagos.so`) and per-vendor hardware provider plugins (`libflagos-provider-<vendor>.{so,dylib}`) against unmodified upstream `llama.cpp` (pinned to release tag `b13186`). Stock `llama.cpp` binaries — `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — load it at runtime through `GGML_BACKEND_PATH`, with zero patches to `llama.cpp`.

There is no forked runtime and no custom model loader: the backend is an ordinary ggml backend that plugs into the scheduler of an unmodified `llama.cpp` build.

## Why ggml-flagos

| Property | What it gives you |
| --- | --- |
| **Drop-in for stock `llama.cpp`** | Builds out-of-tree against unmodified `llama.cpp` (`b13186`) and loads into stock binaries via `GGML_BACKEND_PATH`. No forked runtime or custom model loader. |
| **Zero vendor SDKs in the core** | `libggml-flagos.so` contains the FlagOS registry, the shared L0 backend/plan/diagnostics/loader layer, and thin vendor adapters. Vendor libraries (`libspert`, CoreX `libcuda`) link only into sibling `dlopen` plugins. |
| **Native and FlagGems AOT execution** | **SpacemiT K3** executes RVV 1.0 + IME2 kernels (plugin ABI v4, one launch per graph split by default) on A100 AI cores via `spine-runtime`. **Iluvatar BI-V150** dispatches [FlagGems](https://github.com/flagos-ai/FlagGems) (`_iluvatar`) plus optional `FlagGems-vllm` and local Triton kernels compiled offline via [FlagTree](https://github.com/flagos-ai/FlagTree) `triton.compile(ASTSource)` with autotuning and CoreX graph capture. |
| **Host-testable without hardware** | Both providers ship host test devices — a multi-tile K3 simulator and a below-plugin `PROT_NONE` mock CoreX driver that catches any accidental host dereference of device memory — so core, loader and op-dispatch tests run on any Linux or macOS machine. |
| **Reproducible acceptance harnesses** | Provider scripts (`spacemit_check.py`, `spacemit_ttft.py`, `iluvatar_check.py`) run operator checks, compare perplexity and KLD against CPU results, check multi-slot `llama-server` responses and measure throughput. |

## Architecture

The architectural contract is the **plugin boundary**: `libggml-flagos.so` links zero vendor SDKs. Hardware runtimes, drivers and AOT kernel bundles live strictly behind C11 `dlopen` plugin ABIs, so new FlagOS hardware targets can be added without modifying `llama.cpp` or coupling the shared core to vendor toolchains.

- **Shared core.** The provider-neutral L0 runtime layer holds the backend vtables, plan cache, diagnostics and the `dlopen` loader.
- **Vendor adapters.** Each provider is a thin adapter that resolves the device, plans graph splits and hands work to its plugin.
- **Plugins.** A provider plugin is loaded as a sibling library beside the backend (`libflagos-provider-<vendor>.{so,dylib}`); the backend locates sibling plugins automatically, or through an explicit path override.
- **Host-side loading.** Stock `llama.cpp` binaries load the backend through `GGML_BACKEND_PATH`, with no patches applied to `llama.cpp`.

For L0 core invariants — zero host dereferences on device memory, memory capability flags, tensor-view addressing, synchronization and teardown ordering — see the upstream [core README](https://github.com/flagos-ai/ggml-flagos/blob/main/ggml-flagos/core/README.md).
