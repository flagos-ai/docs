# 发布说明

## 版本 0.2.0

## 新特性

FlagCV 0.2.0 是本套文档所描述的发行版本。它提供基于 Triton 的计算机视觉算子库，包含 C++ API、按后端划分的插件，以及进程外的内核编译器。

### 算子库

0.2.0 发布通过 `<flagcv/flagcv.hpp>` 中的 C++ API 提供六个算子：

- `add` 与 `subtract`：8U、16U、16F 与 32F，包含 8U/16U 饱和运算、可选掩码与原地形式。
- `multiply`：8U、16U、16F 与 32F，包含 8U/16U 饱和运算，默认单位缩放，32F 支持有限的非单位缩放。
- `bitwise_and` 与 `bitwise_not`：所有 `Depth` 取值，对存储的比特进行运算，包含可选掩码与原地形式。
- `flip`：所有 `Depth` 取值，逐比特搬移，支持原地，可翻转列、行或同时翻转两者。

图像支持 1 到 4 个交错通道与各自独立的字节 pitch；掩码为单通道 8U 图像，在取值为零的位置保留目标图像原有内容。参见[受支持的算子与硬件](../overview/operators.md#operators)。

### 硬件后端

支持表共八条记录，覆盖七个后端名称。三个名称已通过设备验证：`nvidia`（H100 80GB HBM3 与 H20）、`amd`（W7900D）、`hygon`（BW1000 与 BW1101）。三个后端已随附实现但尚待设备验证：`iluvatar`（CoreX）、`mthreads`（MUSA）与 `thead`（PPU）。还有一个后端处于计划中：`ascend`（CANN）。每个已构建的后端都是运行时按名称加载的插件，核心库不链接任何厂商 SDK。

| 状态 | 后端 |
| --- | --- |
| 已验证 | `nvidia`、`amd`、`hygon`（BW1000、BW1101） |
| 预览 | `iluvatar`、`mthreads`、`thead` |
| 计划中 | `ascend` |

具体设备、SDK 版本与 FlagTree 发行版见[硬件支持](../overview/operators.md#hardware-support)。

### C++ 接口

- 保留 OpenCV 的名称与参数顺序，可选在首位带 `Handle`，并在末尾带原生 `Stream`。
- 同一套运行时支持两种调用形式：显式传入 `Handle` 与 stream，以及使用 `flagcv::setDevice` 为该线程选择设备后的便捷重载。
- `flagcv::GpuMat` 是对调用方管理的设备内存的非拥有视图，公开侧的 pitch 以字节计，内核侧看到的 stride 以元素计。
- stream 由调用方管理：每次调用只排队工作，返回时不做同步。

参见 [C++ 算子接口](../user_guide/cpp-operators.md)。

### 内核编译

- 内核在运行时由单个进程外 Triton 编译器编译，宿主进程中的所有 `Handle` 共用该编译器。
- 编译器按插件上报的目标（`cuda:90:32`、`hip:gfx936:64` 等）进行编译，且从不初始化设备。
- 编译产物按后端缓存在 `FLAGCV_CACHE_DIR` 下，每个 `Handle` 拥有其设备的已加载模块。
- 与编译器的交互受 `FLAGCV_COMPILER_TIMEOUT_MS` 控制的有界截止时间约束。

参见[架构](../overview/architecture.md)与[环境变量](../reference/environment-variables.md)。

### 构建与打包

CMake 3.23 或更高版本配合 C++17 编译器即可构建由 `FLAGCV_BACKENDS` 选定的库与插件，并安装一个可迁移的包，使用方通过 `find_package(FlagCV)` 与导出的 `FlagCV::flagcv` 目标使用它。该包的版本文件声明 `SameMinorVersion` 兼容性。

参见[安装 FlagCV](../getting_started/install.md)。
