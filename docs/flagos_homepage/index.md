---
sd_hide_title: true
---

# Documentation

:::{div} flagos-header
:align: center

# FlagOS

A unified, open-source system software stack designed for a variety of AI chips

[FlagOS Overview](overview.md){ .flagos-outline-btn }
:::

## FlagOS Core Libraries

````{grid} 1 1 1 1
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} Operator Libraries
:class-card: flagos-card-sd

High-performance operator libraries optimized for diverse hardware backends.

+++
:::{div} operator-item
**General-Purpose Operator Library**

**FlagGems**

Triton-based general-purpose operator library.

{{flaggems_url}}
:::

:::{div} operator-item
**Fused Operator Libraries**

**FlagGems-vllm**

Optimized vLLM operators for multiple backends.

[View Documentation →](https://docs.flagos.io/projects/FlagGems-vllm/en/latest/)
:::

:::{div} operator-item
**Multi-Domain Operator Libraries**

- **FlagDNN** — Deep learning operators. [View Documentation →](https://docs.flagos.io/projects/FlagDNN/en/latest/)
- **FlagBLAS** — BLAS numerical library. [View Documentation →](https://docs.flagos.io/projects/FlagBLAS/en/latest/)
- **FlagFFT** — GPU FFT library. [View Documentation →](https://docs.flagos.io/projects/FlagFFT/en/latest/)
- **FlagSparse** — Sparse computation. [View Documentation →](https://docs.flagos.io/projects/FlagSparse/en/latest/)
- **FlagTensor** — Tensor primitives. [View Documentation →](https://docs.flagos.io/projects/FlagTensor/en/latest/)
- **FlagAudio** — Audio processing. [View Documentation →](https://docs.flagos.io/projects/FlagAudio/en/latest/)
:::
```
````

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} Compiler
:class-card: flagos-card-sd

**FlagTree**

An open-source, unified compiler for multiple AI chips, advancing and expanding the Triton ecosystem across diverse hardware platforms.

+++
{{flagtree_url}}
```

```{grid-item-card} Training & Inference Framework
:class-card: flagos-card-sd

**FlagScale**

A comprehensive toolkit designed to support the entire lifecycle of large models, from training to inference and deployment.

+++
{{flagscale_url}}
```

```{grid-item-card} Communication Library
:class-card: flagos-card-sd

**FlagCX**

A scalable and adaptive unified communication library for cross-chip environments, delivering high-performance collective communication capabilities.

+++
{{flagcx_url}}
```
````

---

## FlagOS Plugins for Diverse Chips

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} vllm-plugin-FL
:class-card: flagos-card-sd

A plugin for the vLLM inference/serving framework, built on FlagOS's unified multi-chip backend.

+++
{{vllm_plugin_fl_url}}
```

```{grid-item-card} Megatron-LM-FL
:class-card: flagos-card-sd

A fork of Megatron-LM that introduces a plugin-based architecture for supporting diverse AI chips, built on top of FlagOS.

+++
{{megatron_lm_fl_url}}
```

```{grid-item-card} TransformerEngine-FL
:class-card: flagos-card-sd

A fork of TransformerEngine that introduces a plugin-based architecture for supporting diverse AI chips, built on top of FlagOS.

+++
{{transformer_engine_fl_url}}
```

```{grid-item-card} verl-FL
:class-card: flagos-card-sd

A fork of veRL that extends the upstream library with multi-chip/multi-hardware support via the FlagOS ecosystem.

+++
{{verl_fl_url}}
```

```{grid-item-card} PyTorch-Plugin-FL
:class-card: flagos-card-sd

A custom PyTorch device plugin based on the PrivateUse1 extension mechanism, registering FlagGems high-performance Triton operators as the flagos device backend.

+++
[View Documentation →](https://docs.flagos.io/projects/PyTorch-Plugin-FL/en/latest/){ .card-link-sd }
```

```{grid-item-card} sglang-plugin-FL
:class-card: flagos-card-sd

An out-of-tree (OOT) plugin for SGLang, built on FlagOS's unified multi-chip backend, extending SGLang's inference capabilities across diverse hardware platforms.

+++
{{sglang_plugin_fl_url}}
```
````

---

## FlagOS Domain-Specific Projects

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} FlagOS-Robo
:class-card: flagos-card-sd

An integrated training and inference framework for AI models used in robots, so-called Embodied Intelligence.

+++
{{flagos_robo_url}}
```

```{grid-item-card} FlagQuantum
:class-card: flagos-card-sd

A high-performance distributed quantum statevector simulator built on PyTorch, enabling quantum circuit simulation across multiple GPUs.

+++
{{flagquantum_url}}
```
````

---

## FlagOS Developer Tools

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} KernelGen
:class-card: flagos-card-sd

An operator auto-generation tool.

+++
{{kernelgen_url}}
```

```{grid-item-card} KernelGenBench
:class-card: flagos-card-sd

A benchmark framework for evaluating LLM and agent-based Triton kernel generation across multiple hardware platforms.

+++
{{kernelgenbench_url}}
```

```{grid-item-card} FlagOS Skills
:class-card: flagos-card-sd
:link: https://github.com/flagos-ai/skills

Compatible with Claude Code, Cursor, Codex, and any agent supporting the Agent Skills standard.

+++
[View Documentation →](https://github.com/flagos-ai/skills){ .card-link-sd }
```

```{grid-item-card} Online Laboratory
:class-card: flagos-card-sd

An online laboratory providing cloud-based development environments.

+++
{{onlinelaboratory_url}}
```
````

---

## FlagOS Platform Services

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} FlagRelease
:class-card: flagos-card-sd

An automated platform for the cross-chip migration and release of open-source large models.

+++
{{flagrelease_url}}
```

```{grid-item-card} FlagPerf
:class-card: flagos-card-sd

An integrated AI hardware evaluation engine.

+++
{{flagperf_url}}
```

```{grid-item-card} FlagCICD
:class-card: flagos-card-sd

A CI/CD toolchain that streamlines large-model development across diverse AI chips.

+++
{{flagcicd_url}}
```
````

---

:::{div} call-to-action
:align: center

## Start to Use FlagOS

Join us to co-build an open AI chip development ecosystem

[FlagOS Homepage](https://flagos.io/){ .btn .btn-primary .btn-lg }
:::