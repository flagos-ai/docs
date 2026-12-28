# Overview

FlagMega is a staged model compiler and runtime for FlagTree. It turns a model checkpoint into a verified executable artifact — generated kernels, a manifest, and packed read-only weights — and it lets you stop at any stage boundary, edit the intermediate representation, and resume.

## Two layers

| Layer | Provides |
| --- | --- |
| **FlagTree** | The Triton/TLE toolchain and the backend runtime (per-chip codegen, TLE language extensions). |
| **FlagMega** | The compiler and the `flagmega` CLI on top of it: importers, typed Python IR, passes, targets, codegen, artifacts, runtime, serving. |

Install FlagTree **first** and FlagMega **second**. If the order is reversed, the `flagmega` console script may resolve to a bundled copy instead of this checkout's package. See [Installation](../getting_started/install.md).

## Why FlagMega

| Property | What it gives you |
| --- | --- |
| Editable at every stage | Python IR is an executable serialization format, not a debug dump. Emit a stage, edit it, verify it, resume — `flagmega stage`, `resume`, `replay`, `diff`, `select`. |
| One IR, two codegen backends | The same buffer plan and call ABI produce Triton Python (default) or C++ against FTT, a C++20 header library for static-shape vector and tensor ops. The backend choice is recorded in the artifact. |
| Numerical contracts are explicit | Import profiles name their source runtime (nncase, vLLM levels). Rounding boundaries are preserved through fusion and lowering; relaxed transforms are labeled as relaxed. |
| Agent-ready by construction | Every command has a stable JSON envelope (`flagmega.cli/v1`) and typed exit codes. `AGENTS.md`, `llms.txt` and the `flagmega-developer` skill give an agent a short contract; `flagmega opt` enforces the optimization workflow in code. |
| Proof, not adjectives | Examples ship measured numbers, matched baselines and artifacts you can inspect. Where the result is a tie, it is reported as a tie. |

## The pipeline at a glance

A compile walks named stages. Each stage reads a module at one state, transforms it, verifies it, and writes a new state; the input and output states are part of the stage's identity, so an edit cannot silently skip a boundary.

| Phase | What happens |
| --- | --- |
| Import | `config.json` is dispatched to the model importer; the graph becomes typed Python IR (`high_level`, stage `imported`). |
| Rewrite | Gated/attention decomposition, norm/stat fusion, packing, constant handling. |
| Select | Distribution and kernel implementations are proposed and chosen for the target (selection points). |
| Lower | The selected graph becomes TIR, then a buffer plan and call schedule (`bufferized_tir`). |
| Emit | Generated kernels, `ir/final.py`, the manifest, and packed read-only weights. |

The pipeline registers 46 stages in total, with intermediate states such as `call_invariants_hoisted`, `stats_combined`, `qkv_combine_lowered`, `frozen_constants`, `selected_microkernels` and `scheduled_tir`. [Pipeline](../user_guide/pipeline.md) explains the guarantees; the exhaustive table lives in the upstream stages reference.

## Targets and codegen backends

| Target | Machine | Typical hardware | Codegen platform |
| --- | --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 | NVIDIA |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 | NVIDIA |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 series (e.g. 5060 Ti) | NVIDIA |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 | AMD |
| `amd-gfx1201` | RDNA4 | RX 9070 | AMD |
| `iluvatar-bi-v150` | BI-V150 | Iluvatar BI-V150 | Iluvatar |
| `ascend-910` | Ascend 910 | Ascend 910B / 910C | CANN with torch-npu |
| `esp32-p4` | ESP32-P4 | Espressif ESP32-P4 (edge) | ESP-IDF / TLE micro |

Two codegen backends consume the same package descriptor: Triton (default, `--codegen-backend triton`) and C++ (`--codegen-backend cpp`, built against the FTT header library). A package is entirely one backend; a kernel family without a C++ template fails at compile time rather than silently falling back. Details in [Targets](../user_guide/targets.md).

## Examples

| Example | Model | Hardware | What it teaches |
| --- | --- | --- | --- |
| 01 | Llama 3.2 1B BF16 | NVIDIA H800 (SM90) | The end-to-end path: compile, verify, run, read logits and KV state |
| 02 | Qwen3 1.7B BF16 | AMD RDNA3 / RDNA4 | The AMD backend, a scripted run, decode benchmarking |
| 03 | Qwen3.8 27B IQ4_XS | NVIDIA RTX 5060 Ti (SM120) | Quantized weight streaming, MTP speculation, matched benchmarking |
| 03 | Qwen3.8 27B IQ4_XS | AMD R9700 / W7900 (RDNA4 / RDNA3) | A 64-layer IQ4 megakernel on RDNA, 1.12–1.15× llama.cpp HIP |

## Release status

FlagMega v0.1 ships as the `v0.1.0` tag. See [Release notes](../release_notes/release-notes.md).

## Next

- [Installation](../getting_started/install.md) — build FlagTree, install the CLI.
- [Quickstart](../getting_started/quickstart.md) — IR in five minutes, no GPU.
- [Pipeline](../user_guide/pipeline.md) — stages, boundaries, and how to drive them.
