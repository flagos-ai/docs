# CLI reference

`flagmega` is the compiler's public interface. `python -m flagmega` is equivalent. Every command prints a JSON envelope; `--json` selects the single-line machine form.

> Loading a checkpoint executes its Python builders. Only load trusted checkpoints.

## Output contract (`flagmega.cli/v1`)

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

On failure:

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "stage_error", "message": "...", "stage": "...", "node_id": null}}
```

| Stream | Success | Failure |
| --- | --- | --- |
| `--json` | One JSON object on stdout | One JSON object on stdout |
| default | Pretty JSON on stdout | `flagmega: <code>: <message>` on stderr |

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Success |
| 10 | Invalid IR or checkpoint (`IRSchemaError`, `IRVerificationError`, `CheckpointError`) |
| 20 | Unsupported selection (`UnsupportedSelectionError`) |
| 30 | Review required (`ReviewRequired`) |
| 40 | Codegen failure (`CodegenError`) |
| 50 | Artifact failure (`ArtifactError`) |
| 60 | Runtime contract violation (`RuntimeContractError`) |
| 1 | Other `FlagMegaError` or internal error |

## Command summary

| Command | Purpose |
| --- | --- |
| `verify` | Load and verify a Python IR checkpoint. |
| `inspect` | Show module summary, metadata, recipes, and selections. |
| `schedule` | Show the physical call schedule of bufferized IR. |
| `diff` | Compare two checkpoints semantically. |
| `candidates` | List selection points and alternatives. |
| `select` | Write a selection override plan. |
| `import` | Import a checkpoint into editable Python IR. |
| `stage` | Run exactly one named stage. |
| `compile` | Import or load, then compile end to end. |
| `resume` / `replay` | Continue from a Python checkpoint. |
| `artifact verify` | Verify an artifact directory. |
| `artifact run` | Run an executable artifact on a device; optionally dump TTGIR. |
| `analyze` | Analyze every kernel of an artifact; collect pinned TTGIR evidence. |
| `opt` | Drive an optimization run (task contract, loops, jobs, gates, figures). |

## Shared compiler options

Accepted by `stage`, `compile`, `resume`, and `replay`:

| Option | Meaning |
| --- | --- |
| `--target NAME` | Target; default `nvidia-sm90`. Choices are the registered targets. |
| `--topology {auto,nvidia-h20-sxm,nvidia-h800-sxm,nvidia-rtx4090,nvidia-rtx5060ti,nvidia-rtx5090}` | Select an NVIDIA device topology profile. `auto` probes the first visible CUDA device. |
| `--placement SPEC` | Explicit physical placement, e.g. `cyx=4x8x16/cbb`; target must support it. |
| `--work-dir DIR` | Dump/diagnostic directory; required when dump flags are set. |
| `--bufferize-opt-level {fast,optimized}` | Allocation policy; must be set before bufferize. |
| `--dump-flags FLAGS` | Comma-separated `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`. |
| `--require-review` | Stop at a selection point with exit 30. |
| `--shape-bucket-segment N` | Specialize a declared shape bucket at segment N. |
| `--require-adapter-free` | Require zero runtime representation adapters after packing/distribution. |
| `--json` | Single-line JSON output. |

## Codegen options

| Option | Meaning |
| --- | --- |
| `--codegen-backend {triton,cpp}` | Backend for passes and executable source. Defaults to `triton` on `compile`/`resume`/`replay`. On `stage`, omitting the flag leaves it unset and preserves target defaults. |
| `--cpp-operator-profile {...}` | Separate eager diagnostic timestamps (C++ executable only). |
| `--cpp-max-registers N` | Optional NVIDIA C++ register limit per thread, 1–255 (C++ executable only). |

## Common forms

```sh
# Verify an imported checkpoint
flagmega verify imported.py --expect-stage imported --json

# Stop before distribution commits
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK/candidates"

# Apply a selection and continue
flagmega stage auto-distributed --input "$WORK/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK/selection.json" --output "$WORK/distributed.py"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact"

# Run two steps, reusing one input tensor
flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

## `flagmega opt`

The optimization workflow keeps its event log (`state/events.jsonl`), repaired snapshot (`state/run.json`), frozen task contract (`task.frozen.yaml`), job directories (`jobs/`), and derived figures (`figures/`) in the run directory. Key subcommands: `init`, `brief`, `status`, `measure`, `start`, `loop`, `profile capture`, `kernel trace`, `kernel record`, `analyze`, `plan`, `gate`, `dispatch`, `wait`, `figures`, `artifact publish`, `finish`, `report`. JSON output uses the `flagmega.optimize.cli/v1` envelope.

## Next

- [Pipeline](../user_guide/pipeline.md) — the stage order and boundaries.
- [Agent guide](../user_guide/agent.md) — how an agent drives the CLI.
- [Targets](../user_guide/targets.md) — what `--target` selects.
