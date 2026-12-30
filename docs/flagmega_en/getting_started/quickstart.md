# Quickstart

Two paths, both short. The first proves the install with no GPU, no checkpoint and no weights. The second compiles and runs a real model.

## Part 1 — IR in five minutes

**You will get:** a small IR checkpoint built from Python, verified and inspected, plus a worked `diff` between two variants. **Time:** 5 minutes.

Prerequisite: [Installation](install.md). The package must be importable; `verify` and `inspect` do not need a GPU.

### 1. Build a module

The IR is ordinary Python. An `IRBuilder` records typed variables and calls; `emit_module` writes an editable checkpoint.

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

`silu.py` is not a JSON dump. It is a Python file that reconstructs the module when loaded: type definitions at the top, then builder calls, then the entry function. Open it in an editor and you will see `DIALECT`, `STAGE`, a parent semantic hash, and ordinary calls.

> Only load checkpoints you trust. Loading executes the file's Python builders.

### 2. Verify it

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

`verify --expect-stage imported --expect-dialect high_level` asserts the boundary you think you are at. This is how an agent catches "I edited the wrong file" before resuming.

### 3. Inspect it

```sh
flagmega inspect silu.py
flagmega inspect silu.py --json
```

`inspect` adds module metadata, constant recipes and selection points. The plain form is already pretty-printed JSON; `--json` gives the single-line machine form.

### 4. Compare two variants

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

The diff reports the changed node, the semantic hashes, and whether the modules are equal. It compares node data and constant recipes, not rendered text, so a formatting-only edit is not reported as a semantic change.

### 5. What the fields mean

| Field | Meaning |
| --- | --- |
| `stage` | The pipeline boundary the module is at. `imported` is the beginning; `bufferized_tir` is the end. |
| `dialect` | The IR family. `high_level` for graph IR, `tir` for tensor IR, `bufferized_tir` after allocation. |
| `semantic_hash` | A content hash of the module's semantics. Resume and provenance chain through it. |
| `nodes` | The number of operations in the module's functions. |
| `selection_points` | Decisions (distribution, kernel implementation) that can be inspected or overridden. |
| `constant_recipes` | How constant/weight preprocessing is described, without loading the weights. |

## Part 2 — Your first model

**You will get:** a compiled, verified artifact for a real checkpoint and one batch-one decode step on the GPU, including logits and the greedy next token. **Time:** 20–40 minutes, most of it the first compile.

This part uses Llama 3.2 1B Instruct BF16 on an H800. The same path works for the other supported families with the matching target; the upstream `examples/` give the concrete commands.

### Before you start

- FlagTree for your backend and FlagMega installed — [Installation](install.md).
- A local checkpoint: for this page a Llama 3.2 1B Instruct BF16 `safetensors` directory containing `config.json` and the weights.
- A free GPU. Set `CUDA_VISIBLE_DEVICES` (or `HIP_VISIBLE_DEVICES` on AMD) explicitly.

### 1. Import and inspect

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega import --model "$CHECKPOINT" --full-model --mode decode-1 \
    --output "$WORK_DIR/imported.py"

flagmega verify "$WORK_DIR/imported.py" --expect-stage imported
flagmega inspect "$WORK_DIR/imported.py" | head -40
```

`--mode decode-1` selects a single-token decode graph. `--mode prefill --num-tokens N` selects a static prompt length instead. The mode and token extent are properties of the saved IR; pass them at import, not at compile.

### 2. Compile

One command imports and compiles end to end:

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

Or compile the IR checkpoint you just inspected:

```sh
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

`--checkpoint` is required for an edited `--input` IR that has read-only weight buffers: the compiler needs the source weights to materialize the packed image. `--emit-executable` asks for generated kernels; without it you get a compiler-IR artifact. Repeated builds can reuse the packed image with `--rdata-cache-dir`.

### 3. Verify the artifact

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

Verification loads the manifest and the final IR and checks that every recorded section is present and consistent. Do this before running, and again after moving an artifact between machines.

### 4. Run one decode step

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys
import torch

torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

`--steps` runs multiple steps with a stateful artifact. With one input and `--steps 3`, the same tensor is reused for each step; with three inputs, each tensor is one step. The paged KV state is carried between steps.

### 5. Read the result

```sh
python - "$WORK_DIR/output.pt" <<'PY'
import sys
import torch

output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("next token:", output["next_token"].item())
print("logits shape:", tuple(output["logits"].shape))
PY
```

The saved output contains logits, the greedy next token and the paged KV cache after the step. The next token is a host-readable scalar; the logits let you compare against a reference implementation instead of trusting token ids alone.

### When it fails

| Error | Likely cause | Fix |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | Unsupported family, or `config.json` is elsewhere | Point `--model` at the directory containing `config.json`. |
| `Importer dispatch is ambiguous` | Two importer specs match the config | Report it; the registry requires a unique match. |
| `Executable artifacts with readonly-data buffers require a checkpoint` | Compiled edited IR with `--emit-executable` but no `--checkpoint` | Add `--checkpoint`. |
| `Unknown FlagMega target` | Typo or a target not in this build | `python -m flagmega --help` lists the accepted targets. |
| Out of memory during packing | Weight image plus source checkpoint exceed RAM | Use `--rdata-cache-dir`, close other jobs, or compile a layer first. |
| `artifact verify` fails after changing codegen | Stale generated source | Regenerate the artifact; do not hand-edit generated source. |

## Next

- [Pipeline](../user_guide/pipeline.md) — stop before a decision, change it, continue.
- [IR](../user_guide/ir.md) — the full model: dialects, builders, text dumps, hashes.
- [CLI reference](../references/cli.md) — every command and option.
