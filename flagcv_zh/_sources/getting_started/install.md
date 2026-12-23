# 安装 FlagCV

FlagCV 使用 CMake 构建。配置阶段选择后端插件，构建阶段编译核心库与这些插件，安装阶段写出一个可迁移的安装包，供其他项目通过 `find_package(FlagCV)` 使用。

## 1. 获取源码

```{code-block} shell
git clone https://github.com/flagos-ai/FlagCV.git
cd FlagCV
```

## 2. 配置

`FLAGCV_BACKENDS` 用于选择后端插件。它是一个以分号分隔的列表，默认为 `nvidia`。

```{code-block} shell
cmake -S . -B build \
  -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS=nvidia \
  -DFLAGCV_BUILD_TESTS=ON
```

| 选项 | 默认值 | 含义 |
| --- | --- | --- |
| `FLAGCV_BACKENDS` | `nvidia` | 要构建的后端插件，以分号分隔。每个取值都必须在 `backends/` 下有对应目录。 |
| `CMAKE_BUILD_TYPE` | 无 | 基准测试以及任何性能结论都应使用 `Release`。 |
| `BUILD_SHARED_LIBS` | `ON` | 构建可迁移的 FlagCV 共享运行时。 |
| `FLAGCV_BUILD_TESTS` | 取 `BUILD_TESTING` 的值 | 构建 C++ 测试并注册 CTest 标签。 |
| `FLAGCV_BUILD_BENCHMARKS` | `OFF` | 构建 C++ 基准测试。 |
| `FLAGCV_WARNINGS_AS_ERRORS` | `OFF` | 为 FlagCV 目标添加 `-Werror`。 |
| `FLAGCV_TEST_NVIDIA`、`FLAGCV_TEST_AMD`、`FLAGCV_TEST_HYGON` | `OFF` | 启用对应后端的设备测试目标；详见[设备测试](../user_guide/testing.md#device-tests)。 |

使用 AMD 或 Hygon 时，需要把 CMake 指向对应 SDK 的 HIP 包。Hygon 后端只接受 DTK 的 `hip::host`，AMD 后端只接受 ROCm 的 `hip::host`，一旦找到错误的 SDK，配置就会失败。

```{code-block} shell
cmake -S . -B build-amd -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS=amd -Dhip_DIR="$HIP_CMAKE_DIR"
```

`HIP_CMAKE_DIR` 是所选 SDK 的 HIP CMake 包目录，与测试流程使用的是同一个变量。

```{warning}
`amd` 与 `hygon` 要分别使用独立的构建目录、针对各自的 SDK 构建，并安装到各自的前缀。两者共用内部 HIP 驱动辅助代码，但保留各自的后端名、提供方、注册表与产物路径。
```

如需在没有任何后端的宿主机上做纯库构建（例如在没有加速器 SDK 的主机上编译核心库）：

```{code-block} shell
cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS="" -DFLAGCV_BUILD_TESTS=OFF -DFLAGCV_BUILD_BENCHMARKS=OFF
```

## 3. 构建

```{code-block} shell
cmake --build build --parallel
```

## 4. 安装

```{code-block} shell
cmake --install build --prefix /opt/flagcv
```

前缀也可以在配置阶段通过 `-DCMAKE_INSTALL_PREFIX` 指定。安装树是可迁移的：运行时相对于 `libflagcv` 定位自己的数据目录，并回退到构建时所用的源码树与构建树，因此只要目录布局保持不变，复制后的前缀仍然可用。

| 安装路径 | 内容 |
| --- | --- |
| `lib/libflagcv.so` | 核心运行时，附带版本与 SOVERSION 符号链接。 |
| `lib/flagcv/libflagcv_<backend>.so` | 每个已构建后端对应一个插件，运行时按名称加载。 |
| `include/flagcv/*.hpp` | 公开头文件，包含 `<flagcv/flagcv.hpp>`。 |
| `share/flagcv/kernels/` | 通用内核注册表与内核源码。 |
| `share/flagcv/backends/<backend>/` | 平台注册表、内核源码与 `compiler.py`。 |
| `share/flagcv/compiler/` | 进程外 Triton 编译器（`flagcv_codegen`）。 |
| `lib/cmake/FlagCV/` | `FlagCVConfig.cmake`、`FlagCVConfigVersion.cmake` 与 `FlagCVTargets.cmake`。 |

## 5. 使用已安装的包

该包导出 `FlagCV::flagcv` 目标。链接它会引入公开头文件与共享运行时；应用程序中不会链接任何厂商 SDK。

```{code-block} cmake
cmake_minimum_required(VERSION 3.23)
project(flip_demo LANGUAGES CXX)

find_package(FlagCV REQUIRED)

add_executable(flip_demo main.cpp)
target_link_libraries(flip_demo PRIVATE FlagCV::flagcv)
```

配置使用方时把安装前缀加入搜索路径：

```{code-block} shell
cmake -B build -DCMAKE_PREFIX_PATH=/opt/flagcv
cmake --build build
```

版本文件声明 `SameMinorVersion` 兼容性，因此要求 0.2 版本的调用方可以接受后续的 0.2 补丁安装。

## 6. 验证构建

在 `FLAGCV_BUILD_TESTS=ON` 的情况下，可以从构建树运行默认测试套件：

```{code-block} shell
ctest --test-dir build --output-on-failure
```

这覆盖主机测试。设备测试、各后端标签、安装与集成检查以及基准配置档的说明见[测试指南](../user_guide/testing.md)。

## 运行时到哪里查找自己的文件

运行时，内核、编译器与平台提供方依次在 `FLAGCV_DATA_DIR`、相对于 `libflagcv` 的安装数据目录、源码树中查找；插件依次在 `FLAGCV_PLUGIN_DIR`、`libflagcv` 同级的 `flagcv/` 目录、构建树中查找。只有在你移动了其中某一部分时才需要覆盖默认值，完整列表见[环境变量](../reference/environment-variables.md)。
