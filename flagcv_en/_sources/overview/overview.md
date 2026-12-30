# FlagCV Overview

FlagCV is part of [FlagOS](https://flagos.io/), a fully open-source system software stack designed to unify the model, system and chip layers. It is a high-performance, cross-platform computer vision operator library implemented in [Triton](https://github.com/triton-lang/triton), and it exposes optimized implementations of common computer vision operators through unified C++ APIs.

Built on [FlagTree](https://github.com/flagos-ai/flagtree), FlagCV provides common kernels together with hardware-specific optimizations across diverse hardware platforms. The same C++ source runs on every supported backend; the backend is selected by name at build time and at call time, not by a different API.

## What FlagCV provides

- **Nine operators behind OpenCV-compatible signatures.** `add`, `subtract`, `multiply`, `bitwise_and`, `bitwise_or`, `bitwise_xor`, `max`, `bitwise_not` and `flip` keep the OpenCV name and argument order, with an optional leading `Handle` and an optional trailing native stream. See [Supported Operators and Hardware](operators.md#operators).
- **Caller-managed buffers.** `flagcv::GpuMat` is a non-owning view of device memory that the caller allocates, pitches and releases. FlagCV never allocates an image and never synchronizes a stream on the caller's behalf.
- **Immediate mode with a kernel cache.** Each call lowers its operands and parameters, looks the result up in the `Handle`'s kernel cache, compiles on a miss, and then launches. Compiled kernels are reused for subsequent calls with a matching signature.
- **Backends as plugins.** A backend is a shared library loaded at runtime. The core library links no vendor SDK and no Python, so adding a platform does not relink an application.

## Position in FlagOS

FlagCV sits above the FlagTree compiler stack and beside the other FlagOS operator libraries. The dependency direction is one-way: FlagCV depends on FlagTree and on the selected hardware SDK, not on another operator library.

| Layer | Component | Role for FlagCV |
| --- | --- | --- |
| Operator library | FlagCV | Computer vision operators with C++ APIs and per-backend Triton kernels. |
| Operator library | [FlagGems](https://github.com/flagos-ai/FlagGems) | Unified operator library; FlagCV keeps its Python evaluation interfaces for cases, candidates and JSON reports. |
| Compiler and distributions | [FlagTree](https://github.com/flagos-ai/flagtree) | Supplies the per-backend Triton distribution that the compiler process imports, and the compile target. |
| Runtime and providers | [FlagDNN](https://github.com/flagos-ai/FlagDNN) | FlagCV follows its split between a vendor-neutral runtime and per-platform providers. |

## How a call reaches the device

1. The public C++ entry point (`flagcv::flip`, for example) forwards to its explicit overload, which carries the `Handle` and the native stream.
2. Lowering validates extents, depth, channels, alignment, pitches and aliasing, and produces a `LoweredOp`.
3. The runtime computes a cache key and looks it up in the `Handle`. On a miss it resolves the kernel in the platform registry and then in the common registry.
4. The out-of-process Triton compiler builds the kernel for the target reported by the plugin, and the runtime asks the plugin to load the artifact.
5. The plugin launches the kernel on the caller's stream. No compilation and no synchronization happen in this step.

That path is described in [Architecture](architecture.md#compile-and-launch-path).

## Where to go next

- Requirements and installation: [Requirements](../getting_started/requirements.md), [Install FlagCV](../getting_started/install.md).
- A complete C++ program: [Quick Start](../getting_started/quick-start.md).
- Operator and backend status: [Supported Operators and Hardware](operators.md#hardware-support).

```{toctree}
:maxdepth: 2

architecture.md
operators.md

```
