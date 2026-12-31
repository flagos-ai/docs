# ABI, Self-Verifying v2 Artifacts & Runtime Isolation

**Outcome and time.** In 13 minutes you will be able to follow the execution ABI from
bufferized TIR through artifact verification to backend selection and device admission.

**Prerequisites.** Read [Targets and codegen](03-targets-and-codegen.md) and the
[artifact guide](../guides/artifacts.md). The verification command assumes you have the path
to a locally built, trusted artifact.

```{mermaid}
flowchart LR
  IR["Bufferized TIR"] --> P["abi.package/v1 · calls, buffers, schedule"]
  IR --> L["abi.programs/v1 · backend launch facts"]
  L --> D["launch_contract_sha256"]
  P --> V["v2 artifact reader checks sections and typed ABI"]
  D --> V
  V --> R["BaseCallGraphRuntime"]
  R --> T["TritonCallGraphRuntime"]
  R --> C["CppCallGraphRuntime"]
  T --> H["DeviceHal"]
  C --> H
```

The manifest names the backend and runtime-readable sections. The reader verifies their
paths, sizes, and digests and checks the execution contract against the final Python IR.
The [artifact format](../reference/artifact-format.md) lists the sections and schemas.

## Owns and non-goals

| Owner | Owns | Does not own |
| --- | --- | --- |
| L2 package ABI | Call schedule, argument projections, buffers, resources, and the typed model of execution | Triton JIT and native library loading |
| Artifact reader | v2 manifest validation, section integrity, and IR/ABI consistency | Recompilation or candidate repair |
| `BaseCallGraphRuntime` | Call-graph binding, allocation, validation, and lifecycle | Renderer contracts and target heuristics |
| Peer Triton and C++ adapters | Backend-specific launch preparation and invocation | Compiling a missing program from model IR |
| `DeviceHal` | Device and resource admission through the runtime host | Model selection or compiler policy |

## Key trade-offs and invariants

### Bind the schedule to its implementation

| Field or section | Review invariant |
| --- | --- |
| `abi.package/v1` | The persisted package descriptor agrees with the schedule, bindings, and buffers derived from final IR. |
| `abi.programs/v1` | Backend launch facts carry the IR semantic hash and agree with declared program geometry and bindings. |
| `codegen.launch_contract_sha256` | The digest binds canonical launch facts to the final IR semantic hash. |
| Backend source or library | Every runtime-readable payload has a manifest section. Triton checks source declarations, and the C++ adapter checks the native program table before using invocation slots. |
| Read-only data | Packed bytes or source snapshots follow an explicit index and digest scheme. |

The duplication between IR and ABI gives the reader an independent consistency check.
Build the artifact again from verified IR when a binding or schedule changes so the
packaged contract and emitted code are generated together.

### Runtime hosts compose peers

```{mermaid}
classDiagram
  class BaseCallGraphRuntime
  class TritonCallGraphRuntime
  class CppCallGraphRuntime
  class DeviceHal {
    <<Protocol>>
  }
  BaseCallGraphRuntime <|-- TritonCallGraphRuntime
  BaseCallGraphRuntime <|-- CppCallGraphRuntime
  BaseCallGraphRuntime --> DeviceHal
```

`RuntimeHost` registers adapters and HALs independently of compiler composition. Runtime
loading uses the restricted artifact reader modules, core schemas, and the ABI. The
runtime layer has no dependency on compiler, target, pass, codegen, or importer modules.

This keeps deployment focused on the emitted package and the prerequisites of the selected
adapter and device. Inspect the exact source and library named in the manifest when
reviewing deployment behavior.

## Physical storage and bufferization

![White-box static memory pool, dual backends, and static bottleneck scanners](../assets/diagrams/whitebox-ir-analysis.svg)

`MemSpan` analysis tracks aliases, lifetimes, alignment, and capacities. Contiguous
same-owner slices proved in both logical and local-shard coordinates become typed
`F.tir.buffer_subspan` views that retain their parent's stride and lifetime. Non-contiguous
reads, changed owners, mandatory snapshots, and incompatible escaping ABIs require a
materialized copy. Read-only aliases need a typed proof such as
`OpDefinition.zero_copy_input_index`. Byte preservation alone cannot authorize a view
of an opaque or strided layout.

