# Targets

A target is not just a chip name. It owns the machine model and the policies that turn an architecture-independent graph into a physical plan: how work is split, how values are packed, which implementations are proposed, how buffers are allocated, and which codegen backend may emit the result.

The target is selected once per compiler invocation with `--target`; the default is `nvidia-sm90` for convenience, so pass it explicitly in scripts.

## Matrix

| Target | Machine | Typical hardware | Codegen platform |
| --- | --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 | NVIDIA |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 | NVIDIA |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 series (e.g. 5060 Ti) | NVIDIA |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 | AMD |
| `amd-gfx1201` | RDNA4 | RX 9070 | AMD |
| `iluvatar-bi-v150` | BI-V150 | Iluvatar BI-V150 | Iluvatar |
| `ascend-910` | Ascend 910 | Ascend 910B / 910C | CANN with torch-npu |
| `esp32-p4` | ESP32-P4 microcontroller | Espressif ESP32-P4 (edge deployment) | ESP-IDF / TLE micro |

The registered names are authoritative: `python -m flagmega --help` prints the choices for `--target`. A target name that exists in another FlagTree revision but not this build is still an error, not an alias.

## What a target owns

| Policy | Decides |
| --- | --- |
| Capability | Register/shared-memory/vector limits and execution facts the lowerer must respect. |
| Implementation model | Which kernel implementations exist and what they cost. |
| Vectorization | The candidate lane geometries and the chosen one. |
| Packing | How weights and activations are packed, including fused layouts. |
| Distribution | SBP/placement proposals and the chosen distribution. |
| Selection | The candidate set at each decision point and the default. |
| Bufferization | Allocation policy and the default optimization level (`fast` or `optimized`). |
| TIR selection/lowering | Which TIR variant is chosen and how it is lowered. |
| Microkernels | Which microkernel candidates are proposed and selected. |
| Codegen backend | Whether the artifact may be emitted as Triton or C++. |

Because the target owns these, two targets can produce genuinely different artifacts from the same imported IR. That is expected; a cross-target numerical comparison must use the same numerical profile and compare within each target's own contract.

## Ordinary decode and roofline selection

Eligible single-chip BF16 and FP16 decode graphs use independent CTA tasks for projections, ordinary split-KV attention launches, and a local greedy sampler. The compiler compares the estimated cost of cooperative barriers with the estimated ordinary launch and traffic costs before choosing the execution domain. On Hopper, offline-packable BF16 projections can favor cooperative execution because its TMA pipelines stream weights more efficiently and its fused kernel avoids draining GPU waves between launches. BF16 and FP16 can use Tensor Core GEMM for multi-row logical projections where the target supports it.

Built-in NVIDIA and RDNA implementation models use topology, tile geometry, cache residency, registers, and shared memory to rank legal TIR candidates. Explicitly reviewed cooperative defaults retain their preference order. Lossy activation requantization remains available through explicit selection. The roofline scores guide selection and are estimates. Measure the selected artifact on the target device before reporting performance.

## Quantized weight capabilities

Triton can lower GGUF block-scaled projections and GLU through software-dequantized SIMT on `amd-gfx1100`. Native FP8 projection storage still requires the target's FP8 capability. Partitioned sparse-expert down projections also require that capability when they use dynamic FP8 activation quantization. BF16 and FP16 weights can use `activation_quantization="none"` to run on targets such as `amd-gfx1100`. The SM90 routed-bank gate/up and down kernels and the shared-expert SwiGLU kernel require NVIDIA PTX. Their candidates are available on targets that register those kernels and advertise the required capability.

## Placement

A target that supports explicit placement can be configured with `--placement`:

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm120 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

The target must implement `with_placement`; otherwise the compiler raises `Target ... does not support explicit placements`. Placement is applied before distribution proposal and participates in candidate identities, so it changes the decisions, not just the launch geometry.

## Selection points

Some stages are **selection points**: they produce candidates and a default, and the chosen candidate is recorded. You can inspect and override them without editing the graph.

```sh
flagmega candidates "$WORK_DIR/distribution_candidates.py"
flagmega select "$WORK_DIR/distribution_candidates.py" \
  --point <point-id> --candidate <candidate-id> \
  --rationale "measured better on this card" \
  --output "$WORK_DIR/selection.json"
flagmega stage auto-distributed --input "$WORK_DIR/distribution_candidates.py" \
  --target nvidia-sm120 --decisions "$WORK_DIR/selection.json" \
  --output "$WORK_DIR/distributed.py"
```

`candidates` prints each point's id, kind, owner, default, current selection, and alternatives. `select` writes a plan bound to the candidate identity; it does not mutate the IR. The plan is consumed by `stage --decisions`. `--require-review` makes a selection point raise `ReviewRequired` instead of committing — the hook for a human or agent review gate.

### Per-kernel launch geometry

`propose-tir` records a `launch.<node>` point when the target can prove a legal alternative to the kernel's reviewed execution geometry. The built-in roofline policy keeps the implementation's geometry unless a target-declared alternative improves its estimated cycles by at least 2%. An explicit geometry changes only `num_warps` (power of two in `[1, 32]`), `maxnreg` (multiple of 8 in `[8, 256]`), and `max_ctas` (smaller CTA cap under a dynamic execution mesh).

`lower-tir` applies the selected geometry after the distribution is frozen, so it changes how the kernel is launched, never which data it owns. `ScheduleGeometry` is the v2 IR representation for tile, split, warp, transport, and staging choices; its optional `StagedTaskLaunchRecipe` describes a task domain and per-SM residency. Existing `LaunchGeometry` v1 checkpoints retain their original fields and schema.

The NVIDIA Python targets accept a `DeviceTopologyProfile` or its registered ID. The profile sets the default cooperative placement and distribution cost model; the target's ISA capability still specifies the legal instruction and resource limits.

## Codegen backends

The backend is a property of the artifact, not of the calling process:

| Backend | Flag | Output | Notes |
| --- | --- | --- | --- |
| Triton (default) | `--codegen-backend triton` | `generated_kernels.py` plus embedded program sources | Uses TLE for synchronization and shared memory. |
| C++ | `--codegen-backend cpp` | C++ source and a compiled shared library | Built against FTT, a C++20 header library; the library is a hashed section. |

Both consume the **same package descriptor**: buffer plan, call ABI, event schedule, and index/predicate algebra. A package is entirely one backend; a kernel family without a C++ template fails at compile time rather than silently falling back.

The C++ path is validated on BI-V150: the full 28-layer Qwen3-1.7B decode model produced token-identical output to the Triton path on 9-token and 47-token greedy generations. That is a correctness result, not a cross-backend performance claim.

## Adding a target

A new target normally means:

1. A machine/capability description.
2. A `PyFttTarget` subclass with `name`, `policy_version`, and codegen platform/architecture.
3. Policy objects for distribution, vectorization, packing, selection, bufferization, and TIR.
4. Registration in `targets/__init__.py`.
5. Tests under `tests/targets/`, including a CPU-constructible compile and a target-specific verification.

## Next

- [IR](ir.md) — the typed Python IR that target policies lower.
- [Pipeline](pipeline.md) — the stages where target policies run.
- [CLI reference](../references/cli.md) — `--target`, `--placement`, `candidates`, `select`.
