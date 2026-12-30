# FlagMega

FlagMega is a staged model compiler and runtime for [FlagTree](https://github.com/flagos-ai/FlagTree) — an agent-driven, multi-backend AI compiler from model to optimized megakernels.

It imports a model checkpoint into typed Python IR, rewrites the graph, selects distribution and kernel implementations for the target, lowers to TIR, and plans runtime buffers. What it emits is an executable artifact: generated Triton (or C++) kernels, a manifest, and packed read-only weights.

The difference is the **boundary**. Every compiler stage ends at a checkpoint you can read, diff, edit and resume — by hand, in CI, or by a coding agent. You do not have to accept the compiler's decisions: you can open the decision, change it, and continue from where it stopped.

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} Overview
:link: overview/overview
:link-type: doc

What FlagMega is, the two-layer install model, and why the pipeline is editable.
:::

:::{grid-item-card} Installation
:link: getting_started/install
:link-type: doc

Build the pinned FlagTree backend, then install the `flagmega` CLI.
:::

:::{grid-item-card} Quickstart
:link: getting_started/quickstart
:link-type: doc

Build, verify and diff an IR checkpoint without a GPU; then compile and run a real model.
:::

:::{grid-item-card} Pipeline
:link: user_guide/pipeline
:link-type: doc

Named stages, checked boundaries, and the three ways to drive the compiler.
:::

:::{grid-item-card} Targets
:link: user_guide/targets
:link-type: doc

The target matrix, what a target owns, and the two codegen backends.
:::

:::{grid-item-card} Agent guide
:link: user_guide/agent
:link-type: doc

Drive FlagMega from a coding agent: JSON contract, exit codes, guardrails.
:::

:::{grid-item-card} Serving
:link: user_guide/serving
:link-type: doc

Pull hardware-matched artifacts and serve an Ollama-compatible HTTP API or run the interactive chat CLI.
:::
::::

## Project links

- **Repository**: [flagos-ai/FlagMega](https://github.com/flagos-ai/FlagMega)
- **Compiler base**: [flagos-ai/FlagTree](https://github.com/flagos-ai/FlagTree)
- **FEP**: [FEP-0163 FlagMega model compilation](https://github.com/flagos-ai/community/blob/main/fep/sig-compiler/0163-flagmega-model-compilation.md)
- **License**: Apache-2.0

---

```{toctree}
:caption: 📑 Release Notes
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 Guides
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/install.md
getting_started/quickstart.md
user_guide/pipeline.md
user_guide/ir.md
user_guide/targets.md
user_guide/agent.md
user_guide/serving.md
references/cli.md
```
