# Contributing to FlagMega

FlagMega is a compiler and runtime for FlagTree. Contributions are welcome: bug reports,
documentation fixes, tests, importer support, target support, and compiler changes.

By contributing, you agree that your contribution is licensed under
[Apache License 2.0](LICENSE).

## Before you start

- Read [`AGENTS.md`](AGENTS.md) if you use a coding agent; it is the short contract for
  working in this repository.
- Read [`docs/design/00-architecture.md`](docs/design/00-architecture.md) for the L0–L6
  layer DAG, zero-legacy boundary contracts, 5-axis directory taxonomy, and lint rules.
- Read [`docs/README.md`](docs/README.md) for the documentation map.
- For a substantial change, open an issue first and describe the use case, the target, and
  the acceptance criterion. A failed experiment is easier to accept than a surprise refactor.

## Development setup

FlagTree first, FlagMega second, at the pinned revision:

```sh
git clone https://github.com/flagos-ai/FlagTree.git
git -C FlagTree checkout "$(cat FlagMega/ci/flagtree-ref.txt)"
python -m pip install -r FlagTree/python/requirements.txt
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree

git clone https://github.com/flagos-ai/FlagMega.git
cd FlagMega
python -m pip install -e '.[test]'
```

`python -m pip install -e '.[safetensors,gguf,chat,test]'` installs every extra. For a
source-only loop, `PYTHONPATH=src python -m flagmega ...` works, but do not report results
from an uninstalled tree.

## Tests

The suite is organized by subsystem under `tests/`. Markers are declared in
`pyproject.toml`:

| Marker | Meaning |
| --- | --- |
| `gpu` | Needs a physical GPU. |
| `gpu_exclusive` | Needs a GPU without another active CUDA context. |
| `multi_gpu` | Needs multiple physical GPUs. |
| `nvidia` / `amd` | Needs that backend. |
| `requires_reflink` | Needs a reflink-capable filesystem. |
| `requires_flagcx` | Needs a FlagCX-enabled FlagTree. |

CPU suite (GPUs hidden, single-threaded math libraries):

```sh
CUDA_VISIBLE_DEVICES= OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python -m pytest -n 32 --dist worksteal -m 'not gpu and not multi_gpu'
```

Single-GPU suite on an idle device:

```sh
CUDA_VISIBLE_DEVICES=0 python -m pytest -m 'gpu and not multi_gpu'
```

`gpu_exclusive` tests run serially per GPU. Do not share a GPU between one of them and another
job.

Targeted runs are encouraged while iterating:

```sh
python -m pytest tests/cli -q
python -m pytest tests/codegen tests/runtime -q
python -m pytest tests/targets/test_amd_target.py -q
```

### What a change needs

- **Bug fix:** a regression test that fails before and passes after.
- **New importer:** a spec registration, a layer test on a small synthetic checkpoint, and a
  documented config key. Full-model support needs a full-model test or an explicit limitation.
- **New target:** registration, a CPU-constructible compile, target verification, and one
  negative case. GPU evidence is required to claim support.
- **New stage/pass:** input/output states, boundary validation, a unit test, and a pipeline
  test that reaches the next boundary.
- **Codegen change:** a test that compares emitted source or runs the kernel, plus a check
  that the manifest records the backend.
- **Documentation:** see below.

Do not weaken a verification or delete a failing test to make a change pass.

## Code layout

| Layer | Path | Responsibility |
| --- | --- | --- |
| L0 | `src/flagmega/io/` | Checkpoint storage and file integrity. |
| L1 | `src/flagmega/ir/`, `contracts/` | Typed IR, builders, verification, and extension protocols. |
| L2 | `src/flagmega/abi/`, `evaluator/`, `rules/`, `egraph/` | Execution package ABI, numerical materialization contracts, evaluation, and rewrite engines. |
| L3 | `src/flagmega/passes/`, `stages.py` | Common passes and named stage contracts. |
| L4 | `src/flagmega/dialects/`, `importer/`, `targets/`, `codegen/`, `artifacts/` | Operator and target plugins, backend emission, and artifact codecs. |
| L5 | `src/flagmega/runtime/` | `BaseCallGraphRuntime`, peer backend adapters, and device HALs. |
| L6 | `src/flagmega/hosting/`, `compiler.py`, `cli.py`, `serving/` | Host composition, per-compile sessions, and application entry points. |

