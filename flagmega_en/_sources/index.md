---
hide:
  - navigation
  - toc
---

# FlagMega

A white-box staged model compiler and runtime for FlagTree with typed Python IR, Triton/TLE
and C++/FTT backends, 46 shared stop/edit/resume stages, and numerical and architecture checks.

<div class="grid cards portal-cards" markdown>

-   **[Run models and browse artifacts](models/index.md)**

    Find your hardware and quantization, compare recorded benchmarks, and download a
    FlagRelease build or reproduce it locally.

-   **[Compile and optimize your model](start/installation.md)**

    Import a checkpoint, [edit and resume Python IR](guides/edit-and-resume.md), or run
    agent-driven experiments with [`flagmega opt`](agents/skill.md).

-   **[Integrate a hardware backend](vendors/index.md)**

    Connect an L4 target and codegen backend to an L5 device HAL with Triton/TLE or C++/FTT.

-   **[Review architecture and code](design/index.md)**

    Trace the L0–L6 boundaries, then explore the [Code Atlas](atlas/index.md) and
    [Review Radar](atlas/radar.md).

</div>

## How FlagMega optimizes models

FlagMega pairs a **46-stage white-box Python IR compiler** (stop, edit, verify, and resume at any stage) with a **dual-loop optimization harness** (`flagmega opt`): an outer whole-graph loop plans global fusion and static memory pools while an inner per-operator loop iterates in parallel on leased GPUs under four unwaivable gates.

<figure class="review-figure" markdown>

![Dual-loop whole-graph and per-operator optimization](assets/diagrams/dual-loop-optimization.svg)

<figcaption markdown>Outer graph loop + inner parallel kernel loop with four unwaivable hard gates — see [Developer skill (`flagmega opt`)](agents/skill.md) and [Staged pipeline & gates](design/02-pipeline-and-selection.md).</figcaption>
</figure>

## Measured examples

<div class="grid portal-showcase" markdown>

<figure class="review-figure" markdown>

[![BF16 decode benchmark on NVIDIA H800](models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)](models/llama3.2-1b-nvidia-h800-bf16.md)

<figcaption markdown>[Llama 3.2 1B BF16 on H800](models/llama3.2-1b-nvidia-h800-bf16.md)</figcaption>
</figure>

<figure class="review-figure" markdown>

[![Speculative decode benchmark on NVIDIA RTX 5060 Ti](models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)

<figcaption markdown>[Qwen3.8 27B IQ4_XS on RTX 5060 Ti](models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)</figcaption>
</figure>

</div>

```{toctree}
:caption: Start
:maxdepth: 3
:hidden:

start/installation.md
start/quickstart.md
start/first-model.md
```

```{toctree}
:caption: Workflows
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
:caption: Agent Optimization
:maxdepth: 3
:hidden:

agents/README.md
agents/prompts.md
agents/skill.md
```

```{toctree}
:caption: Models & Artifacts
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
:caption: Features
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
:caption: Hardware Vendors
:maxdepth: 3
:hidden:

vendors/index.md
vendors/matrix.md
vendors/schedules/index.md
vendors/listenai.md
vendors/listenai-typed-pool-design.md
```

```{toctree}
:caption: Target Schedules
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
:caption: Architecture & Atlas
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
:caption: Code Atlas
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
:caption: Reference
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
