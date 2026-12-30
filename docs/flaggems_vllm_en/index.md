# FlagGems-vLLM Documentation

FlagGems-vLLM is a high-performance operator library for vLLM inference scenarios, part of the [FlagOS](https://flagos.io/) ecosystem. It provides 254 optimized Triton/FlagTree kernels covering MoE routing, Flash Attention variants, quantization, fused normalization/RoPE, and model-specific operators (Qwen4, DeepSeek-v4, RWKV, MiniMax M3), supporting **17 hardware backends** (NVIDIA, AMD, Ascend, Hygon, MetaX, Moore Threads, Cambricon, Enflame, Iluvatar, Kunlunxin, T-Head, Tsingmicro, Biren, SpacemiT, Sunrise, AIPU, ARM).

```{button-ref} getting_started/getting-started
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

Getting Started
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

Architecture, features, and the relationship with FlagGems and vllm-plugin-fl.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Getting Started
:link: getting_started/getting-started
:link-type: doc

Prerequisites, installation via `tools/setup.sh` or pip, and the 17-backend matrix.

+++
[Learn more »](getting_started/getting-started.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` User Guide
:link: user_guide/user-guide
:link-type: doc

Basic usage, vllm-plugin-fl integration, non-NVIDIA backends, debugging, and platform support.

+++
[Learn more »](user_guide/user-guide.md)
:::

:::{grid-item-card} {octicon}`beaker;1.5em;sd-mr-1` Testing & Benchmark
:link: user_guide/run-tests-and-benchmark
:link-type: doc

Unit tests, coverage, benchmark commands, performance results, and MiniMax M3 validation.

+++
[Learn more »](user_guide/run-tests-and-benchmark.md)
:::

::::

---

EVAS/EPOCH100 backend support is **planned (FEP-0218, Provisional)** and is not yet available in this release.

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
getting_started/getting-started.md
user_guide/user-guide.md
user_guide/run-tests-and-benchmark.md
```

```{toctree}
:caption: 📖 References
:maxdepth: 5
:hidden:

reference/operator_list.md
```
