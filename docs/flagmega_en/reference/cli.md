# CLI reference

`flagmega` is the compiler's public interface. `python -m flagmega` is equivalent.
Use `--json` for the single-line machine-readable envelope.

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
| `lint` | Check the source architecture, taxonomy, and style. |
| `query` | Look up source definitions, dependencies, placement, and change recipes. |
| `opt` | Drive an optimization run (task contract, loops, jobs, gates, figures). |
| `serve` | Pull hardware-matched artifacts from model hubs and serve an Ollama-compatible HTTP API. |

## Shared compiler options

Accepted by `stage`, `compile`, `resume`, and `replay`:

| Option | Meaning |
| --- | --- |
| `--target NAME` | Target; default `nvidia-sm90`. Choices include `ascend-910` for Ascend 910B and 910C. |
| `--topology PROFILE` | Select a device topology preset for the target platform. `auto` probes the first visible NPU for Ascend or the first visible CUDA device for NVIDIA. NVIDIA detection requires an exact compute capability match. See [Targets](../vendors/index.md#device-topology) for preset names. The topology updates the default cooperative placement unless `--placement` is also provided. |
| `--placement SPEC` | Explicit physical placement, e.g. `cyx=4x8x16/cbb`; target must support it. |
| `--work-dir DIR` | Dump/diagnostic directory; required when dump flags are set. |
| `--bufferize-opt-level {fast,optimized}` | Allocation policy; must be set before bufferize. |
| `--dump-flags FLAGS` | Comma-separated `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`. |
| `--emit-every-stage` | Compatibility alias that adds the compile dump flag. |
| `--require-review` | Stop at a selection point with exit 30. |
| `--shape-bucket-segment N` | Specialize a declared shape bucket at segment N. Also accepts a symbolic `packed` checkpoint on resume. |
| `--require-adapter-free` | Require zero runtime representation adapters after packing/distribution. |
| `--json` | Single-line JSON output. |

Codegen options:

| Option | Meaning |
| --- | --- |
| `--codegen-backend {triton,cpp}` | Selects the backend for backend-specific passes and proposals, and for executable source when emitted. On `compile`, `resume`, and `replay`, ESP32-P4, `cpu-aarch64`, and Hexagon (`hexagon-v73`, `hexagon-v81`) default to `cpp` and other built-in targets default to `triton`. On `stage`, omitting the flag leaves `codegen_backend` unset (`None`) and preserves target-defined stage defaults. |
| `--cpp-operator-profile {...}` | Separate eager diagnostic timestamps that are ineligible for ordinary timing. Available on `compile`, `resume`, and `replay` for supported GPU C++ targets. The ESP32-P4 example captures operator times through its board runner. |
| `--cpp-max-registers N` | Optional NVIDIA C++ register limit per thread (1–255) when emitting an executable on `compile`, `resume`, or `replay`. |

CPU execution options (`compile` only, `cpu-aarch64` target):

| Option | Meaning |
| --- | --- |
| `--execution-policy {emulated-grid/v1,cpu-worker/v1}` | CPU execution policy. `cpu-worker/v1` (the default) runs an OpenMP worker team; `emulated-grid/v1` keeps the emulated CTA as the test oracle. |
| `--worker-count N` | `cpu-worker/v1` team size (1–1024). Omitted defaults to one worker per host core. Requires `--execution-policy cpu-worker/v1`. |
| `--weight-quantization {bf16,int8}` | Weight storage. `bf16` is the default; `int8` is weight-only symmetric per-row int8 and requires `cpu-worker/v1` and the C++ backend. |

## verify

```sh
flagmega verify INPUT [--expect-stage STAGE] [--expect-dialect DIALECT] [--json]
```

Loads the checkpoint, runs structural verification, and prints stage, dialect, semantic hash,
entry, node/function counts, constant phase, recipes, and selection counts. `--expect-stage`
and `--expect-dialect` reject the wrong boundary.

## inspect

```sh
flagmega inspect INPUT [--json]
```

Adds module metadata, constant recipes, and full selection points (id, kind, owner, default,
selected, alternatives).

## diff

```sh
flagmega diff LHS RHS [--json]
```

Reports `equal`, added/removed/changed nodes, added/removed/changed constant recipes, and both
semantic hashes. It compares semantics, not text.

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

Writes a plan bound to the candidate identity. It does not mutate the IR. Consume the plan
with `stage --decisions`.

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
| `--layer N` | 0 | One layer. |
| `--full-model` | off | The complete decoder. Mutually exclusive with `--layer` in effect. |
| `--buckets RANGES` | Model preset | Comma-separated inclusive ranges such as `1,2-16`, or a ShapeBucket/v2 JSON file. |
| `--no-shape-bucket` | off | Keep the full bounded dynamic interval. |
| `--max-batched-tokens N` | 2048 for text decoders | Bound total input tokens in one call. A range list supplies its upper bound when this option is omitted. |
| `--max-num-seqs N` | 64 for text decoders | Bound active sequences and selected logits rows. |
| `--fixed-tokens N` | unset | Fixed tokens per call for static decode, speculative verify, or fixed-chunk prefill imports (`qwen4_moe` only; must fit in the KV cache). |
| `--context-tokens N` | Model default | KV cache capacity in tokens (`qwen4_moe` only; must be a positive multiple of the KV block size, 256). |
| `--qsa-query-block N` | 1 (exact per-row) | Opt-in QSA query block size for shared sparse-attention selection on prefill chunks (`qwen4_moe` only; must divide `--fixed-tokens`). |
| `--entry NAME` | Model default | Select a named entry in a multi-entry module. |
| `--bucket ID` | Declaration default | Record a single bucket selection by id or zero-based index. |
| `--numerical-profile` | `nncase` | Import contract; recorded in metadata. |
| `--in-place-gguf` | off | Load a GGUF checkpoint in place via `InPlaceGGUFCheckpoint` instead of the default GGUF checkpoint loader, keeping raw quantized weight ranges referenced on disk. |

Writes `FILE.py` and its readable companion.

## stage

```sh
flagmega stage STAGE --input FILE.py --output FILE.py \
  [--decisions PLAN.json] [--codegen-backend {triton,cpp}] [compiler options]
```

Runs exactly one stage. `STAGE` must be a registered stage name. `--decisions` applies a
selection plan at the consuming stage. The output is a verified checkpoint at the stage's
output state. Omitting `--codegen-backend` leaves `codegen_backend` unset (`None`) and
preserves the target's stage defaults, which may include backend-specific rewrites.
For example, `nvidia-sm90` can form DSA attention with the backend unset. An explicit
`--codegen-backend cpp` skips that rewrite on this target.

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
| `--model PATH` | Import and compile in one step. |
| `--input FILE.py` | Compile an existing checkpoint. |
| `--checkpoint PATH` | Source weights for materializing rdata when compiling edited IR. |
| `--stop-after BOUNDARY` | A stage name, group name, or output state. Validated before running. |
| `--emit-executable` | Emit generated kernels; otherwise the artifact is `compiler_ir`. |
| `--dump-stages all\|none\|STAGE,...` | In an `opt` job, keep all stage boundaries, choose stage names or output states, or disable capture. |
| `--revision REV` | Passed to the importer. |
| `--in-place-gguf` | Load a GGUF `--model` or `--checkpoint` in place via `InPlaceGGUFCheckpoint` instead of the default GGUF loader. |
| `--numerical-profile` | With `--input`, must match the saved IR. |
| `--bucket ID` | Refine one bucket by id or index. Also available on `stage`, `resume`, and `replay`. |
| `--entry NAME` | Select a named entry when compiling a model or imported IR. |
| `--execution-policy POLICY` | `cpu-aarch64` execution policy (`emulated-grid/v1` or `cpu-worker/v1`); see [CPU execution options](#shared-compiler-options). |
| `--worker-count N` | `cpu-worker/v1` team size (1–1024); defaults to one worker per host core. |
| `--weight-quantization MODE` | `cpu-aarch64` weight storage (`bf16` or `int8`); `int8` requires `cpu-worker/v1` and the C++ backend. |

An executable compile with multiple enabled buckets emits `flagmega.artifact/v3`. Select one
bucket or disable bucketing to emit a single package.

Set `--fixed-tokens`, `--context-tokens`, and `--qsa-query-block` during `import` or
`compile --model`. `compile --input` gets these settings from the saved IR.

When `--input` is used with `--emit-executable`, a `--checkpoint` is required if the plan has
read-only data.

## resume / replay

```sh
flagmega resume --input FILE.py --output DIR \
  [--stop-after BOUNDARY] [--checkpoint PATH] [--in-place-gguf] [--emit-executable | --emit-source]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [codegen options] [compiler options]
```

Continues from a checkpoint. It does not replay history; it runs the remaining stages.
`--emit-source` includes hashed generated Triton source in a bufferized `compiler_ir`
artifact for inspection and publication. It requires no checkpoint. Pass `--in-place-gguf`
when `--checkpoint` is a GGUF file that should be opened via `InPlaceGGUFCheckpoint`.
`replay` is the same command under a second name.

## artifact verify

```sh
flagmega artifact verify PATH [--json]
```

Loads the manifest and final IR, checks the artifact/schema version, and verifies recorded
sections. It does not re-run codegen.

For a CIX P1 bundle with `arm-ggml.json`, set `FLAGMEGA_ARM_MANIFEST_SHA256` to the trusted
manifest digest and `FLAGMEGA_ARM_GGUF` to the absolute path of the original GGUF.
Verification checks the C++ serve descriptor, all five program libraries, the shared image,
the provider templates, and the external GGUF.

## artifact precompile-cubins

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

Compiles every kernel specialization across all buckets on `--device` and packs the
resulting `.cubin` binaries, metadata JSON, and direct CUDA Driver launch ABI into a
2-file verified bundle (`PATH/assets/cubins/kernels.bin` and `manifest.json`). Serving
machines execute these cubins directly through `libcuda.so.1` without installing Triton
or running cold JIT compilation.

## artifact export-serve

```sh
flagmega artifact export-serve PATH --output DIR [--prefill-artifact DIR ...] \
  [--precompile-cubins] [--device cuda:0] [--fast-load] \
  [--dflash2-checkpoint DIR] [--dflash2-vocab FILE] \
  [--hardware SKU] [--quantization DTYPE] [--gguf FILE] [--gguf-sha256 HEX] \
  [--model-family NAME] [--parameter-size SIZE] [--hardlink-gguf | --no-hardlink-gguf] [--json]
```

Exports a minimal serve-only binary artifact containing only runtime-required files:

- For a compiled FlagMega artifact (`artifact.json`), emits `flagmega.serve-artifact/v1` with a compact
  `artifact.json`, a flat dense `assets/rdata.bin` with all source tensors baked in, and any
  required packed expert banks and host staging tables. Triton uses the 2-file `assets/cubins/`
  bundle, and C++ uses its compiled shared libraries. Compilation-only files (`programs/*.py`, `buckets/*/ir/final.py`, `final.script`, `*_abi.json`, `assets/sources/`) are
  stripped and every remaining binary file is SHA-256 verified. Packages with cold NVFP4 experts
  also include `assets/host_kernels/cpu_nvfp4_experts.c`. With a local C compiler and Triton, the
  runtime can compile the optional CPU assist on the serving host; the GPU cold-expert cubins
  remain available in the same package.
  Host-staged C++ builds can bundle fixed-token programs with repeated `--prefill-artifact DIR`.
  The bundle shares `assets/rdata_leading.bin` and stores each program's `rdata_tail.bin`
  and shared library separately. Passing an existing C++ bundle as `PATH` extends it with
  additional prefill buckets.
  For an SM120 Triton artifact with a speculative verification bucket, `--dflash2-checkpoint`
  packages the local drafter and the target checkpoint's BF16 LM head. The draft vocabulary
  defaults to `draft_vocab.txt` in the drafter directory and can be specified with
  `--dflash2-vocab`. The output declares the provider and verifies its assets with the
  rest of the package.
- For an unpacked Hexagon `ggml-flagos` runtime bundle (`release.json` without `artifact.json`), emits
  `flagmega.hexagon-ggml-serve/v1` with `artifact.json` and `assets/` layout. Derives and validates KV
  context length, `kv_layout=llama`, target, and `block_count` across all compiled
  `decode-s*/assets/ggml/manifest.txt` files, defaults `--quantization` from `release.json` (rejecting
  disagreements if `--quantization` is also passed, and falling back to `q4_k_m` only when omitted from both),
  verifies all launcher/provider binaries, DSP skeleton, catalog, and per-part assets
  (`manifest.txt`, `derived.bin`, `init.bin`), hashes all bundled files (including `--gguf`), and swaps the
  output directory atomically.

## artifact build-hexagon

```sh
flagmega artifact build-hexagon --model RECIPE.json --target TARGET --gguf MODEL.gguf \
  --out DIR [--context N] [--force] [--keep-weights] [--json]
```

Compiles a JSON-described GGUF decoder model recipe (`flagmega.hosting.hexagon_build`) into a
single linked Hexagon program library (`DIR/<library>`), per-part `ggml-flagos` manifests
(`DIR/decode-s*/assets/ggml/{manifest.txt,derived.bin,init.bin}`), and `DIR/parts.txt`. Verifies
each freshly rendered part artifact before removing temporary `rdata.bin` copies (pass
`--keep-weights` to retain them) and validates `build_inputs.json`—plus retained part artifacts and
`rdata.bin` payloads when `--keep-weights` is set—before reusing cached parts.

## artifact publish

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO]
  [--prefill-artifact DIR ...] [--min-vram-gb GB] [--flagtree-ref SHA]
  [--private | --no-private] [--endpoint URL] [--token TOKEN | --token-file FILE]
  [--staging-dir DIR] [--workers N] [--device cuda:0] [--dry-run] [--json]
```

Publishes a `flagmega.serve-artifact/v1` bundle or an exported
`flagmega.hexagon-ggml-serve/v1` artifact. Verifies every file's SHA-256, uploads the runtime
files to the variant branch (`<hardware>-<quantization>` by default), and updates
`flagmega-hub.json` and `README.md` on `main`. A compiled FlagMega artifact is exported
during publication. Triton cubins are precompiled on `--device` when needed. For compiled
C++ artifacts and C++ serve bundles, repeat `--prefill-artifact DIR` to add fixed-token
prefill programs alongside the `T=1` decode program. Defaults to `--private`.

## artifact refresh-codegen

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

Re-render an executable Triton artifact using its existing verified readonly assets.
A multi-bucket artifact reuses its existing bucket IR and shared readonly assets.
For a single-bucket v2 artifact, a replacement `bufferized_tir` checkpoint can change
transient allocations and launch boundaries while preserving readonly recipes, host
staging, and checkpoint identity.
The target must match the existing artifact.

## artifact run

```sh
flagmega artifact run PATH --input FILE.pt [--input FILE.pt ...] \
  --output FILE.pt [--device cuda:0] [--steps N] [--dump-ttgir DIR] [--json]
```

Loads `torch.save` tensor files and runs an executable artifact. Stateful artifacts save
an output dictionary. With one input, `--steps N` reuses it N times. With N inputs,
each is one step. Other counts are rejected. Raw stateless TIR call graphs take
one file per external argument in ABI order, including caller-allocated result
buffers, and save a tuple of those result buffers. Requires PyTorch.

`--dump-ttgir DIR` compiles every program with Triton's IR dump enabled, writes the raw
dumps below `DIR/raw/`, and pins them into `DIR/manifest.json` (one hashed TTGIR per program
entry, validated against the artifact target). The envelope's `ttgir` field is that manifest.

## analyze

```sh
flagmega analyze --artifact PATH [--ttgir-evidence DIR] [--pack NAME ...] \
  [--rule NAME ...] [--format json|markdown] [--output PATH] [--skip-rdata-verify] [--json]
flagmega analyze ttgir --artifact PATH --dump-dir DIR --output DIR [--json]
flagmega analyze cubin --cache-dir DIR [--artifact DIR] [--target TARGET] [--disassemble] \
  [--pack NAME ...] [--rule NAME ...] [--format json|markdown] [--output FILE] [--skip-rdata-verify] [--json]
flagmega analyze diff --lhs FILE --rhs FILE [--format json|markdown] [--output FILE] [--json]
```

The subject is the executable artifact: every program in its launch graph is one operator.
The default `kernel-v1` pack reports a program whose entire work is pointwise arithmetic or
a reduction, and any kernel that materializes a concat or a slice. Findings are
deterministic: each names its rule, location, structural evidence and a fingerprint derived
from that evidence. `--pack`/`--rule` select a subset; a pack names the subject it analyzes
(`artifact`, `ttgir`, or `cubin`), and selecting it for the wrong subject or an unknown name exits 20.
`--skip-rdata-verify` reads a large artifact without re-hashing its packed weights.

`--ttgir-evidence DIR` reads a pinned TTGIR evidence directory and joins its findings to the
artifact analysis: the `triton-ttgir-v1` pack warns on every program whose TTGIR contains
`ttg.convert_layout`, where the compiler shuffles data between layouts. The evidence must
have been collected from the same build (same `artifact.json` sha256) or the command exits
50. The envelope gains a `ttgir` section with its own analysis document and report; with
`--output` the JSON file holds `{"artifact": ..., "ttgir": ...}` and the Markdown file
renders both reports. When `--pack triton-ttgir-v1` is supplied with evidence, `analysis`
contains only the TTGIR analysis. Without an explicit pack, the command returns both
artifact and TTGIR analyses.

`analyze ttgir` collects Triton's TTGIR dumps (`TRITON_KERNEL_DUMP=1`,
`TRITON_DUMP_DIR=...`) into a pinned evidence directory: every program entry the artifact
launches must have a dump whose `ttg.target` matches the artifact target. Kernel
optimization reads `ttg.convert_layout` only from this pinned evidence, never from a dump
pasted into a prompt or issue. `opt profile capture` pins the same evidence beside the
profile by default, together with a device graph trace of one decode step
(`graph-trace.json`): a CUDA event pair around every prepared launch, rebased to the
step's first launch. The trace records what actually ran and when, so the graph plan
reasons about the shipped artifact instead of a pasted timeline. The loop cannot leave
PROFILE without both the profile and its trace.

`analyze cubin` recursively reads Triton cache metadata, PTX, and SASS. Use
`--artifact` to restrict the scan to matching program entries and infer the
target, or use `--target` to filter a standalone cache. `--disassemble` invokes
`cuobjdump` for cubins without cached SASS. PTX and metadata provide fallback
facts when the tool is unavailable. `--skip-rdata-verify` skips packed-weight
payload verification when an artifact is supplied.

The default `triton-cubin-v1` pack reports `cubin/register-spill`,
`cubin/low-occupancy`, `cubin/narrow-global-loads`, and
`cubin/asymmetric-pdl`. The occupancy column estimates resident CTAs per SM
from registers, shared memory, and warps on NVIDIA SM89, SM90, and SM120.
Use `--format markdown` for the per-program table and `--output FILE` to save
the report or the analysis document.

`analyze diff` takes two `flagmega.analysis/v1` documents with the same
subject kind. Use JSON files saved with `--output` or extract the `analysis`
field from CLI JSON. For a combined artifact and TTGIR file, extract the same
subject from each file. The result records finding additions and removals by
fingerprint and shows only changed program metrics in Markdown.

## schedule

```sh
flagmega schedule INPUT [--function NAME] [--json]
```

Requires a `bufferized_tir` checkpoint. Prints the physical call schedule and runtime binding
for the selected function.

## lint

```sh
flagmega lint [--changed-only] [--pack arch|taxonomy|static|style] [--rule RULE] [--json]
```

Run from a FlagMega source checkout with the `test` extra installed. By default,
the command runs all 16 rules. Repeat `--pack` or `--rule` to select multiple
checks. `--changed-only` reports findings on staged, unstaged, and untracked
paths. Cross-file checks still read the full tree.

| Pack | Rules |
| --- | --- |
| `arch` | `arch/layer-dag`, `arch/core-purity`, `arch/plugin-isolation`, `arch/runtime-isolation`, `arch/module-hygiene` |
| `taxonomy` | `taxonomy/platform-vocab`, `taxonomy/platform-placement`, `taxonomy/no-redundant-affix`, `taxonomy/dtype-vocab`, `taxonomy/max-flat-files`, `taxonomy/file-extension-and-partials`, `taxonomy/transform-verb-prefix` |
| `static` | `static/jinja-ast`, `static/stubs-and-types`, `static/safety` |
| `style` | `style/ruff` |

Ruff checks all of `src/flagmega/` using the profile in `pyproject.toml`.
The taxonomy pack checks platform and dtype vocabulary, naming and placement,
package size, source extensions, and Jinja partial references.

The `flagmega.cli/v1` JSON envelope includes the selected rules and findings.
Each finding has a repository-relative path, line, rule ID, and message.
Findings set `ok` to `false` and exit with code 1 and error code `lint_error`.

Run `flagmega lint --json` from the build worktree before recording an
optimization artifact. `flagmega opt loop artifact` checks source lint again
and records the result as the unwaivable `architecture` gate.

## query

Run from a FlagMega source checkout. The queries read Python syntax and related files.
They work on CPU with the standard library and a source checkout. Registries describe
the built-ins declared by the checkout.

| Command | Result |
| --- | --- |
| `query op NAME` | Operator definitions, parameters, and attributes. Includes source references in evaluators, rules, passes, codegen, and tests. Accepts an exact op ID or a substring. |
| `query artifact DIR [--kernel NAME] [--section summary\|source\|ir] [--max-lines N]` | Inspect artifact metadata and kernel launch options, slice a generated function, or show matching final IR calls. |
| `query kernel NAME [--artifact DIR]` | Trace a kernel, hotspot, or operator name to compiler definitions, passes, policies, codegen, templates, tests, and example benchmarks. Artifact matches supply generated source spans and semantic lookup terms. |
| `query target [NAME]` | Built-in target list or details for one target, including policies, catalogs, passes, HAL, platform kernels and assets, and tests. |
| `query stage [NAME]` | Pipeline stages in order, or one stage by name or alias. Includes input and output states, dialects, selection flags, and executable pass references. |
| `query ext [PROTOCOL]` | Extension contracts, method signatures, concrete subclasses, structural implementations, and built-in registrations. |
| `query where --role ROLE [--platform VENDOR/ARCH] [--category CATEGORY] [--dtype FORMAT]` | Canonical directory, filename convention, layer, allowed import layers, and verification commands. |
| `query recipe [TASK]` | Available recipes or the ordered steps, examples, and verification commands for one recipe. |
| `query deps TARGET` | Outgoing internal imports by layer and domain, incoming dependents, and internal and cross-subpackage edges. |
| `query symbols TARGET` | Class bases, fields, methods, top-level functions, and imports, with source lines and complexity. |
| `query radar [--top N]` | Rankings for fan-out, fan-in, LOC, function complexity, and cross-subpackage edges. Also lists directories with at least 14 Python files. The default ranking length is 15. |

`deps` and `symbols` accept a qualified or short module name, a package prefix, or a
source path. Placement roles are `op`, `dialect-op`, `evaluator`, `rule`, `pass`,
`target`, `target-pass`, `renderer`, `microkernel`, `candidate`, `catalog`, `template`,
`cuda-asset`, `runtime-kernel`, `hal`, `importer`, and `test`. CUDA assets use
`nvidia/<arch>` platforms. A quantization format appears in the filename hint for
microkernels and platform-specific renderers, and in the directory for portable renderers.
For `runtime-kernel` and `hal`, `allowed_import_domains` lists the permitted runtime artifact
reader modules within L4. The architecture lint gate checks the applicable import restrictions.

Add `--json` after any subcommand for a `flagmega.cli/v1` object with `command` set to
`query`, the `subcommand` name, an `ok` boolean, and the payload under `result`.
Unknown subjects and invalid placement values exit with code 1 and return an
`error` object with `code` set to `query_error` and a `message`.

`query artifact` accepts executable artifacts and lightweight publications
with matching entries in `published.json`. It reads source and IR as text
and syntax. The `source` and `ir` sections require `--kernel`. Exact
entry matches take priority over case-insensitive substrings.
`--max-lines` defaults to 200 per generated function or across the IR snippets.
Use 0 to remove the limit.

```sh
flagmega query op nn.rms_norm --json
flagmega query target nvidia-sm120 --json
flagmega query stage lower-tir
flagmega query ext DeviceHal
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
flagmega query recipe add-importer
flagmega query deps targets.nvidia.sm120 --json
flagmega query symbols src/flagmega/targets/nvidia/sm120/target.py --json
flagmega query radar --top 5 --json
```

## flagmega opt

```sh
flagmega opt SUBCOMMAND [--work-dir DIR] [--json] ...
```

The optimization workflow keeps its event log (`state/events.jsonl`), repaired snapshot
(`state/run.json`), frozen task contract (`task.frozen.yaml`), job directories (`jobs/`),
and derived figures (`figures/`) in the run directory. State-changing commands record
events or refuse with the reason.
The [developer skill](../agents/skill.md) describes the workflow;
[`references/workflow.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/references/workflow.md)
details every stage.

