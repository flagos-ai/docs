# System Layering & 5-Axis Taxonomy

**Outcome and time.** In 12 minutes you will be able to place a change in the layer DAG,
identify its host, and check whether the proposed source path follows the taxonomy.

**Prerequisites.** Read the [design hub](index.md) and the
[pipeline overview](02-pipeline-and-selection.md). Run source queries from a
[FlagMega checkout](../start/installation.md).

```{mermaid}
flowchart TB
  subgraph L6B["L6 · CompilerHost, CompileSession, RuntimeHost"]
    H["CompilerHost, CompileSession, RuntimeHost"]
  end
  subgraph L5B["L5 · Runtime adapters and device HALs"]
    R["Runtime adapters and device HALs"]
  end
  subgraph L4B["L4 · Dialects, importers, targets, codegen · Artifact codecs"]
    direction LR
    P["Dialects, importers, targets, codegen"]
    A["Artifact codecs"]
  end
  subgraph L3B["L3 · Stages, passes, selection"]
    S["Stages, passes, selection"]
  end
  subgraph L2B["L2 · ABI, evaluation, rewriting, diagnostics"]
    E["ABI, evaluation, rewriting, diagnostics"]
  end
  subgraph L1B["L1 · IR, pattern matching, protocols"]
    I["IR, pattern matching, protocols"]
  end
  subgraph L0B["L0 · Storage, hashing, errors"]
    F["Storage, hashing, errors"]
  end

  H --> R & P & A & S
  R -->|"verified artifact reader surface"| A
  R -->|"typed execution ABI"| E
  P -->|"target extensions use pass contracts"| S
  P --> E
  A --> E
  S --> E --> I --> F
```

