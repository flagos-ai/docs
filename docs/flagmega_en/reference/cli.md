# CLI reference

`flagmega` is the compiler's public interface (`python -m flagmega` is equivalent). Use `--json` for the single-line machine-readable envelope.

> Loading a checkpoint executes its Python builders. Only load trusted checkpoints.

## Output contract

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
| default | Pretty JSON or command-specific text on stdout | Error message on stderr |

Exit codes are part of the contract:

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

## Commands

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
| `resume` | Continue from a Python checkpoint. |
| `replay` | Alias of `resume` with the same behavior. |
| `artifact verify` | Verify an artifact directory. |
| `artifact compact-sources` | Export a serve-ready artifact with unreferenced raw checkpoint bytes stripped from `assets/sources/`. |
| `artifact build-hexagon` | Compile a GGUF model recipe into one linked Hexagon program library and per-part `ggml-flagos` manifests. |
| `artifact export-serve` | Export a minimal serve-only binary artifact (`flagmega.serve-artifact/v1` or `flagmega.hexagon-ggml-serve/v1`). |
| `artifact precompile-cubins` | Precompile and bundle Triton kernel binaries (`.cubin`/`.hsaco`) into `assets/cubins/` for zero-JIT startup. |
| `artifact publish` | Compact a serve-only artifact and publish it to Hugging Face in branch-per-variant layout. |
| `artifact refresh-codegen` | Rebuild Triton code against verified readonly assets. |
| `artifact run` | Run an executable artifact on a device; optionally dump TTGIR. |
| `analyze` | Analyze every kernel of an artifact; collect pinned TTGIR evidence. |
| `lint` | Check source architecture, taxonomy, style, and debt budgets. |
| `query` | Look up source definitions, dependencies, placement, and change recipes. |
| `opt` | Drive an optimization run (task contract, loops, jobs, gates, figures). |
| `serve` | Pull hardware-matched artifacts from model hubs and serve an Ollama-compatible HTTP API. |

## Shared compiler options

Accepted by `stage`, `compile`, `resume`, and `replay`:

