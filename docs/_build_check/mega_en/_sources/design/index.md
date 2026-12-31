# Architecture & Design Review Hub

**Outcome and time.** In 10 minutes you will be able to trace a proposed change from its
layer boundary to the owning module, its symbols, and the evidence needed to review it.

**Prerequisites.** Start with the [pipeline overview](../design/02-pipeline-and-selection.md) if the staged
compiler is new to you. The browser covers the walkthrough. Use a source checkout and
[FlagMega installation](../start/installation.md) for the CLI examples.

```{mermaid}
flowchart TB
  subgraph S6["L6 · Hosts, CLI, serving, query"]
    L6["Hosts, CLI, serving, query"]
  end
  subgraph S5["L5 · Call graph, adapters, device HAL"]
    L5["Call graph, adapters, device HAL"]
  end
  subgraph S4["L4 · Dialects, importers, targets, backends · Artifact reader"]
    direction LR
    L4["Dialects, importers, targets, backends"]
    R["Artifact reader"]
  end
  subgraph S3["L3 · Common passes, stages, selection"]
    L3["Common passes, stages, selection"]
  end
  subgraph S2["L2 · ABI, evaluator, rewrites, e-graph"]
    L2["ABI, evaluator, rewrites, e-graph"]
  end
  subgraph S1["L1 · Typed IR and extension contracts"]
    L1["Typed IR and extension contracts"]
  end
  subgraph S0["L0 · I/O and integrity"]
    L0["I/O and integrity"]
  end

  L6 --> L5 & L4
  L5 -->|"reads package"| R
  L5 --> L2
  L4 --> L3 & L2
  R --> L2
  L3 --> L2 --> L1 --> L0
```

Arrows show selected dependency directions. The [layer review](00-architecture.md) explains
the allowed boundaries. The [live layer diagram](../atlas/index.md#layer-dependencies)
counts actual imports in the checkout used to build this site.

## Three zoom levels

<div class="grid cards review-cards" markdown="1">

- **Zoom 1 · Macro design**

    Choose a boundary from the [design reviews](#design-reviews). Identify the invariant
    that the proposed change needs to preserve.

- **Zoom 2 · Subsystem module and type atlas**

    Open a [subsystem](../atlas/index.md#subsystems) to inspect its subpackage dependencies,
    key types, and placement table.

- **Zoom 3 · Module and function inventory**

    Expand a file in its subsystem inventory for signatures and source lines. Use the
    [Review Radar](../atlas/radar.md) to spot coupling, size, and complexity worth inspecting.

</div>

## Owns and non-goals

| Review surface | Owns | Does not own |
| --- | --- | --- |
| Design | Rationale, boundaries, trade-offs, and review questions | The current file and symbol inventory |
| Code Atlas | Import edges, selected type hierarchies, per-file symbols, and source links | Numerical equivalence or benchmark conclusions |
| Review Radar | Rankings of observable source properties | A pass/fail verdict on the architecture |
| Benchmark gallery | Published evidence for a particular workload and device | Performance forecasts for other targets or contexts |

## Key trade-offs and invariants

Design pages explain why a boundary exists. Atlas pages derive from the source at build
time, and their GitHub links identify the source revision used for review. The shared
introspection engine also serves `flagmega query` from a local checkout.

An import edge locates a dependency. To judge whether it belongs there, check the layer
contract and the specific call site. A high fan-in protocol may mark a stable shared
boundary, while a high fan-out registry may be doing the composition its layer owns.

A chart carries its own workload and measurement boundary. The two systems below exercise
different models and targets, so review each comparison within its own example.

## Design reviews

| Review | Subsystem drill-down |
| --- | --- |
| [System layering and taxonomy](00-architecture.md) | [I/O and errors](../atlas/subsystems/io.md) · [Pattern matching and contracts](../atlas/subsystems/contracts.md) |
| [Core IR, fusion, and dialects](01-ir-and-dialects.md) | [Core IR](../atlas/subsystems/ir.md) · [Dialects](../atlas/subsystems/dialects.md) |
| [Staged pipeline, rewrites, and selection](02-pipeline-and-selection.md) | [Passes and stages](../atlas/subsystems/passes.md) · [Evaluation and rewrite engines](../atlas/subsystems/engines.md) · [Importers](../atlas/subsystems/importer.md) |
| [Targets, codegen, and microkernels](03-targets-and-codegen.md) | [Targets](../atlas/subsystems/targets.md) · [Shared codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [ABI, artifacts, and runtime](04-abi-artifacts-and-runtime.md) | [ABI](../atlas/subsystems/abi.md) · [Artifacts](../atlas/subsystems/artifacts.md) · [Runtime](../atlas/subsystems/runtime.md) |
| [Numerical contracts, lint, and query](05-numerics-and-gates.md) | [Hosts and tooling](../atlas/subsystems/tooling.md) · [Review Radar](../atlas/radar.md) |

## Published benchmark gallery

The SVGs are copied from the example bundles produced by `flagmega opt figures publish`.
Open the original-size SVG for dense trace labels and the example for runs, gates, and
reproduction commands.

### NVIDIA RTX 5060 Ti · Qwen3.8 27B IQ4_XS

<figure class="review-figure" markdown="1">
![Measured decode throughput by MTP depth on RTX 5060 Ti](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)
<figcaption markdown="1">
FlagMega `g003` versus `llama.cpp@aa631e0` on a single 16 GB SM120 GPU with FlagTree
`649f646c0dc5ef4c563f153425113215be359304`. The batch-one greedy sweep times host-visible
decode across five MTP depths with 127 timed output tokens after a shared 32-token prefill.
Dashed bars denote unavailable Strata end-to-end measurements.
[Open SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg) ·
[Method and runs](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![Device program timeline for one Qwen3.8 verification step](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
<figcaption markdown="1">
The `g003` `verify_t6` trace shows device activity during one multi-row verification
step. The throughput chart includes draft, acceptance, state commit, and host readback
across the full speculative decode run.
[Open SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
</figcaption>
</figure>

### NVIDIA H800 · Llama 3.2 1B BF16

<figure class="review-figure" markdown="1">
![Measured BF16 decode throughput on H800](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)
<figcaption markdown="1">
FlagMega `g008` versus Hazy Megakernels `7309cec8` on a single H800 (SM90) with FlagTree
`32c8240b9201d92dbe1d39c822543a3869d62334`. The median covers five runs of host-visible
batch-one greedy BF16 decode, with a 32-token input and 256-token output, CUDA Graph replay,
token delivery to the host, and stream synchronization.
[Open SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg) ·
[Method and runs](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![Device program timeline for one H800 BF16 decode step](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
<figcaption markdown="1">
One `g008` device step shows program activity relative to a common clock. The legend
distinguishes recorded intervals from envelopes and inferred ranges. Use the end-to-end
runs to assess host-visible performance.
[Open SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
</figcaption>
</figure>

## Code-enforced guardrails

```sh
flagmega lint --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query radar --top 15 --json
```

Use `arch/layer-dag` for import directions and `arch/runtime-isolation` for the compiler-free
runtime boundary. The [CLI reference](../reference/cli.md#query) lists the source queries for
operators, stages, targets, protocols, and placement.

## Next

Open [System layering and taxonomy](00-architecture.md) for the import contract, or use
the [Code Atlas](../atlas/index.md) to start at a subsystem you are reviewing.
