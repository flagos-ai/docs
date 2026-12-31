---
hide:
  - navigation
  - toc
---

# FlagMega

面向 FlagTree 的白盒分阶段模型编译器与运行时：带类型的 Python IR、Triton/TLE
与 C++/FTT 后端、46 个共享的停下/编辑/续跑阶段，以及数值与架构检查。

<div class="grid cards portal-cards" markdown>

-   **[运行模型并浏览产物](models/index.md)**

    找到你的硬件与量化方式，比较已记录的基准，并下载一个
    FlagRelease 构建或在本地复现它。

-   **[编译并优化你的模型](start/installation.md)**

    导入一个 checkpoint，[编辑并续跑 Python IR](guides/edit-and-resume.md)，或者用
    [`flagmega opt`](agents/skill.md) 跑由 agent 驱动的实验。

-   **[接入一个硬件后端](vendors/index.md)**

    把一个 L4 target 与 codegen 后端接到带 Triton/TLE 或 C++/FTT 的 L5 device HAL 上。

-   **[评审架构与代码](design/index.md)**

    追踪 L0–L6 边界，然后浏览 [Code Atlas](atlas/index.md) 与
    [Review Radar](atlas/radar.md)。

</div>

## FlagMega 如何优化模型

FlagMega 把一个**46 阶段白盒 Python IR 编译器**（可在任意阶段停下、编辑、校验并续跑）
与一套**双环优化 harness**（`flagmega opt`）配对：外层整图循环规划全局融合与静态内存池，
内层逐算子循环在租用的 GPU 上并行迭代，并受四道不可豁免的门禁约束。

<figure class="review-figure" markdown>

![双环整图与逐算子优化](assets/diagrams/dual-loop-optimization.svg)

<figcaption markdown>外层图循环 + 内层并行 kernel 循环，配四道不可豁免的硬门禁 —— 见[开发者 skill（`flagmega opt`）](agents/skill.md)与[分阶段流水线与门禁](design/02-pipeline-and-selection.md)。</figcaption>
</figure>

## 实测示例

<div class="grid portal-showcase" markdown>

<figure class="review-figure" markdown>

[![NVIDIA H800 上的 BF16 decode 基准](models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)](models/llama3.2-1b-nvidia-h800-bf16.md)

<figcaption markdown>[H800 上的 Llama 3.2 1B BF16](models/llama3.2-1b-nvidia-h800-bf16.md)</figcaption>
</figure>

<figure class="review-figure" markdown>

[![NVIDIA RTX 5060 Ti 上的推测解码基准](models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)

<figcaption markdown>[RTX 5060 Ti 上的 Qwen3.8 27B IQ4_XS](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)</figcaption>
</figure>

</div>

```{toctree}
:caption: 开始使用
:maxdepth: 3
:hidden:

start/installation.md
start/quickstart.md
start/first-model.md
```

```{toctree}
:caption: 工作流
:maxdepth: 3
:hidden:

guides/import.md
guides/edit-and-resume.md
guides/artifacts.md
guides/serving.md
guides/benchmarking.md
guides/distributed.md
guides/hexagon.md
```

```{toctree}
:caption: Agent 优化
:maxdepth: 3
:hidden:

agents/README.md
agents/prompts.md
agents/skill.md
```

```{toctree}
:caption: 硬件厂商
:maxdepth: 3
:hidden:

vendors/index.md
```

```{toctree}
:caption: 架构与图谱
:maxdepth: 3
:hidden:

design/index.md
guides/reviewing-changes.md
design/00-architecture.md
design/01-ir-and-dialects.md
design/02-pipeline-and-selection.md
design/03-targets-and-codegen.md
design/04-abi-artifacts-and-runtime.md
design/05-numerics-and-gates.md
```

```{toctree}
:caption: 参考
:maxdepth: 3
:hidden:

reference/cli.md
reference/stages.md
reference/artifact-format.md
reference/environment.md
faq.md
troubleshooting.md
community/qq.md
```
