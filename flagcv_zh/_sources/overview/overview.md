# FlagCV 概览

FlagCV 是 [FlagOS](https://flagos.io/) 的一部分，后者是一套完全开源的系统软件栈，用于统一模型层、系统层与芯片层。FlagCV 是用 [Triton](https://github.com/triton-lang/triton) 实现的高性能、跨平台计算机视觉算子库，通过统一的 C++ API 对外提供常用计算机视觉算子的优化实现。

FlagCV 建立在 [FlagTree](https://github.com/flagos-ai/flagtree) 之上，在多种硬件平台上提供通用内核以及针对具体硬件的优化。同一份 C++ 源码可在所有受支持的后端上运行；后端在构建时和调用时按名称选择，而不是换一套 API。

## FlagCV 提供什么

- **九个算子，沿用与 OpenCV 兼容的函数签名。** `add`、`subtract`、`multiply`、`bitwise_and`、`bitwise_or`、`bitwise_xor`、`max`、`bitwise_not` 与 `flip` 保留 OpenCV 的名称和参数顺序，可选在首位带一个 `Handle`，并在末尾带一个原生 stream。参见[受支持的算子与硬件](operators.md#operators)。
- **调用方管理缓冲区。** `flagcv::GpuMat` 是设备内存的非拥有视图，内存由调用方分配、设置 pitch 并释放。FlagCV 从不分配图像，也从不代替调用方同步 stream。
- **即时模式配合内核缓存。** 每次调用都会对操作数与参数做降级，在 `Handle` 的内核缓存中查找结果，未命中时编译，然后启动。已编译的内核会被后续签名匹配的调用复用。
- **后端以插件形式提供。** 后端是运行时加载的共享库。核心库不链接任何厂商 SDK，也不链接 Python，因此新增一个平台不需要重新链接应用程序。

## 在 FlagOS 中的位置

FlagCV 位于 FlagTree 编译器栈之上，与其他 FlagOS 算子库并列。依赖方向是单向的：FlagCV 依赖 FlagTree 和所选硬件 SDK，而不依赖其他算子库。

| 层级 | 组件 | 对 FlagCV 的作用 |
| --- | --- | --- |
| 算子库 | FlagCV | 提供带 C++ API 与按后端划分的 Triton 内核的计算机视觉算子。 |
| 算子库 | [FlagGems](https://github.com/flagos-ai/FlagGems) | 统一算子库；FlagCV 保留其针对用例、候选实现与 JSON 报告的 Python 评测接口。 |
| 编译器与发行版 | [FlagTree](https://github.com/flagos-ai/flagtree) | 提供编译器进程所导入的、按后端划分的 Triton 发行版，以及编译目标。 |
| 运行时与提供方 | [FlagDNN](https://github.com/flagos-ai/FlagDNN) | FlagCV 沿用它将厂商中立的运行时与各平台提供方分开的做法。 |

## 一次调用如何到达设备

1. 公开的 C++ 入口（例如 `flagcv::flip`）转发到其显式重载，由该重载携带 `Handle` 与原生 stream。
2. 降级阶段校验尺寸范围、depth、通道数、对齐、pitch 与别名关系，并产出 `LoweredOp`。
3. 运行时计算缓存键并在 `Handle` 中查找。未命中时，先在平台注册表中解析内核，再到通用注册表中解析。
4. 进程外 Triton 编译器针对插件上报的目标构建内核，随后运行时请求插件加载产物。
5. 插件在调用方的 stream 上启动内核。这一步既不编译，也不同步。

该路径在[架构](architecture.md#compile-and-launch-path)中描述。

## 后续阅读

- 环境要求与安装：[环境要求](../getting_started/requirements.md)、[安装 FlagCV](../getting_started/install.md)。
- 一个完整的 C++ 程序：[快速上手](../getting_started/quick-start.md)。
- 算子与后端状态：[受支持的算子与硬件](operators.md#hardware-support)。

```{toctree}
:maxdepth: 2

architecture.md
operators.md

```
