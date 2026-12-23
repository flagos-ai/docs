# Requirements

FlagCV builds and runs on Linux. It compiles Triton kernels at runtime and accesses hardware through pluggable backends, so the requirements split into a fixed host toolchain and a per-backend SDK.

## Host requirements

| Requirement | Detail |
| --- | --- |
| Operating system | Linux |
| Build system | CMake 3.23 or later |
| C++ compiler | A C++17 compiler |
| Python | Python 3.10 or later, with the FlagTree distribution for the selected backend |

The core library is independent of vendor-specific SDKs: it links no vendor SDK and no Python. Vendor requirements apply only to the backend plugin and to the compiler process.

## Python and FlagTree

The compiler process imports Triton from the FlagTree distribution that ships for the target backend. Install that distribution in an environment the FlagCV process can reach, and point `FLAGCV_PYTHON` at the interpreter that has it. The NVIDIA backend additionally requires the exact `flagtree-nvidia` version listed in the [hardware support table](../overview/operators.md#hardware-support) and its bundled Triton 3.6.0; see [NVIDIA environment](../user_guide/testing.md#nvidia-environment) for the install commands.

## Backend SDKs

Select one or more backends at configure time with `FLAGCV_BACKENDS`. Each backend needs the SDK and driver toolchain listed for it.

| `FLAGCV_BACKENDS` entry | Runtime API | SDK and toolchain |
| --- | --- | --- |
| `nvidia` | CUDA driver API | CUDA Toolkit 12.8.93 and a compatible NVIDIA driver |
| `amd` | ROCm HIP runtime | ROCm 7.2.4 (HIP CMake package) |
| `hygon` | DTK HIP runtime | DTK 26.04 or DTK 26.10 (HIP CMake package) |
| `iluvatar` | CUDA-compatible driver API (CoreX) | CoreX |
| `mthreads` | MThreads MUSA runtime | MUSA |
| `thead` | T-Head PPU driver API | PPU |
| `ascend` | CANN | CANN |

The version numbers above are the validated toolchains from [Supported Operators and Hardware](../overview/operators.md#hardware-support). Status per backend matters: `iluvatar`, `mthreads` and `thead` are preview backends and `ascend` is planned, so their plugins build without a device validation claim.

```{warning}
Build `amd` and `hygon` separately. Both discover their SDK through `hip_DIR`, and configuration fails when one build requests both, because each backend needs its own `hip_DIR` and install tree.
```

## Optional components for tests and benchmarks

The library builds without any of these. They are needed only to run the test and benchmark suites described in the [Testing Guide](../user_guide/testing.md) and [Performance Benchmarking](../user_guide/benchmarking.md).

- Python 3.10 or later with `pytest`, PyTorch and OpenCV with an importable `cv2` module.
- CPU PyTorch and OpenCV for host tests.
- PyTorch, FlagTree, the vendor SDK and a compatible driver for device tests.
- OpenCV 5 with the `core` module for C++ device tests, and `cudaarithm` for the OpenCV CUDA bridge. Set `OpenCV_DIR` to the directory containing `OpenCVConfig.cmake`.
