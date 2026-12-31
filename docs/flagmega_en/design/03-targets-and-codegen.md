# Targets, Codegen Backends & Microkernels

**Outcome and time.** In 12 minutes you will be able to trace a kernel choice from target
capabilities through a catalog and renderer to the execution package.

**Prerequisites.** Read [Pipeline and selection](02-pipeline-and-selection.md) and
[vendor integration](../vendors/index.md). Use a source checkout for the `flagmega query` commands.

```{mermaid}
flowchart LR
  H["CompilerHost"] --> T["Target · compile policy"]
  M["TargetMachine · capabilities and topology"] --> T
  T --> C["Backend implementation catalog"]
  C --> P["Propose and select implementation"]
  P --> ABI["Bufferized TIR and execution package"]
  ABI --> TR["Triton · TLE kernels"]
  ABI --> CPP["C++ · FTT source and library"]
  TR --> A["Verified artifact"]
  CPP --> A
```

The target name and codegen backend describe different choices. A target can place and
prepare an operation for a device. A backend can emit it when its catalog and lowering
support the selected implementation.

## Owns and non-goals

| Owner | Owns | Does not own |
| --- | --- | --- |
| `TargetMachine` | Capability facts, topology, architecture, and hardware-derived planning constraints | The suite of policies for a particular workload |
| `Target` | Placement, eligible programs, policy hooks, and target extension passes | Template source and runtime admission |
| Implementation catalog | Backend-specific implementation IDs, families, and lookup filters | Graph rewrite ordering |
| Renderer and template | Concrete emission from selected bindings and launch facts | Implicit candidate selection or numerical policy changes |
| Runtime kernel | Device work owned by the runtime adapter, such as a runtime data movement helper | Compiler template expansion |

## Key trade-offs and invariants

### Backend choice through a shared package

Triton emits Python kernels using Triton Language Extensions (TLE). The C++ backend emits
source using FTT and builds a native library. Both consume the same buffer-plan and call
ABI vocabulary, with backend-specific bindings, launch facts, and source sections. Review
a backend change against the execution package that supplies its buffers and schedule.
The ESP32-P4 DreamWaQ example under `examples/06-dreamwaq/esp32p4/` builds
an executable bFLT runner with a contiguous readonly image. The runner binds tensors
and pools from the same package ABI and records operator timestamps on the ESP32-P4 clock.

Hardware capability is a condition for a candidate, and the catalog must also supply an
implementation for the selected backend. An optional variant enters compilation through
the normal proposal and selection path. Declared workspace and synchronization
requirements must reach bufferization before a renderer consumes them.

### A 12-category import hierarchy

Read the levels from shared helpers upward. Cross-category renderer imports point down
the levels, and imports within a category must remain acyclic.

```{mermaid}
flowchart TB
  H["matmul · attention · recurrent · moe · residual · embedding · sampling"]
  Q["quantized · norm"]
  E["tensor · elementwise"]
  D["distributed"]
  C["common helpers"]
  H --> Q --> E --> D --> C
```

The twelve categories are maintained in `flagmega.compiler.core.codegen.categories`. The diagram orders
them by permitted import level, including the shared helper layer.

### Three kinds of device code

| Kind | Placement | Reviewer checks |
| --- | --- | --- |
| Microkernel | `compiler/ops/<category>/codegen/triton/templates/`, with platform variants | Selected family, admissible shapes and formats, and declared resources |
| Template | `compiler/ops/<category>/codegen/triton/templates/` or `compiler/ops/<category>/codegen/cpp/templates/kernels/` | Explicit binding parameters and launch assumptions, canonical family, and valid Jinja AST |
| Runtime kernel | Backend runtime kernel package under `runtime/backends/` | The runtime owns the operation and can execute it with compiler imports blocked |

When reviewing a quantized variant, follow the data type from the IR declaration and
catalog conditions into the template. A change to scale rounding belongs in the explicit
numerical contract. The template implements that contract using the available device
instructions.

## Kernel families

Triton family modules under `compiler/ops/<category>/codegen/triton/` bind the semantic
operation and its launch and operand contracts to shared source. Common
templates live in `families/templates/` or `kernels/<category>/<family>/`.
The implementation ID continues to identify the schedule in a checkpoint.
A template recipe binds that ID to parameters such as tile geometry,
operand transport, or reduction order.

