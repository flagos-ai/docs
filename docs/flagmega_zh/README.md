<p align="center">
  <img src="docs/assets/banner.svg" alt="FlagMega — a staged model compiler for FlagTree" width="100%">
</p>

<p align="center">
  <a href="https://github.com/flagos-ai/FlagMega/actions/workflows/flagmega-ci.yml"><img src="https://github.com/flagos-ai/FlagMega/actions/workflows/flagmega-ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/flagos-ai/FlagMega/actions/workflows/docs.yml"><img src="https://github.com/flagos-ai/FlagMega/actions/workflows/docs.yml/badge.svg?branch=main" alt="Docs"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License"></a>
  <a href="docs/start/installation.md"><img src="https://img.shields.io/badge/python-3.10%2B-3776AB" alt="Python 3.10+"></a>
  <a href="docs/design/03-targets-and-codegen.md"><img src="https://img.shields.io/badge/backends-NVIDIA%20%7C%20AMD%20%7C%20Iluvatar-76B900" alt="Backends"></a>
  <a href="docs/community/qq.md"><img src="https://img.shields.io/badge/QQ%20group-1085142103-12B7F5" alt="QQ group 1085142103"></a>
</p>

<h1 align="center">FlagMega</h1>

<p align="center"><b>A staged model compiler and runtime for <a href="https://github.com/flagos-ai/FlagTree">FlagTree</a> — with an IR you can stop, edit, and resume.</b></p>

FlagMega imports a model checkpoint into typed Python IR, rewrites the graph, selects
distribution and kernel implementations for the target, lowers to TIR, and plans runtime
buffers. It emits an executable artifact: generated Triton kernels, a manifest, and packed
read-only weights.

The difference is the **boundary**. Every compiler stage ends at a checkpoint you can read,
diff, edit, and resume — by hand, in CI, or by a coding agent. You do not have to accept the
compiler's decisions; you can open the decision, change it, and continue from where it stopped.

