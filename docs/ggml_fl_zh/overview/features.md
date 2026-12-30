# 功能特性

- **原版 `llama.cpp` 即插即用**

基于未修改的 `llama.cpp`（`v1.2.0`）树外构建，通过 `GGML_BACKEND_PATH` 加载进原版二进制，无需维护 fork 运行时或自定义模型加载器。

- **核心零厂商 SDK 依赖的插件边界**

`libggml-fl.so` 仅包含 FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载层及轻量级厂商适配层；厂商库（`libspert`、CoreX `libcuda`）只链接进同级 `dlopen` 插件。

- **原生指令与 FlagGems AOT 双路线**

**SpacemiT K3** 通过 `spine-runtime` 在 A100 AI 核上执行 RVV 1.0 + IME2 算子，插件 ABI v4 默认每个图分片调度一次。**Iluvatar BI-V150** 调度 [FlagGems](https://github.com/flagos-ai/FlagGems)（`_iluvatar`）、可选的 `FlagGems-vllm` 及本地 Triton 算子，经 [FlagTree](https://github.com/flagos-ai/FlagTree) `triton.compile(ASTSource)` 离线编译与自动调优生成 `.cubin` 算子包，并结合 CoreX Graph 捕获执行。

- **可扩展的厂商插件模型**

新增一个 FlagOS 硬件目标只需一个轻量适配层加一个 `libflagos-provider-<vendor>.{so,dylib}` 插件，位于 C11 `dlopen` ABI 之后：无需改动 `llama.cpp`，也不会把共享核心耦合到厂商工具链。仓库结构见[仓库结构](directory-layout.md)。

- **无硬件即可在主机侧完整测试**

两个厂商插件均内置主机测试设备 —— 多 tile K3 模拟器与插件下层 `PROT_NONE` mock CoreX 驱动（可即时捕获对设备内存的非法主机解引用），任意 Linux 或 macOS 均可运行核心、加载器与算子调度测试。

- **可复现的真机验收套件**

各厂商自带零外部依赖（Python 标准库）的验收脚本（`spacemit_check.py`、`spacemit_ttft.py`、`iluvatar_check.py`），覆盖算子检查、相对 CPU 的困惑度与 KLD 对比、多槽位 `llama-server` 响应检查及吞吐评测。判据见[测试](../user_guide/testing.md)。

- **在 SpacemiT K3 上可与 FlagMega 一起使用**

在 SpacemiT K3 上，ggml-fl 可与 [FlagMega](https://github.com/flagos-ai/FlagMega)（面向 FlagTree 的分阶段模型编译器与运行时）一起使用。

- **两个厂商，两种成熟度**

SpacemiT K3 已通过 ggml-fl v0.1.0 真机验收；面向 BI-V150 的 Iluvatar CoreX 插件仍在开发中（WIP）。厂商与算子覆盖见[支持的硬件、模型与算子](supported-hardware.md)。

构建与安装流程见[安装](../getting_started/install.md)，核心与厂商开关见[运行时配置](../user_guide/runtime-configuration.md)。
