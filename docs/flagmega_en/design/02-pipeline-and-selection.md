# Staged Pipeline, Rewrites & Selection

**Outcome and time.** In 14 minutes you will be able to locate a stage contract, distinguish
rewriting from committing a selection, and review an edited checkpoint before resuming.

**Prerequisites.** Read [Core IR and dialects](01-ir-and-dialects.md). For the hands-on
commands, use the [edit and resume guide](../guides/edit-and-resume.md) to set up a trusted
checkpoint and work directory.

![46-stage white-box pipeline and independent compiler gates](../assets/diagrams/staged-pipeline-gates.svg)

The registry contains 46 shared named stages and nine target-extension stages at this
revision. A target resolves the path applicable to its compile. Consult the
[stage reference](../reference/stages.md) or `flagmega query stage` for the current order,
states, and dialects.

## Owns and non-goals

| Owner | Owns | Does not own |
| --- | --- | --- |
| Stage registry | Named input and output states, compatible inputs, and pass entry points | Backend launch implementation |
| Rewrite engines | Pattern legality, equivalence classes, extraction, and diagnostics | Reviewer approval or benchmark evidence |
| Target extensions | Hardware-specific transformations at declared insertion points | The generic pipeline's core import direction |
| Selection | Candidate identity, default or explicit decision, and rationale | Rewriting checkpoint source on the user's behalf |

## Key trade-offs and invariants

### Stage groups and verification

Import produces `high_level` IR. The early passes bind shape buckets, decompose operators,
and propose vectorization and packing before propagating function boundary layouts.
Distribution chooses ownership, explicit reshards, and communication. TIR selection,
lowering, microkernel selection, memory placement, allocation, and synchronization then
produce `bufferized_tir`.

The pass manager verifies input structure, checks the accepted stage and dialect, runs
the transform, verifies the output and target invariants, and records provenance.
`--require-adapter-free` checks adapter inventory at the stages that declare it.
`compile` runs these groups, `stage` runs one transition, and `resume` or `replay`
continues from the supplied checkpoint. `--stop-after` accepts a stage, group, or output
state. Compile stops before executable emission produce a `compiler_ir` artifact.
Use `--work-dir` with `--dump-flags` to inspect pass dumps and diagnostics.

### Equivalence and extraction

Typed rewrite rules can add equivalent forms to an e-graph. Saturation explores those
forms and CP-SAT extraction can choose an acyclic graph according to the declared cost
model. This is one tool within the pipeline. Ordered dataflow rewrites also apply where
edits must preserve region effects or act on multiple outputs together.

When reviewing a rule, check equivalence under the active numerical contract before
checking the cost model. For extraction, the selected graph must remain well typed and
acyclic even if several equivalent choices share a subexpression.

### Propose, review, commit

Vectorization, packing, distribution, TIR variants, and microkernels have named proposal
points. Proposals carry candidate data and identifiers. A consuming stage commits
compatible choices to a new checkpoint. Review an override against the original point,
its compatibility, and the evidence recorded in the selection plan.

`--require-review` stops at a selection point with exit code 30. Hand off the candidate
checkpoint for a decision before running the consuming stage. With a preselected boundary
in hand, the compatible stage state is what makes a later resume possible.

### Stop, edit, and resume

Given a trusted model path in `CHECKPOINT` and a writable `WORK_DIR`, stop at distribution
proposal and inspect the resulting boundary.

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py" --json
```

To record a decision, use `flagmega select` with the point and candidate IDs shown by
`candidates`, then pass the resulting plan to `flagmega stage auto-distributed --decisions`.
For a structural change, copy and edit the emitted Python checkpoint. Verify the edited
state and dialect before handing it back to the compiler.

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribution_candidates --expect-dialect high_level
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
flagmega resume --input "$WORK_DIR/edited.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"
```

Review the semantic diff before accepting the new artifact. Keep any changes to the graph
in Python IR, where the compiler can validate them and recompute dependent decisions.

## Packing and distribution

- `HoistCallInvariantExpressions` moves pure expressions over identical immutable SSA
  arguments to their caller. `LiftConstantParameterExpressions` proves fixed-size,
  immutable inputs across all call sites, including nested wrappers. It computes each
  caller's expressions separately even when weights differ and refines the common callee
  ABI. The `constant_parameters_lifted` boundary exposes these expressions before freezing.
- `PackResultProducers` moves embedding feature packing to the lookup table and gives
  rotary-table producers vector results. Shared scalar consumers and the single position
  read stay visible. Widening elements may split a vector packet into two components on
  the same logical axis. The representation extraction rule prefers packed results
  for equivalent operations, including tuple fields and views. Its preference is
  independent of the physical cost model. `LowerVectorizationContracts` retains legal
  byte-view chains.
