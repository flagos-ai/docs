# ggml-fl 概览

ggml-fl 是 ggml 的树外（out-of-tree）后端，构建在 [FlagOS](https://flagos.io) 这一统一的开源 AI 系统软件栈之上。

借助 ggml-fl，用户可以在 FlagOS 生态支持的硬件上沿用 llama.cpp 的推理工具，加载 GGUF 模型，用 `llama-completion` 在本地生成文本，或通过 `llama-server` 提供推理服务。

llama.cpp 的底层张量计算库 ggml 提供了统一的后端接口，让同一个应用能够利用不同硬件的计算能力。ggml-fl 实现这一接口，在运行时动态加载。硬件开发者可以独立适配和优化算子内核，无需修改 llama.cpp 上游源码。

## 工作原理

ggml 即 [llama.cpp](https://github.com/ggml-org/llama.cpp) 底层的张量计算库。ggml-fl 实现 ggml 的后端接口（设备注册、缓冲类型、计算图规划与逐子图执行），并把 FlagOS 设备注册为 `FlagOS:<Vendor>:<Index>`（例如 `FlagOS:SpacemiT:0`），因此未修改的 llama.cpp 调度器可以把张量放到这些设备上，并把每个子图分发给支持该子图的设备；厂商未实现的算子经 `ggml_backend_sched` 自动回退到 `ggml-cpu`。算子内核来自各目标自身的软件栈：SpacemiT K3 通过 `spine-runtime` 执行 RVV 1.0 + IME2 内核，Iluvatar BI-V150 使用 FlagTree 离线编译的 FlagGems 算子。厂商运行时只通过 `dlopen` 加载的厂商插件访问，共享核心不链接任何厂商 SDK。ggml-fl 也与 FlagOS 其他组件配合使用，包括 [FlagMega](https://github.com/flagos-ai/FlagMega)——面向 FlagTree 的分阶段（staged）模型编译器与运行时；在 SpacemiT K3 上，ggml-fl 可与 FlagMega 一起使用。

ggml-fl 以树外方式针对未修改的上游 `llama.cpp`（固定在发布标签 `v1.2.0`，即 `b13368`）构建，通过 `GGML_BACKEND_PATH` 在运行时注入，因此原版 `llama.cpp` 可执行程序（`llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops`）无需任何补丁。构建流程见[环境要求](../getting_started/requirements.md)与[安装](../getting_started/install.md)，后端提供的能力见[功能特性](features.md)。

ggml-fl v0.1.0 验收覆盖云端 SpacemiT K3（`llama.cpp` `b13186`）；面向 BI-V150 的 Iluvatar CoreX 插件仍在开发中（WIP）；本轮仅用主机模拟驱动验证 CoreX 集成，BI-V150 真机数据来自此前测试。[支持的硬件、模型与算子](supported-hardware.md)列出各厂商、算子覆盖范围与加载期权重转换行为。

### 计算图如何执行

发送一条对话消息时，模型先处理输入的提示词（Prefill），再逐个生成词元（Decode），两个阶段走同一条路径。

1. **llama.cpp 构建计算图。** 它用 ggml 描述矩阵乘、注意力等算子，以及每个算子所需的张量。
2. **ggml 分配计算任务。** 调度器根据设备配置、张量所在位置和算子支持情况，将计算图划分为若干子图，交给 ggml-fl、CPU 等可用后端执行。
3. **ggml-fl 执行分配到的子图。** 硬件适配层选择算子内核并生成执行计划，由对应的插件向设备提交任务。llama.cpp 利用计算结果生成下一个词元。

### SpacemiT K3 上计算图如何执行

SpacemiT 适配层逐个检查算子，并在规划融合时建立张量引用索引。ABI v4 插件默认每个图分片调度一次：执行器校验 tile 数量，同步后重新获取各工作线程的片上暂存区（TCM），内核失败时所有 tile 协同退出。

- **稠密预填充。** 对符合条件的 `Q8_0` 布局，插件按 TCM 容量选择计算分块与权重面板大小，在同一步内完成激活打包与八行 IME2 计算；其他形状沿用原有路径。
- **混合专家。** 相邻且兼容的门控与上投影复用打包后的激活。K3 默认在加载时将三维 `Q4_K` 专家权重无损重排为 `q4_k_native_32x256`，原生内核可一次处理八行激活，剩余行两两合算，无需重新量化权重。
- **路由与注意力。** 单行 256 个分数的降序 `ARGSORT` 可由八个 tile 并行执行，出现相等值或 NaN 时回退到标量排序。单流 `D=128` Flash Attention 预填充在查询头 32、KV 头 8、查询行数至少 64 时可共享预打包的 K/V；单 token 解码与 `D=256` 沿用原有路径。

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
