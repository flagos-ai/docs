# Feature & Architecture Review Hub

**Outcome and time.** In 10 minutes you will be able to review a FlagMega capability end-to-end
across its vertical feature slice—checking backend coverage, generalization cost, limitations,
and regression tests—and verify that the change respects the L0–L6 layer boundaries and live
source graph.

**Prerequisites.** Start with [Reviewing changes](../guides/reviewing-changes.md) before
evaluating a PR, or jump directly to the [Feature Matrix Overview](../features/index.md) to
find your domain.

## Three zoom levels

<div class="grid cards review-cards" markdown="1">

- **Zoom 1 · Vertical feature review**

    Start from the [8 feature domains](#feature-reviews) to inspect a capability end-to-end
    (IR → Pass → ABI → Codegen → Runtime/HAL → Serving), its backend support matrix, known
    limitations, and `tests/features/` regressions.

- **Zoom 2 · Horizontal core foundations**

    Check the [core foundations](#core-foundations) to verify L0–L6 dependency direction,
    Core vs. Slice isolation, ABI/artifact contracts, and numerical guardrails.

- **Zoom 3 · Live Code Atlas & Review Radar**

    Drill into [Code Atlas](../atlas/index.md) for actual import edges, type hierarchies,
    and per-file symbol links, or open [Review Radar](../atlas/radar.md) for coupling,
    size, and complexity hotspots.

</div>

## Feature reviews

FlagMega organizes reviewer documentation around **8 cohesive vertical feature domains**
mapped 1-to-1 to `tests/features/`. See the [Feature Matrix & Generalization Overview](../features/index.md)
for cross-domain generalization tiers and backend column legends.

| Feature domain | Scope & vertical slice | Regression suite & Atlas drill-down |
| --- | --- | --- |
| [**1. Compiler Core, IR & Governance**](../features/compiler-core.md) | 12-stage editable Python IR, e-graph rewrites, numerical verification, candidate cost model, static buffer planning, `lint`/`query`/`opt`. | `tests/features/compiler_core/` · [IR](../atlas/subsystems/ir.md) · [Passes](../atlas/subsystems/passes.md) · [Tooling](../atlas/subsystems/tooling.md) |
| [**2. Codegen Backends & Packaging**](../features/backends-and-packaging.md) | Triton/TLE, C++/FTT AOT, embedded `bFLT`/SPERT ELF64 packaging, `--topology`, `--placement`. | `tests/features/backends/` · [Targets](../atlas/subsystems/targets.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [**3. Shape, Batching & Serving**](../features/serving-and-batching.md) | Shape bucketing, unified ABI v3 dynamic dims, continuous batching, paged KV & prefix cache, hybrid GDN/KDA/DSA states, multi-protocol HTTP serving. | `tests/features/serving/` · [ABI](../atlas/subsystems/abi.md) · [Runtime](../atlas/subsystems/runtime.md) · [Serving guide](../guides/serving.md) |
| [**4. Execution & Hardware Acceleration**](../features/execution-and-acceleration.md) | Cooperative grid megakernels, multi-program DAG, PDL, device graph capture, TMA, matrix engines, L2 prefetch, operator profiling. | `tests/features/execution/` · [Targets](../atlas/subsystems/targets.md) · [Runtime](../atlas/subsystems/runtime.md) |
| [**5. Memory & Weight Offloading**](../features/memory-and-offloading.md) | Orthogonal `HostHal × DeviceHal`, `mmap` residency, MoE cold-expert staging, device expert LRU cache, host-staged tables, Hexagon chunked `rdata`, SSD gap. | `tests/features/memory_offloading/` · [Runtime](../atlas/subsystems/runtime.md) · [Artifacts](../atlas/subsystems/artifacts.md) |
| [**6. Speculative Decoding & Sampling**](../features/speculative-and-sampling.md) | Configurable sampling, MTP speculative decoding, DFlash2 compiled drafter, transactional verify & rollback. | `tests/features/speculative/` · [Runtime](../atlas/subsystems/runtime.md) · [Tooling](../atlas/subsystems/tooling.md) |
| [**7. Quantization & Checkpoint Formats**](../features/quantization-and-formats.md) | Safetensors/GGUF import, Block-FP8, NVFP4, GGUF/K-Quants, IQ4_XS, edge integer group quant, INT8 KV cache. | `tests/features/quantization/` · [Weight quantization](../atlas/subsystems/weight_quantization.md) · [Importers](../atlas/subsystems/importer.md) |
| [**8. Multi-Chip Distributed Execution**](../features/distributed.md) | Mesh tensor parallelism, `distributed.*` boxing, multi-chip `rdata` v4, FlagCX collectives & peer-access completion. | `tests/features/distributed/` · [Distributed guide](../guides/distributed.md) · [Runtime](../atlas/subsystems/runtime.md) |

## Core foundations

Horizontal architecture contracts enforce acyclic layering across all features.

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

Arrows show representative dependency directions. The [live layer diagram](../atlas/index.md#layer-dependencies) counts actual imports in the checkout used to build this site.

| Foundation contract | Subsystem drill-down |
| --- | --- |
| [System layering and taxonomy](00-architecture.md) | [I/O and errors](../atlas/subsystems/io.md) · [Pattern matching and contracts](../atlas/subsystems/contracts.md) |
| [Core IR, fusion, and dialects](01-ir-and-dialects.md) | [Core IR](../atlas/subsystems/ir.md) · [Dialects](../atlas/subsystems/dialects.md) |
| [Staged pipeline, rewrites, and selection](02-pipeline-and-selection.md) | [Passes and stages](../atlas/subsystems/passes.md) · [Evaluation and rewrite engines](../atlas/subsystems/engines.md) · [Importers](../atlas/subsystems/importer.md) |
| [Targets, codegen, and microkernels](03-targets-and-codegen.md) | [Targets](../atlas/subsystems/targets.md) · [Shared codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [ABI, artifacts, and runtime](04-abi-artifacts-and-runtime.md) | [ABI](../atlas/subsystems/abi.md) · [Artifacts](../atlas/subsystems/artifacts.md) · [Runtime](../atlas/subsystems/runtime.md) |
| [Numerical contracts, lint, and query](05-numerics-and-gates.md) | [Hosts and tooling](../atlas/subsystems/tooling.md) · [Review Radar](../atlas/radar.md) |

## Owns and non-goals

| Review surface | Owns | Does not own |
| --- | --- | --- |
| Feature reviews | End-to-end vertical design, backend support matrix, generalization cost, limitations, and `tests/features/` mapping | Live file and symbol inventories |
| Core foundations | Horizontal layer invariants, extension protocols, and ABI/numerical contracts | Per-feature product roadmaps |
| Code Atlas | Import edges, selected type hierarchies, per-file symbols, and source links | Numerical equivalence or benchmark conclusions |
| Review Radar | Rankings of observable source properties | A pass/fail verdict on the architecture |
| Benchmark gallery | Published evidence for a particular workload and device | Performance forecasts for other targets or contexts |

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

Use `arch/layer-dag` for import directions, `arch/module-slice-boundaries` for core vs. slice
isolation, and `arch/runtime-isolation` for the compiler-free runtime boundary. The
[CLI reference](../reference/cli.md#query) lists the source queries for operators, stages,
targets, protocols, and placement.

## Next

Open the [Feature Matrix Overview](../features/index.md) to review a capability end-to-end,
follow [Reviewing changes](../guides/reviewing-changes.md) for a PR, or drill into the
[Code Atlas](../atlas/index.md).