| Option | Meaning |
| --- | --- |
| `--target NAME` | Target; default `nvidia-sm90` (includes `ascend-910` for Ascend 910B/910C). |
| `--topology PROFILE` | Device topology preset (`auto` probes first visible NPU/CUDA device; NVIDIA requires exact CC match). Updates default cooperative placement unless `--placement` is set. See [Targets](../vendors/index.md#device-topology). |
| `--placement SPEC` | Explicit physical placement, e.g. `cyx=4x8x16/cbb`; target must support it. |
| `--work-dir DIR` | Dump/diagnostic directory; required when dump flags are set. |
| `--bufferize-opt-level {fast,optimized}` | Allocation policy; must be set before bufferize. |
| `--dump-flags FLAGS` | Comma-separated `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`. |
| `--emit-every-stage` | Compatibility alias that adds the `compile` dump flag. |
| `--require-review` | Stop at a selection point with exit 30. |
| `--shape-bucket-segment N` | Specialize a declared shape bucket at segment N (also accepts symbolic `packed` on resume). |
| `--require-adapter-free` | Require zero runtime representation adapters after packing/distribution. |
| `--json` | Single-line JSON output. |

Codegen options:

| Option | Meaning |
| --- | --- |
| `--codegen-backend {triton,cpp}` | Selects backend-specific passes, proposals, and executable emission. On `compile`/`resume`/`replay`, ESP32-P4, `cpu-aarch64`, and Hexagon (`hexagon-v73`, `hexagon-v81`) default to `cpp`; other built-ins default to `triton`. On `stage`, omitting leaves `codegen_backend` unset (`None`) and preserves target stage defaults. |
| `--cpp-operator-profile {...}` | Eager diagnostic timestamps (ineligible for ordinary timing) on supported GPU C++ targets (`compile`/`resume`/`replay`). |
| `--cpp-max-registers N` | Optional NVIDIA C++ register limit per thread (1–255) on `compile`/`resume`/`replay`. |

CPU execution options (`compile` only, `cpu-aarch64` target):

| Option | Meaning |
| --- | --- |
| `--execution-policy {emulated-grid/v1,cpu-worker/v1}` | `cpu-worker/v1` (default) runs an OpenMP worker team; `emulated-grid/v1` keeps the emulated CTA test oracle. |
| `--worker-count N` | `cpu-worker/v1` team size (1–1024; default: host core count). Requires `cpu-worker/v1`. |
| `--weight-quantization {bf16,int8}` | Weight storage (`bf16` default; `int8` is weight-only symmetric per-row int8, requiring `cpu-worker/v1` and `cpp`). |

## verify

```sh
flagmega verify INPUT [--expect-stage STAGE] [--expect-dialect DIALECT] [--json]
```

Loads and verifies the checkpoint, reporting stage, dialect, semantic hash, entry, node/function counts, constant phase, recipes, and selection counts. `--expect-stage` and `--expect-dialect` reject mismatched boundaries.

## inspect

```sh
flagmega inspect INPUT [--json]
```

Extends `verify` with module metadata, constant recipes, and full selection points (id, kind, owner, default, selected, alternatives).

## diff

```sh
flagmega diff LHS RHS [--json]
```

Compares two checkpoints semantically (not textually), reporting `equal`, added/removed/changed nodes and constant recipes, and both semantic hashes.

## candidates

```sh
flagmega candidates INPUT [--json]
```

Lists each selection point with its alternatives and a suggested `select` command.

## select

```sh
flagmega select INPUT --point POINT --candidate CANDIDATE --output PLAN.json \
  [--rationale TEXT] [--json]
```

Writes a selection override plan bound to the candidate identity without mutating IR; consume with `stage --decisions`.

## import

```sh
flagmega import --model PATH [--revision REV] [--numerical-profile NAME]
  [--layer N | --full-model] [--entry NAME] [--bucket ID]
  [--buckets RANGES | --no-shape-bucket] [--max-batched-tokens N] [--max-num-seqs N]
  [--fixed-tokens N] [--context-tokens N] [--qsa-query-block N]
  [--in-place-gguf] --output FILE.py [--json]
```

| Option | Default | Notes |
| --- | --- | --- |
| `--layer N` / `--full-model` | `--layer 0` | Single layer vs complete decoder (mutually exclusive). |
| `--buckets RANGES` / `--no-shape-bucket` | Model preset | Inclusive ranges (e.g. `1,2-16`) or ShapeBucket/v2 JSON; or keep full dynamic interval. |
| `--max-batched-tokens N` | 2048 (text) | Bound total tokens per call (defaults to `--buckets` upper bound when provided). |
| `--max-num-seqs N` | 64 (text) | Bound active sequences and selected logits rows. |
| `--fixed-tokens N` | unset | Static tokens/call for decode, verify, or fixed-chunk prefill (`qwen4_moe`; must fit KV cache). |
| `--context-tokens N` | Model default | KV cache token capacity (`qwen4_moe`; positive multiple of KV block size 256). |
| `--qsa-query-block N` | 1 (exact) | Opt-in QSA query block size on prefill chunks (`qwen4_moe`; must divide `--fixed-tokens`). |
| `--entry NAME` / `--bucket ID` | Model/decl default | Select named entry or single bucket (by id or 0-based index). |
| `--numerical-profile` | `nncase` | Import contract recorded in metadata. |
| `--in-place-gguf` | off | Open GGUF via `InPlaceGGUFCheckpoint`, referencing raw quantized bytes on disk. |

Writes `FILE.py` and its readable companion. See [Importing models](../guides/import.md).

## stage

```sh
flagmega stage STAGE --input PATH --output PATH \
  [--decisions PLAN.json] [--codegen-backend {triton,cpp}] [compiler options]
```

Runs one registered stage and writes a verified checkpoint at its output state; `--decisions` applies a selection plan at the consuming stage. Omitting `--codegen-backend` keeps target stage defaults (e.g., DSA attention on `nvidia-sm90`, skipped with `--codegen-backend cpp`). For `emit-code`, pass a synchronized checkpoint, output directory, and `--checkpoint PATH` if readonly weights must be packed; for `package`, pass the emitted artifact directory (reusing it as output verifies in place).

## compile

```sh
flagmega compile (--model PATH | --input FILE.py) --output DIR \
  [--full-model | --layer N] [--entry NAME] [--bucket ID]
  [--buckets RANGES | --no-shape-bucket] [--max-batched-tokens N] [--max-num-seqs N]
  [--fixed-tokens N] [--context-tokens N] [--qsa-query-block N]
  [--numerical-profile NAME] [--revision REV] [--in-place-gguf]
  [--checkpoint PATH] [--stop-after BOUNDARY] [--emit-executable]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [--execution-policy POLICY] [--worker-count N] [--weight-quantization MODE]
  [codegen options] [compiler options]
```

| Option | Notes |
| --- | --- |
| `--model PATH` / `--input FILE.py` | Import and compile in one step, or compile an existing checkpoint. |
| `--checkpoint PATH` | Required with `--input --emit-executable` when the plan has readonly data. |
| `--stop-after BOUNDARY` | Macro-stage name or checkpoint state (validated before running). |
| `--emit-executable` | Emit runnable kernels (multiple enabled buckets emit `flagmega.artifact/v3`; otherwise `compiler_ir`). |
| `--dump-stages all\|none\|STAGE,...` | Control stage-boundary IR capture in an `opt` job. |
| `--revision REV` / `--in-place-gguf` | Importer revision; in-place GGUF loading for `--model` or `--checkpoint`. |
| `--numerical-profile` | With `--input`, must match saved IR. |
| `--entry NAME` / `--bucket ID` | Select named entry or refine one bucket (also on `stage`, `resume`, `replay`). |
| `--execution-policy`, `--worker-count`, `--weight-quantization` | `cpu-aarch64` options; see [Shared compiler options](#shared-compiler-options). |

Set `--fixed-tokens`, `--context-tokens`, and `--qsa-query-block` during `import` or `compile --model`; `compile --input` reads them from saved IR.

## resume / replay

```sh
flagmega resume --input FILE.py --output DIR \
  [--stop-after BOUNDARY] [--checkpoint PATH] [--in-place-gguf] [--emit-executable | --emit-source]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [codegen options] [compiler options]
```

Runs the remaining stages from a checkpoint (`replay` is an alias). `--emit-source` embeds hashed generated Triton source into a bufferized `compiler_ir` artifact without requiring `--checkpoint`. Pass `--in-place-gguf` when `--checkpoint` should open via `InPlaceGGUFCheckpoint`.

## artifact verify

```sh
flagmega artifact verify PATH [--json]
```

Verifies manifest, final IR, schema version, and all recorded sections without re-running codegen. For CIX P1 bundles (`arm-ggml.json`), set `FLAGMEGA_ARM_MANIFEST_SHA256` and `FLAGMEGA_ARM_GGUF` to verify the C++ serve descriptor, program libraries, shared image, provider templates, and external GGUF. See [Artifacts guide](../guides/artifacts.md).

## artifact precompile-cubins

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

Precompiles all kernel specializations across buckets on `--device` into a verified 2-file direct-CUDA-Driver bundle (`PATH/assets/cubins/kernels.bin` and `manifest.json`) for zero-JIT startup without Triton.

## artifact export-serve

```sh
flagmega artifact export-serve PATH --output DIR [--prefill-artifact DIR ...] \
  [--precompile-cubins] [--device cuda:0] [--fast-load] \
  [--dflash2-checkpoint DIR] [--dflash2-vocab FILE] \
  [--hardware SKU] [--quantization DTYPE] [--gguf FILE] [--gguf-sha256 HEX] \
  [--model-family NAME] [--parameter-size SIZE] [--hardlink-gguf | --no-hardlink-gguf] [--json]
```

Exports a minimal SHA-256-verified serve-only binary artifact (stripping compilation-only files):

- **Compiled FlagMega artifact (`artifact.json`)** → `flagmega.serve-artifact/v1` with flat `assets/rdata.bin`, packed expert banks / host staging tables, and `assets/cubins/` (Triton) or shared libraries (C++). Host-staged C++ builds accept repeated `--prefill-artifact DIR` (or extend an existing C++ bundle); SM120 Triton speculative-verify builds accept `--dflash2-checkpoint` and `--dflash2-vocab`. See [Artifacts guide](../guides/artifacts.md).
- **Hexagon `ggml-flagos` bundle (`release.json`)** → `flagmega.hexagon-ggml-serve/v1`, validating KV context, `kv_layout=llama`, target, `block_count`, `--quantization`, launcher/DSP/per-part assets, and `--gguf`, then swapping `--output` atomically. See [Hexagon guide](../guides/hexagon.md).

## artifact build-hexagon

```sh
flagmega artifact build-hexagon --model RECIPE.json --target TARGET --gguf MODEL.gguf \
  --out DIR [--context N] [--force] [--keep-weights] [--json]
```

Compiles a JSON GGUF decoder recipe (`flagmega.hosting.hexagon_build`) into one linked Hexagon library (`DIR/<library>`), per-part `ggml-flagos` manifests (`DIR/decode-s*/assets/ggml/`), and `DIR/parts.txt`, verifying parts and `build_inputs.json` before caching or pruning temporary `rdata.bin` (`--keep-weights` retains them). See [Hexagon guide](../guides/hexagon.md).

## artifact publish

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO]
  [--prefill-artifact DIR ...] [--min-vram-gb GB] [--flagtree-ref SHA]
  [--private | --no-private] [--endpoint URL] [--token TOKEN | --token-file FILE]
  [--staging-dir DIR] [--workers N] [--device cuda:0] [--dry-run] [--json]
```

Exports (if compiled), precompiles Triton cubins on `--device` when needed, SHA-256 verifies all runtime files, uploads to the variant branch (`<hardware>-<quantization>` by default, `--private` default), and updates `flagmega-hub.json` and `README.md` on `main`. Supports `--prefill-artifact DIR` for C++ bundles and `flagmega.hexagon-ggml-serve/v1`. See [Artifacts guide](../guides/artifacts.md) and [Serving](../guides/serving.md).

## artifact refresh-codegen

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

Re-renders an executable Triton artifact against its verified readonly assets (matching `--target`). Multi-bucket artifacts reuse bucket IR; single-bucket v2 artifacts accept a replacement `bufferized_tir` `--input` while preserving readonly recipes, host staging, and checkpoint identity.

## artifact run

```sh
flagmega artifact run PATH --input FILE.pt [--input FILE.pt ...] \
  --output FILE.pt [--device cuda:0] [--steps N] [--dump-ttgir DIR] [--json]
```

Runs an executable artifact on `torch.save` tensor inputs (requires PyTorch). Stateful artifacts save an output dict (1 input reused `--steps N` times, or N inputs for N steps); stateless TIR graphs take one file per ABI argument including result buffers and save a result tuple. `--dump-ttgir DIR` writes raw Triton IR dumps under `DIR/raw/` and pins a target-validated `DIR/manifest.json` in the envelope's `ttgir` field.

## analyze

```sh
flagmega analyze --artifact PATH [--ttgir-evidence DIR] [--pack NAME ...] \
  [--rule NAME ...] [--format json|markdown] [--output PATH] [--skip-rdata-verify] [--json]
flagmega analyze ttgir --artifact PATH --dump-dir DIR --output DIR [--json]
flagmega analyze cubin --cache-dir DIR [--artifact DIR] [--target TARGET] [--disassemble] \
  [--pack NAME ...] [--rule NAME ...] [--format json|markdown] [--output FILE] [--skip-rdata-verify] [--json]
flagmega analyze diff --lhs FILE --rhs FILE [--format json|markdown] [--output FILE] [--json]
flagmega analyze trace --artifact PATH [--device cuda:0] [--input FILE.pt ...] \
  [--prompt-tokens IDS | --prompt-file FILE [--workload NAME] | --prompt-len N] \
  [--check-nan] [--max-calls N] [--trust-verified] [--format json|markdown] [--output FILE] [--json]
```

- **Default (`artifact`)**: `kernel-v1` flags pointwise/reduction-only programs and materialized concat/slice kernels with deterministic fingerprinted findings. Unknown or subject-mismatched `--pack`/`--rule` exits 20; `--skip-rdata-verify` skips hashing packed weights.
- **`--ttgir-evidence DIR`**: joins `triton-ttgir-v1` (`ttg.convert_layout` warnings) from a same-build pinned evidence directory (hash mismatch exits 50).
- **`analyze ttgir`**: collects `TRITON_KERNEL_DUMP=1` dumps into a target-validated pinned evidence directory (also captured automatically by `opt profile capture` alongside `graph-trace.json`).
- **`analyze cubin`**: reads Triton cache metadata/PTX/SASS (optional `--disassemble` via `cuobjdump`); `triton-cubin-v1` reports `cubin/register-spill`, `cubin/low-occupancy` (SM89/SM90/SM120), `cubin/narrow-global-loads`, and `cubin/asymmetric-pdl`.
- **`analyze diff`**: diffs two same-subject `flagmega.analysis/v1` JSON documents by finding fingerprint and changed program metrics.
- **`analyze trace`**: executes an artifact with per-kernel `DeviceHal` synchronization (`flagmega.analysis-trace/v1`) to isolate exact faulting kernels (illegal memory access, device assertions, resource contract violations), optionally flag the first non-finite (`--check-nan`) launch, and map launches back to IR calls and generated program sources.

## schedule

```sh
flagmega schedule INPUT [--function NAME] [--json]
```

Requires a `bufferized_tir` checkpoint; prints the physical call schedule and runtime binding for the selected function.

## lint

```sh
flagmega lint [--changed-only] [--pack arch|taxonomy|static|style|budget|ratchet] [--rule RULE] [--json]
```

Run from a FlagMega source checkout with the `test` extra installed. Runs all **28 rules across 6 packs** by default (zero exemptions; repeat `--pack` or `--rule` to filter; `--changed-only` scopes path-specific rules while cross-file, core-surface, and debt-ledger checks still scan the full tree). Findings return `ok: false`, error code `lint_error`, and exit 1.

| Pack | Rules |
| --- | --- |
| `arch` | `arch/layer-dag`, `arch/core-purity`, `arch/plugin-isolation`, `arch/runtime-isolation`, `arch/module-hygiene`, `arch/no-runtime-kernels`, `arch/no-cross-backend-templates`, `arch/no-hardcoded-model-magic`, `arch/no-opaque-adapters-or-run-artifacts`, `arch/no-post-codegen-fusion`, `arch/ftt-arch-boundary`, `arch/abi-and-core-purity`, `arch/portable-template-purity`, `arch/schedule-config-purity` |
| `taxonomy` | `taxonomy/platform-vocab`, `taxonomy/platform-placement`, `taxonomy/no-redundant-affix`, `taxonomy/dtype-vocab`, `taxonomy/max-flat-files`, `taxonomy/file-extension-and-partials`, `taxonomy/transform-verb-prefix` |
| `static` | `static/jinja-ast`, `static/stubs-and-types`, `static/safety` |
| `style` | `style/ruff` |
| `budget` | `budget/file-and-dir-size`, `budget/core-surface-cap` |
| `ratchet` | `ratchet/debt-ledger-monotonic` |

See [Numerics and gates](../design/05-numerics-and-gates.md) for the architectural and gate rationale.

## query

Run from a FlagMega source checkout on CPU (stdlib only). Add `--json` after any subcommand for a `flagmega.cli/v1` payload under `result`; unknown subjects or invalid placement exit 1 with `query_error`.

| Command | Result |
| --- | --- |
| `query op NAME` | Operator definitions, params/attrs, and references in evaluators, rules, passes, codegen, and tests (exact ID or substring). |
| `query artifact DIR [--kernel NAME] [--section summary\|source\|ir] [--max-lines N]` | Inspect executable artifacts or `published.json` bundles; `source`/`ir` require `--kernel` (`--max-lines` defaults to 200; 0 = unlimited). |
| `query kernel NAME [--artifact DIR]` | Trace a kernel/hotspot/op to compiler definitions, passes, policies, codegen, templates, tests, and benchmarks. |
| `query target [NAME]` | List built-in targets or inspect one target's hardware TOML profile (`compute`, `calibration`, `schedule_rules`), policies, catalogs, passes, HAL, kernels/assets, and tests. |
| `query schedule [--target TARGET] [--variant VARIANT] [--op-kind OP] [--weight-encoding ENC] [--dtype DT] [--m M] [--n N] [--k K] [--nbytes B] [--elements E] [--allowed-variants V1,V2] [--format text\|table\|tree\|mermaid]` | Inspect bundled target TOML hardware limits, calibration, `[policy_thresholds]` (including inherited `extends` bases), and `[[schedule_rules]]` (plus `FLAGMEGA_SCHEDULE_TUNING_FILE` external overrides), resolve a concrete shape/byte size, or render compact tables / ASCII decision trees / Mermaid flowcharts. |
| `query fusion [--target TARGET] [--pattern PATTERN] [--action ACTION]` | Inspect bundled target TOML `[fusion]` policies, `disabled_graph_rewrites`, and `[[fusion_rules]]` (plus `FLAGMEGA_FUSION_TUNING_FILE` external overrides). |
| `query stage [NAME]` | Ordered pipeline stages, or details for one stage/alias (states, dialects, selections, pass refs). |
| `query ext [PROTOCOL]` | Extension protocols, signatures, concrete/structural implementations, and built-in registrations. |
| `query where --role ROLE [--platform VENDOR/ARCH] [--category CATEGORY] [--dtype FORMAT]` | Canonical directory, naming convention, layer, allowed imports, and verification commands. |
| `query recipe [TASK]` | Available change recipes, or ordered steps, examples, and verification commands for one task. |
| `query deps TARGET` | Outgoing internal imports by layer/domain, incoming dependents, and intra/cross-subpackage edges. |
| `query symbols TARGET` | Class bases, fields, methods, top-level functions, and imports with line numbers and complexity. |
| `query radar [--top N]` | Top-N (default 15) rankings for fan-out, fan-in, LOC, complexity, cross-subpackage edges, and dirs with ≥14 Python files. |

`deps` and `symbols` accept module names, package prefixes, or paths. Valid `--role` values: `op`, `dialect-op`, `evaluator`, `rule`, `pass`, `target`, `target-pass`, `renderer`, `microkernel`, `candidate`, `catalog`, `template`, `cuda-asset`, `runtime-kernel`, `hal`, `importer`, `test`.

```sh
flagmega query op nn.rms_norm --json
flagmega query target nvidia-sm120 --json
flagmega query schedule --target nvidia-sm120 --op-kind matmul --weight-encoding nvfp4 --m 64 --n 4096 --k 4096 --allowed-variants sm120_nvfp4_mma,sm120_nvfp4_gemv,local --json
flagmega query schedule --target nvidia-sm120 --format table
flagmega query schedule --target nvidia-sm120 --op-kind matmul --format tree
flagmega query schedule --target nvidia-sm120 --op-kind matmul --format mermaid
flagmega query fusion --target amd-gfx1151 --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query deps targets.nvidia.sm120 --json
flagmega query symbols src/flagmega/compiler/targets/nvidia/sm120/target.py --json
```

## flagmega opt

```sh
flagmega opt SUBCOMMAND [--work-dir DIR] [--json] ...
```

Drives the stateful optimization workflow (`state/events.jsonl`, `state/run.json`, `task.frozen.yaml`, `jobs/`, `figures/`). JSON uses the `flagmega.optimize.cli/v1` envelope; work-dir resolves `--work-dir` → `$FLAGMEGA_OPT_WORK_DIR` → project pointer / nearest `.local/optimize/task.yaml` (or CWD for `init`). Exit codes: `0` ok, `1` state refusal (`optimize_evidence_missing`), `10` invalid task/input, `30` user decision needed, `40` figure validation failed, `50` artifact verification failed, `60` job/resource failure. See [Developer skill](../agents/skill.md) for the full phase contract, evidence gates, and work-directory layout.

Core loop:

```sh
flagmega opt init --work-dir DIR
flagmega opt brief --work-dir DIR
flagmega opt dispatch --work-dir DIR --kind codex --gpu auto --prompt-file PROMPT.md
flagmega opt wait --work-dir DIR --any --with-brief
```

| Subcommand | Purpose |
| --- | --- |
| `init [--answers JSON\|@FILE] [--apply] [--force]` | Create work-dir layout and `.gitignore` entries, draft `ASK` contract, or freeze (`--apply`). |
| `brief [--hook]` | Show current phase, key metrics, and the single next action (`--hook`: silent if no active run). |
| `status`, `devices` | Show run summary; list GPUs, leases, and task-device matches. |
| `measure --kind K --run V ... [--job ID] [--runs-document PATH]` | Record a measurement from runs (verified measurements cite a succeeded `--job`). |
| `start` | Pass the baseline gate and enter stage 1. |
| `loop start\|advance --to S\|attempt --kernel K\|replan\|artifact --path P\|close` | Drive optimization loops; `artifact` verifies the build, checks source lint (`architecture` gate) and SM90/SM120 generalization (exit 10 on failure). |
| `profile capture --artifact D --input F ... [--device DEV] [--no-graph] [--no-ttgir]`, `profile --file F --job J` | Capture tool-owned profile, `graph-trace.json`, and GPU TTGIR inside a job, then record it (`--device` defaults to `npu:0` on Ascend, `cuda:0` otherwise). |
| `kernel trace --kernel K --artifact D --input F ... [--program P] [--device DEV]`, `kernel record --file F --job J` | Capture and pin per-kernel `kernel-trace.json` swimlane timings bound to the artifact. |
| `analyze [--artifact D] [--ttgir-evidence D]` | Run frozen stage-1 rule packs, write `analysis/<loop>/<subject>.{json,md}`, and record findings. |
| `plan --file F` | Record the loop's graph plan, dispositioning every open finding as `fix` or `accept`. |
| `gate --stage S [--record]`, `decide` | Evaluate a gate or loop decision without mutating state. |
| `dispatch --kind codex\|command ... [--resume-job ID]`, `wait [--any] [--job ID ...] [--with-brief]` | Launch a detached job (Codex defaults to `--effort high`, `danger-full-access`, override via `FLAGMEGA_CODEX_SANDBOX`) or block until completion. |
| `job summary ID` | Read bounded job receipt (status, summary, Codex thread ID, token usage). |
| `schema plan\|result\|profile\|task\|kernel-trace` | Print compact JSON skeleton and constraints. |
| `validate --kind plan\|result --file PATH` | Validate document schema, plan coverage, and finding dispositions. |
| `context-pack --role graph-expert\|kernel-expert\|executor [--kernel NAME] [--artifact DIR] [--cache-dir DIR] [--output FILE]` | Build role-scoped Markdown/JSON run snapshot (history, hotspots, findings, optional cubin/source pointers). |
| `eval --artifact DIR [--gates LIST] [--cache-dir DIR] [--numerics-cmd CMD] [--bench-cmd CMD] [--log-dir DIR] [--continue-on-error]` | Run read-only post-build gates (`verify,lint,generalization,cubin,numerics,bench`; exit 0/50/1). |
| `scale --max-parallel-jobs N --reason R` | Update concurrency limit with a recorded reason. |
| `worktree prepare [--slots N] [--sync-dirty]` | Prepare detached `slot-N` worktrees (optionally syncing dirty `src/` and `tests/`). |
| `block`, `unblock`, `waive` | Pause for user input; record answer (`--waive-finding FP=REASON`, `--waive-trace K`); waive named failing checks. |
| `verify-measurement --id I --status S` | Promote or dispute a measurement (allowed while blocked). |
| `figures collect\|render\|publish [--clean\|--no-clean] [--output DIR]` | Derive, render, or publish self-contained SVG figures and dashboard. |
| `artifact publish [--artifact D] [--subdir S] [--stage-checkpoint STAGE=PATH] [--supersedes-artifact-sha256 SHA256]` | Export reviewable IR/TIR and `generated_kernels.py` (no `.bin`) pinned in `published.json`. |
| `tuning validate --file PATH [--target TARGET]`, `tuning export ...`, `tuning export-fusion --target TARGET --pattern PATTERN --action A --rationale R [--output PATH \| --append-target-toml]` | Validate or export resource-checked declarative `[[schedule_rules]]` and `[[fusion_rules]]` (JSON/TOML or `targets/<vendor>/<arch>.toml`). |
| `finish --reason R`, `report --file F` | End run at user request; record final report, refresh figures, and verify `figures/*.svg` links. |
| `check --action A` | Dry-run an action and list any missing prerequisites with recording commands. |

Builds inside dispatched jobs automatically capture stage IR under `$FLAGMEGA_JOB_DIR/ir/` (controllable via `--dump-stages all|none|STAGE,...`). `flagmega opt gate --stage done` and `flagmega opt brief` require `artifact_sha256` to match the measured best build.

## serve

```sh
flagmega serve [MODEL] [--name ALIAS] [--checkpoint DIR]
  [--host ADDR] [--port PORT]
  [--hardware SKU | auto] [--device DEV | auto]
  [--hub auto|huggingface|modelscope|local] [--revision REV] [--token TOKEN]
  [--models-dir DIR] [-c CTX] [--cuda-graph | --no-cuda-graph]
  [--speculative-decoding | --no-speculative-decoding]
  [--fast-load] [--warmups N] [--keep-alive DURATION] [--max-loaded-models N]
  [--preload | --no-preload] [--auto-pull]
  [--pull-only | --list-models | --remove-model NAME | --show-hardware] [--json]
```

Starts an Ollama-compatible HTTP server (default `127.0.0.1:11434`) backed by verified artifacts cached under `--models-dir` (`~/.cache/flagmega/models`). Pulls exact-card-matched variants via `flagmega-hub.json` from Hugging Face or ModelScope (bare architecture names like `nvidia-sm120` are rejected). Exposes Ollama endpoints (`/`, `/api/{version,tags,ps,show,pull,delete,generate,chat,hardware}`) and OpenAI endpoints (`/v1/{models,chat/completions,completions}`). Speculative decoding activates automatically for eligible greedy requests (`temperature=0` for DFlash2) when CUDA graphs are enabled; pass `--no-speculative-decoding` to disable. See [Serving](../guides/serving.md) for full workflows and Hub layout.

## Examples

```sh
flagmega verify imported.py --expect-stage imported --json
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode --target nvidia-sm120 --stop-after distribute --output "$WORK/candidates"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact" && flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

For end-to-end walkthroughs, see [Quickstart](../start/quickstart.md) and [Edit and resume](../guides/edit-and-resume.md).

## Next

- [Stages](stages.md) — stage names accepted by `stage` and `--stop-after`.
- [Artifact format](artifact-format.md) — what `artifact verify` checks.
- [Environment](environment.md) — variables that affect install and tests.
