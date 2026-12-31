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
:caption: 模型与产物
:maxdepth: 3
:hidden:

models/index.md
models/dreamwaq-espressif-esp32p4-fp32.md
models/llama3.2-1b-nvidia-h800-bf16.md
models/qwen-image-2.1-nvidia-rtx5060ti-nvfp4.md
models/qwen3-1.7b-amd-rdna-bf16.md
models/qwen3.5-4b-qualcomm-qcs9075-q4_k_m.md
models/qwen3.8-27b-amd-rdna-iq4.md
models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md
models/qwen4-35b-a3b-amd-ryzen-ai-max-395-int4-gs32.md
models/qwen4-35b-a3b-ascend-910-q4_0.md
models/qwen4-35b-a3b-iluvatar-mr100-w4a16.md
models/qwen4-35b-a3b-nvidia-h800-iq4.md
models/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4.md
models/qwen4-35b-a3b-qualcomm-x2-elite-extreme-q4_k_m.md
models/qwen4-35b-a3b-radxa-orion-o6n-q4_0.md
models/qwen4-35b-a3b-spacemit-k3-q4_k_m.md
```

```{toctree}
:caption: 特性
:maxdepth: 3
:hidden:

features/index.md
features/compiler-core.md
features/backends-and-packaging.md
features/distributed.md
features/execution-and-acceleration.md
features/memory-and-offloading.md
features/quantization-and-formats.md
features/serving-and-batching.md
features/speculative-and-sampling.md
```

```{toctree}
:caption: 硬件厂商
:maxdepth: 3
:hidden:

vendors/index.md
vendors/matrix.md
vendors/schedules/index.md
vendors/listenai.md
vendors/listenai-typed-pool-design.md
```

```{toctree}
:caption: 目标调度
:maxdepth: 1
:hidden:

vendors/schedules/amd-gfx1100.md
vendors/schedules/amd-gfx1151.md
vendors/schedules/amd-gfx1201.md
vendors/schedules/ascend-910.md
vendors/schedules/cpu-aarch64.md
vendors/schedules/enflame-gcu400.md
vendors/schedules/espressif-esp32p4.md
vendors/schedules/hexagon-v73.md
vendors/schedules/hexagon-v81.md
vendors/schedules/iluvatar-bi-v150.md
vendors/schedules/iluvatar-mr100.md
vendors/schedules/listenai-nebula.md
vendors/schedules/nvidia-sm120.md
vendors/schedules/nvidia-sm89.md
vendors/schedules/nvidia-sm90.md
vendors/schedules/spacemit-k3.md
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
:caption: 代码图谱
:maxdepth: 3
:hidden:

atlas/index.md
atlas/radar.md
atlas/subsystems/abi.md
atlas/subsystems/artifacts.md
atlas/subsystems/codegen.md
atlas/subsystems/codegen-cpp.md
atlas/subsystems/codegen-triton.md
atlas/subsystems/contracts.md
atlas/subsystems/dialects.md
atlas/subsystems/engines.md
atlas/subsystems/importer.md
atlas/subsystems/io.md
atlas/subsystems/ir.md
atlas/subsystems/passes.md
atlas/subsystems/runtime.md
atlas/subsystems/targets.md
atlas/subsystems/tooling.md
atlas/subsystems/weight_quantization.md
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
