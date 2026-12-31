# Stages

A stage is a named, verified transformation with a declared input state and output state.
`flagmega stage <name>` runs exactly one; `--stop-after <name>` stops a full compile at its
output; `--stop-after <output-state>` names the same boundary by state.

There are 55 registered stages and four aliases.

| Alias | Stage |
| --- | --- |
| `form-qkv-rope-with-cache` | `decompose-gdn` |
| `fuse-gather-reduce-add-norm-apply` | `fuse-distributed-ops` |
| `fuse-gather-reduce-norm-apply` | `fuse-distributed-ops` |
| `select-tir-variants` | `propose-tir` |

## Table

States are shown as `input → output`. The order below follows the main pipeline; a target
extension can insert a stage on a branch (marked **ext**).

### Import and graph preparation

| Stage | States | Purpose |
| --- | --- | --- |
| `bind-shape-buckets` | `imported → shape_buckets_bound` | Refine symbolic bounds for v2 interval buckets and specialize v1 buckets. |
| `decompose-gdn` | `shape_buckets_bound → decomposed` | Lower gated delta-net blocks. |
| `form-dense-routing` | `decomposed → dense_routing_formed` | Form dense routing from compatible routing primitives. |
| `form-parallel-ple` **(ext)** | `dense_routing_formed → dense_routing_formed` | Form parallel per-layer embedding operations. |
| `insert-iq4-q8-preparation` **(ext)** | `dense_routing_formed → iq4_q8_prepared` | Prepare IQ4 weights / Q8 activations for the quantized path. |
| `form-hyper-inject` **(ext)** | `dense_routing_formed → hyper_inject_formed` | Fuse gated stream updates and replace repeated concatenations with broadcasts. Also accepts decomposed, IQ4/Q8 prepared, dense-linear formed, and routed-bank fused checkpoints. |
| `form-dsa-attention` **(ext)** | `decomposed → dsa_attention_formed` | Fuse query normalization and rotary embedding. Fuse decode attention gating on the single-row path. Ascend c220 also fuses private head slices and casts into BF16 and FP16 cache paths. |
| `form-interleaved-projection` **(ext)** | `dense_routing_formed → interleaved_projection_formed` | Fuse complementary head-interleaved views into their projection. |
| `form-dense-linear` **(ext)** | `decomposed → dense_linear_formed` | Form dense linear operations from compatible projection primitives. |
| `fuse-routed-expert-banks` **(ext)** | `dense_routing_formed → routed_expert_banks_fused` | Fuse complete routed projection groups where the target provides a legal lowering. |
| `form-hc-pre` **(ext)** | `decomposed → hc_pre_formed` | Form hyper-connection prologue operations. Eligible Ascend c220 Q4_0 prologues use a separate projection and normalization by default. Set module metadata `hc_prologue_cofusion=True` to select the co-fused path on a target that supports it. |
| `fuse-shared-expert-and-inject` **(ext)** | `routed_expert_banks_fused → shared_expert_and_inject_fused` | Fuse shared-expert SwiGLU and the gated residual stream update on SM90 with IQ4_XS and on Ascend c220 with readonly Q4_0. On c220 the stream update also computes the down projection. SM120 also fuses batched shared-expert stream updates. Also accepts `hc_pre_formed`. |
| `hoist-call-invariants` | `dense_routing_formed → call_invariants_hoisted` | Pack compatible sibling projections on Ascend Triton, then hoist call-invariant expressions. |

On SM120, batched RMSNorm and RoPE can use the token-by-head prefill grid.
The decode attention gate rewrite requires a single query row. Batched QSA
gating uses the prefix-top-k prefill implementation and its cache contract.

Batched gated residual injection keeps the shared gate projection as a
materialized FP32 tensor. For symbolic SM120 NVFP4 prefill with a private
grouped projection, the down projection publishes BF16 route parts and the
residual kernel combines them with the original FP32 scores. Static verify
uses its compact projection schedule.

### Vectorization and packing