- `pre-distribution-freeze` outlines deterministic constant islands as opaque
  `const_asset` leaves without loading weights. The solver still chooses runtime layouts
  and reshard edges. `post-distribution-thaw` restores ordinary expressions with the
  chosen boundary types and explicit Boxing. CSE, constant lifting, and final freeze
  close the resulting read-only recipes. Generic rewrites respect the frozen boundary.
- Distribution providers infer forward and inverse type relations. Each inverse tuple
  must reproduce the requested output exactly in forward inference. A monotone worklist
  reaches producer and consumer layouts before CP-SAT. Keep SplitStage coordinate order
  and treat `SBPPartial.axes` as an owner set. Old proposals retain their saved choices.
- Cost models use per-chip bandwidth, scale local traffic by executing block axes, and
  preserve masked and ragged ownership using the busiest shard. Shared immutable views
  and multi-result publication can share completion cost once per call. Partial
  reductions and independent producers keep their own price. The solver can jointly
  price a private packed MatMul/AddNormStats pair if the layout and analytic costs are
  compatible. Allow for buffer-reuse barriers and subsequent fusion when validating a
  selected plan on the device.
- `fuse-attention-gate` forms the private gated combine from selected distributed types
  before freezing constants. The later distributed fusion pass also recognizes old
  resumable checkpoints. During uninterrupted compilation the analysis manager can
  reuse a proven unchanged proposal, while resume constructs a fresh manager.

## Code-enforced guardrails

### Equivalence and extraction

`EGraphRewriter` (`src/flagmega/compiler/core/rewrite/egraph/`) runs bounded equality
saturation over pure IR islands and extracts globally with OR-Tools CP-SAT:

- **Additive mode** (default): minimizes $\sum c_n x_n$ over an acyclic expression DAG.
- **Resource-constrained makespan mode** (`schedule_cost` + `ScheduleHardwareBudget` in
  `src/flagmega/compiler/core/rewrite/egraph/schedule_cost.py`): attaches optional CP-SAT
  execution intervals (`OptionalIntervalVar`), dependency precedence with cross-queue sync
  overhead, and cumulative engine limits (`AddCumulative` / `AddNoOverlap` across compute
  units, memory bandwidth, copy/DMA engines, and collective engines) to minimize end-to-end
  **makespan** (critical path) with total work as tie-breaker.
- **First-class `StreamSchedule` IR contract** (`src/flagmega/ir/schemas/program_order.py`):
  orthogonal to tensor `Placement`, exact interval-graph coloring (`assign_streams_by_intervals`)
  maps solved positive-duration intervals onto minimal streams per `(device_domain, QueueKind)`
  (`compute` / `copy` / `collective`), and `plan_execution_programs` automatically synthesizes
  explicit `depends_on` concurrent program DAGs consumed directly by `bufferize` (with sound
  happens-before lifetime closure) and runtime `ProgramDAG`.

### Heterogeneous `device_domain`, unified transfer/offload, and explicit device graphs

FlagMega separates **heterogeneous MPMD domains** from **homogeneous SPMD meshes** along
three orthogonal axes:

- **Heterogeneous domain (`device_domain`)**: first-class on `TensorType`, `QuantizedTensorType`,
  `MemorySpace`, and `NodeStreamBinding` (printed as `@<device_domain>` in `.script` and
  preserved in `.py` checkpoints). Ordinary ops and zero-copy views (`tir.buffer_view`,
  single-domain `tir.kernel`) fail verification if they mix distinct `device_domain`s without
  an explicit transfer op.
- **Homogeneous mesh (`Placement(c/d/b)` + `SBP`)**: unchanged for symmetric multi-chip/multi-node
  SPMD sharding and collectives (`distributed.boxing` on `QueueKind.COLLECTIVE`), composing cleanly
  inside a `device_domain` so `COMPUTE`, cross-domain `COPY`, and intra-domain `COLLECTIVE`
  overlap three ways in one CP-SAT makespan model (`HeterogeneousTopology` in
  `src/flagmega/ir/schemas/heterogeneous_topology.py`, strict estimators in
  `src/flagmega/compiler/core/rewrite/egraph/schedule_estimators.py`).
- **Unified transfer & offload ops (`mem.copy`, `mem.gather`, `mem.scatter`)**: registered in the
  core `mem` dialect (`src/flagmega/ir/ops/mem/`) with declarative `cross_device_domain = True`
  and `execution_queue_kind = "copy"`. `mem.gather` unifies MoE expert offload, large embedding
  offload, and host KV-cache page-in. `plan_transfers` (`src/flagmega/compiler/core/passes/core/plan_transfers.py`)
  lowers transfers into verified `ProgramExecution` steps (`TransferInvocation`,
  `HostActionInvocation`, `GraphCaptureRegion`), splitting dynamic indirect gathers into a
  two-phase submission boundary (pre-routing graph → between-launch host index resolution →
  downstream graph with in-place memcpy updates).