`opt init` uses `--work-dir`, then `$FLAGMEGA_OPT_WORK_DIR`, then the current directory.
For a new run, it creates `.local/optimize/` with the draft contract and directories for
state, jobs, and derived figures. It adds `/.local` to the work directory's `.gitignore`
and creates `artifacts/` (with a `.gitkeep`), `benchmark/` (including `benchmark/kernels/`),
and `figures/` for curated scripts and published output. `init` adds `/artifacts/**/*.py` and `/figures/**/*.json` to the work directory's
`.gitignore`. Publication still writes the complete bundles for local verification.
Pass `--apply` to freeze the answered contract.

Other commands use `--work-dir`, then `$FLAGMEGA_OPT_WORK_DIR`, then the project pointer
if present or the nearest ancestor with `.local/optimize/task.yaml`.
JSON output uses the `flagmega.optimize.cli/v1` envelope. Commands that change the run
end with the next action.

By default, `opt dispatch` uses high Codex reasoning effort (`--effort high`). A dispatched Codex job runs unsandboxed (`danger-full-access`) with the worker's access, and `FLAGMEGA_CODEX_SANDBOX` can override that mode.

| Subcommand | Purpose |
| --- | --- |
| `init [--answers JSON\|@FILE] [--apply] [--force]` | Create the work directory layout, draft the task with its `ASK` fields, or freeze the answered contract. `--force` rewrites the draft. |
| `brief [--hook]` | The current phase, numbers, and the one next action (`--hook`: silent without an active run). |
| `status`, `devices` | The run state summary; GPUs, leases, and which match the task device. |
| `measure --kind K --run V --run V ...` | Record a measurement whose value is the statistic of its runs. A verified measurement cites the succeeded job (`--job`) whose `runs.json` holds those runs. Use `--runs-document` to cite another timing JSON file by its path relative to the job directory. |
| `start` | Pass the baseline gate and enter stage 1. |
| `loop start\|advance --to S\|attempt --kernel K\|replan\|artifact --path P\|close` | The big loop. `artifact` verifies the artifact, checks compiler generalization, and records the digest and gate summary. |
| `profile capture --artifact D --input F [--input F ...] [--device DEVICE]`, `profile --file F --job J` | Capture the tool-owned profile inside a job and record the validated document for this loop. Pass one `--input` per runtime `prepare` slot in order, or pass the whole bundle in a single dict or tuple `.pt` file. Capture also writes `graph-trace.json` with device-event timing at every program boundary of one decode step. Use `--no-graph` to omit the trace. PROFILE requires the trace to advance to GRAPH_PLAN. |
| `kernel trace --kernel K --artifact D --input F [--input F ...] [--program P] [--device DEVICE]` | Write device-event timings for kernel `K`'s programs over one decode step to `kernel-trace.json` inside the dispatching job. `--program` defaults to the plan's `covers`. Inputs bind the same way as for `profile capture`. Record the trace after the job succeeds. |
| `kernel record --file F --job J` | Pin the trace file `kernel trace` wrote, once job `J` succeeded, and bind it to the artifact. Split-program names match a planned program prefix, such as `flagmega_main` matching `flagmega_main_program_2_gemv_0`. Every accepted kernel needs one before INTEGRATE; only the user's answer may waive it (`unblock --waive-trace K`). |
| `analyze [--artifact D] [--ttgir-evidence D]` | Run the rule packs frozen at stage 1 over the artifact the loop would ship, write `analysis/<loop>/<subject>.{json,md}` in the run directory, and record the findings (`TTGIR` from the profile's pinned evidence unless given). |
| `plan --file F` | Record the loop's graph plan, dispositioning every open finding as `fix` or `accept` (with a rationale). |
| `gate --stage S [--record]`, `decide` | Evaluate a gate or the loop decision without changing the run. |
| `dispatch --kind codex\|command ... [--resume-job ID]`, `wait [--any] [--job ID ...] [--with-brief]` | Start a detached job with optional GPU leases, or block until jobs finish. |
| `job summary ID` | Read a bounded receipt with status, result summary, Codex thread ID and recorded token usage. |
| `schema plan\|result\|profile\|task\|kernel-trace` | Show a compact JSON skeleton and its constraints. |
| `validate --kind plan\|result --file PATH` | Check a document. With an active run, dry-run plan coverage and finding dispositions against current state. Result fields over 16 KiB produce warnings. |
| `context-pack --role graph-expert\|kernel-expert\|executor [--kernel NAME] [--artifact DIR] [--cache-dir DIR] [--output FILE]` | Build a run snapshot with loop history, hotspots, open findings, optional cubin facts and kernel source pointers, and the role's output schema. |
| `eval --artifact DIR [--gates LIST] [--cache-dir DIR] [--numerics-cmd CMD] [--bench-cmd CMD] [--log-dir DIR] [--continue-on-error]` | Run selected post-build checks and get a compact receipt for each gate. |
| `scale --max-parallel-jobs N --reason R` | Change the concurrency limit with an event-recorded reason. |
| `worktree prepare [--slots N] [--sync-dirty]` | Prepare detached `slot-N` worktrees; optionally synchronize dirty `src/` and `tests/` paths. |
| `block`, `unblock`, `waive` | Ask the user and pause the clock; record the answer (optionally waiving findings with `--waive-finding FP=REASON` and accepted kernels' swimlanes with `--waive-trace K`); waive named failing checks. |
| `verify-measurement --id I --status S` | Promote or dispute a measurement (accepted while blocked). |
| `figures collect\|render\|publish [--clean]` | Derive figures and the dashboard from the state (`history`, `comparison`, `operator-latency`, `graph-trace`, `kernel-*`, `kernel-swimlane-*`), draw one source, or publish a clean self-contained bundle to `DIR/figures/`. Use `publish --output DIR` to override the destination, or `--no-clean` to retain pre-existing files. |
| `artifact publish [--artifact D] [--subdir S] [--stage-checkpoint STAGE=PATH] [--supersedes-artifact-sha256 SHA256]` | Export lightweight reviewable IR/TIR checkpoints and `generated_kernels.py` (without binary weight `.bin` files, `.gitkeep`, or `__pycache__`) into `DIR/artifacts/` and pin every exported file by SHA-256 in `published.json`. The optional supersedes digest must match the same entry's prior artifact digest or its verified historical digest. Publication checks that the prior exported kernel file matches its recorded SHA-256 and the new kernel bytes, then records `supersedes_kernels_sha256` alongside the historical artifact digest. |
| `finish --reason R`, `report --file F` | Stop at the user's request; record the final report, refresh derived and published figures, and verify embedded `figures/*.svg` links. |
| `check --action A` | Dry-run an action against the current state. A refused action lists every missing requirement with the command that records it. |

`dispatch --resume-job ID` continues a Codex session using the thread ID from
`done.json` or the job log. The prior worktree, model, and reasoning effort
are defaults. Pass `--worktree`, `--model`, or `--effort` to override them.
Supply the continuation via `--prompt` or `--prompt-file` as for a fresh job.
`wait --with-brief` includes `job_summaries` and the run `brief` when jobs
finish. The brief names the next action.

`context-pack` prints Markdown by default. With `--json`, the envelope
contains `context_pack`. `--output` saves the Markdown or the JSON payload.
When `--artifact` is omitted, the pack uses the current loop's artifact or
the best recorded artifact when available.

`eval` runs selected gates in this order: `verify,lint,generalization,cubin,numerics,bench`.
The default includes the first three and any optional gate whose input flag
is passed. Cubin requires `--cache-dir`. Numerics and benchmark gates run
the supplied shell commands in the work directory, or the current directory
outside a run. A nonzero command status fails the gate, as does an explicit
JSON `ok: false` or `pass: false`. `--log-dir` writes separate full stdout
and stderr logs for each subprocess. The default stops at the first failed
gate. With `--continue-on-error`, all selected gates run. Evaluation exits
0 when every selected gate passes, 50 when artifact verification fails,
and 1 for other gate failures. Evaluation leaves run state untouched.

For both `opt profile capture` and `opt kernel trace`, `--device` defaults to
`npu:0` for Ascend tasks and `cuda:0` otherwise. Graph and kernel traces use NPU
events on Ascend and CUDA events on GPU. Profile capture retries the native
profiler with device graph replay disabled when no device rows appear or their
total is less than 5% of the median profiled step time multiplied by the step
count. If attribution is still low, capture falls back to per-launch device
events. Both timing windows use the same execution mode. On Ascend, capture
uses the CANN profiler when available and per-launch NPU events otherwise.

Profile capture collects TTGIR for compiled programs on GPU targets that emit it.
Use `--no-ttgir` to omit it on those targets. Capture automatically omits TTGIR on Ascend.

`flagmega opt gate --stage done` and `flagmega opt brief` require a current
`artifact_sha256` that matches the measured best build. Archive checks can opt in to
historical matching with `verify_published(..., allow_superseded=True)`. The stored
historical kernel hash must match the current generated kernel export's SHA-256.

`opt loop artifact` runs a source hygiene scan and compiles two synthetic projection
shapes for both SM90 and SM120 on CPU. A generalization failure returns exit code
10. The recorded generalization check is unwaivable in both optimization phases.

Executable builds made with `compile`, `resume`, or `replay` in a dispatched job save the
reached distribution proposal (`distribution_candidates`), auto-distribution output
(`distributed`), and final `bufferized_tir` IR to `$FLAGMEGA_JOB_DIR/ir/`. These paths use
the [compiler output states](stages.md). The manifest records the artifact digest and each
boundary's stage, dialect, semantic hash, and relative filenames for `final.py` and its
`.il` or `.script` companion. Later captures in the same job get their own `ir-*` directory.
Both `opt loop artifact` and `opt analyze` report the matching manifest when available.
Capture writes only IR and the evidence manifest.

Use `--dump-stages all` on the build command to include its input and every boundary it
reaches. Use `--dump-stages auto-distributed,bufferized_tir` to require those two
boundaries, or `--dump-stages none` to disable capture. A resumed build can capture its
starting checkpoint and the stages it runs from there.

Stage transitions, the loop decision, and the report are also gated on evidence: a refusal is
`optimize_evidence_missing` (exit 1) and carries the whole requirement list, so one answer tells
the orchestrator everything it still has to record.

Exit codes: 0 success, 1 refused by the state, 10 invalid task or input, 30 a decision the user
must make, 40 a figure that failed validation, 50 artifact verification failed, 60 job or
resource failure.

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

Starts an Ollama-compatible HTTP server (default `127.0.0.1:11434`) backed by verified
FlagMega executable artifacts. When `MODEL` is a Hugging Face repository (`owner/repo`,
`owner/repo:dtype`, `hf://owner/repo`, `https://huggingface.co/owner/repo`) or ModelScope
repository (`ms://owner/repo`, `https://modelscope.cn/models/owner/repo`), `flagmega serve`
reads `flagmega-hub.json` (`flagmega.hub-index/v1`) from the index branch, detects the
exact accelerator card model (or uses explicit `--hardware`, such as `nvidia-rtx5060ti`,
`nvidia-h800-sxm`, or `amd-r9700`), downloads only the matching variant branch (whose root
contains `artifact.json`) and tokenizer files, verifies the artifact sections and manifest,
and caches it under `--models-dir` (default `~/.cache/flagmega/models`). Bare architecture
names such as `nvidia-sm120` are rejected because FlagMega artifacts are specialized per
card model.

Speculative decoding is enabled for eligible greedy requests when the verified
artifact declares a provider and CUDA graphs are enabled. Bundled DFlash2
requires `temperature=0`. Use `--no-speculative-decoding` for standard greedy decoding.

Supported HTTP endpoints include Ollama's `/`, `/api/version`, `/api/tags`, `/api/ps`,
`/api/show`, `/api/pull`, `/api/delete`, `/api/generate`, and `/api/chat`, plus
`/api/hardware` and OpenAI-compatible `/v1/models`, `/v1/chat/completions`, and
`/v1/completions`. See [Serving](../guides/serving.md) for Hub repository layout details.

## Examples

```sh
# Inspect a checkpoint
flagmega verify imported.py --expect-stage imported --json

# Stop before distribution commits
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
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

## Next

- [Stages](stages.md) — the names accepted by `stage` and `--stop-after`.
- [Artifact format](artifact-format.md) — what `artifact verify` checks.
- [Environment](environment.md) — variables that affect install and tests.
