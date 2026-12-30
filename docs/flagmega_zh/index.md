# FlagMega

FlagMega 是面向 [FlagTree](https://github.com/flagos-ai/FlagTree) 的分阶段模型编译器与运行时，也是从模型到优化后 megakernel 的多后端 AI 编译器，可由 agent 驱动。

它把模型 checkpoint 导入为带类型的 Python IR，重写计算图，为目标选择分布式与 kernel 实现，下沉到 TIR，并规划运行时缓冲区。最终产出一个可执行产物：生成的 Triton（或 C++）kernel、manifest，以及打包好的只读权重。

它的不同之处在于**边界**：每个编译阶段都结束在一个可读、可 diff、可修改、可续跑的 checkpoint 上——手工、在 CI 里、或由编码 agent 完成。你不必接受编译器的决定，可以打开这个决定、改掉它，再从停下的地方继续。

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} 概览
:link: overview/overview
:link-type: doc

FlagMega 是什么、两层安装模型、以及流水线为什么可编辑。
:::

:::{grid-item-card} 安装
:link: getting_started/install
:link-type: doc

先构建指定版本的 FlagTree 后端，再安装 `flagmega` 命令行。
:::

:::{grid-item-card} 快速开始
:link: getting_started/quickstart
:link-type: doc

无 GPU 构建、校验、diff 一个 IR checkpoint；然后编译并运行真实模型。
:::

:::{grid-item-card} 流水线
:link: user_guide/pipeline
:link-type: doc

命名阶段、受校验的边界，以及驱动编译器的三种方式。
:::

:::{grid-item-card} 目标
:link: user_guide/targets
:link-type: doc

target 矩阵、target 拥有哪些策略，以及两种代码生成后端。
:::

:::{grid-item-card} Agent 指南
:link: user_guide/agent
:link-type: doc

用编码 agent 驱动 FlagMega：JSON 契约、退出码、约束。
:::

:::{grid-item-card} 服务化部署
:link: user_guide/serving
:link-type: doc

从模型 Hub 拉取与硬件匹配的产物，启动 Ollama 兼容 HTTP API 或运行交互式聊天 CLI。
:::
::::

## 项目链接

- **仓库**：[flagos-ai/FlagMega](https://github.com/flagos-ai/FlagMega)
- **编译基础**：[flagos-ai/FlagTree](https://github.com/flagos-ai/FlagTree)
- **FEP**：[FEP-0163 FlagMega model compilation](https://github.com/flagos-ai/community/blob/main/fep/sig-compiler/0163-flagmega-model-compilation.md)
- **许可证**：Apache-2.0

---

```{toctree}
:caption: 📑 发布说明
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 使用指南
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/install.md
getting_started/quickstart.md
user_guide/pipeline.md
user_guide/ir.md
user_guide/targets.md
user_guide/agent.md
user_guide/serving.md
references/cli.md
```
