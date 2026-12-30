# 构建与配置选项参考

本文档提供了 *FlagGems* 中加速器后端、环境变量、CMake 构建选项以及 C++ 原生扩展集成的完整技术参考。

## 1. 支持的加速器后端

*FlagGems* 以 [`src/flag_gems/backends.yaml`](https://github.com/flagos-ai/FlagGems/blob/master/src/flag_gems/backends.yaml) 作为所有硬件后端配置与依赖栈的唯一权威来源。

### 1.1 查询可用后端

```shell
flaggems-setup --list
```

### 1.2 后端与构建矩阵

| 后端键 | 硬件平台 | Python | C++ 扩展（`FLAGGEMS_BACKEND`） |
| :--- | :--- | :--- | :--- |
| `nvidia-cuda128` | NVIDIA GPU（CUDA 12.8） | 3.12 | `CUDA` |
| `nvidia-cuda133` | NVIDIA GPU（CUDA 13.3） | 3.12 | `CUDA` |
| `ascend-cann900` | 华为昇腾 NPU（CANN 9.0.0） | 3.12 | `NPU` |
| `ascend-cann850` | 华为昇腾 NPU（CANN 8.5.0） | 3.11 | `NPU` |
| `hygon-dtk2604` | 海光 DCU（DTK） | 3.10 | 仅 Python |
| `metax-maca3810` | MetaX GPU（MACA 3.8.1） | 3.12 | 仅 Python |
| `metax-maca3720` | MetaX GPU（MACA 3.7.2） | 3.12 | 仅 Python |
| `mthreads-musa520` | 摩尔线程 GPU（MUSA 5.2.0） | 3.10 | `MUSA` |
| `mthreads-musa436` | 摩尔线程 GPU（MUSA 4.3.6） | 3.10 | `MUSA` |
| `enflame-tops1910` | 燧原 GCU（TopsRider 1.9.1） | 3.12 | `GCU` |
| `cambricon-neuware472` | 寒武纪 MLU（Neuware 4.7.2） | 3.12 | `MLU` |
| `cambricon-neuware443` | 寒武纪 MLU（Neuware 4.4.3） | 3.10 | `MLU` |
| `iluvatar-corex450` | 天数智芯 GPU（BI-V） | 3.12 | `IX` |
| `kunlunxin-xre5371` | 昆仑芯 XPU | 3.10 | 仅 Python |
| `biren-br2xx` | 壁仞科技 GPU（BR2xx） | 3.10 | 仅 Python |

## 2. 环境变量参考

### 2.1 编译器与构建控制

| 变量 | 取值 | 说明 |
| :--- | :--- | :--- |
| `COMPILER` | `flagtree` | 强制使用 FlagTree 编译器。 |
| | `triton` | 强制使用上游或厂商定制的 Triton 编译器。 |
| | *（未设置）* | 自动选择：若后端提供 FlagTree 则优先使用，否则回退到厂商 Triton。 |
| `ENABLE_CPP` | `1` | 在执行 `./setup.sh` 时编译并安装 `cpp/` 下的 C++ 原生扩展。 |
| | `0` 或 *（未设置）* | 仅安装 Python 算子（默认）。 |

### 2.2 运行时控制

| 变量 | 取值 | 说明 |
| :--- | :--- | :--- |
| `USE_C_EXTENSION` | `1` | 启用 C++ 加速派发路径。 |
| | `0` 或 *（未设置）* | 使用纯 Python ATen 派发（默认）。 |

### 2.3 设备可见性与隔离

| 加速器平台 | 变量 | 示例 |
| :--- | :--- | :--- |
| NVIDIA GPU | `CUDA_VISIBLE_DEVICES` | `export CUDA_VISIBLE_DEVICES=0` |
| 华为昇腾 NPU | `ASCEND_RT_VISIBLE_DEVICES` | `export ASCEND_RT_VISIBLE_DEVICES=0` |
| 摩尔线程 MUSA | `MUSA_VISIBLE_DEVICES` | `export MUSA_VISIBLE_DEVICES=0` |
| 燧原 GCU | `TOPS_VISIBLE_DEVICES` | `export TOPS_VISIBLE_DEVICES=0` |
| 寒武纪 MLU | `MLU_VISIBLE_DEVICES` | `export MLU_VISIBLE_DEVICES=0` |

完整的厂商对应表请参阅[设备可见性配置](../contribution/device-visibility)。

## 3. CMake 构建选项参考

如需手动构建或自定义打包，请通过 `CMAKE_ARGS` 环境变量传入选项：

```shell
CMAKE_ARGS="-DFLAGGEMS_BUILD_C_EXTENSIONS=ON -DFLAGGEMS_BACKEND=CUDA -DFLAGGEMS_BUILD_CTESTS=ON" \
  uv pip install --no-build-isolation ./cpp
```

| 选项 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `FLAGGEMS_BUILD_C_EXTENSIONS` | BOOL | `OFF` | 构建 C++ 原生扩展。 |
| `FLAGGEMS_BACKEND` | STRING | `CUDA` | 目标硬件后端（`CUDA`、`NPU`、`MUSA`、`GCU`、`MLU`、`IX` 等）。 |
| `FLAGGEMS_BUILD_CTESTS` | BOOL | 同上 | 编译 C++ 原生单元测试。 |
| `FLAGGEMS_INSTALL` | BOOL | `ON` | 安装 CMake 导出包，供下游消费者使用。 |
| `FLAGGEMS_USE_EXTERNAL_TRITON_JIT` | BOOL | `OFF` | 链接外部构建的 `libtriton_jit` 库。 |
| `FLAGGEMS_USE_EXTERNAL_PYBIND11` | BOOL | `ON` | 使用系统/环境中已有的 pybind11 安装。 |
| `FLAGGEMS_BUILD_POINTWISE_DYNAMIC_CPP` | BOOL | `OFF` | 构建 C++ 逐点动态代码生成模块。 |

## 4. `scikit-build-core` 选项

> [!NOTE]
> `scikit-build-core` **仅**在从 `cpp/` 目录构建 C++ 扩展时使用。

| 变量 | 说明 |
| :--- | :--- |
| `SKBUILD_CMAKE_BUILD_TYPE` | CMake 构建类型：`Release`（推荐）、`Debug`、`RelWithDebInfo`、`MinSizeRel`。 |
| `SKBUILD_BUILD_DIR` | 构建产物输出目录（默认：`build/{cache_tag}`）。 |
| `SKBUILD_CMAKE_ARGS` | 直接传递给 CMake 的参数。 |

> [!WARNING]
> `CMAKE_ARGS` 中多个选项以**空格**分隔；`SKBUILD_CMAKE_ARGS` 中多个选项必须以**分号**分隔（`-DFOO=1;-DBAR=2`）。

## 5. 外部 `libtriton_jit` 库集成

如需使用本地编译的 `libtriton_jit` 版本：

```shell
CMAKE_ARGS="-DFLAGGEMS_BUILD_C_EXTENSIONS=ON -DFLAGGEMS_USE_EXTERNAL_TRITON_JIT=ON -DTritonJIT_ROOT=/usr/local/lib/libtriton_jit" \
ENABLE_CPP=1 ./setup.sh nvidia-cuda128
```
