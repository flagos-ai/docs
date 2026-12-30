# 仓库结构

ggml-fl 以树外总控构建（superbuild）组织：顶层构建文件集成未修改的 `llama.cpp` 子模块、共享的 FlagOS 核心、每个硬件厂商一个目录，以及与厂商无关的测试——全部位于上游 `llama.cpp` 源码树之外。

| 目录 | 说明 |
| --- | --- |
| [`CMakeLists.txt`](https://github.com/flagos-ai/ggml-fl/blob/main/CMakeLists.txt) | 树外总控构建文件，集成 `llama.cpp/` 子模块与 `ggml-fl/` |
| [`ggml-fl/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl) | FlagOS 公开注册表、厂商/target 描述符及共享单元测试 |
| [`ggml-fl/core/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/core) | 硬件无关 L0 运行时核心（后端虚表、计划缓存、诊断、`dlopen` 加载器）—— 详见 [`core/README.md`](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md) |
| [`ggml-fl/providers/spacemit/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/providers/spacemit) | SpacemiT K3 轻量适配层、`spine-runtime` + RVV/IME2 插件（ABI v4）、单元测试及 K3 验收/TTFT/算子评测工具 |
| [`ggml-fl/providers/iluvatar/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/providers/iluvatar) | Iluvatar BI-V150 轻量适配层、CoreX Driver（仅 `libcuda`）插件、FlagGems AOT 算子编译器（`triton.compile` + Autotune）、`PROT_NONE` mock 驱动及验收脚本 |
| [`ggml-fl/tests/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/tests) | 硬件无关核心测试（`flagos-check-{provider,target,registry,core}`） |
| `llama.cpp/` | 未修改的上游 `llama.cpp` git 子模块（固定于标签 `v1.2.0`，即 `b13368`） |
