# FAQ

## What is FlagMega?

A staged model compiler and runtime for FlagTree. It imports a checkpoint into typed Python
IR, rewrites and distributes the graph, lowers it to TIR, plans buffers, and emits an
executable artifact with generated kernels and packed weights. It also provides a small
runtime and a standalone chat CLI.

It is not a training framework and not a general-purpose serving engine.

## How does it relate to FlagTree?

FlagTree provides the Triton/TLE toolchain and the backend runtime. FlagMega is the compiler
and CLI on top of it. Install FlagTree first, FlagMega second. The reference FlagTree revision
is pinned in `ci/flagtree-ref.txt`.

## Is it a replacement for vLLM or llama.cpp?

No. It is a compiler with a small runtime. The examples compare against `llama.cpp` because a
compiler result needs a matched baseline, not because FlagMega is a drop-in llama.cpp
replacement. The comparison numbers are specific to the stated checkpoint, hardware, and
measurement boundary.

## Which models are supported?

Llama 3.x, Qwen3, Qwen3.5 dense (layer 0), Qwen3.5/Qwen3.8 MoE, GLM5 MoE, and DFlash. The
authoritative list, including config keys and modes, is in [Import](guides/import.md).
Unsupported families fail with a named importer error rather than a best-effort guess.

## Which hardware?

Targets: `nvidia-sm90`, `nvidia-sm89`, `nvidia-sm120`, `amd-gfx1100`, `amd-gfx1201`,
`iluvatar-bi-v150`, `iluvatar-mr100`. See [Targets](design/03-targets-and-codegen.md). The CLI defaults to
`nvidia-sm90`; pass `--target` explicitly.

## Do I need a GPU to try it?

For the IR path, no: build, `verify`, `inspect`, and `diff` do not need a GPU or weights. For
compilation to device code and execution, yes. The package still imports FlagTree's Triton, so
install FlagTree even for the IR path.

## Why Python IR instead of MLIR?

Python IR is an **executable serialization format**. It can be edited with ordinary tools,
diffed semantically, and resumed by a person or an agent without writing a parser. It also
lets a checkpoint carry typed builders and fusion definitions. This is a design choice for
editability and agent operation, not a claim that Python is a better compiler IR than MLIR.
The `Fusion`/`F.*` layer is modelled on nncase's IR style.

## Can I use it for training or fine-tuning?

No. It compiles and runs inference graphs. Fine-tuning, LoRA, and training are out of scope.

## Does it support batching or continuous prefill?

The import modes are `decode-1` (batch one, single token) and `prefill` (a static prompt
length). Prefill is a compiled-token causal scan, not continuous batching. If you need a
different prompt length, import a graph for that extent.

## Can I add a model or a target?

Yes. A model needs a `ModelImporterSpec` registered with its architecture/model-type keys and
an importer implementation. A target needs a machine/capability and the policies it owns. See
[Targets](design/03-targets-and-codegen.md) and `CONTRIBUTING.md`. Both need tests; a registration
without a test is not support.

## Is there a Python API?

Yes. The CLI is a thin layer over `flagmega.ir`, `flagmega.compiler.core.importer`, `flagmega.compiler`,
`flagmega.artifacts`, and `flagmega.runtime`. Prefer the CLI in reports and CI because it is
the reproducible interface.

## How do I know a result is trustworthy?

Look for the method: checkpoint hash, target, toolchain revision, measurement boundary,
matched baseline, numerical gate, and all runs including ties. The
[benchmarking guide](guides/benchmarking.md) is the standard. A number without a method is
an anecdote.

## Where do I ask?

[QQ group 1085142103](community/qq.md) for real-time discussion, or
[GitHub Issues](https://github.com/flagos-ai/FlagMega/issues) for a reproducible bug. Include
the command, target, stage, and full error.