This diagram shows representative paths. The [Atlas layer view](../atlas/index.md#layer-dependencies)
shows observed import counts. The runtime's L4 access is limited to specific artifact
reader modules. L4 plugins also have narrower permissions than a layer-level diagram can show.

| Layer | Packages | Responsibility |
| --- | --- | --- |
| **L0** | `io/`, `errors.py`, `cli_schema.py` | Checkpoint storage, byte ranges, hashing, atomic writes, and shared CLI schemas. |
| **L1** | `ir/`, `contracts/`, `compiler/core/rewrite/pattern_match/` | Typed SSA IR, `@op_definition` + `OpTraits` registry, pattern matchers, and extension protocols. |
| **L2** | `abi/`, `compiler/core/{evaluator,rewrite,diagnostics}/`, `compiler/ops/<domain>/evaluate.py`, `compiler/ops/fused/` | Execution package ABI (`abi.package/v1`, `abi.programs/v1`), `MaterializationContract/v2`, `@register_evaluator` providers, `@register_fusion_matcher` rewrite engines, and diagnostics. |
| **L3** | `compiler/core/{passes,stages.py,selection}/`, `compiler/ops/<domain>/distribute.py`, `compiler/ops/fused/fuse_regions.py` | Target-independent pass groups, named stage boundaries, `@register_distributed_provider` slices, and selection mechanics. |
| **L4** | `compiler/core/{dialects,importer,targets,codegen}/`, `compiler/{models,targets}/`, `artifacts/` | Core compiler frameworks paired with auto-discovered vertical slices (`compiler/ops/`, `compiler/models/`, `compiler/targets/`) and layered `artifacts/{core,readonly,package,serve,expert_bank,host_staging,speculative}/`. |
| **L5** | `runtime/{core,hal,memory,states,profiling,programs,entries,backends}/` + vertical slices `runtime/{offload,host_staged,pipelines}/` | Standalone artifact loading, `BaseCallGraphRuntime`, peer `TritonCallGraphRuntime` and `CppCallGraphRuntime`, `DeviceHal` plugins, and isolated runtime feature slices. |
| **L6** | `hosting/`, `compiler/core/driver.py`, `cli.py`, `lint/`, `query/`, `optimize/`, `analyze/`, `serving/` | Compiler and runtime composition, user entry points, serving (`core/engine/backends/registry/lifecycle/transport` + `speculative`/`providers` slices), and developer tools. |

## Four pillars from nncase

| Pillar | Review question |
| --- | --- |
| Strict layering | Does this import flow toward an allowed foundation or through a typed protocol? |
| Clear responsibility | Can the state and decision be assigned to a single owner? |
| Core stability | Can a new chip, model, or backend register through the contracts the core already exposes? |
| Peripheral extensibility | Can the host select the plugin without application-wide mutation or a new core dispatch branch? |

## Owns and non-goals

| Owner | Owns | Does not own |
| --- | --- | --- |
| `CompilerHost` | Compiler registries for dialects, importers, targets, stage definitions, and backend providers | Loading or serving executable packages |
| `CompileSession` | Frozen per-invocation container for resolved target, backend, options, and diagnostics | Runtime device admission and process-wide defaults |
| `RuntimeHost` | Package backend adapters and device HAL registration | Target compilation policies and pass ordering |
| L0–L3 foundations | Storage, IR, protocols, ABI, generic engines, and stage contracts | Concrete model families, hardware dialects, and kernel emission |

The host resolves the concrete implementations. The session answers which stage and target
extension apply for a compile, including when resuming from a verified boundary. At execution,
the artifact supplies the backend identity and typed package information used by the runtime host.

## Key trade-offs and invariants

### Dependency rules

Compiler plugins depend on narrow contracts at their insertion points. L4 backends are peers
and may share L4 codegen infrastructure. The L5 runtime consumes the L2 ABI and a restricted
artifact reader surface. Compiler and runtime share data schemas without a dependency on each
other's concrete implementations. L6 owns composition and may depend on either layer.

### Five axes for file placement

| Axis | Placement decision | Example |
| --- | --- | --- |
| Layer | Which direction can the dependency point? | L4 codegen consumes the L2 ABI |
| Role | What job does this file do? | `families/microkernel/`, `families/bindings/`, or `families/selection/` |
| Platform | Which vendor and architecture own the implementation? | `platforms/nvidia/sm120/` |
| Operator category | Which family of operations does it implement? | `quantized/` or `attention/` |
| Data type or format | Which payload representation constrains it? | `iq4_xs_q8_1/` or `block_fp8/` |

Keep role and platform in directories so filenames can describe the actual implementation.
Pass and rule filenames start with an action verb. The flat-directory limit is 20 direct
Python modules, excluding `__init__.py` and with exemptions for designated enumerations.
Native sources and Jinja partials have dedicated locations.

The axes identify ownership even when a particular role does not use all five in its path.
Use the role query for each kind of file involved in a change. A microkernel and its
runtime helper live in different places even when both are specific to the same chip.

The [live placement matrix](../vendors/matrix.md#five-axis-placement) gives role-specific
paths and the [built-in targets](../vendors/matrix.md#built-in-targets) map platform
directories to target names. Shared platform implementations use `common/`. FTT's RISC-V
vector support lives under `riscv64/rvv` in the native headers. Source names use canonical
platform spellings such as `ascend/c220` and `iluvatar/bi_v150`. Omit redundant role suffixes
and architecture prefixes already represented by the enclosing directories.

### Zero-legacy boundary contracts

Versioned IR, materialization, and artifact contracts make mismatches visible at load time.
Use canonical source paths without relocation hooks. The entire package passes the Ruff
gate under the current configuration. Generated stubs must agree with the operator
declarations that users and the compiler actually import.

Typed boundaries require explicit registration and verification when adding an extension.
They also make it possible to review the behavioral change separately from the package
composition that enables it.

#### Platform-owned execution package conventions

The function-pool calling convention — whether generated entry code passes one
pointer per buffer or a pooled base plus displacement — is a property of the
platform's ABI, not of a model. It therefore lives once, in
`flagmega.abi.platforms.<platform>` as `POOL_FUNCTION_ARGUMENTS`; a pooled
platform omits that declaration and takes the default.

Readers derive the convention from the template target's `platform` and
`architecture` through `flagmega.abi.platforms`. A platform package may also provide an
architecture-specific policy when its ABI convention differs by architecture.
For example, Ascend C220 uses per-buffer arguments while other Ascend
architectures keep the pooled default. The convention is deliberately **not**
serialized into `codegen_template_target` metadata: that metadata is folded into
`IRModule.semantic_hash`, so writing it would change IR content identity for an
already-shipped platform and force every new model on that platform to restate
the same value.

`flagmega.abi.describe_execution_package` still accepts an explicit
`pool_function_arguments` override for backends that set the convention
themselves (the C++ backend does). Passing `None` — the default — resolves it
from the template target's platform and architecture; a convention key left in
older metadata is ignored, so stale per-model metadata cannot contradict the
platform policy. The execution package descriptor schema stays at v1.

## Code-enforced guardrails

```sh
flagmega lint --rule arch/layer-dag --rule arch/plugin-isolation --json
flagmega lint --pack taxonomy --json
flagmega query ext --json
flagmega query deps hosting --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
```

Use `arch/layer-dag` to check imports and `taxonomy/max-flat-files` to check directory
width. The placement result gives the canonical path, filename convention, and relevant
checks for the requested role.

## Drill down

- [Code Atlas](../atlas/index.md) for the observed dependency graph.
- [I/O and errors](../atlas/subsystems/io.md) and [contracts](../atlas/subsystems/contracts.md)
  for the foundation on either side of the IR boundary.
- [Hosts and tooling](../atlas/subsystems/tooling.md#module-inventory) for host and session definitions.
- [Review Radar](../atlas/radar.md#directories-near-the-20-file-cap) for directory pressure.

## Next

Read [Core IR, fusion, and dialects](01-ir-and-dialects.md) to decide whether a new
operator belongs in the core vocabulary or a dialect.