- **Explicit device-graph execution (`cuGraphAddNode`)**: hardware-agnostic
  `ExecutionGraphBuilder` (`src/flagmega/runtime/hal/graph_builder.py`) and
  `HeterogeneousOrchestrator` (`src/flagmega/runtime/programs/orchestrator.py`) execute
  `GraphCaptureRegion`s via NVIDIA's CUDA 12.3+ `cuGraphAddNode` + `cuGraphExecNodeSetParams`
  (`src/flagmega/runtime/hal/nvidia/graph_builder.py`), synchronizing launched streams before
  releasing callbacks/handles on close or GC, and falling back cleanly to multi-stream HAL
  execution on capture-only or non-graph drivers.

### Analytical schedule solver and declarative tuning rules

Kernel variant and launch selection obeys a strict **config-first precedence stack**
after hard legality filtering (hardware feature support, dtype/alignment/encoding contracts,
and shared-memory limits):

1. **Explicit node decisions** (`--decisions` / edited IR checkpoints on `tir.<node>` and `launch.<node>`).
2. **External override table** (`FLAGMEGA_SCHEDULE_TUNING_FILE`, `flagmega.schedule-tuning/v1` TOML/JSON) for experiment-scoped tuning across both single-stage scheduled ops and multi-candidate families without rebuilding compiler code.
3. **Bundled target rules** (`[[schedule_rules]]` in `src/flagmega/compiler/ops/<category>/codegen/platforms/<vendor>/<arch>.toml` plus hardware limits/`[calibration]`/`[policy_thresholds]` in `src/flagmega/compiler/targets/<vendor>/<arch>.toml`, supporting `extends = "../base_gpu.toml"` inheritance and optional `nbytes_range`/`elements_range` matching), driving unified **variant + tile/warp/stage/maxnreg/`cluster_size`/`program_kind`/`num_blocks`/`ctas_per_sm` dispatch**. Candidates configured by a declarative rule keep their configured launch geometry (`default`) and are never silently overwritten by the cost model. Inspect live resolution with `flagmega query schedule --m ... --n ... --k ... --allowed-variants ...`, or visualize the rules directly as compact tables, ASCII decision trees, or Mermaid flowcharts via `--format table|tree|mermaid`.
4. **Target priority hooks & analytical roofline cost model** (`cost_model.py`, `ScheduleSolver` / `contracts/schedule_heuristics.py`), consulted only when no declarative rule matched.
5. **Portable / local fallback**, guaranteeing a runnable baseline on every target.

Every declarative rule is resource-checked against the target `HardwareModel` (quantization
group alignment, `max_threads_per_block`, `max_warps_per_block`, `max_blocks_per_unit`,
register file, and local memory), checked for shadowed/dead rules and whitelisted
`extra_params` keys, both at compile time and by `flagmega lint`
(`arch/schedule-config-purity`) and `flagmega opt tuning validate`.

### Analytical region fusion and declarative fusion policies

Region fusion (`FusionPolicy` / `fuse_regions`) follows the same three-tier declarative
architecture: external `FLAGMEGA_FUSION_TUNING_FILE` (`flagmega.fusion-tuning/v1`)
overrides > bundled `[fusion]` and `[[fusion_rules]]` in
`src/flagmega/compiler/targets/<vendor>/<arch>.toml` > hardware-agnostic analytical scoring
(`FusionPolicy.evaluate`, combining elided DRAM traffic and calibrated launch savings
minus register-pressure penalty, bounded by `max_region_ops`, `max_live_intermediates`,
and on-chip SRAM `max_sram_fraction`). Inspect active policies with `flagmega query fusion`.

```sh
flagmega lint --rule arch/layer-dag --rule arch/schedule-config-purity --rule taxonomy/transform-verb-prefix --json
flagmega query stage --json
flagmega query stage propose-distribution --json
flagmega query deps passes --json
```

The stage query reports input and output states, dialects, target extensions, and source
locations. Use those fields to test the boundary where the change takes effect.

## Drill down

- [Passes and stages](../atlas/subsystems/passes.md#module-inventory) for the stage and pass definitions.
- [Rewrite engines](../atlas/subsystems/engines.md#subpackage-dependencies) for rule and extractor dependencies.
- [Review Radar](../atlas/radar.md#highest-complexity-functions) to locate dense pass logic for review.

## Next

Read [Targets and codegen](03-targets-and-codegen.md) to see where the candidates come from
and how a selected implementation becomes source.
