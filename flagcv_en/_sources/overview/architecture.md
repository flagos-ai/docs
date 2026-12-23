# Architecture

FlagCV exposes C++ APIs and uses caller-managed image buffers. Each call submits an operator to a caller-owned native stream. The runtime invokes compilation on a cache miss.

## Layers

```{code-block} text
include/flagcv/        public C++ API
      |
src/core/              operator-family entry points
      |
src/lowering           operands + params -> LoweredOp (validation lives here)
      |
src/runtime            cache lookup, compile on miss, launch
      |-- compiler/             out-of-process Triton compiler (Python)
      `-- backends/<platform>/  dlopen'd plugin: context, module load, launch
```

Each arrow is one-way. The core library links no vendor SDK and no Python; it reaches the toolchain only by talking to the external compiler process, and it reaches the device only through a backend plugin.

## Kernel resolution

Two registries are consulted, in order:

1. `backends/<platform>/kernels/registry.json`
2. `kernels/registry.json` (common Triton kernels)

A platform registration takes precedence and reports failures directly to the caller. The platform's `compiler.py` checks kernel constraints such as depth, channel count and alignment before compilation.

## Compile and launch path

```{code-block} text
flagcv::flip(handle, src, dst, code)
  lower_flip()                       validate, build LoweredOp
  launch()                           cache key -> Handle's kernel cache
    miss: resolve_kernel()           platform registry, then common
          CompilerClient::request()  JSON line to the compiler process
            python3 -m flagcv_codegen.main     (started once, kept alive)
              backends/<platform>/compiler.py  choose blocks/warps/grid
              triton.compile(target from the plugin)
              -> artifact file + launch metadata
          plugin.load(artifact bytes)
    plugin.launch(grid, args, stream)  no compiling, no synchronizing
```

The compiler process is started on the first cache miss and serves every `Handle` in the host process, so the Python and Triton import is paid once per process rather than per compile. It never initializes a device: the plugin reports the compile target (`cuda:90:32`), so the compiler imports no framework and needs no GPU. The protocol is one JSON object per line; it is documented in [compiler/flagcv_codegen/main.py](https://github.com/flagos-ai/FlagCV/blob/main/compiler/flagcv_codegen/main.py).

The runtime launches compiled Triton kernels using the argument layout verified by the compiler. Supported kernels require no additional scratch buffers.

Each compiler exchange uses a monotonic deadline for writing and reading. `FLAGCV_COMPILER_TIMEOUT_MS` defaults to 120000 ms. A timeout discards the protocol connection, terminates the compiler's process group and attempts bounded reaping. A later request can start a fresh compiler after reaping. Closing a `Handle` releases its loaded modules. At process shutdown the shared compiler gets a short EOF grace period before termination.

### Selecting a device

`flagcv::setDevice(backend, ordinal)` selects the `Handle` for convenience overloads on the calling thread. Each thread keeps one `Handle` and its loaded modules per backend and ordinal until thread exit. A failed selection preserves the thread's previous selection. Convenience calls require a successful selection first. Calls with an explicit `Handle` are independent.

Device selection preserves the calling thread's SDK device and context. Buffers and native streams must belong to a context compatible with the selected `Handle`. NVIDIA uses the device's primary context. Keep buffers and streams alive and complete queued work before the owning thread exits.

**Loaded modules.** Each `Handle` owns a cache in the context of its bound device. It matches the kernel name and operand/parameter signature, including depth, channels, 16-byte base alignment, constexpr values and runtime argument types. Runtime image sizes and strides can reuse a module when their types and any `add_hinted_param` divisibility classes match. The runtime queries compiler identity once per backend per process.

```{warning}
Restart the process after changing registered kernels, providers or compiler settings. Compiler identity is queried once per backend per process, so a running process keeps using the identity it saw first.
```

**Files.** Compiled binaries go to `$FLAGCV_CACHE_DIR/artifacts/<backend>/<hash>/` (default cache root `~/.cache/flagcv`), with a separate namespace per FlagCV backend and a directory keyed by Triton's compiled artifact hash. The hash reflects the target, compiler, options, signature and JIT dependencies. Triton's own cache (`~/.triton/cache`) holds intermediate IR. A new process starts a new compiler process and may reuse Triton artifacts. Each `Handle` still loads its own device modules and releases them before the context.

**Locations and overrides.** `FLAGCV_PYTHON` selects the interpreter for the compiler process (default `python3`). Kernels, the compiler and platform providers are found under `FLAGCV_DATA_DIR`, else the installed data directory relative to `libflagcv`, else the source tree it was built from. Plugins are found under `FLAGCV_PLUGIN_DIR`, else `flagcv/` next to `libflagcv`, else the build tree. [Environment Variables](../reference/environment-variables.md) lists every supported variable.

## Units: pitch vs stride

The public API takes `row_pitch` in **bytes**, because imaging hardware pads rows for DMA and that padding is independent of `width * channels * depth_size`. Kernel pointers are typed by pixel depth, so their arithmetic advances in **elements**.

`GpuMat::row_stride()` is the single place that conversion happens. Everything below the public API - `ImageSpec::row_stride`, the params a `LoweredOp` carries, kernel arguments - is in elements.

## Masks

Where the mask is zero, the destination keeps its prior contents byte-identical. Kernels implement this by folding the mask into the store predicate, never with `tl.where(mask, result, 0)`.

```{note}
A masked call therefore requires an initialized `dst`. Initialize the destination before the call whenever the mask can be zero.
```

## Memory ownership

`flagcv::GpuMat` views image buffers whose allocation and release are managed by the caller. Keep all buffers, the stream and the `Handle` alive until queued work completes. Use separate `Handle` objects for simultaneous calls from different host threads. See [C++ Operator Interfaces](../user_guide/cpp-operators.md) for overlap and operand rules.

## Plugin boundary

Plugins use the ABI in `backends/backend.hpp` and may share internal helpers in `backends/common`. They receive operand layouts and params as plain data and do not include core internal headers.

Module-based drivers can share [driver helpers](https://github.com/flagos-ai/FlagCV/blob/main/backends/common/driver_backend.hpp) for context binding, module loading and launch. AMD and Hygon share internal HIP driver helpers, but resolve SDKs independently and keep separate backend names, providers, registries and artifact paths.

The plugin also reports the compile target (`cuda:90:32`, `hip:gfx936:64`, ...) and the Triton backend name, which is what lets the compiler process build for a device it never touches. Each platform provider defines its artifact format, Triton backend name, element-block limits and artifact validation.

The [platform inventory](operators.md#hardware-support) distinguishes plugin availability, offline ABI checks and device evidence. See the [backend source](https://github.com/flagos-ai/FlagCV/tree/main/backends) for the actual SDK and provider definitions.

The runtime and provider split follows the FlagDNN approach. Python operator evaluation retains the case, candidate and JSON interfaces used by FlagGems. See [FlagDNN](https://github.com/flagos-ai/FlagDNN) and [FlagGems](https://github.com/flagos-ai/FlagGems).
