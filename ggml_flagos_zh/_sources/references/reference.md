# 参考

## 仓库结构

| 目录 | 说明 |
| --- | --- |
| [`CMakeLists.txt`](https://github.com/flagos-ai/ggml-flagos/blob/main/CMakeLists.txt) | 树外总控构建文件，集成 `llama.cpp/` 子模块与 `ggml-flagos/` |
| [`ggml-flagos/`](https://github.com/flagos-ai/ggml-flagos/tree/main/ggml-flagos) | FlagOS 公开注册表、provider/target 描述符及共享单元测试 |
| [`ggml-flagos/core/`](https://github.com/flagos-ai/ggml-flagos/tree/main/ggml-flagos/core) | 硬件无关 L0 运行时核心（后端虚表、计划缓存、诊断、`dlopen` 加载器）—— 详见 [`core/README.md`](https://github.com/flagos-ai/ggml-flagos/blob/main/ggml-flagos/core/README.md) |
| [`ggml-flagos/providers/spacemit/`](https://github.com/flagos-ai/ggml-flagos/tree/main/ggml-flagos/providers/spacemit) | SpacemiT K3 轻量适配层、`spine-runtime` + RVV/IME2 插件（ABI v4）、单元测试及 K3 验收/TTFT/算子评测工具 |
| [`ggml-flagos/providers/iluvatar/`](https://github.com/flagos-ai/ggml-flagos/tree/main/ggml-flagos/providers/iluvatar) | Iluvatar BI-V150 轻量适配层、CoreX Driver（仅 `libcuda`）插件、FlagGems AOT 算子编译器（`triton.compile` + Autotune）、`PROT_NONE` mock 驱动及验收脚本 |
| [`ggml-flagos/tests/`](https://github.com/flagos-ai/ggml-flagos/tree/main/ggml-flagos/tests) | 硬件无关核心测试（`flagos-check-{provider,target,registry,core}`） |
| `llama.cpp/` | 未修改的上游 `llama.cpp` git 子模块（固定于标签 `b13186`） |

## 社区

- **问题反馈：** <https://github.com/flagos-ai/ggml-flagos/issues> —— Bug 报告、新硬件 provider 提案以及编译/测试问题。提交故障时请附带 CMake 配置命令、目标硬件以及完整的 `GGML_FLAGOS_TRACE_LAUNCH=1` 或测试日志。
- **参与贡献：** [`CONTRIBUTING.md`](https://github.com/flagos-ai/ggml-flagos/blob/main/CONTRIBUTING.md) —— 编译测试流程、ABI 与链接卫生不变量、升级 `llama.cpp` 检查清单以及新增 provider 指南。
- **FlagOS 生态：** [FlagOS GitHub](https://github.com/flagos-ai) · [FlagTree](https://github.com/flagos-ai/FlagTree) · [FlagMega](https://github.com/flagos-ai/FlagMega) · [FlagGems](https://github.com/flagos-ai/FlagGems)

## 许可证

Apache License 2.0，详见 [`LICENSE`](https://github.com/flagos-ai/ggml-flagos/blob/main/LICENSE)。

`ggml-flagos/providers/spacemit/plugin/` 下移植自上游 `llama.cpp` / `spacemit-com/llama.cpp` 的 SpacemiT 与 ggml 算子代码遵循上游 [`llama.cpp`](https://github.com/ggml-org/llama.cpp) 的 MIT 许可证（详见 [`licenses/LICENSE-llama.cpp`](https://github.com/flagos-ai/ggml-flagos/blob/main/licenses/LICENSE-llama.cpp)）。
