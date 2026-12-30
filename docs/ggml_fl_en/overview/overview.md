# ggml-fl Overview

ggml-fl is an out-of-tree backend for ggml, built on top of [FlagOS](https://flagos.io), a unified open-source AI system software stack.

With ggml-fl, you keep `llama.cpp`'s own inference tools on hardware the FlagOS ecosystem supports: load a GGUF model, generate text locally with `llama-completion`, or serve requests through `llama-server`.

ggml, the tensor library underneath `llama.cpp`, defines a unified backend interface so one application can use the compute of different hardware. ggml-fl implements that interface and is loaded at runtime. Hardware developers can adapt and optimize kernels independently, without modifying upstream `llama.cpp` source.

## How it works

ggml is the tensor library behind [llama.cpp](https://github.com/ggml-org/llama.cpp). ggml-fl implements ggml's backend interface — device registration, buffer types, graph planning and per-split execution — and registers FlagOS devices as `FlagOS:<Vendor>:<Index>` (for example `FlagOS:SpacemiT:0`), so the unmodified llama.cpp scheduler can place tensors on them and dispatch each graph split to the device that supports it; operators a provider does not implement fall back to `ggml-cpu` through `ggml_backend_sched`. Kernels come from each target's own stack: RVV 1.0 + IME2 on SpacemiT K3 through `spine-runtime`, FlagGems kernels compiled offline by FlagTree on Iluvatar BI-V150. Vendor runtimes are reached only through `dlopen` provider plugins, so the shared core links no vendor SDK. ggml-fl also works alongside other FlagOS components, including [FlagMega](https://github.com/flagos-ai/FlagMega), the staged model compiler and runtime for FlagTree; on SpacemiT K3, ggml-fl can be used together with FlagMega.

ggml-fl is built out-of-tree against unmodified `llama.cpp` (pinned to release tag `v1.2.0`, `b13368`) and injected at runtime through `GGML_BACKEND_PATH`, so the stock `llama.cpp` binaries — `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — need no patches. See [Requirements](../getting_started/requirements.md) and [Installation](../getting_started/install.md) for the build flow, and [Features](features.md) for what the backend provides.

ggml-fl v0.1.0 acceptance covered cloud SpacemiT K3 with `llama.cpp` `b13186`; the Iluvatar CoreX provider for BI-V150 is a work in progress (WIP); this round used a mock CoreX driver on the host, and the BI-V150 measurements come from earlier hardware tests. [Supported hardware, models and operators](supported-hardware.md) lists the providers, operator coverage and load-time weight conversion.

### How a graph runs

When you send a chat message, the model processes the prompt (prefill) and then generates one token at a time (decode). Both stages follow the same path.

1. **llama.cpp builds a computation graph.** It uses ggml to describe operations such as matrix multiplication and attention, along with the tensors each operation needs.
2. **ggml schedules the work.** The scheduler assigns parts of the graph to available backends, including ggml-fl and the CPU, based on device configuration, tensor placement and operator support.
3. **ggml-fl executes its part of the graph.** A hardware adapter selects kernels and prepares an execution plan. Its provider plugin submits the work to the device. llama.cpp uses the results to generate the next token.

### How SpacemiT K3 runs a graph

The SpacemiT adapter checks each operation and builds a tensor reference index when planning fusions. The ABI v4 plugin normally runs each graph split in one launch: it validates tile counts, refreshes each worker's scratch memory (TCM) after synchronization and stops tiles together on a kernel failure.

- **Dense prefill.** For eligible `Q8_0` layouts, the plugin selects tile and panel sizes to fit TCM. One step packs activations and runs the eight-row IME2 kernel; other shapes keep the standard paths.
- **Mixture of experts.** Compatible consecutive gate and up projections share packed activations. By default, K3 losslessly repacks 3-D `Q4_K` expert weights into `q4_k_native_32x256` at load time without requantization; the native kernel processes eight activation rows at once and pairs rows in the tail.
- **Routing and attention.** A single descending `ARGSORT` row of 256 scores can use all eight tiles, with ties and NaNs falling back to the scalar sort. Flash Attention shares prepacked K/V for single-stream `D=128` prefill with 32 query heads, 8 KV heads and at least 64 query rows; single-token decode and `D=256` keep their existing paths.

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
