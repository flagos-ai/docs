# Testing Guide

## Requirements

Run the commands from the FlagCV checkout with CMake 3.23 or later and a C++17 compiler. Python tests require Python 3.10 or later, `pytest`, PyTorch and OpenCV with an importable `cv2` module. Host tests use CPU PyTorch and OpenCV. Device tests use PyTorch and FlagTree for the selected backend, the vendor SDK and a compatible driver. C++ device tests also need OpenCV 5 with the `core` module. Set `OpenCV_DIR` to the directory containing `OpenCVConfig.cmake`.

## Host Tests

The Host profile builds the library without a vendor SDK, runs C++ and Python tests, and checks integration with the installed package. Give `--output` a new directory for the logs, test XML and summary.

```{code-block} shell
python tools/check_merge.py --profile host --output /tmp/flagcv-host
```

For a focused Python Host test, use `python -m pytest tests/core`. To configure a library-only build without a backend, set `FLAGCV_BACKENDS` to an empty value and set `FLAGCV_BUILD_TESTS=OFF` and `FLAGCV_BUILD_BENCHMARKS=OFF`.

## Device Tests

Choose one backend and the matching [validated toolchain](../overview/operators.md#hardware-support). Use separate build directories and caches for different backends.

| Backend | SDK setup | CMake test option | CTest label |
| --- | --- | --- | --- |
| `nvidia` | CUDA Toolkit and a compatible NVIDIA driver | `FLAGCV_TEST_NVIDIA` | `nvidia` |
| `amd` | ROCm. Set `HIP_CMAKE_DIR` to the ROCm HIP CMake package directory. | `FLAGCV_TEST_AMD` | `amd` |
| `hygon` | DTK. Set `HIP_CMAKE_DIR` to the DTK HIP CMake package directory. | `FLAGCV_TEST_HYGON` | `hygon` |

### NVIDIA environment

Use the exact `flagtree-nvidia` version in the support table. The NVIDIA provider requires that distribution and its bundled Triton 3.6.0. Install the wheel in a separate directory and make it visible to the compiler process. Set `FLAGTREE_VERSION` to the version listed for NVIDIA.

```{code-block} shell
FLAGTREE_VERSION="${FLAGTREE_VERSION:?Set FLAGTREE_VERSION from the NVIDIA entry in operators.md}"
python -m pip install --no-deps --target /opt/flagcv-flagtree \
  --index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/ \
  "flagtree-nvidia==$FLAGTREE_VERSION"
export PYTHONPATH="/opt/flagcv-flagtree:${PYTHONPATH:-}"
export FLAGCV_PYTHON="$(command -v python)"
"$FLAGCV_PYTHON" -c 'import importlib.metadata as m, triton; print(m.version("flagtree-nvidia"), triton.__version__, triton.__file__)'
```

Check that the output shows the pinned wheel, Triton 3.6.0 and a module path under the wheel's install directory. Use `CUDA_VISIBLE_DEVICES` to select the test device, for example by GPU UUID.

### AMD and Hygon environments

Activate the ROCm or DTK environment and its compatible FlagTree installation. Both backends use their SDK's `hip::host` CMake target and a Triton target in `hip:<architecture>:<wave-width>` form. Use the backend name from the table when constructing a `Handle` or setting `GEMS_VENDOR`. Select the device with the SDK's device visibility settings, for example `HIP_VISIBLE_DEVICES`.

### Build and run

Set `BACKEND` to a backend key in the table. The example defaults to NVIDIA. For AMD or Hygon, set `HIP_CMAKE_DIR` as described above. The selected GPU is visible to Python as `cuda:0` in these environments.

```{code-block} shell
BACKEND=${BACKEND:-nvidia}
BUILD_DIR="build-$BACKEND"
TEST_OPTION="FLAGCV_TEST_${BACKEND^^}"
sdk_args=()
if [[ "$BACKEND" == amd || "$BACKEND" == hygon ]]; then
  : "${HIP_CMAKE_DIR:?Set the HIP CMake package directory for the selected SDK}"
  sdk_args+=("-Dhip_DIR=$HIP_CMAKE_DIR")
fi

cmake -S . -B "$BUILD_DIR" -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS="$BACKEND" -DFLAGCV_BUILD_TESTS=ON \
  "-D$TEST_OPTION=ON" -DOpenCV_DIR="$OpenCV_DIR" "${sdk_args[@]}"
cmake --build "$BUILD_DIR" --parallel
ctest --test-dir "$BUILD_DIR" -L host --no-tests=error --output-on-failure
ctest --test-dir "$BUILD_DIR" -L "$BACKEND" --no-tests=error --output-on-failure
GEMS_VENDOR="$BACKEND" python -m pytest -q tests/test_*.py --builtin --device cuda:0
```

To test a single operator, replace `tests/test_*.py` with its module, such as `tests/test_add.py`. See [Operator Development](../development/operator-development.md#python-evaluation) for implementation overrides, independent references and profiling.

For operator changes, cover the affected depths and channels, pitched images, ROI, masks, in-place calls, input protection and guard bytes as applicable. Runtime and backend changes should also cover the affected compilation, cache, dispatch, stream and resource-lifetime paths. For device-binding changes on a multi-GPU system, check SDK device restoration and `setDevice()` switching.

## Numerical Accuracy

Correctness tests use OpenCV CPU implementations as the reference unless otherwise specified. Python uses `cv2` via `reference/<op>.py`. C++ tests use the corresponding `cv::Mat` operations.

| Rule | Scope |
| --- | --- |
| Exact integer output | 8U and 16U add, subtract and multiply. New integer and interpolation modes start with exact matching. |
| Bit-for-bit storage | AND, NOT and flip, including floating-point sign bits and NaN payloads. |
| Elementwise floating-point comparison | Arithmetic 32F uses `atol=0, rtol=1e-5`. 16F uses `atol=0, rtol=1e-4`. The error must satisfy `abs(actual - expected) <= atol + rtol * abs(expected)`. Check infinity signs and NaN positions separately. |
| Rounding exceptions | A one-LSB tolerance requires a documented operator, parameter set, input range and reproducible rounding difference. No one-LSB exceptions are currently declared. |
| Structured output | The operator defines the comparison method and coverage for empty outputs, ties and ordering. |

Python and C++ use [tolerance.json](https://github.com/flagos-ai/FlagCV/blob/main/helpers/tolerance.json) for floating-point thresholds. Tests check masked-out pixels, bytes outside the ROI and read-only inputs independently, byte for byte.

### UINT16 multiplication

16U multiplication saturates at 65535. The unit-scale `1x1 U16C1` test uses a mathematical reference that widens both operands to 32-bit unsigned integers and checks for exactly `min(a * b, 65535)`. Other validated extents use the OpenCV CPU reference with optimizations disabled. See `multiply_u16_saturation` in the [C++ device tests](https://github.com/flagos-ai/FlagCV/blob/main/tests/cpp/test_gpu.cpp).

## Installation and Integration Testing

Use the selected device profile to check installation alongside the C++ and Python device tests. It installs the library, relocates the installation, builds the [standalone consumer](https://github.com/flagos-ai/FlagCV/tree/main/tests/consumer) against the relocated package with `find_package(FlagCV CONFIG REQUIRED)`, and checks that the runtime comes from the new prefix. It exercises the explicit and convenience C++ APIs on the selected backend. The NVIDIA profile also builds the [OpenCV CUDA bridge](benchmarking.md#opencv-cuda-bridge) and needs OpenCV `cudaarithm`. Use a new output directory for each run.

```{code-block} shell
profile_args=()
if [[ "$BACKEND" == amd || "$BACKEND" == hygon ]]; then
  profile_args+=(--hip-dir "$HIP_CMAKE_DIR")
fi
python tools/check_merge.py --profile "$BACKEND" --opencv-dir "$OpenCV_DIR" \
  --output "/tmp/flagcv-$BACKEND" "${profile_args[@]}"
```

For changes to installed compiler dependencies, check recompilation after modifying the shared dependency in the relocated package and restarting the consumer. Include the tested device, toolchain and commit with the PR results.
