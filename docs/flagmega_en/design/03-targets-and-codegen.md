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

The twelve categories are maintained in `flagmega.codegen.categories`. The diagram orders
them by permitted import level, including the shared helper layer.

### Three kinds of device code

| Kind | Placement | Reviewer checks |
| --- | --- | --- |
| Microkernel | `codegen/triton/microkernels/<category>/`, with platform variants | Selected family, admissible shapes and formats, and declared resources |
| Template | `codegen/triton/kernels/` or `codegen/cpp/templates/kernels/` | Explicit binding parameters and launch assumptions, canonical family, and valid Jinja AST |
| Runtime kernel | Backend runtime kernel package under `runtime/backends/` | The runtime owns the operation and can execute it with compiler imports blocked |

When reviewing a quantized variant, follow the data type from the IR declaration and
catalog conditions into the template. A change to scale rounding belongs in the explicit
numerical contract. The template implements that contract using the available device
instructions.

## Kernel families

Triton kernel families live under `codegen/triton/kernels/<category>/<family>/`.
Use `platforms/<vendor>/<arch>/` for target variants and `kernels/_shared/` for cross-family
partials. Related `renderers/`, `candidates/`, `microkernels/`, and `catalogs/` follow the
same categories. Format-specific renderers use `renderers/quantized/<format>/`. Native
CUDA helpers belong in `codegen/triton/assets/cuda/<vendor>/<arch>/`. Runtime helpers use
`runtime/backends/triton/kernels/`, with separate portable and vendor directories.
See the [live placement matrix](../vendors/matrix.md#five-axis-placement) for concrete paths.

| Family | Variant | Idea |
| --- | --- | --- |
| Dense matmul | `packed_k_major_mma_prefetch` | XOR-swizzled shared prefetch, same K32 MMA order |
| Dense matmul | `packed_k_major_mma_accumulator` | split-K partitions merged with FP32 `add_rn` |
| Block FP8 | `cooperative_wgmma` | grid-wide raw dots, ordered scale merge |
| Partitioned linear | `mma`, `wgmma_local` | one BF16 rounding per K part, FP32 sum |
| Partitioned block-scaled linear | `local` | K128 parts rounded independently; `P` stays visible |
| Matmul GLU | `cooperative_wgmma` | two-phase barrier, ordered merge |
| Sparse experts gate/up | `cooperative_wgmma` | distributed K128 raw dots, preserved merge |
| Sparse experts gate/up | `complete_k_wgmma` | quantize once, one full-K accumulator |
| KDA input projection | `wgmma_local`, `wgmma`, `mma` | six projections, 64-row tasks, TMA double buffer |
| mHC pre | `cooperative_stream_fma`, `cooperative_contiguous_tf32` | three phases, two grid barriers |
| FTT | `<ftt/ftt.h>` | Static-shape and vector API for C++ codegen |

These variants are selected explicitly. Dense prefetch preserves K32 MMA order and
the accumulator variant merges equal K splits in ascending order. SM90 block FP8 and
FP8 GLU publish FP32 raw dots and scales to declared scratch and keep the ordered
scale merge. Partitioned BF16 linear rounds each contiguous K part before the FP32
sum. Its FP8 counterpart exposes the partition dimension and rounds each complete K128
part separately. Sparse expert gate/up can publish partials for an ordered merge or
publish quantized activations once for complete-K output tasks. The KDA WGMMA variants
need complete K512 tiles, and the MMA path handles masked K32 tails. Cooperative mHC
pre separates projection, merge, and collapse with barriers and chip-visible storage.

### Target admission and launch geometry

Target policies choose legal vectorization, packing, distribution, and bufferization
along with implementation candidates. NVIDIA and RDNA rank candidates with topology,
tile geometry, and register, shared-memory, and cache costs. Ordinary single-chip BF16
and FP16 projections can use independent CTA tasks and split-KV attention. On Hopper,
the estimate may favor a cooperative path for offline-packed projections with TMA.
Use the numerical gate for explicit lossy requantization. RDNA3 supports software
GGUF dequantization, while native FP8 and dynamic FP8 expert paths require the
corresponding capability. SM90 routed-bank and shared-expert PTX kernels require
explicit catalog registration and hardware support.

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
The library exposes `flagmega_launch(void **arguments, void *stream)` and reports its
argument count and ABI version before launch. C++ resources are unreported when the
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
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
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
