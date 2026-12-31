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
:caption: Hardware Vendors
:maxdepth: 3
:hidden:

vendors/index.md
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