Use `CompilerHost` to register compiler plugins and `RuntimeHost` to register
package adapters and HALs. Keep runtime verification on the typed ABI and
artifact reader paths. Architecture tests check the layer dependencies and
exercise artifact loading with compiler imports blocked.

Files follow the 5-axis orthogonal taxonomy (`Layer × Role × Platform (<vendor>/<arch>) ×
OpCategory × DataType/Format`) documented in
[`docs/design/00-architecture.md`](docs/design/00-architecture.md):

- Use canonical `<vendor>/<arch>/` directories (`nvidia/{sm89,sm90,sm120,common}`,
  `amd/{gfx1100,gfx1201,common}`, `ascend/{c220,common}`, `iluvatar/{bi_v150,common}`) — no
  `corex`/`ascend_910` source paths and no `sys.meta_path` import-hook shims.
- Omit redundant role/platform affixes (`_renderer`, `_provider`, `_implementations`, chip
  prefixes inside `<vendor>/<arch>/`), start pass/rule modules with an action verb, and keep
  non-op-enum directories to at most 20 direct `.py` files.
- Keep native `.cu`/`.cpp`/`.h` sources in asset/FTT directories, and reserve leading
  underscores for Jinja partials (`kernels/_shared/`), `__init__.py`, `__main__.py`, and
  `_version.py`.

Use the [Design Review Hub](docs/design/index.md) to find the contract for the subsystem
you are changing. Backend integrations start with the [vendor guide](docs/vendors/index.md).

Before opening a PR, run the 16-rule architecture, taxonomy, static, and style gate
(including zero-baseline Ruff with `C901 <= 18` and `E501 <= 120`, no `# noqa: C901`/`E501`
escapes):

```sh
flagmega lint --json
ruff check src/flagmega
python scripts/generate_op_stubs.py --check
python scripts/check_docs_links.py
```

When you add or change an `@op_definition`, run `python scripts/generate_op_stubs.py --write`
to refresh the constructor and pattern signatures. Built-in dialect definitions live under
`src/flagmega/dialects/`, and reference evaluation handlers live under
`src/flagmega/evaluator/providers/`.

## Documentation rules

Documentation is part of the product. A page has a job:

1. **State the outcome and the time.** "You will get … Time: …".
2. **State the prerequisites.** Link them; do not repeat an install guide.
3. **Keep commands runnable.** Assume the repository root unless the page says otherwise.
4. **End with a next step.** A page that dead-ends is a page that will rot.
5. **Do not duplicate another page's job.** Link to it.
6. **Support claims.** A performance number carries its method; a behavior claim carries a
   command or a test.
7. **Mind the language.** The canonical docs are English; `README.zh-CN.md` is the Chinese
   landing page. Keep facts in sync between them.

Before opening a PR:

```sh
python scripts/check_docs_links.py
```

It resolves every relative link in the repository and every `#anchor`, including explicit
`<a id="...">` anchors. External links are not fetched, so open the ones you added once.

The documentation site builds with MkDocs Material:

```sh
python -m pip install -r docs/requirements.txt
mkdocs serve   # or: mkdocs build --strict
```

## Pull requests

Apply the [PR review guide](docs/guides/reviewing-changes.md) before opening or updating a
pull request. Use the PR template to record the checks and evidence that apply to your change.

- Keep the change scoped. A refactor plus a behavior change is two PRs.
- Describe the problem, the change, and the evidence.
- Include the exact test commands and their output summary.
- State the hardware and FlagTree revision for GPU results.
- Do not commit model weights, generated artifacts, `.local/` workspaces, or benchmark
  binaries. `.gitignore` covers the common cases; check `git status` before pushing.
- Do not include secrets, private paths, or unpublished checkpoints.

### Review checklist

- [ ] The change has a test or a documented reason it cannot.
- [ ] `flagmega lint --json` reports 0 findings across all 16 rules (`arch`, `taxonomy`, `static`, `style`).
- [ ] CPU tests pass; GPU claims name the hardware and revision.
- [ ] No verification was weakened, skipped, or made optional to pass.
- [ ] Public behavior changes are documented and, if breaking, called out.
- [ ] Errors remain typed and carry the stage/node context.
- [ ] Docs links resolve and commands match the current CLI.
- [ ] The diff contains no unrelated formatting churn.

## Community

- QQ group: **1085142103** — see [docs/community/qq.md](docs/community/qq.md).
- Issues: <https://github.com/flagos-ai/FlagMega/issues>.

Ask in the group for a quick look; open an issue for anything that should be searchable
later.
