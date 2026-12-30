# Release Notes

## Version 0.2.0

## New features

FlagCV 0.2.0 is the release described by this documentation set. It provides a Triton-based computer vision operator library with C++ APIs, per-backend plugins and an out-of-process kernel compiler.

### Operator library

Six operators ship in the 0.2.0 release through the C++ API in `<flagcv/flagcv.hpp>`:

- `add` and `subtract`: 8U, 16U, 16F and 32F, with saturating 8U/16U arithmetic, optional mask and in-place forms.
- `multiply`: 8U, 16U, 16F and 32F, with saturating 8U/16U arithmetic, unit scale by default and a finite non-unit scale for 32F.
- `bitwise_and` and `bitwise_not`: every `Depth` value, operating on stored bits, with optional mask and in-place forms.
- `flip`: every `Depth` value, bit-for-bit movement, in-place, with column, row or both-axis reversal.

Images carry one to four interleaved channels with independent byte pitches, and masks are single-channel 8U images that preserve the existing destination where they are zero. See [Supported Operators and Hardware](../overview/operators.md#operators).

### Hardware backends

The support table carries eight entries across seven backend names. Three names are validated on device: `nvidia` on H100 80GB HBM3 and H20, `amd` on W7900D, and `hygon` on BW1000 and BW1101. Three backends ship implementations awaiting device validation: `iluvatar` (CoreX), `mthreads` (MUSA) and `thead` (PPU). One backend is planned: `ascend` (CANN). Each built backend is a plugin loaded by name at runtime, and the core library links no vendor SDK.

| Status | Backends |
| --- | --- |
| Validated | `nvidia`, `amd`, `hygon` (BW1000, BW1101) |
| Preview | `iluvatar`, `mthreads`, `thead` |
| Planned | `ascend` |

Exact devices, SDK versions and FlagTree distributions are listed in [Hardware Support](../overview/operators.md#hardware-support).

### C++ interfaces

- OpenCV names and argument order, with an optional leading `Handle` and an optional trailing native `Stream`.
- Two call forms over one runtime: an explicit `Handle` plus stream, and convenience overloads that use the thread's selected device from `flagcv::setDevice`.
- `flagcv::GpuMat` as a non-owning view of caller-managed device memory, with the public pitch in bytes and the kernel stride in elements.
- Caller-managed streams: every call enqueues work and returns without synchronizing.

See [C++ Operator Interfaces](../user_guide/cpp-operators.md).

### Kernel compilation

- Kernels are compiled at run time by a single out-of-process Triton compiler shared by every `Handle` in the host process.
- The compiler builds for the target the plugin reports (`cuda:90:32`, `hip:gfx936:64`, ...) and never initializes a device.
- Compiled artifacts are cached per backend under `FLAGCV_CACHE_DIR`, and each `Handle` owns the loaded modules for its device.
- Compiler exchanges use a bounded deadline controlled by `FLAGCV_COMPILER_TIMEOUT_MS`.

See [Architecture](../overview/architecture.md) and [Environment Variables](../reference/environment-variables.md).

### Build and packaging

CMake 3.23 or later with a C++17 compiler builds the library and the plugins selected by `FLAGCV_BACKENDS`, and installs a relocatable package that consumers use through `find_package(FlagCV)` and the exported `FlagCV::flagcv` target. The package version file declares `SameMinorVersion` compatibility.

See [Install FlagCV](../getting_started/install.md).
