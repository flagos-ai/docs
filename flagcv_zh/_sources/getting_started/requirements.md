# 环境要求

FlagCV 在 Linux 上构建和运行。它在运行时编译 Triton 内核，并通过可插拔的后端访问硬件，因此环境要求分为两部分：固定的宿主工具链，以及各后端自己的 SDK。

## 宿主要求

| 要求项 | 说明 |
| --- | --- |
| 操作系统 | Linux |
| 构建系统 | CMake 3.23 或更高版本 |
| C++ 编译器 | 支持 C++17 的编译器 |
| Python | Python 3.10 或更高版本，并安装所选后端对应的 FlagTree 发行版 |

核心库与厂商 SDK 无关：它不链接任何厂商 SDK，也不链接 Python。厂商相关要求只影响后端插件与编译进程。

## Python 与 FlagTree

编译进程从目标后端随附的 FlagTree 发行版导入 Triton。请把该发行版安装在 FlagCV 进程可以访问的环境中，并让 `FLAGCV_PYTHON` 指向装有该发行版的解释器。NVIDIA 后端还要求使用[硬件支持表](../overview/operators.md#hardware-support)中列出的确切 `flagtree-nvidia` 版本及其内置的 Triton 3.6.0；安装命令见 [NVIDIA 环境](../user_guide/testing.md#nvidia-environment)。

## 后端 SDK

在配置阶段用 `FLAGCV_BACKENDS` 选择一个或多个后端。每个后端都需要其所列的 SDK 与驱动工具链。

| `FLAGCV_BACKENDS` 取值 | 运行时 API | SDK 与工具链 |
| --- | --- | --- |
| `nvidia` | CUDA driver API | CUDA Toolkit 12.8.93 与兼容的 NVIDIA 驱动 |
| `amd` | ROCm HIP runtime | ROCm 7.2.4（HIP CMake 包） |
| `hygon` | DTK HIP runtime | DTK 26.04 或 DTK 26.10（HIP CMake 包） |
| `iluvatar` | 兼容 CUDA 的 driver API（CoreX） | CoreX |
| `mthreads` | MUSA 运行时 | MUSA |
| `thead` | PPU driver API | PPU |
| `ascend` | CANN | CANN |

上表中的版本号是[受支持的算子与硬件](../overview/operators.md#hardware-support)中已验证的工具链。各后端的状态很重要：`iluvatar`、`mthreads` 与 `thead` 是预览后端，`ascend` 尚在计划中，因此它们的插件可以构建，但不附带设备验证结论。

```{warning}
`amd` 与 `hygon` 必须分开构建。两者都通过 `hip_DIR` 查找各自的 SDK，因此在同一次构建中同时请求这两个后端会直接配置失败：它们需要各自的 `hip_DIR` 与安装树。
```

## 测试与基准测试的可选组件

不安装以下任何组件也能构建库本身。它们只在运行[测试指南](../user_guide/testing.md)与[性能基准测试](../user_guide/benchmarking.md)所述的测试套件和基准套件时才需要。

- Python 3.10 或更高版本，以及 `pytest`、PyTorch 和可导入 `cv2` 模块的 OpenCV。
- 主机测试需要 CPU 版 PyTorch 与 OpenCV。
- 设备测试需要 PyTorch、所选后端对应的 FlagTree、厂商 SDK 与兼容的驱动。
- C++ 设备测试需要带 `core` 模块的 OpenCV 5，OpenCV CUDA 桥接还需要 `cudaarithm`。请将 `OpenCV_DIR` 设置为包含 `OpenCVConfig.cmake` 的目录。
