# ggml-flagos

`ggml-flagos` is an out-of-tree [FlagOS](https://github.com/flagos-ai) ggml backend for unmodified [llama.cpp](https://github.com/ggml-org/llama.cpp). It builds a single dynamically loaded ggml backend (`libggml-flagos.so`) plus per-vendor hardware provider plugins (`libflagos-provider-<vendor>.{so,dylib}`), so a shared L0 runtime core is combined with isolated `dlopen` vendor plugins.

![ggml-flagos architecture](assets/architecture-light.svg)

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} Overview
:link: overview/overview
:link-type: doc

What ggml-flagos is, why it exists, and how the plugin boundary is drawn.
:::

:::{grid-item-card} Supported hardware
:link: overview/supported-hardware
:link-type: doc

Hardware providers, operator coverage, and load-time weight conversion.
:::

:::{grid-item-card} Requirements
:link: getting_started/requirements
:link-type: doc

Toolchain, SDK and runtime prerequisites for each provider.
:::

:::{grid-item-card} Install
:link: getting_started/install
:link-type: doc

Build the backend and its provider plugins, then install them.
:::

:::{grid-item-card} Quick start
:link: user_guide/quick-start
:link-type: doc

Load the backend into stock llama.cpp binaries and run a first model.
:::

:::{grid-item-card} Runtime configuration
:link: user_guide/runtime-configuration
:link-type: doc

Core and provider environment switches that control loading and scheduling.
:::

:::{grid-item-card} Testing
:link: user_guide/testing
:link-type: doc

Validation harnesses, acceptance criteria and CI coverage.
:::

:::{grid-item-card} Performance
:link: user_guide/performance
:link-type: doc

Measured throughput, serving latency and quality results per provider.
:::

:::{grid-item-card} Reference
:link: references/reference
:link-type: doc

Repository layout, community channels and license terms.
:::
::::

## Project links

- **Repository**: [flagos-ai/ggml-flagos](https://github.com/flagos-ai/ggml-flagos)
- **FlagOS**: [flagos-ai](https://github.com/flagos-ai)
- **FlagTree**: [flagos-ai/FlagTree](https://github.com/flagos-ai/FlagTree)
- **FlagGems**: [flagos-ai/FlagGems](https://github.com/flagos-ai/FlagGems)
- **llama.cpp**: [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)
- **License**: Apache License 2.0

---

```{toctree}
:caption: 📚 Guides
:maxdepth: 5
:hidden:

overview/overview.md
overview/supported-hardware.md
getting_started/requirements.md
getting_started/install.md
user_guide/quick-start.md
user_guide/runtime-configuration.md
user_guide/testing.md
user_guide/performance.md
references/reference.md
```