| Stage | States | Purpose |
| --- | --- | --- |
| `propose-vectorization` | `call_invariants_hoisted → vectorization_candidates` | Propose lane geometries. |
| `apply-vectorization` | `vectorization_candidates → vectorized` | Commit the chosen vectorization. |
| `propose-packing` | `vectorized → packing_candidates` | Propose packed weight/activation layouts. |
| `apply-packing` | `packing_candidates → packed` | Commit packing. |
| `propagate-function-boundary-layouts` | `packed → boundary_layout_propagated` | Propagate layouts across function boundaries. |
| `post-function-boundary-pack-propagation` | `boundary_layout_propagated → boundary_layout_cleaned` | Clean up boundaries after packing. |

FP16 dense projections use K-major packing when the target has a compatible
implementation for the execution domain and the weights can be packed offline.
TIR verification requires matching element dtypes for every transfer source and
its shared workspace.

### Norm statistics and attention decomposition

| Stage | States | Purpose |
| --- | --- | --- |
| `thread-norm-stats` | `boundary_layout_cleaned → stats_threaded` | Thread norm statistics through functions. |
| `decompose-paged-attention` | `stats_threaded → attention_decomposed` | Decompose paged attention. |
| `form-add-norm-stats` | `attention_decomposed → stats_combined` | Combine add + norm statistics. |

Ordinary split-KV decode uses a fixed one-owner mesh and keeps softmax
probabilities and value accumulation in FP32. Attention with an explicit
multi-owner mesh, a persistent program kind, or an online BF16 probability
profile uses the standard partial/combine decomposition. The stage checks these
requirements again when resuming an edited checkpoint.

### Distribution

| Stage | States | Purpose |
| --- | --- | --- |
| `remove-unused-functions` | `stats_combined → unused_functions_removed` | Drop unreachable functions. |
| `pre-distribution-freeze` | `unused_functions_removed → distribution_constants_frozen` | Freeze constants needed by distribution. |
| `propose-distribution` | `distribution_constants_frozen → distribution_candidates` | Propose SBP/placement candidates. |
| `auto-distributed` | `distribution_candidates → distributed` | Commit a distribution. |
| `post-distribution-thaw` | `distributed → distribution_constants_open` | Reopen constants after distribution. |
| `fold-materialized-packed-qkv-combine` | `distribution_constants_open → qkv_combine_folded` | Fold the packed QKV combine. |
| `lower-packed-qkv-combine` | `qkv_combine_folded → qkv_combine_lowered` | Lower the combined QKV path. |
| `sink-norm-stats-boxing` | `qkv_combine_lowered → norm_stats_boxing_sunk` | Sink norm-stat boxing. |
| `propagate-post-auto-distributed-function-boundary-layouts` | `norm_stats_boxing_sunk → distributed_boundary_layout_propagated` | Propagate layouts after distribution. |
| `finalize-norm-stats-bindings` | `distributed_boundary_layout_propagated → norm_bindings_finalized` | Finalize norm-stat bindings. |
| `sink-finalized-norm-stats-boxing` | `norm_bindings_finalized → finalized_norm_stats_boxing_sunk` | Sink the finalized boxing. |
| `lower-add-norm-stats` | `finalized_norm_stats_boxing_sunk → add_norm_stats_lowered` | Lower add + norm statistics. |
| `lower-vectorization-contracts` | `add_norm_stats_lowered → vector_contracts_lowered` | Lower vectorization contracts. |
| `fuse-attention-gate` | `vector_contracts_lowered → attention_gate_fused` | Fuse the attention gate. |
| `fuse-norm-stats-apply` | `attention_gate_fused → fused_norm` | Fuse norm-stat application. |

### Constants and distributed-op fusion

| Stage | States | Purpose |
| --- | --- | --- |
| `constant-cse` | `fused_norm → canonical_constants` | Lower eligible replicated NVFP4 projections for SM120 Triton, then deduplicate constants. |
| `lift-constant-parameters` | `canonical_constants → constant_parameters_lifted` | Lift provable constant parameters to callers. |
| `freeze-constants` | `constant_parameters_lifted → frozen_constants` | Freeze constant islands. |
| `fuse-distributed-ops` | `frozen_constants → distributed_ops_fused` | Fuse distributed ops, including the paged-attention gated combine. |
| `lower-tuple-boxing` | `distributed_ops_fused → tuple_boxing_lowered` | Lower tuple boxing. |