- [Why FlagMega](#why-flagmega)
- [See it work](#see-it-work) · [Compile a model](#compile-a-model)
- [Hand it to an agent](#hand-it-to-an-agent) · [Community](#community)
- [Measured results](#measured-results) · [Examples](#examples)
- [Supported today](#supported-today) · [Documentation](#documentation)
- [License](#license)

## Why FlagMega

| | |
| --- | --- |
| **Editable at every stage** | Python IR is an executable serialization format, not a debug dump. Emit a stage, edit it, verify it, resume. `flagmega stage`, `resume`, `replay`, `diff`, `select`. |
| **One IR, two codegen backends** | The same buffer plan and call ABI produce Triton Python (default) or C++ against FTT, a small C++20 header library for static-shape vector and tensor ops (see [the third-party license](src/flagmega/codegen/cpp/ftt/THIRD-PARTY-LICENSE)). Backend choice is recorded in the artifact. |
| **Numerical contracts are explicit** | Import profiles name their source runtime (`nncase`, vLLM levels). Rounding boundaries are preserved through fusion and lowering; relaxed transforms are labeled as relaxed. |
| **Agent-ready by construction** | Every command has a stable JSON envelope (`flagmega.cli/v1`) and typed exit codes. `AGENTS.md`, `llms.txt`, and the `flagmega-developer` skill give an agent a short contract; `flagmega opt` enforces the optimization workflow in code. |
| **Proof, not adjectives** | Examples ship measured numbers, matched baselines, and artifacts you can inspect. Where the result is a tie, it is reported as a tie. |

```{mermaid}
flowchart LR
  A["Checkpoint<br/>safetensors / GGUF"] --> B["Import<br/>typed Python IR"]
  B --> C["Rewrite<br/>decompose · fuse · pack"]
  C --> D["Select<br/>distribution · kernels"]
  D --> E["Lower<br/>TIR · buffer plan"]
  E --> F["Artifact<br/>kernels · manifest · rdata"]
  C -. "stop · edit · resume" .-> C
  D -. "stop · edit · resume" .-> D
```

## See it work

Thirty seconds, no GPU path. The IR is ordinary Python; `verify` loads it and checks its
schema and SSA form.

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

flagmega verify silu.py
flagmega inspect silu.py --json
```

`verify` prints the stage, dialect, semantic hash, and node count. `inspect --json` adds
metadata, constant recipes, and selection points. The same checkpoint shape is what every
compiler stage consumes and produces.

## Compile a model

Install FlagTree for your backend first, then FlagMega (full matrix in
[Installation](docs/start/installation.md)):

```sh
git clone https://github.com/flagos-ai/FlagMega.git
cd FlagMega
python -m pip install -e '.[safetensors]'
flagmega --help
```

Compile, verify, and run a batch-one decode step — the H800 example, abbreviated:

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"

python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

The saved output contains logits, the greedy next token, and the paged KV cache after the
step. For the full walkthrough, including prerequisites and how to read the result, see
[Your first model](docs/start/first-model.md).

## Hand it to an agent

FlagMega is designed to be driven by a coding agent without a bespoke API: the CLI is the
API, the IR is the edit surface, and every boundary is a file.

1. Put an agent in the repository. It reads [`AGENTS.md`](AGENTS.md) — the short contract:
   commands, guardrails, and what counts as done.
2. For optimization, point it at
   [`skills/flagmega-developer/`](skills/flagmega-developer/SKILL.md). The skill drives
   `flagmega opt`, a state machine that measures SOTA, runs graph- and kernel-level loops,
   and refuses any step or number it cannot verify.
3. Hand it a goal, not a diff. For example:

```text
Work in this FlagMega checkout. Read AGENTS.md first.

Goal: compile <checkpoint> for <target> and produce a verified artifact.
Constraints:
- Use the `flagmega` CLI for every compiler action; add `--json` when parsing output.
- Stop at a boundary with --stop-after, edit only the emitted Python IR, then resume.
- Run `flagmega artifact verify` before claiming success.
- Report measured numbers only. Never estimate, copy, or round a result into a claim.

Deliverable: the artifact path, the verify output, one decode run, and a short report
of what you changed and why.
```

The agent can then: import → stop → edit → verify → resume → verify artifact → run →
measure. [`docs/agents/`](docs/agents/README.md) has the full integration guide and a
[prompt library](docs/agents/prompts.md).

Use [`flagmega query`](docs/reference/cli.md#query) to locate operators, targets,
stages, and source symbols from a checkout.

## Community

- **QQ group: [1085142103](docs/community/qq.md)** — the fastest place to ask about
  FlagTree/FlagMega, share a trace, or report a target-specific failure. When asking,
  include the command, target, stage, and the full error.
- **Issues:** <https://github.com/flagos-ai/FlagMega/issues> — reproducible bugs, doc
  errors, and feature requests. A failing command plus its JSON error is ideal.
- **Contributing:** [`CONTRIBUTING.md`](CONTRIBUTING.md) — setup, tests, doc rules, and the
  review checklist.

## Measured results

Qwen3.8 27B IQ4_XS on one **RTX 5060 Ti 16 GB** (default clocks), greedy sampling,
against upstream `llama.cpp` at a pinned commit, same checkpoint and prompt. Full method,
per-step breakdown, and limitations in the
[example](examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md).

| Condition | FlagMega | llama.cpp | Reading |
| --- | ---: | ---: | --- |
| Plain decode, 1 token/step | 28.27 tok/s | 28.2 tok/s | level |
| MTP k = 3, raw prompt | 49.353 / 49.320 tok/s | 49.192 / 49.355 tok/s | tie |
| MTP k = 3, GGUF chat template | 45.604 / 45.603 tok/s | 42.596 / 42.400 tok/s | +7.1% |

The raw-prompt MTP result is a **tie, not a win** — two runs on each side, means within
0.13%. The chat-template result is ahead. Both are reported here because a benchmark page
that only shows wins is not a benchmark page.

## Examples

| Example | Model | Hardware | What it teaches |
| --- | --- | --- | --- |
| [01 · Llama 3.2 1B BF16](examples/01-llama3.2-1b/nvidia-h800-bf16/README.md) | Llama 3.2 1B | NVIDIA H800 (SM90) | The end-to-end path: compile, verify, run, read logits and KV state |
| [02 · Qwen3 1.7B BF16](examples/02-qwen3-1.7b/amd-rdna-bf16/README.md) | Qwen3 1.7B | AMD RDNA3/RDNA4 | The AMD backend, a scripted run, and decode benchmarking |
| [03 · Qwen3.8 27B IQ4_XS](examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) | Qwen3.8 27B | NVIDIA RTX 5060 Ti (SM120) | Quantized weight streaming, MTP speculation, matched benchmarking, figure provenance |
| [03 · Qwen3.8 27B IQ4_XS (AMD)](examples/03-qwen3.8-27b/amd-rdna-iq4/README.md) | Qwen3.8 27B | AMD R9700 / W7900 (RDNA4/RDNA3) | A 64-layer IQ4 megakernel on RDNA, 1.12-1.15x llama.cpp HIP |

All examples are runnable; each README states its checkpoint, environment, commands, and
what is measured. [`examples/README.md`](examples/README.md) is the index.

## Supported today

**Models** — importers resolve by `config.json` (`architectures` / `model_type`). Format
support is `safetensors` (directory) or `GGUF`, installed as extras.

| Family | Importer | Entry |
| --- | --- | --- |
| Llama 3.x | `llama3` | `main` |
| Qwen3 | `qwen3` | `main` |
| Qwen3.5 dense | `qwen3.5` | `main`, optional `mtp_draft` for NextN GGUF |
| Qwen3.5 / Qwen3.8 MoE | `qwen3.5_moe` | `main` |
| Qwen Image 2.1 transformer | `qwen_image_21_dit` | `encode_condition`, `denoise_step` |

Text decoders use bounded Ragged token, sequence, and logits dimensions. Select `--bucket decode`
for a single-token artifact, or compile the enabled interval buckets into one executable.

**Targets** — `nvidia-sm90`, `nvidia-sm89`, `nvidia-sm120`, `amd-gfx1100`,
`amd-gfx1151`, `amd-gfx1201`, `iluvatar-bi-v150`, `ascend-910`, `espressif-esp32p4`, `hexagon-v73`, `hexagon-v81`. See [Targets](docs/design/03-targets-and-codegen.md).

**Backends** — Triton Language Extensions (TLE) kernels by default; an ahead-of-time C++
backend through FTT. Both consume the same buffer plan and call ABI.

## Documentation

Browse the [FlagMega documentation site](https://flagos-ai.github.io/FlagMega/) for
the [Design Review Hub](docs/design/index.md) and live
[Code Atlas](https://flagos-ai.github.io/FlagMega/atlas/).

Start with the path that matches what you are doing:

| Path | Start here | Time |
| --- | --- | --- |
| Run a model | [Installation](docs/start/installation.md) → [Quickstart](docs/start/quickstart.md) → [First model](docs/start/first-model.md) | ~30 min |
| Understand the compiler | [Architecture](docs/design/00-architecture.md) → [Pipeline](docs/design/02-pipeline-and-selection.md) → [IR](docs/design/01-ir-and-dialects.md) → [Targets](docs/design/03-targets-and-codegen.md) | ~50 min |
| Review a design change | [Design Review Hub](docs/design/index.md) → [Code Atlas](https://flagos-ai.github.io/FlagMega/atlas/) → [Review Radar](https://flagos-ai.github.io/FlagMega/atlas/radar/) | ~10 min to get oriented |
| Change decisions | [Edit and resume](docs/guides/edit-and-resume.md) → [Artifacts](docs/guides/artifacts.md) | ~20 min |
| Drive it with an agent | [Agent guide](docs/agents/README.md) → [Prompts](docs/agents/prompts.md) → [Skill](docs/agents/skill.md) | ~15 min |
| Look up a command | [CLI reference](docs/reference/cli.md) → [Stages](docs/reference/stages.md) | — |

The [model and artifact catalog](https://flagos-ai.github.io/FlagMega/models/) lists runnable
configurations and published downloads. The [vendor guide](docs/vendors/index.md) covers
backend integration. See [`llms.txt`](llms.txt) for the machine-readable index.

## Repository layout

| Directory | Contents |
| --- | --- |
| [`src/flagmega/`](src/flagmega/) | Python package and CLI: importers, IR, passes, targets, codegen, artifacts, runtime, serving |
| [`tests/`](tests/) | Compiler, codegen, runtime, numerical, and CLI tests, organized by subsystem |
| [`examples/`](examples/) | Runnable model tutorials with measured results and figure provenance |
| [`skills/flagmega-developer/`](skills/flagmega-developer/) | The optimization skill: orchestrator contract, references, and expert/job prompts for `flagmega opt` |
| [`docs/`](docs/) | The documentation set this README routes into |

## License

Apache License 2.0. See [`LICENSE`](LICENSE).
