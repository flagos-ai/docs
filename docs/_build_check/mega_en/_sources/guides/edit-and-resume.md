# Edit and resume

This is the workflow FlagMega exists for: stop the compiler at a boundary, change what you
disagree with, verify the change, and continue. The compiler does not ask you to reimplement
a pass or patch generated source.

**You will get:** a selection override and a hand-edited checkpoint, both resumed to a
verified artifact. **Time:** 20 minutes.

## The loop

```text
import → compile to a boundary → read → change → verify → resume → verify artifact → measure
            ↑                         │
            └──── diff / candidates ──┘
```

Every arrow is a file and a command. There is no hidden session state.

## Route A — override a selection

Use this when the compiler has proposed a distribution or kernel implementation and you want
a different candidate. Do not rewrite the graph.

### 1. Stop before the commit

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution \
  --output "$WORK_DIR/candidates"
```

`--stop-after` accepts the stage name (`propose-distribution`), a group name, or the output
state (`distribution_candidates`). The stop is validated before anything runs.

### 2. Read the candidates

```sh
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

Each entry has an `id`, `kind`, `owner`, `default`, `selected`, and `alternatives`. The
`alternatives` carry the candidate data that identifies them; use those identities, not
guessed names.

### 3. Write a plan

```sh
flagmega select "$WORK_DIR/candidates/ir/final.py" \
  --point <point-id> \
  --candidate <candidate-id> \
  --rationale "measured 4% lower decode latency on this card" \
  --output "$WORK_DIR/selection.json"
```

`select` writes a plan. It does not mutate the checkpoint. The rationale is recorded with
the choice; write the measurement, not "looks better".

### 4. Commit the decision

```sh
flagmega stage auto-distributed --input "$WORK_DIR/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK_DIR/selection.json" \
  --output "$WORK_DIR/distributed.py"
```

`--decisions` is available on `stage`, which is the command that runs exactly the consuming
stage. `compile` and `resume` do not take a plan; they continue from the IR they are given.

### 5. Continue and verify

```sh
flagmega resume --input "$WORK_DIR/distributed.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"

flagmega artifact verify "$WORK_DIR/artifact"
```

The artifact records the selection and its rationale. A later reader can see what was chosen
and why.

## Route B — edit the graph

Use this when the change is structural: replace an operation, add a call, change a fusion
body, or retype a value.

### 1. Make an editable copy

```sh
cp "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

Edit the Python checkpoint. Do **not** edit `generated_kernels.py`, `artifact.json`, or the
`.script` companion.

### 2. Change the builder call

Find the node with `flagmega inspect` or the text form, then change the builder call that
defines it. For example, a node id `y` whose call is:

```python
y = fm.call('math.silu', [x], TYPE_0004, id='y')
```

can become a different op with a compatible type:

```python
y = fm.call('math.sigmoid', [x], TYPE_0004, id='y')
```

A type change is not a one-line edit: every user of the value must agree with the new type.
The verifier will reject an inconsistent graph, which is the point.

### 3. Verify at the boundary you think you are at

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribution_candidates --expect-dialect high_level
```

`--expect-stage` and `--expect-dialect` catch editing the wrong checkpoint. A verification
failure names the node or schema problem; fix it before resuming.

### 4. Confirm the semantic diff

```sh
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

`diff` reports added, removed, and changed nodes and constant recipes, plus whether the
semantic hashes are equal. A formatting-only edit is not a semantic change. If you expected
one changed node and see five, stop and look.

### 5. Resume

```sh
flagmega resume --input "$WORK_DIR/edited.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"
```

Resume re-runs the stages after the checkpoint's state. Decisions that depended on the edited
graph are recomputed; proofs that no longer hold fail instead of being reused.

## What can be edited where

| Boundary | Editable | Not editable |
| --- | --- | --- |
| `imported` | Graph structure, op attributes, types | Distribution choices (none exist yet) |
| Before `freeze-constants` | Constant parameter expressions, weight preprocessing | Materialized TIR |
| `distribution_candidates` | Candidate attributes, selection plans | Buffer offsets (no plan yet) |
| `selected_tir_variants` | `launch.<node>` candidates and selection plans | The committed distribution |
| `selected_tir` | TIR-level attributes the lowerer accepts | The buffer plan |
| `bufferized_tir` | Nothing structural | Offsets, lifetimes, call bindings |

Two hard rules:

1. **Frozen or lowered TIR cannot be structurally edited.** Resume from an earlier checkpoint.
   In particular, stop at `lift-constant-parameters` to edit ordinary Python constant
   expressions before `FreezeConstantIslands` materializes them.
2. **A buffer plan is a closed contract.** Changing the bufferize optimization level after
   Bufferize is rejected; resume before `bufferize` to change it.

## Review gates

```sh
flagmega compile ... --require-review
```

At a selection point, this raises `ReviewRequired` (exit code 30) instead of choosing. In CI
or an agent loop, this is the point to hand the checkpoint to a human or a separate reviewer.
The process exits nonzero, so a pipeline cannot silently proceed.

## Checklist

- [ ] I stopped at the earliest boundary that exposes the decision.
- [ ] I verified the edited checkpoint at the expected stage and dialect.
- [ ] `diff` shows the change I intended and nothing else.
- [ ] I resumed with the same `--target` and `--checkpoint` as the original build.
- [ ] `artifact verify` passes.
- [ ] I ran the numerical check, not just the compile.
- [ ] I recorded any measurement with its method.

## Next

- [Artifacts](artifacts.md) — what the resumed compile produced.
- [CLI reference](../reference/cli.md) — exact flags for `stage`, `select`, `resume`.
- [Prompts](../agents/prompts.md) — the same loop written as an agent goal.