The SM120 RMSNorm/Q8 and fused GDN/Q8 kernels accept short static batches.
The production tuning geometries can select different tile sizes within the
supported shapes. These fusions consume the BF16 input form of
`math.q8_1_prepare`. The FP32 `math.q6_k_q8_1_prepare` writes a different
packed layout and uses its own lowering.

### TIR

| Stage | States | Purpose |
| --- | --- | --- |
| `propose-tir` | `tuple_boxing_lowered → selected_tir_variants` | Fuse eligible router projection and top-k when the target exposes the Triton implementation, then propose TIR variants. |
| `lower-tir` | `selected_tir_variants → selected_tir` | Lower the selected graph to TIR. |
| `canonicalize-packed-qkv-weights` | `selected_tir → canonicalized_tir` | Canonicalize packed QKV weights and pack readonly Q4_0 weights and expert banks for selected planar kernels. The Ascend split-K vocabulary GEMV writes a distinct transposed FP16 code plane and preserves the original FP16 scales. |
| `plan-tir-alignments` | `canonicalized_tir → aligned_tir` | Plan TIR alignments. |
| `lower-tensor-subspans` | `aligned_tir → tensor_subspans_lowered` | Lower tensor subspans. |
| `propose-microkernels` | `tensor_subspans_lowered → microkernel_candidates` | Propose microkernels. |
| `select-microkernels` | `microkernel_candidates → selected_microkernels` | Select microkernels and repack readonly Q4_0 weights, including constant arguments to outlined functions, into the selected row, matrix, or tile-transposed layout. |
| `finalize-tir-package` | `selected_microkernels → packaged_tir` | Finalize the TIR package. |

### Memory and scheduling

| Stage | States | Purpose |
| --- | --- | --- |
| `plan-function-memory` | `packaged_tir → memory_placed_tir` | Place function memory. |
| `bufferize` | `memory_placed_tir → allocated_tir` | Allocate buffers and offsets. |
| `materialize-execution-functions` | `allocated_tir → scheduled_tir` | Materialize execution functions. |
| `plan-memory-synchronization` | `scheduled_tir → synchronized_tir` | Plan synchronization. |
| `lower-transfer-pipeline-regions` | `synchronized_tir → bufferized_tir` | Lower transfer pipelines; the module is now executable-ready. |

## Boundaries that matter most

| Boundary | Why stop there |
| --- | --- |
| `propose-distribution` / `distribution_candidates` | Choosing a distribution before it is committed. |
| `propose-vectorization`, `propose-packing` | Choosing a lane geometry or packed layout. |
| `lift-constant-parameters` | Editing ordinary Python constant expressions before they freeze. |
| `propose-tir` / `selected_tir_variants` | Choosing a TIR implementation and its per-kernel launch geometry. |
| `propose-microkernels` and `select-microkernels` | Choosing a microkernel. |
| `bufferize` | Changing allocation policy (resume before this stage). |

## What a stage is not

- It is not a pass. A stage can contain multiple functional passes under a `PassManager`.
- It is not a checkpoint format. The checkpoint is the emitted Python IR; a stage is the
  transform that produced it.
- It is not optional in a full compile. `compile` runs the groups in order; `stage` runs one
  step out of order for a deliberate edit.

## Next

- [CLI reference](cli.md) — `stage`, `--stop-after`, and `--decisions`.
- [Pipeline](../design/02-pipeline-and-selection.md) — the reading map and the guarantees.
- [Edit and resume](../guides/edit-and-resume.md) — using a boundary in practice.


Use `--bucket ID` with `compile --stop-after` to inspect one interval. The emitted binding
keeps the interval bounds for resume. A point bucket folds to fixed dimensions.
