# Troubleshooting

Work from the outside in: install → import → compile → codegen → artifact → runtime. Each
layer has distinct errors, and the CLI's exit code tells you which layer failed.

## Install

### `GLIBCXX_3.4.30 not found` when importing `triton`

FlagTree's `libtriton.so` was built against a newer C++ runtime than your environment's
`libstdc++`.

```sh
strings "${CONDA_PREFIX:-/usr}/lib/libstdc++.so.6" | grep GLIBCXX_3.4.3
```

If `GLIBCXX_3.4.30` is missing:

- install a newer `libstdcxx-ng` into the environment (for Conda:
  `conda install -c conda-forge libstdcxx-ng`), or
- point `LD_LIBRARY_PATH` at the toolchain's `libstdc++` for the compile session.

Do not replace the system `libstdc++` in place; use an environment. This failure occurs at
import, before any FlagMega code runs.

### `No module named flagmega`

You are outside the checkout without an install. Either install from the checkout
(`python -m pip install -e .`) or, for development only, run with `PYTHONPATH=src`.

### `flagmega: command not found`

The console script is not on `PATH`, or you are in a different environment. Use
`python -m flagmega` to confirm the package, then reinstall with
`python -m pip install -e .` from the checkout.

### FlagTree and FlagMega disagree

A FlagTree upgrade can change target behavior or generated source. Reinstall FlagTree at the
pinned revision, then reinstall FlagMega. Regenerate artifacts; do not reuse an artifact
across incompatible revisions.

## Import

### `FlagMega has no ... importer for architectures=..., model_type=...`

The family is not supported, or `--model` points at the wrong directory. Point at the
directory containing `config.json`. The error names the keys it saw; compare them with the
table in [Import](guides/import.md).

### `Importer dispatch is ambiguous`

Two registry entries match. This is a compiler bug; report the config keys. Do not work around
it by editing the checkpoint.

### `Importer ... supports layer import but has no full-model importer`

Use `--layer` for a checkpoint supported by a layer importer. Check the model configuration
and its weight format for full-model support.

### `--numerical-profile does not match the saved IR`

Re-import the checkpoint with the intended numerical profile before compiling it.

### GGUF checkpoint is rejected

Install the `.[gguf]` extra. A safetensors directory needs `.[safetensors]`.

## Compile

### `Unknown FlagMega target '...'`

The target is not registered in this build. `python -m flagmega --help` lists the choices.
Check for a typo and for a FlagTree/FlagMega revision mismatch.

### `Target '...' does not support explicit placements.`

You passed `--placement` to a target without `with_placement`. Remove the flag or use a
target that supports it.

### `Dump flags require CompileOptions.work_dir (CLI: --work-dir).`

Add `--work-dir DIR` when using `--dump-flags` or `--emit-every-stage`.

### `Unknown compiler stop boundary '...'`

`--stop-after` accepts a stage name, a group name, or an output state. Check
[Stages](reference/stages.md). The error is raised before the pipeline runs, so no
decisions were frozen.

### `Changing bufferize optimization level requires resuming before Bufferize`

The buffer plan is a closed contract. Resume from a checkpoint before `bufferize` and set
`--bufferize-opt-level` there.

### Exit code 30 / `ReviewRequired`

`--require-review` stopped at a selection point. Inspect the checkpoint, choose or edit, then
resume. Do not retry the same command hoping for a different result.

### Out of memory during packing

The compiler holds the source checkpoint and writes the packed image. Use
`--rdata-cache-dir` to reuse an image, close other jobs, or compile a layer first to validate
the path.

## Codegen

### `A kernel family without a C++ template raises at compile time`

A C++ package must be entirely C++ or entirely Triton. Either select the Triton backend or add
the missing template; there is no per-kernel fallback by design.

### `A hand-edited or stale .so is rejected`

The C++ library is a hashed section. Regenerate the artifact; do not patch the library.

### `--cpp-max-registers` rejected

The limit is 1–255 and applies to the C++ backend on NVIDIA. Check the value and the backend.

## Artifact

### `Executable artifacts with readonly-data buffers require a checkpoint`

You compiled edited IR with `--emit-executable` but no `--checkpoint`. Add the source
checkpoint so the compiler can materialize the packed image.

### `artifact verify` fails

The manifest and a section disagree, or a file is missing. Regenerate. Do not edit
`artifact.json` or a section; both are hashed.

### `RuntimeContractError` on `artifact run`

Check the input count and `--steps`: a stateful artifact expects one reusable input or exactly
`--steps` inputs. A non-positive `--steps` is rejected. The runtime also requires PyTorch for
tensor serialization.

### The artifact runs on the wrong device

Pass `--device` explicitly. A target compiled for one architecture is not portable to
another; the manifest records the target.

## Tests

| Symptom | Meaning |
| --- | --- |
| GPU tests skip | No visible GPU, or the backend build is absent. |
| `gpu_exclusive` fails with a busy device | Another process holds a CUDA context; use an idle GPU. |
| `multi_gpu` fails on one GPU | The test needs multiple physical GPUs. |
| `requires_flagcx` fails | FlagTree was built without FlagCX, or NCCL is missing. |
| CPU suite is slow or flaky with `-n 32` | Thread oversubscription; set `OMP_NUM_THREADS=1`, `MKL_NUM_THREADS=1`, `OPENBLAS_NUM_THREADS=1`. |

See [Environment](reference/environment.md) for the exact CPU command.

## Reporting a problem

Include:

1. The exact command and its full output.
2. `flagmega --json` output if the command supports it.
3. Target, stage, and artifact status.
4. FlagTree revision (`ci/flagtree-ref.txt`) and how it was built.
5. GPU model, driver, and PyTorch build.
6. Whether the failure is reproducible on a clean artifact.

Ask in [QQ group 1085142103](community/qq.md) for a quick look, or open an issue for a
reproducible bug.

## Next

- [Installation](start/installation.md) — the intended environment.
- [CLI reference](reference/cli.md) — exit codes and flags.
- [FAQ](faq.md) — questions that are not failures.