| Operation or family | Template behavior |
| --- | --- |
| Dense matmul | Packed BF16 MMA shares one dot body across direct, staged prefetch, and ordered accumulation schedules. |
| Embedding | Common row indexing and format loads use the selected codebook lookup primitive. |
| Paged attention | The owner-local kernel traverses the causal prefix or a supplied sparse index row. |
| Grouped matmul and MoE | Routing, selected expert projection, and weighted reduction use independent launch tasks. |
| Greedy sampling | One template handles distributed and ordinary two-pass reductions with the lowest-index tie break. |

### Target admission and launch geometry

Target policies choose legal vectorization, packing, distribution, and bufferization
along with implementation candidates. Each target declares its hardware limits
(`max_blocks_per_unit`, optional `max_warps_per_block`), `[calibration]` launch
overheads, and declarative `[[schedule_rules]]` in
`src/flagmega/compiler/targets/<vendor>/<arch>.toml`; portable cost and schedule modules
(`cost_model.py`, `scheduler.py`, `contracts/schedule_*.py`) consume those profiles
without vendor branches (`arch/schedule-config-purity`). Ordinary single-chip BF16
and FP16 projections can use independent CTA tasks. On Hopper,
the estimate may favor a cooperative path for offline-packed projections with TMA.
Use the numerical gate for explicit lossy requantization. The implementation catalog admits only schedules whose capabilities and
operand contracts match the target.

A `launch.<node>` point can record an alternative in `selected_tir_variants`. An
authored candidate binds `LaunchGeometry(...).to_data()` to its selected `tir.<node>`
identity. The built-in policy retains the reviewed geometry unless a legal alternative
improves estimated cycles by at least 2%. Warp counts are powers of two in `[1, 32]`
subject to the kernel's minimum, and `maxnreg` is a multiple of 8 in `[8, 256]`.
A smaller `max_ctas` requires a dynamic mesh and a persistent task mapping.
`lower-tir` applies the selection after distribution. `ScheduleGeometry` v2 also
describes tile, split, staging, and transport. `StagedTaskLaunchRecipe` resolves the
grid against device SM count and `validate_resources` checks resource limits.

Implementations declare `source_memory_scope` and per-input `source_memory_scopes` in
their typed memory effects before allocation. An inferred override preserves any
semantic visibility requirement. A private activation requires a complete same-owner
replica with the correct pool index. Peer-read weights and cross-phase scratch retain
their shared scopes.

### FTT

FTT's common headers expose fixed-shape views, lane-aware `cast_elem`, loads, stores,
reductions, and `vmma`. Architecture dispatch selects
`arch/<vendor>/{arch_types,primitive_ops}.h` through `<ftt/ftt.h>`. The header library
retains upstream notices in its third-party license.

The C++ renderer projects the shared descriptor into a scalar thread-strided loop and
CTA shared reductions where needed. Its expression translator permits integer division
after proving nonnegative indices and maps Triton's elementwise boolean operators.
Unsupported expressions, missing C++ templates, or unsupported descriptor features
such as producer/consumer pipelines and host tensor descriptors cause a compile error.
The library exposes the unified ABI v3 entry `flagmega_launch(void **arguments, const flagmega_dim_t *dims, uint32_t dim_count, const FlagmegaLaunchContext *ctx)` and reports its
argument count, runtime dimension count, and ABI version before launch. C++ resources are unreported when the
vendor compiler cannot supply them. The BI-V150 Qwen3 1.7B check validated greedy
token identity with Triton over 9-token and 47-token generations.

External hosts register a `CodegenBackend`, select its name in `CompileOptions`, and
pass the backend to artifact writing and loading. The backend declares its additional
sections and verifies its descriptor after the reader validates the IR and digests.

## Code-enforced guardrails

```sh
flagmega lint --rule arch/plugin-isolation --rule arch/layer-dag --json
flagmega lint --rule taxonomy/platform-placement --rule static/jinja-ast --json
flagmega query target nvidia-sm120 --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query ext CodegenBackend --json
```

Start at the target query to see the machine, policies, catalogs, and HAL in one place.
Review the implementation under the backend that actually emits it.

## Drill down

- [Targets](../atlas/subsystems/targets.md#core-types) for machine and policy declarations.
- [Triton codegen](../atlas/subsystems/codegen-triton.md#file-placement) for renderers, candidates, and templates.
- [C++ codegen](../atlas/subsystems/codegen-cpp.md#module-inventory) for FTT emission and native entries.
- [Review Radar](../atlas/radar.md#highest-fan-out) for dependency-heavy modules worth inspecting.

## Next

Read [ABI, artifacts, and runtime](04-abi-artifacts-and-runtime.md) to review what the
emitter must hand to the standalone runtime.
