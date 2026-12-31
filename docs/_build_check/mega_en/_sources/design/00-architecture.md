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
| **L0** | `io/` | Checkpoint storage, byte ranges, hashing, and atomic writes. |
| **L1** | `ir/`, `pattern_match/`, `contracts/` | Typed SSA IR, `@op_definition` registry, pattern matchers, and extension protocols. |
| **L2** | `abi/`, `evaluator/`, `rules/`, `egraph/`, `diagnostics/` | Execution package ABI (`abi.package/v1`, `abi.programs/v1`), `MaterializationContract/v2`, reference evaluation providers, rewrite engines, and diagnostics. |
| **L3** | `passes/`, `stages.py`, `selection/` | Target-independent pass groups, named stage boundaries, and selection mechanics. |
| **L4** | `dialects/`, `importer/`, `targets/`, `codegen/`, `artifacts/` | Concrete dialects, model importers, target machine/policy plugins, Triton/C++ backends, and artifact codecs. |
| **L5** | `runtime/` | Standalone artifact loading, `BaseCallGraphRuntime`, peer `TritonCallGraphRuntime` and `CppCallGraphRuntime`, and `DeviceHal` plugins. |
| **L6** | `hosting/`, `compiler.py`, `cli.py`, `lint/`, `query/`, `optimize/`, `analyze/`, `serving/` | Compiler and runtime composition, user entry points, and developer tools. |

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
| Role | What job does this file do? | `microkernels/`, `renderers/`, or `catalogs/` |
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

## Code-enforced guardrails

```sh
flagmega lint --rule arch/layer-dag --rule arch/plugin-isolation --json
flagmega lint --pack taxonomy --json
flagmega query ext --json
flagmega query deps hosting --json
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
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
