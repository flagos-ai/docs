---
hide:
  - navigation
  - toc
---

# FlagMega

面向 FlagTree 的白盒分阶段模型编译器与运行时，具备带类型的 Python IR、Triton/TLE
与 C++/FTT 双代码生成后端、12 个语义编译阶段，以及完善的数值与架构检查门禁。

<div class="grid cards portal-cards" markdown>

-   **[运行模型并浏览 Artifact](models/index.md)**

    查找你的硬件与量化方案，对比实测基准数据，并下载 FlagRelease 构建产物或在本地复现。

-   **[编译与优化你的模型](start/installation.md)**

    导入模型 checkpoint，[编辑并恢复 Python IR](guides/edit-and-resume.md)，或使用
    [`flagmega opt`](agents/skill.md) 运行由 agent 驱动的优化实验。

-   **[接入硬件后端](vendors/index.md)**

    基于 Triton/TLE 或 C++/FTT，将 L4 target 与 codegen 后端对接到 L5 设备 HAL。

-   **[评审特性与架构](design/index.md)**

    按 [8 个 Feature 域](features/index.md)端到端评审能力、核查 L0–L6 底座契约，并下钻探索[代码图谱](atlas/index.md)与[评审雷达](atlas/radar.md)。

</div>

## FlagMega 如何优化模型

FlagMega 将**12 阶段白盒 Python IR 编译器**（可在任意阶段停下、编辑、验证并恢复）与**双循环优化框架**（`flagmega opt`）结合在一起：外层整图循环负责规划全局融合与静态内存池，内层单算子循环则在租用的 GPU 上并行迭代，全过程受四道不可豁免的门禁约束。

<figure class="review-figure" markdown>

![双循环整图与单算子优化架构](assets/diagrams/dual-loop-optimization.svg)

<figcaption markdown>外层整图循环 + 内层并行 kernel 循环与四道不可豁免的硬门禁 —— 详见[开发者 Skill（`flagmega opt`）](agents/skill.md)与[分阶段流水线与门禁](design/02-pipeline-and-selection.md)。</figcaption>
</figure>

## 实测示例

<div class="grid portal-showcase" markdown>

<figure class="review-figure" markdown>

[![NVIDIA H800 上的 BF16 decode 基准测试](models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)](models/llama3.2-1b-nvidia-h800-bf16.md)

<figcaption markdown>[H800 上的 Llama 3.2 1B BF16](models/llama3.2-1b-nvidia-h800-bf16.md)</figcaption>
</figure>

<figure class="review-figure" markdown>

[![NVIDIA RTX 5060 Ti 上的推测解码基准测试](models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)

<figcaption markdown>[RTX 5060 Ti 上的 Qwen3.8 27B IQ4_XS](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)</figcaption>
</figure>

</div>
