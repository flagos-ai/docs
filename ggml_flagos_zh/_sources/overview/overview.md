# 概览

## ggml-flagos 是什么

`ggml-flagos` 是面向未修改原版 [llama.cpp](https://github.com/ggml-org/llama.cpp) 的树外（out-of-tree）[FlagOS](https://github.com/flagos-ai) ggml 后端 —— 共享 L0 运行时核心，`dlopen` 隔离各厂商插件。

它基于未修改的上游 `llama.cpp`（固定在发布标签 `b13186`），构建单一动态加载的 ggml 后端（`libggml-flagos.so`）及按硬件厂商隔离的 provider 插件（`libflagos-provider-<vendor>.{so,dylib}`）。原版 `llama.cpp` 可执行程序（`llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops`）只需通过 `GGML_BACKEND_PATH` 即可在运行时加载，无需对 `llama.cpp` 打任何补丁。

## 为什么选择 ggml-flagos

| | |
| --- | --- |
| **原版 `llama.cpp` 即插即用** | 基于未修改的 `llama.cpp`（`b13186`）树外构建，通过 `GGML_BACKEND_PATH` 加载进原版二进制，无需维护 fork 运行时或自定义模型加载器。 |
| **核心零厂商 SDK 依赖** | `libggml-flagos.so` 仅包含 FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载层及轻量级厂商适配层；厂商库（`libspert`、CoreX `libcuda`）只链接进同级 `dlopen` 插件。 |
| **原生指令与 FlagGems AOT 双路线** | **SpacemiT K3** 通过 `spine-runtime` 在 A100 AI 核上执行 RVV 1.0 + IME2 算子，插件 ABI v4 默认每个图分片调度一次。**Iluvatar BI-V150** 调度 [FlagGems](https://github.com/flagos-ai/FlagGems)（`_iluvatar`）、可选的 `FlagGems-vllm` 及本地 Triton 算子，经 [FlagTree](https://github.com/flagos-ai/FlagTree) `triton.compile(ASTSource)` 离线编译与自动调优生成 `.cubin` 算子包，并结合 CoreX Graph 捕获执行。 |
| **无硬件即可在主机侧完整测试** | 两个 provider 均内置主机测试设备 —— 多 tile K3 模拟器与插件下层 `PROT_NONE` mock CoreX 驱动（可即时捕获对设备内存的非法主机解引用），任意 Linux 或 macOS 均可运行核心、加载器与算子调度测试。 |
| **可复现的真机验收套件** | 各 provider 自带零外部依赖（Python 标准库）的验收脚本（`spacemit_check.py`、`spacemit_ttft.py`、`iluvatar_check.py`），覆盖算子检查、相对 CPU 的困惑度与 KLD 对比、多槽位 `llama-server` 响应检查及吞吐评测。 |

## 架构

核心架构契约是**插件边界**：`libggml-flagos.so` 不链接任何厂商 SDK。所有硬件运行时、驱动与 AOT 算子包均严格隔离在纯 C11 `dlopen` 插件 ABI 之后，新增 FlagOS 硬件支持时无需改动 `llama.cpp`，也不会将共享核心耦合到厂商工具链。

| 层次 | 内容 |
| --- | --- |
| 原版 `llama.cpp` 二进制 | `llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops` —— 零补丁，通过 `GGML_BACKEND_PATH` 在运行时加载后端。 |
| `libggml-flagos.so` | FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载层及轻量级厂商适配层。 |
| `libflagos-provider-<vendor>.{so,dylib}` | 纯 C11 `dlopen` 插件 ABI 之后的厂商运行时、驱动与 AOT 算子包（`libspert`、CoreX `libcuda`、FlagGems `.cubin` 算子包）。 |

关于 L0 核心的工程不变量（设备内存零主机解引用、内存能力标志、张量视图寻址、同步语义与析构顺序），请参阅上游 [`ggml-flagos/core/README.md`](https://github.com/flagos-ai/ggml-flagos/blob/main/ggml-flagos/core/README.md)。
