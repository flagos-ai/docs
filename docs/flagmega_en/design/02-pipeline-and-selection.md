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

```sh
flagmega lint --rule arch/layer-dag --rule taxonomy/transform-verb-prefix --json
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
