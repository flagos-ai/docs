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
| `artifact compact-sources` | Export a serve-ready artifact with unreferenced raw checkpoint bytes stripped from `assets/sources/`. |
| `artifact precompile-cubins` | Precompile and bundle Triton kernel binaries (`.cubin`/`.hsaco`) into `assets/cubins/` for zero-JIT startup. |
| `artifact export-serve` | Export a minimal serve-only binary artifact (`flagmega.serve-artifact/v1`). |
| `artifact publish` | Compact a serve-only artifact and publish it to Hugging Face in branch-per-variant layout. |
| `artifact refresh-codegen` | Rebuild Triton code against verified readonly assets. |
| `artifact run` | Run an executable artifact on a device; optionally dump TTGIR. |
| `analyze` | Analyze every kernel of an artifact; collect pinned TTGIR evidence, cubin disassembly, and source-level diffs between builds. |
| `lint` | Check the source architecture, taxonomy, and style. |
| `query` | Look up source definitions, dependencies, placement, and change recipes. |
| `opt` | Drive an optimization run (task contract, loops, jobs, gates, figures). |
| `serve` | Pull hardware-matched artifacts from model hubs and serve an Ollama-compatible HTTP API. |

## Shared compiler options

Accepted by `stage`, `compile`, `resume`, and `replay`:

| Option | Meaning |
| --- | --- |
| `--target NAME` | Target; default `nvidia-sm90`. Choices include `ascend-910` for Ascend 910B and 910C. |
| `--topology {auto,nvidia-h20-sxm,nvidia-h800-sxm,nvidia-rtx4090,nvidia-rtx5060ti,nvidia-rtx5090}` | Select an NVIDIA device topology profile. `auto` probes the first visible CUDA device. |
| `--placement SPEC` | Explicit physical placement, e.g. `cyx=4x8x16/cbb`; target must support it. |
| `--work-dir DIR` | Dump/diagnostic directory; required when dump flags are set. |
| `--bufferize-opt-level {fast,optimized}` | Allocation policy; must be set before bufferize. |
| `--dump-flags FLAGS` | Comma-separated `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`. |
| `--emit-every-stage` | Compatibility alias that adds the compile dump flag. |
| `--require-review` | Stop at a selection point with exit 30. |
| `--shape-bucket-segment N` | Specialize a declared shape bucket at segment N. Also accepts a symbolic `packed` checkpoint on resume. |
| `--require-adapter-free` | Require zero runtime representation adapters after packing/distribution. |
| `--json` | Single-line JSON output. |

## Codegen options

| Option | Meaning |
| --- | --- |
| `--codegen-backend {triton,cpp}` | Backend for passes and executable source. Defaults to `triton` on `compile`/`resume`/`replay`; ESP32-P4 defaults to `cpp`. On `stage`, omitting the flag leaves it unset and preserves target defaults. |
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

## Artifact subcommands

### `artifact compact-sources`

```sh
flagmega artifact compact-sources PATH [--output DIR] [--json]
```

Exports a serve-ready artifact with unreferenced raw checkpoint bytes stripped from `assets/sources/`. The resulting directory keeps runtime-required files while removing source tensors that are already baked into `assets/rdata.bin`.

### `artifact precompile-cubins`

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

Compiles every kernel specialization across all buckets on `--device` and packs the resulting `.cubin` binaries, metadata JSON, and direct CUDA Driver launch ABI into a 2-file verified bundle (`PATH/assets/cubins/kernels.bin` and `manifest.json`). Serving machines execute these cubins directly through `libcuda.so.1` without installing Triton or running cold JIT compilation.

### `artifact export-serve`

```sh
flagmega artifact export-serve PATH --output DIR [--precompile-cubins] [--device cuda:0] [--fast-load] [--json]
```

Exports a minimal serve-only binary artifact (`flagmega.serve-artifact/v1`) containing only runtime-required files: a compact `artifact.json`, a single flat dense `assets/rdata.bin` (with all `assets/sources/` tensors baked in), packed expert banks and host staging tables, and the 2-file `assets/cubins/` bundle. All compilation-only files (`programs/*.py`, `buckets/*/ir/final.py`, `final.script`, `*_abi.json`, `assets/sources/`) are stripped and every remaining binary file is SHA-256 verified.

