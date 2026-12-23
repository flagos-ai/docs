# Environment Variables

FlagCV reads its runtime configuration from the environment. Every variable is optional; each has a documented default or a search order that resolves without it.

## Runtime variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `FLAGCV_PYTHON` | `python3` | Python interpreter for kernel compilation. |
| `FLAGCV_CACHE_DIR` | `~/.cache/flagcv` | Compiled kernel cache. |
| `FLAGCV_DATA_DIR` | Install prefix or source tree | Kernel and compiler resources. |
| `FLAGCV_PLUGIN_DIR` | Install prefix or build tree | Backend plugins. |
| `FLAGCV_COMPILER_TIMEOUT_MS` | `120000` | Compiler request timeout in milliseconds. |

## Resolution order

**Data: `FLAGCV_DATA_DIR`.** Kernels, the compiler and platform providers are taken from `FLAGCV_DATA_DIR` when it is set. Otherwise the runtime uses the installed data directory relative to `libflagcv`, and failing that the source tree it was built from.

**Plugins: `FLAGCV_PLUGIN_DIR`.** A backend plugin is loaded from `FLAGCV_PLUGIN_DIR` when it is set. Otherwise the runtime looks for `flagcv/` next to `libflagcv`, and failing that in the build tree.

**Cache: `FLAGCV_CACHE_DIR`.** Compiled binaries go to `$FLAGCV_CACHE_DIR/artifacts/<backend>/<hash>/`, with a separate namespace per FlagCV backend and one directory per Triton compiled-artifact hash. The hash reflects the target, compiler, options, signature and JIT dependencies. Triton's own cache (`~/.triton/cache`) holds intermediate IR and is not affected by this variable.

**Interpreter: `FLAGCV_PYTHON`.** The single compiler process is started with this interpreter on the first cache miss. It must be able to import the FlagTree distribution for the target backend; set it when the default `python3` is not that interpreter.

**Timeout: `FLAGCV_COMPILER_TIMEOUT_MS`.** Each compiler exchange uses this as a monotonic deadline for writing and reading. A timeout discards the protocol connection, terminates the compiler's process group and attempts bounded reaping, and a later request can start a fresh compiler. A non-positive value is rejected as a configuration error.

```{note}
Variables are read by the runtime, so they apply to the process that calls FlagCV, not to the process that built it. Export them in the environment of the application, container or job that runs the operator.
```

## Benchmark and test variables

These are read by the test and benchmark tooling rather than by the runtime.

| Variable | Purpose |
| --- | --- |
| `FLAGCV_OPENCV_LIBRARY` | Path to the built OpenCV CUDA bridge (`libflagcv_opencv_cuda.so`) used as a native comparator. See [OpenCV CUDA bridge](../user_guide/benchmarking.md#opencv-cuda-bridge). |
| `GEMS_VENDOR` | Vendor name the pytest driver uses instead of detecting the installed accelerator. An explicit `--device` must use that vendor's device type (`cuda`, `npu`, ...), and an unknown name is rejected. |
| `OpenCV_DIR` | CMake package directory of the OpenCV build used by C++ device tests and the bridge. |

## See also

- [Architecture: compile and launch path](../overview/architecture.md#compile-and-launch-path) for what the compiler process does with these settings.
- [Install FlagCV](../getting_started/install.md) for the installed layout these defaults resolve against.
