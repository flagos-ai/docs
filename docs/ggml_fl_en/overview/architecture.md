# Architecture

![ggml-fl architecture: stock llama.cpp, shared L0 core, C11 dlopen ABI boundary and isolated vendor plugins](../assets/architecture-light.svg)

ggml-fl is an out-of-tree backend that builds against unmodified `llama.cpp`. Set `GGML_BACKEND_PATH` to `libggml-fl.so` to load the backend from a stock `llama.cpp` executable. By default, the backend looks for provider plugins in the same directory.

| Component | Responsibility |
| --- | --- |
| Shared runtime core (L0) | Registers devices, manages buffers, caches execution plans and collects diagnostics. |
| Hardware adapter | Reports operator support to ggml and translates each graph split into execution steps for the device. |
| Provider plugin | The backend loads each plugin with `dlopen` and calls it through a versioned C11 interface. Only the corresponding `libflagos-provider-<vendor>.so` links the vendor SDK, keeping the shared backend independent of vendor libraries. |

**SpacemiT K3** runs RVV 1.0 and IME2 kernels on A100 AI cores through SPERT. By default, the plugin (ABI v4) submits each graph split in one launch.

**Iluvatar BI-V150** uses CoreX to run kernels compiled ahead of time with [FlagTree](https://github.com/flagos-ai/FlagTree), with support for autotuning and CoreX graph capture. Kernel sources include [FlagGems](https://github.com/flagos-ai/FlagGems), optional FlagGems-vllm kernels and local Triton implementations.

## Deployment layout

The architectural contract is the **plugin boundary**: `libggml-fl.so` links zero vendor SDKs. Hardware runtimes, drivers and AOT kernel bundles live strictly behind C11 `dlopen` plugin ABIs, so new FlagOS hardware targets can be added without modifying `llama.cpp` or coupling the shared core to vendor toolchains.

| Layer | Contents |
| --- | --- |
| Stock `llama.cpp` binaries | `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — zero patches, loading the backend at runtime through `GGML_BACKEND_PATH`. |
| `libggml-fl.so` | The FlagOS registry, the shared L0 backend/plan cache/diagnostics/loader layer and thin vendor adapters. |
| `libflagos-provider-<vendor>.{so,dylib}` | Vendor runtimes, drivers and AOT kernel bundles behind the pure-C11 `dlopen` plugin ABI (`libspert`, CoreX `libcuda`, FlagGems `.cubin` bundles). |

The [core architecture guide](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md) explains how the runtime handles device memory, tensor views, synchronization and resource cleanup.