### `artifact publish`

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE \
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO] \
  [--min-vram-gb GB] [--flagtree-ref SHA] [--private | --no-private] \
  [--endpoint URL] [--token TOKEN | --token-file FILE] [--staging-dir DIR] \
  [--workers N] [--device cuda:0] [--dry-run] [--json]
```

Exports a precompiled minimal serve-only binary artifact (`flagmega.serve-artifact/v1`, precompiling cubins on `--device` if not already present), verifies every file's SHA-256, pushes only the minimal binary files to the variant branch (`<hardware>-<quantization>` by default) in branch-per-variant layout, and updates `flagmega-hub.json` and `README.md` on `main`. Defaults to `--private`.

### `artifact refresh-codegen`

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

Re-renders an executable Triton artifact using its existing verified readonly assets. A multi-bucket artifact reuses its existing bucket IR and shared readonly assets. For a single-bucket v2 artifact, a replacement `bufferized_tir` checkpoint can change transient allocations and launch boundaries while preserving readonly recipes, host staging, and checkpoint identity. The target must match the existing artifact.

## `flagmega serve`

```sh
flagmega serve [MODEL] [--name ALIAS] [--checkpoint DIR] \
  [--host ADDR] [--port PORT] \
  [--hardware SKU | auto] [--device DEV | auto] \
  [--hub auto|huggingface|modelscope|local] [--revision REV] [--token TOKEN] \
  [--models-dir DIR] [-c CTX] [--cuda-graph | --no-cuda-graph] \
  [--fast-load] [--warmups N] [--keep-alive DURATION] [--max-loaded-models N] \
  [--preload | --no-preload] [--auto-pull] \
  [--pull-only | --list-models | --remove-model NAME | --show-hardware] [--json]
```

Starts an Ollama-compatible HTTP server (default `127.0.0.1:11434`) backed by verified FlagMega executable artifacts. When `MODEL` is a Hugging Face repository (`owner/repo`, `owner/repo:dtype`, `hf://owner/repo`, `https://huggingface.co/owner/repo`) or ModelScope repository (`ms://owner/repo`, `https://modelscope.cn/models/owner/repo`), `flagmega serve` reads `flagmega-hub.json` (`flagmega.hub-index/v1`) from the index branch, detects the exact accelerator card model (or uses explicit `--hardware`, such as `nvidia-rtx5060ti`, `nvidia-h800-sxm`, or `amd-r9700`), downloads only the matching variant branch (whose root contains `artifact.json`) and tokenizer files, verifies the artifact sections and manifest, and caches it under `--models-dir` (default `~/.cache/flagmega/models`). Bare architecture names such as `nvidia-sm120` are rejected because FlagMega artifacts are specialized per card model.

Supported HTTP endpoints include Ollama's `/`, `/api/version`, `/api/tags`, `/api/ps`, `/api/show`, `/api/pull`, `/api/delete`, `/api/generate`, and `/api/chat`, plus `/api/hardware` and OpenAI-compatible `/v1/models`, `/v1/chat/completions`, and `/v1/completions`. See [Serving](../user_guide/serving.md) for Hub repository layout and client integration details.

Relevant environment variables:

| Variable | Default | Meaning |
| --- | --- | --- |
| `FLAGMEGA_SERVE_HOST` | `127.0.0.1` | Default bind host (or `host:port`) for `flagmega serve`; also falls back to `OLLAMA_HOST`. |
| `FLAGMEGA_SERVE_PORT` | `11434` | Default bind port for `flagmega serve`. |
| `FLAGMEGA_HUB` | `huggingface` | Default model hub (`huggingface` or `modelscope`) for short `owner/repo` references. |
| `FLAGMEGA_MODELS_DIR` | `~/.cache/flagmega/models` | Local model cache directory. |

## Next

- [Pipeline](../user_guide/pipeline.md) — the stage order and boundaries.
- [Agent guide](../user_guide/agent.md) — how an agent drives the CLI.
- [Targets](../user_guide/targets.md) — what `--target` selects.
- [Serving](../user_guide/serving.md) — Ollama-compatible HTTP serving and interactive chat.
