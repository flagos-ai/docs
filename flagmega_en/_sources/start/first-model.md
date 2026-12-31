# Your first model

**Goal:** compile a real checkpoint into a verified GPU executable artifact, run one decode
step, and read its logits and paged KV state.

Prerequisites: FlagTree + FlagMega installed ([Installation](installation.md)), a local
`safetensors` checkpoint (below: Llama 3.2 1B Instruct BF16 on an H800 / `nvidia-sm90`),
and a free GPU. For IR fundamentals without a GPU, start with [Quickstart](quickstart.md).
Other supported models and targets are in the
[examples](https://github.com/flagos-ai/FlagMega/blob/main/examples/README.md).

## 1. Compile an executable artifact

Pin the GPU explicitly (`HIP_VISIBLE_DEVICES` on AMD) and pass `--target` explicitly in
scripts (default is `nvidia-sm90`). `--bucket decode` compiles the single-token point of
the bounded dynamic decoder; `--emit-executable` emits compiled kernels alongside
`ir/final.py`, the manifest, and packed read-only weights:

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

To inspect or edit the imported IR before compiling, split the step and pass both `--input`
and `--checkpoint` (required whenever read-only weight buffers must be materialized):

```sh
flagmega import --model "$CHECKPOINT" --full-model --output "$WORK_DIR/imported.py"
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

Add `--rdata-cache-dir "$WORK_DIR/cache"` to reuse the packed weight image across repeated
builds. See [Stages](../reference/stages.md) for the full import → rewrite → select →
lower → emit pipeline.

## 2. Verify the artifact

Always verify before executing (and again after copying an artifact between machines):

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

Verification checks the manifest, final IR, and every recorded section digest. See
[Artifact format](../reference/artifact-format.md) for the directory layout.

## 3. Run one decode step

Write a single `int32` token id tensor and execute the artifact on GPU:

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

Pass `--steps N` for multi-step stateful execution: one input tensor is reused across steps,
or pass one input per step. Paged KV state is carried automatically between steps.

## 4. Inspect logits and KV state

```sh
python - "$WORK_DIR/output.pt" <<'PY'
import sys, torch

output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("next token:", output["next_token"].item())
print("logits shape:", tuple(output["logits"].shape))
print("keys:", sorted(output.keys()))
PY
```

`output.pt` contains `logits` (for numerical comparison against a reference model), the
host-readable greedy `next_token`, and the updated paged KV cache state after the step.

## Common errors

| Error | Likely cause | Fix |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | Unsupported family or wrong path | Check the supported table in README; point `--model` at the directory with `config.json`. |
| `Importer dispatch is ambiguous` | Multiple importer specs match | Report a bug; registry dispatch must be unique. |
| `Executable artifacts with readonly-data buffers require a checkpoint` | `--input` IR with `--emit-executable` missing weights | Pass `--checkpoint "$CHECKPOINT"`. |
| `Unknown FlagMega target` | Typo or unsupported target | Run `python -m flagmega --help` to list valid targets. |
| OOM during packing | Checkpoint + packed image exceed host RAM | Pass `--rdata-cache-dir`, free RAM, or compile a single layer first. |
| `artifact verify` fails after edits | Stale generated source | Regenerate the artifact; never hand-edit generated files. |

More in [Troubleshooting](../troubleshooting.md).

## Next

- [Edit and resume](../guides/edit-and-resume.md) — stop before a decision, override it, and resume.
- [Artifacts](../guides/artifacts.md) — artifact internals and Python runtime loading.
- [Serving](../guides/serving.md) — serve the artifact over HTTP or interactive chat.
