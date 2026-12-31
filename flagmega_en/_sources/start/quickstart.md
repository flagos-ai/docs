# Quickstart: IR in five minutes

**Goal:** build a Python IR checkpoint, verify and inspect it, edit it into a second variant,
and run a semantic `diff`. **No GPU, no model checkpoint, no weights.**

Prerequisite: FlagMega installed ([Installation](installation.md)).

## 1. Build an IR checkpoint

FlagMega IR is ordinary Python: `IRBuilder` records typed variables and op calls, and
`emit_module` writes a self-contained checkpoint file.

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

Open `silu.py` to see `DIALECT`, `STAGE`, the semantic hash, and standard builder calls.

> Only load checkpoints you trust. Loading executes the file's Python builders.

## 2. Verify and inspect

Check schema, SSA form, and stage/dialect boundary, then inspect metadata and recipes:

```sh
flagmega verify silu.py --expect-stage imported --expect-dialect high_level
flagmega inspect silu.py --json
```

`verify` confirms the module is valid and asserts the exact boundary you expect before any
downstream resume, returning a structured summary:

```json
{
  "schema": "flagmega.cli/v1",
  "ok": true,
  "command": "verify",
  "module": {"stage": "imported", "dialect": "high_level", "entry": "main", "nodes": 2, "functions": 1, "selections": 0}
}
```

`inspect` adds module metadata, `constant_recipes`, and `selection_points` (none in this
two-node graph). Drop `--json` for pretty-printed output.

## 3. Edit, diff, and re-verify

Create a second variant by replacing `math.silu` with `math.sigmoid`, diff the two
checkpoints, and verify the edited module:

```sh
sed 's/math\.silu/math.sigmoid/g' silu.py > sigmoid.py
flagmega diff silu.py sigmoid.py
flagmega verify sigmoid.py --expect-stage imported --expect-dialect high_level
```

`flagmega diff` compares node semantics and constant recipes rather than raw text, so
formatting-only edits report no semantic change.

## Key IR fields

| Field | Meaning |
| --- | --- |
| `stage` | Pipeline boundary (`imported` at entry through `bufferized_tir` at codegen). |
| `dialect` | IR family: `high_level` (graph), `tir` (tensor IR), or `bufferized_tir`. |
| `semantic_hash` | Content hash of module semantics used for resume and provenance. |
| `nodes` | Total operations across the module's functions. |
| `selection_points` | Decisions (distribution, kernel choice) inspectable or overridable via `select`. |
| `constant_recipes` | Weight/constant preprocessing recipes without materializing raw weights. |

## Next

- [Your first model](first-model.md) — import, compile, verify, and run a real checkpoint on GPU.
- [IR and dialects](../design/01-ir-and-dialects.md) — full IR model, builders, and hashes.
- [Edit and resume](../guides/edit-and-resume.md) — stop a real compile at a boundary and edit it.