`PlanTIRAlignments` sets `T.prim_parameter(..., alignment_bytes=...)` before
`LowerTensorSubspans` and microkernel proposal. Alignment follows aliases and reusable
function boundaries, with padded owner strides where necessary. Candidate admission
uses that ABI. Change storage trade-offs by resuming before alignment and subspan
lowering. Same-chip Boxing across owners declares chip-scoped reads and uses proven
component strides and owner coordinates, preserving lanes without a canonical staging copy.

Choose `--bufferize-opt-level fast` for deterministic first-fit or `optimized` for
CP-SAT high-water minimization followed by optional reuse-conflict reduction. Both modes
share verification and synchronization checks. The solver shares one budget across
objectives and records bounds and proof status. A matching aligned live-peak bound
certifies simultaneous-root optimality. Resume from before Bufferize to change the mode.
Resuming an allocated checkpoint without the flag preserves the saved mode.

Persistent windows declare byte size, alignment, zero initialization, and ordered program
users. Verified disjoint ranges follow the chip scratch arena and persist for the module
lifecycle. Ordinary functions retain their original scratch bounds. Programs must still
prove peer-read completion before reusing memory. The planner derives completion
lifetimes from dependencies and fences, and final synchronization rechecks every reuse
hazard. Targets can serialize a `memory_synchronization_protocol` which participates in the
module hash and is refreshed on target-policy resume.

## Program partitions and completion

`kernel_program_partition` binds symbols, launch geometry, and selected call identities to
a full legalized entry. Serial launches preserve the original storage owners and replace
local grid ordering with completion on the caller's stream. Cross-chip ordering remains
explicit.

A straight-line partition with `depends_on` on every program uses
`flagmega.kernel-programs/v3-dag-completion`. Lifetimes include unordered users and codegen
rejects conflicting unordered effects. Streams follow a chain cover, while events protect
joins, output publication, and scratch reuse. The runtime verifies combined resource
residency against maximal concurrent frontiers and selects a common preferred
shared-memory carveout before capture. Peer-access programs need device rendezvous and
cooperative residency. Unordered peer programs requiring independent rendezvous
channels, writable external aliases, and incompatible physical grids are rejected.

`flagmega.kernel-programs/v4-functions` lets several calls reuse one compiled GPU
entry. The identity includes callee, geometry, physical strides, and retained fences.
Each invocation keeps its own addresses, values, descriptor origins, and scratch.
Runtime reconstructs join and binding proofs from typed TIR. `FunctionStage` and
`outline_function_stages` can expose reusable pure phases at a graph checkpoint before
allocation. They retain mutable effects in the first stage and require fresh ABI,
allocation, and synchronization proofs after changing function boundaries.

A `tasks_per_owner` extension permits a flat grid when the selected implementation
proves a complete, disjoint output partition for each logical owner. The physical grid
orders owner then task and preserves storage coordinates. Donation in a DAG requires
all other readers to precede the donating call, including through views and wrappers.
An unordered reader keeps the value borrowed.

## Code-enforced guardrails

```sh
flagmega lint --rule arch/runtime-isolation --rule arch/layer-dag --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query ext DeviceHal --json
flagmega artifact verify "$ARTIFACT" --json
```

Set `ARTIFACT` to the local artifact directory before verifying it. The source gate checks
the runtime import surface. The runtime architecture test also exercises verified artifact
loading with compiler imports blocked.

`arch/runtime-isolation` also rejects a generic runtime module importing a specific
vendor's `abi.platforms.<vendor>` package. Those packages hold one vendor's concrete ABI
facts (dtype layouts, pool views, launch geometry). A runtime module may import that package
only when the vendor is the immediate path segment after a recognized ownership prefix, such
as `runtime/hal/<vendor>` or a vendor-specific runtime kernel directory. A deeper directory
whose name happens to match a vendor does not grant ownership, and lazy imports inside a
function count too. Importing the `abi.platforms` dispatcher package itself names no vendor
and stays allowed.

```sh
python -m pytest tests/architecture/test_runtime_compiler_isolation.py -q
```

## Drill down

- [ABI](../atlas/subsystems/abi.md#core-types) for package, program, and resource descriptors.
- [Artifacts](../atlas/subsystems/artifacts.md#module-inventory) for manifest and reader checks.
- [Runtime](../atlas/subsystems/runtime.md#core-types) for base runtime, peers, and HALs.
- [Review Radar](../atlas/radar.md#highest-fan-in) for stability-sensitive shared modules.

## Next

Read [Numerical contracts, lint, and query](05-numerics-and-gates.md) for the checks that
connect structural correctness to numerical and optimization evidence.
