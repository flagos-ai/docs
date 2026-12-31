# Quickstart: IR in five minutes

**You will get:** a small IR checkpoint built from Python, verified and inspected, plus a
worked `diff` between two variants. **No GPU, no checkpoint, no weights.** **Time:** 5 minutes.

Prerequisite: [Installation](installation.md). The package must be importable; `verify` and
`inspect` do not need a GPU.

## 1. Build a module

The IR is ordinary Python. A `IRBuilder` records typed variables and calls; `emit_module`
writes an editable checkpoint.

```sh
python - <<'PY'
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
PY
```

`silu.py` is not a JSON dump. It is a Python file that reconstructs the module when loaded:
type definitions at the top, then builder calls, then the entry function. Open it in an
editor and you will see `DIALECT`, `STAGE`, a parent semantic hash, and ordinary calls.

> Only load checkpoints you trust. Loading executes the file's Python builders.

## 2. Verify it

```sh
flagmega verify silu.py
```

The command loads the module, checks its schema and SSA form, and prints a summary:

```json
{
  "schema": "flagmega.cli/v1",
  "ok": true,
  "command": "verify",
  "input_semantic_hash": "…",
  "module": {
    "stage": "imported",
    "dialect": "high_level",
    "entry": "main",
    "nodes": 2,
    "functions": 1,
    "selections": 0
  }
}
```

`verify --expect-stage imported --expect-dialect high_level` asserts the boundary you think
you are at. This is how an agent catches "I edited the wrong file" before resuming.

## 3. Inspect it

```sh
flagmega inspect silu.py
flagmega inspect silu.py --json
```

`inspect` adds module metadata, constant recipes, and selection points. The plain form is
already pretty-printed JSON; `--json` gives the single-line machine form. Selection points
are the decisions a later `select` command can override — none exist in this two-node module.

## 4. Compare two variants

Build the same module with `math.sigmoid` instead of `math.silu`, then diff the checkpoints:

```sh
python - <<'PY'
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.sigmoid", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "sigmoid.py")
PY

flagmega diff silu.py sigmoid.py
```

The diff reports the changed node, the semantic hashes, and whether the modules are equal.
It compares node data and constant recipes, not rendered text, so a formatting-only edit is
not reported as a semantic change.

## What the fields mean

| Field | Meaning |
| --- | --- |
| `stage` | The pipeline boundary the module is at. `imported` is the beginning; `bufferized_tir` is the end. |
| `dialect` | The IR family. `high_level` for graph IR, `tir` for tensor IR, `bufferized_tir` after allocation. |
| `semantic_hash` | A content hash of the module's semantics. Resume and provenance chain through it. |
| `nodes` | The number of operations in the module's functions. |
| `selection_points` | Decisions (distribution, kernel implementation) that can be inspected or overridden. |
| `constant_recipes` | How constant/weight preprocessing is described, without loading the weights. |

## 5. Continue

You now have the unit of work the rest of the compiler moves around. The next step is a real
checkpoint:

- [First model](first-model.md) — import, compile, verify, and run.
- [IR](../design/01-ir-and-dialects.md) — the full model: dialects, builders, text dumps, and hashes.
- [Edit and resume](../guides/edit-and-resume.md) — stop a compile at a boundary and change it.
