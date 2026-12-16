# Pipeline

FlagMega is a sequence of **named stages**. Each stage reads a module at one stage state, transforms it, verifies it, and writes a new state. The stage's input and output states are part of its identity, so an edit cannot silently skip a boundary.

At the end of the pipeline the module is `bufferized_tir`: every tensor has a physical buffer, offsets, lifetimes and a call schedule. Codegen then turns that plan into source.

## Reading the stages

The main line of states, as a reading aid:

| Order | State | Meaning |
| --- | --- | --- |
| 1 | `imported` | Typed graph IR from the model importer |
| 2 | `shape_buckets_bound` | Declared shape buckets specialized |
| 3 | `vectorized` | Lane geometry chosen |
| 4 | `packed` | Weights/activations packed, including fused layouts |
| 5 | `boundary layouts`, `norm stats threaded` | Boundary layouts and normalized-stat threading |
| 6 | `distribution_candidates` | SBP/placement proposals offered |
| 7 | `distributed` | Distribution committed |
| 8 | `selected_tir` | TIR variant selected |
| 9 | `memory_placed_tir` → `allocated_tir` → `synchronized_tir` | Memory placement, allocation, synchronization |
| 10 | `bufferized_tir` | Physical buffers, offsets, lifetimes, call schedule |
| — | codegen | Triton or C++ source |

These are a reading aid, not the whole set. There are **46 registered stages** with intermediate states such as `call_invariants_hoisted`, `stats_combined`, `qkv_combine_lowered`, `frozen_constants`, `selected_microkernels` and `scheduled_tir`. The exhaustive table is maintained upstream in `docs/reference/stages.md`.

Boundaries that support stop-edit-resume in practice include the layout stage, `distribution_candidates`, and `selected_tir`.

## What a stage guarantees

A stage runs under a `PassManager`, then:

1. **Verifies the input** module structurally.
2. **Checks the boundary** — `Stage.accepts()` rejects a module that is not at the input state (or a declared compatible state).
3. **Runs the transform** with the selected target.
4. **Re-verifies the output** at the declared stage and dialect.
5. **Asks the target to verify** its invariants.
6. **Appends provenance** — the parent semantic hash and `flagmega.stage:<name>`.

If any step fails, you get a typed error with the stage attached. If `--require-adapter-free` is set, a stage with an adapter checkpoint also runs the G3 adapter inventory check.

This is why a resumed checkpoint is trustworthy: the boundary is checked, not inferred from a filename.

## Three ways to drive it

### One-shot

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

`compile` runs the pipeline groups in order and writes an artifact. This is the normal user path.

### Stop at a boundary

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm90 --stop-after propose-distribution \
  --output "$WORK_DIR/stopped"
```

`--stop-after` accepts a stage name (`propose-distribution`), a group name, or an output state (`distribution_candidates`). The command validates the name before running anything, so a misspelled boundary fails without freezing decisions you meant to edit.

A stopped compile still writes an artifact directory, but its status is `compiler_ir` rather than `executable`: you get `artifact.json`, `ir/final.py` and `ir/final.script`, with no generated kernels and no packed weights.

### One stage at a time

```sh
flagmega stage propose-distribution --input "$WORK_DIR/imported.py" \
  --target nvidia-sm90 --output "$WORK_DIR/distribution_candidates.py"

flagmega stage auto-distributed --input "$WORK_DIR/distribution_candidates.py" \
  --target nvidia-sm90 --output "$WORK_DIR/distributed.py"
```

`stage` runs exactly one stage. It is the tool for a surgical change: you see one transition, and you can `diff` its input and output.

## Continue, replay and resume

```sh
flagmega resume --input "$WORK_DIR/stopped/ir/final.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm90 --emit-executable \
  --output "$WORK_DIR/artifact"
```

`resume` loads a Python checkpoint and continues the pipeline from its current stage. It re-runs the remaining stages; it does not replay history. `replay` is an alias with the same behavior, kept for scripts that spell it that way.

If you stopped in the middle of a group, resume starts at the stage after the checkpoint's state. Any later decision that depended on a module you edited is recomputed, not reused. Provenance records the new parent hash, so an edited lineage is visible in the artifact.

`--stop-after` on `resume` lets you walk a pipeline in steps:

```sh
flagmega resume --input edited.py --stop-after lower-tir --output step1
flagmega resume --input step1/ir/final.py --stop-after bufferize --output step2
```

## Decisions versus edits

There are two ways to change what the compiler will do, and they are not interchangeable.

| Route | Use it for | Mechanism |
| --- | --- | --- |
| **Selection override** | Choosing among proposed candidates (distribution, kernel implementation) without rewriting the graph | `flagmega candidates` → `flagmega select` writes a plan → `flagmega stage <stage> --decisions plan.json` |
| **IR edit** | Changing the graph itself: adding, removing, reconnecting or retyping operations | Edit `ir/final.py`, `flagmega verify`, then `flagmega resume` |

`select` records a rationale and binds the choice to the candidate identity. It is auditable and survives a resume. An IR edit is more powerful and more expensive: it changes the semantic hash, so downstream proofs and decisions are invalidated and recomputed.

`--require-review` turns every selection point into a hard stop: the compile raises `ReviewRequired` (exit code 30) instead of choosing silently. This is how a CI gate or an agent workflow inserts a human review between proposal and commitment.

## Dumps and diagnostics

```sh
flagmega compile ... --work-dir "$WORK_DIR/dumps" --dump-flags all
```

Dump flags are comma-separated: `pass-ir`, `compile`, `rewrite`, `egraph-cost`, `evaluator`, `schedule`, `codegen`, `all`. `--emit-every-stage` is a compatibility alias that adds the compile dump flag. Dumps require `--work-dir`; the compiler refuses dump flags without one.

Dumps are diagnostics, not checkpoints. The checkpoint is the emitted Python IR; the dumps show what each pass saw.

## Artifact status

`write_artifact` decides the status from what it was asked to emit:

| Status | When | Contains |
| --- | --- | --- |
| `compiler_ir` | Compile stopped before `bufferized_tir`, or `--emit-executable` was not passed | Manifest and final IR, no kernels, no packed weights |
| `executable` | `bufferized_tir` plus `--emit-executable` plus a checkpoint for rdata | Manifest, final IR, generated source, packed weights |

The status is in `artifact.json`. Verification checks it; the runtime refuses to launch a `compiler_ir` artifact.

## Next

- [IR](ir.md) — what is inside a checkpoint and how to read it.
- [Targets](targets.md) — what the target owns at each stage.
- [CLI reference](../references/cli.md) — `stage`, `compile`, `resume`, `select` options.
