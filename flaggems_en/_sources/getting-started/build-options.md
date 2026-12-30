# Build and Configuration Options Reference

This document provides a comprehensive technical reference for accelerator backends, environment variables, CMake build options, and C++ native extension integration in *FlagGems*.

## 1. Supported Accelerator Backends

*FlagGems* maintains [`src/flag_gems/backends.yaml`](https://github.com/flagos-ai/FlagGems/blob/master/src/flag_gems/backends.yaml) as the single source of truth for all hardware backend configurations and dependency stacks.

### 1.1 Querying Available Backends

```shell
flaggems-setup --list
```

### 1.2 Backends and Build Matrix

| Backend Key | Hardware Platform | Python | C++ Extension (`FLAGGEMS_BACKEND`) |
| :--- | :--- | :--- | :--- |
| `nvidia-cuda128` | NVIDIA GPU (CUDA 12.8) | 3.12 | `CUDA` |
| `nvidia-cuda133` | NVIDIA GPU (CUDA 13.3) | 3.12 | `CUDA` |
| `ascend-cann900` | Huawei Ascend NPU (CANN 9.0.0) | 3.12 | `NPU` |
| `ascend-cann850` | Huawei Ascend NPU (CANN 8.5.0) | 3.11 | `NPU` |
| `hygon-dtk2604` | Hygon DCU (DTK) | 3.10 | Python-only |
| `metax-maca3810` | MetaX GPU (MACA 3.8.1) | 3.12 | Python-only |
| `metax-maca3720` | MetaX GPU (MACA 3.7.2) | 3.12 | Python-only |
| `mthreads-musa520` | Moore Threads GPU (MUSA 5.2.0) | 3.10 | `MUSA` |
| `mthreads-musa436` | Moore Threads GPU (MUSA 4.3.6) | 3.10 | `MUSA` |
| `enflame-tops1910` | Enflame GCU (TopsRider 1.9.1) | 3.12 | `GCU` |
| `cambricon-neuware472` | Cambricon MLU (Neuware 4.7.2) | 3.12 | `MLU` |
| `cambricon-neuware443` | Cambricon MLU (Neuware 4.4.3) | 3.10 | `MLU` |
| `iluvatar-corex450` | Iluvatar CoreX GPU (BI-V) | 3.12 | `IX` |
| `kunlunxin-xre5371` | Kunlunxin XPU | 3.10 | Python-only |
| `biren-br2xx` | Biren Technology GPU (BR2xx) | 3.10 | Python-only |

## 2. Environment Variables Reference

### 2.1 Compiler and Build Control

| Variable | Values | Description |
| :--- | :--- | :--- |
| `COMPILER` | `flagtree` | Forces the FlagTree compiler. |
| | `triton` | Forces upstream or vendor-specific Triton compiler. |
| | *(unset)* | Auto-selection: prefers FlagTree if provided by the backend, otherwise falls back to vendor Triton. |
| `ENABLE_CPP` | `1` | Compiles and installs the C++ native extension under `cpp/` when running `./setup.sh`. |
| | `0` or *(unset)* | Python-only operator installation (default). |

### 2.2 Runtime Control

| Variable | Values | Description |
| :--- | :--- | :--- |
| `USE_C_EXTENSION` | `1` | Activates C++ accelerated dispatch path. |
| | `0` or *(unset)* | Uses pure-Python ATen dispatch (default). |

### 2.3 Device Visibility and Isolation

| Accelerator Platform | Variable | Example |
| :--- | :--- | :--- |
| NVIDIA GPU | `CUDA_VISIBLE_DEVICES` | `export CUDA_VISIBLE_DEVICES=0` |
| Huawei Ascend NPU | `ASCEND_RT_VISIBLE_DEVICES` | `export ASCEND_RT_VISIBLE_DEVICES=0` |
| Moore Threads MUSA | `MUSA_VISIBLE_DEVICES` | `export MUSA_VISIBLE_DEVICES=0` |
| Enflame GCU | `TOPS_VISIBLE_DEVICES` | `export TOPS_VISIBLE_DEVICES=0` |
| Cambricon MLU | `MLU_VISIBLE_DEVICES` | `export MLU_VISIBLE_DEVICES=0` |

See [Selecting Visible Devices](../contribution/device-visibility.md) for the full per-vendor table.

## 3. CMake Build Options Reference

For manual builds or custom packaging, pass options via the `CMAKE_ARGS` environment variable:

```shell
CMAKE_ARGS="-DFLAGGEMS_BUILD_C_EXTENSIONS=ON -DFLAGGEMS_BACKEND=CUDA -DFLAGGEMS_BUILD_CTESTS=ON" \
  uv pip install --no-build-isolation ./cpp
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `FLAGGEMS_BUILD_C_EXTENSIONS` | BOOL | `OFF` | Build C++ native extensions. |
| `FLAGGEMS_BACKEND` | STRING | `CUDA` | Target hardware backend (`CUDA`, `NPU`, `MUSA`, `GCU`, `MLU`, `IX`, etc.). |
| `FLAGGEMS_BUILD_CTESTS` | BOOL | same as above | Compile C++ native unit tests. |
| `FLAGGEMS_INSTALL` | BOOL | `ON` | Install CMake export package for downstream consumers. |
| `FLAGGEMS_USE_EXTERNAL_TRITON_JIT` | BOOL | `OFF` | Link against an externally built `libtriton_jit` library. |
| `FLAGGEMS_USE_EXTERNAL_PYBIND11` | BOOL | `ON` | Use existing system/environment pybind11 installation. |
| `FLAGGEMS_BUILD_POINTWISE_DYNAMIC_CPP` | BOOL | `OFF` | Build C++ pointwise dynamic codegen module. |

## 4. `scikit-build-core` Options

> [!NOTE]
> `scikit-build-core` is used **only** when building C++ extensions from the `cpp/` directory.

| Variable | Description |
| :--- | :--- |
| `SKBUILD_CMAKE_BUILD_TYPE` | CMake build type: `Release` (recommended), `Debug`, `RelWithDebInfo`, `MinSizeRel`. |
| `SKBUILD_BUILD_DIR` | Output directory for build artifacts (default: `build/{cache_tag}`). |
| `SKBUILD_CMAKE_ARGS` | Arguments passed directly to CMake. |

> [!WARNING]
> Multiple options in `CMAKE_ARGS` are separated by **spaces**; multiple options in `SKBUILD_CMAKE_ARGS` must be separated by **semicolons** (`-DFOO=1;-DBAR=2`).

## 5. External `libtriton_jit` Library Integration

To use a locally compiled version of `libtriton_jit`:

```shell
CMAKE_ARGS="-DFLAGGEMS_BUILD_C_EXTENSIONS=ON -DFLAGGEMS_USE_EXTERNAL_TRITON_JIT=ON -DTritonJIT_ROOT=/usr/local/lib/libtriton_jit" \
ENABLE_CPP=1 ./setup.sh nvidia-cuda128
```
