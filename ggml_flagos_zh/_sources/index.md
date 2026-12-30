# ggml-flagos

`ggml-flagos` 是面向未修改原版 [llama.cpp](https://github.com/ggml-org/llama.cpp) 的树外（out-of-tree）[FlagOS](https://github.com/flagos-ai) ggml 后端 —— 共享 L0 运行时核心，`dlopen` 隔离各厂商插件。它基于未修改的上游 `llama.cpp`（固定在发布标签 `b13186`），构建单一动态加载的 ggml 后端（`libggml-flagos.so`）及按硬件厂商隔离的 provider 插件（`libflagos-provider-<vendor>.{so,dylib}`）。原版 `llama.cpp` 可执行程序（`llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops`）只需通过 `GGML_BACKEND_PATH` 即可在运行时加载，无需对 `llama.cpp` 打任何补丁。

![ggml-flagos 架构](assets/architecture-cn-light.svg)

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} 概览
:link: overview/overview
:link-type: doc

ggml-flagos 是什么、为什么选择它、插件边界架构。
:::

:::{grid-item-card} 支持的硬件与算子
:link: overview/supported-hardware
:link-type: doc

硬件 provider、算子覆盖范围与 SpacemiT K3 加载期权重转换。
:::

:::{grid-item-card} 环境要求
:link: getting_started/requirements
:link-type: doc

主机侧与真机侧构建所需的工具链、SDK 与运行时版本。
:::

:::{grid-item-card} 安装
:link: getting_started/install
:link-type: doc

构建并安装 `libggml-flagos.so`、provider 插件与公开头文件。
:::

:::{grid-item-card} 快速开始
:link: user_guide/quick-start
:link-type: doc

无需加速卡硬件，在任意 Linux 或 macOS 主机上跑通加载与算子测试。
:::

:::{grid-item-card} 运行时配置
:link: user_guide/runtime-configuration
:link-type: doc

核心与 provider 专属环境变量开关。
:::

:::{grid-item-card} 测试
:link: user_guide/testing
:link-type: doc

测试用例选择、执行命令与判据核对。
:::

:::{grid-item-card} 性能
:link: user_guide/performance
:link-type: doc

SpacemiT K3 与 Iluvatar BI-V150 的实测吞吐与服务数据。
:::

:::{grid-item-card} 参考
:link: references/reference
:link-type: doc

仓库结构、社区与许可证。
:::
::::

## 项目链接

- **仓库**：[flagos-ai/ggml-flagos](https://github.com/flagos-ai/ggml-flagos)
- **FlagOS**：[flagos-ai](https://github.com/flagos-ai)
- **FlagTree**：[flagos-ai/FlagTree](https://github.com/flagos-ai/FlagTree)
- **FlagGems**：[flagos-ai/FlagGems](https://github.com/flagos-ai/FlagGems)
- **llama.cpp**：[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)
- **许可证**：Apache License 2.0

---

```{toctree}
:caption: 📚 Guides
:maxdepth: 5
:hidden:

overview/overview.md
overview/supported-hardware.md
getting_started/requirements.md
getting_started/install.md
user_guide/quick-start.md
user_guide/runtime-configuration.md
user_guide/testing.md
user_guide/performance.md
references/reference.md
```
