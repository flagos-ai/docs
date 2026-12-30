# 架构

![ggml-fl 系统架构：原版 llama.cpp、共享 L0 核心、纯 C11 dlopen 插件边界与隔离厂商插件](../assets/architecture-cn-light.svg)

ggml-fl 是一个树外后端，可在 llama.cpp 源码树之外独立构建。将 `GGML_BACKEND_PATH` 指向 `libggml-fl.so` 后，原版 llama.cpp 工具即可加载后端。后端默认在同一目录查找硬件插件。

| 组件 | 职责 |
| --- | --- |
| 共享运行时核心（L0） | 注册设备、管理缓冲区、缓存执行计划并收集诊断信息。 |
| 硬件适配层 | 向 ggml 声明设备支持的算子，将各子图转换为设备执行步骤。 |
| 硬件插件 | 后端通过 `dlopen` 加载插件，并通过带版本号的 C11 接口调用插件。只有对应的 `libflagos-provider-<vendor>.so` 链接厂商 SDK，共享后端无需链接厂商 SDK。 |

**进迭时空 SpacemiT K3** 通过 SPERT 在 A100 AI 核上执行 RVV 1.0 和 IME2 内核。默认情况下，插件（ABI v4）将每个子图的任务一次性提交给设备。

**天数智芯 Iluvatar BI-V150** 通过 CoreX 执行由 [FlagTree](https://github.com/flagos-ai/FlagTree) 离线编译的内核，支持自动调优和 CoreX 图捕获。内核来自 [FlagGems](https://github.com/flagos-ai/FlagGems)、可选的 FlagGems-vllm 和项目内的 Triton 实现。

## 部署层次

架构上的关键约定是**插件边界**：`libggml-fl.so` 不链接任何厂商 SDK。硬件运行时、驱动与 AOT 算子包全部位于 C11 `dlopen` 插件 ABI 之后，因此新增 FlagOS 硬件目标无需修改 `llama.cpp`，共享核心也不会与厂商工具链耦合。

| 层次 | 内容 |
| --- | --- |
| 原版 `llama.cpp` 可执行文件 | `llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server` 与 `test-backend-ops`——零补丁，运行时通过 `GGML_BACKEND_PATH` 加载后端。 |
| `libggml-fl.so` | FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载器层，以及轻量厂商适配层。 |
| `libflagos-provider-<vendor>.{so,dylib}` | 位于纯 C11 `dlopen` 插件 ABI 之后的厂商运行时、驱动与 AOT 算子包（`libspert`、CoreX `libcuda`、FlagGems `.cubin` 包）。 |

有关设备内存管理、张量视图、同步和资源释放的实现细节，请参阅[核心架构说明](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md)。
