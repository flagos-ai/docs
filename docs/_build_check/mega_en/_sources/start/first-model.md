# Your first model

**You will get:** a compiled, verified artifact for a real checkpoint and one batch-one decode
step on the GPU, including logits and the greedy next token. **Time:** 20–40 minutes, most of
it the first compile.

This page uses Llama 3.2 1B Instruct BF16 on an H800. The same path works for the other
supported families with the matching target; the [examples](https://github.com/flagos-ai/FlagMega/blob/main/examples/README.md) give the
concrete commands.

## Before you start

- FlagTree for your backend and FlagMega installed — [Installation](installation.md).
- A local checkpoint. For this page: a Llama 3.2 1B Instruct BF16 `safetensors` directory
  containing `config.json` and the weights. Obtain it from the publisher under its terms.
- A free GPU. Set `CUDA_VISIBLE_DEVICES` (or `HIP_VISIBLE_DEVICES` on AMD) explicitly.

The CLI defaults to `--target nvidia-sm90`; pass the target every time in scripts.

## 1. Import and inspect

Import the whole decoder, not just layer 0:

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega import --model "$CHECKPOINT" --full-model \
    --output "$WORK_DIR/imported.py"

flagmega verify "$WORK_DIR/imported.py" --expect-stage imported
flagmega inspect "$WORK_DIR/imported.py" | head -40
```

The importer emits a bounded dynamic decoder. Use `--bucket decode` to compile its
single-token point for this walkthrough.

`inspect` shows the stage, dialect, node count, metadata, constant recipes, and selection
points. At this boundary there are no distribution or kernel selections yet — those appear
after the pipeline proposes them.

## 2. Compile

One command imports and compiles end to end:

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

Or compile the IR checkpoint you just inspected:

```sh
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

`--checkpoint` is required for an edited `--input` IR that has read-only weight buffers:
the compiler needs the source weights to materialize the packed image. `--emit-executable`
asks for generated kernels; without it you get a compiler-IR artifact.

The first compile is slower because FlagTree compiles kernels once. Repeated builds can
reuse the packed image with `--rdata-cache-dir "$WORK_DIR/cache"`.

### What the compile did

| Phase | What happened |
| --- | --- |
| Import | `config.json` dispatched to the Llama importer; the graph became typed Python IR. |
| Rewrite | Gated/attention decomposition, norm/stat fusion, packing, and constant handling. |
| Select | Distribution and kernel implementations were proposed and chosen for `nvidia-sm90`. |
| Lower | The selected graph became TIR, then a buffer plan and call schedule. |
| Emit | Generated kernels, `ir/final.py`, the manifest, and packed read-only weights. |

The exact stage list and their input/output states are in the
[stages reference](../reference/stages.md).

## 3. Verify the artifact

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

Verification loads the manifest and the final IR and checks that every recorded section is
present and consistent. Do this before running, and do it again after moving an artifact
between machines. The layout is described in [Artifact format](../reference/artifact-format.md).

## 4. Run one decode step

Create a single token id as an `int32` tensor, then run the artifact:

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys
import torch

torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

`--steps` runs multiple steps with a stateful artifact. With one input and `--steps 3`, the
same tensor is reused for each step; with three inputs, each tensor is one step. The paged
KV state is carried between steps.

## 5. Read the result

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

The saved output contains logits, the greedy next token, and the paged KV cache after the
step. The next token is a host-readable scalar; the logits let you compare against a
reference implementation instead of trusting token ids alone.

## When it fails

| Error | Likely cause | Fix |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | Unsupported family, or `config.json` is elsewhere | Check the supported table in the root README; point `--model` at the directory containing `config.json`. |
| `Importer dispatch is ambiguous` | Two importer specs match the config | Report it; the registry requires a unique match. |
| `Executable artifacts with readonly-data buffers require a checkpoint` | Compiled edited IR with `--emit-executable` but no `--checkpoint` | Add `--checkpoint`. |
| `Unknown FlagMega target` | Typo or a target not in this build | `python -m flagmega --help` lists the accepted targets. |
| Out of memory during packing | Weight image plus source checkpoint exceed RAM | Use `--rdata-cache-dir`, close other jobs, or compile a layer first. |
| `artifact verify` fails after changing codegen | Stale generated source | Regenerate the artifact; do not hand-edit generated source. |

More in [Troubleshooting](../troubleshooting.md).

## Next

- [Edit and resume](../guides/edit-and-resume.md) — stop before a decision, change it, continue.
- [Artifacts](../guides/artifacts.md) — what is inside the directory and how to run it programmatically.
- [Serving](../guides/serving.md) — turn the artifact into a chat session with metrics.
