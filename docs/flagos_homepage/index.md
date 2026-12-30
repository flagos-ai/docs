---
sd_hide_title: true
---

# Documentation

:::{div} flagos-header
:align: center

# FlagOS

A unified, open-source system software stack designed for a variety of AI chips

[FlagOS Overview](overview.md){ .flagos-outline-btn }
[What's New in FlagOS 2.3](whats_new.md){ .flagos-outline-btn }
:::

```{toctree}
:maxdepth: 1
:class: flagos-guide-root-toctree
:hidden:

whats_new.md
edge_inference/index.md
chip_adaptation_guide/cloud_adaptation_guide_index.md
chip_adaptation_guide/edge_adaptation_guide_index.md
```

---

## FlagOS 2.3 Day 0 Supported Models

FlagOS 2.3 provides Day 0 adaptation support for the following 31 models across diverse AI chips:

:::{div} day0-model-list
[MiniCPM-o4.5]{.model-tag} [MiniMax M2.7]{.model-tag} [Qwen3.6-35B-A3B]{.model-tag} [DeepSeek-V4]{.model-tag} [MiniCPM5-1B]{.model-tag} [Hy-MT2-30A3]{.model-tag} [Hy-MT2-1.8B]{.model-tag} [Hy-MT2-7B]{.model-tag} [MiniMax M3]{.model-tag} [GLM-5.2]{.model-tag} [Hy3]{.model-tag} [Qwen3.8-2.4T-A95B]{.model-tag} [Qwen3.8-27B]{.model-tag} [Qwen3.8-Flash-Next]{.model-tag} [GLM-5.3-Flash]{.model-tag} [Hy4 preview]{.model-tag} [MiniCPM5-2B]{.model-tag} [Xing4.0-29B-A4B]{.model-tag} [Qwen-Image-2.1]{.model-tag} [MiniCPM-V4.7-1B]{.model-tag} [MiniCPM-V4.7-35B-A3B]{.model-tag} [MiniMax-M3.1-Flash]{.model-tag} [MiniCPM-OCR]{.model-tag} [MiniCPM-OCR-Jev]{.model-tag} [Hy4 flash]{.model-tag} [Hy4]{.model-tag} [Xing4.1-Preview]{.model-tag} [Innata-0]{.model-tag} [MiniCPM5-15B-A2.5B]{.model-tag} [Qwen4-35B-A3B]{.model-tag} [streamDLM]{.model-tag}
:::

````{grid} 1 1 1 1
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} FlagRelease Model Catalog
:class-card: flagos-card-sd

Discover models already migrated and validated across diverse AI chips, with download links from Hugging Face, ModelScope, and Aihuanxin.

+++
[View Model List →](https://docs.flagos.io/projects/FlagRelease/en/latest/model_list/model-list-modelscope.html){ .card-link-sd }
```
````

---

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

{{flaggems_vllm_url}}

**FlagGems-sglang**

Optimized SGLang operators for multiple backends.

{{flaggems_sglang_url}}
:::

:::{div} operator-item
**Multi-Domain Operator Libraries**

- **FlagDNN** — Deep learning operators. {{flagdnn_url}}
- **FlagBLAS** — BLAS numerical library. {{flagblas_url}}
- **FlagFFT** — GPU FFT library. {{flagfft_url}}
- **FlagSparse** — Sparse computation. {{flagsparse_url}}
- **FlagTensor** — Tensor primitives. {{flagtensor_url}}
- **FlagAttention** — Memory-efficient attention operators. {{flagattention_url}}
- **FlagAudio** — Audio processing. {{flagaudio_url}}
- **FlagCV** — Computer-vision operators. {{flagcv_url}}
- **FlagRAND** — Random-number generation. {{flagrand_url}}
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

```{grid-item-card} Torch-FL
:class-card: flagos-card-sd

A custom PyTorch device plugin based on the PrivateUse1 extension mechanism, registering FlagGems high-performance Triton operators as the flagos device backend.

+++
{{torch_fl_url}}
```

```{grid-item-card} sglang-plugin-FL
:class-card: flagos-card-sd

An out-of-tree (OOT) plugin for SGLang, built on FlagOS's unified multi-chip backend, extending SGLang's inference capabilities across diverse hardware platforms.

+++
{{sglang_plugin_fl_url}}
```

```{grid-item-card} lightx2v-plugin-FL
:class-card: flagos-card-sd

A plugin for the LightX2V video-generation inference engine, exposing a `flagos` meta-platform backend on FlagOS's unified multi-chip stack.

+++
{{lightx2v_plugin_fl_url}}
```

```{grid-item-card} verl-hardware-plugin
:class-card: flagos-card-sd

Multi-chip hardware platform and engine plugins for upstream verl RL post-training workloads across NVIDIA, MetaX, Iluvatar, Cambricon MLU, Enflame, and Intel XPU hardware.

+++
{{verl_hardware_plugin_url}}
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

```{grid-item-card} FlagMega
:class-card: flagos-card-sd

A staged model compiler and runtime for FlagTree — an agent-driven, multi-backend AI compiler from model to optimized megakernels.

+++
{{flagmega_url}}
```

```{grid-item-card} FlagPrism
:class-card: flagos-card-sd

A multi-backend debugging and performance-analysis toolkit for Triton programs.

+++
{{flagprism_url}}
```

```{grid-item-card} FlagOS-Compressor
:class-card: flagos-card-sd

A checkpoint conversion and quantization tool for local Hugging Face model directories.

+++
{{flag_compressor_url}}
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

## FlagOS Chip Adaptation Guides

````{grid} 1 1 2 2
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} Cloud Chip Adaptation Guide
:class-card: flagos-card-sd

Complete path for integrating cloud AI chips with FlagOS — covering cooperation levels, hardware resources, compiler and operator adaptation, communication and framework adaptation, compatibility certification, and distribution validation.

+++
[View Guide →](chip_adaptation_guide/cloud_adaptation_guide_index.md){ .card-link-sd }
```

```{grid-item-card} Edge Chip Adaptation Guide
:class-card: flagos-card-sd

Complete path for integrating edge AI chips with FlagOS — covering cooperation levels, device investment, the FlagTree compiler, FlagGems operators, compatibility certification, and distribution validation for single-node and resource-constrained environments.

+++
[View Guide →](chip_adaptation_guide/edge_adaptation_guide_index.md){ .card-link-sd }
```
````

---

## FlagOS Edge AI

Run large models locally on edge hardware — no discrete GPU required. Two routes, sharing the FlagGems operator ecosystem.

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} Edge AI Overview
:class-card: flagos-card-sd

Understand the two deployment routes, their trade-offs, and how to pick one based on your device ISA, serving requirements, and resource constraints.

+++
[Read the overview](edge_inference/index.md){ .card-link-sd }
```

```{grid-item-card} llama.cpp + ggml-fl
:class-card: flagos-card-sd

Out-of-tree ggml backend for llama.cpp targeting RISC-V and non-mainstream ISAs. No Python, no JIT — kernels are AOT-precompiled FlagGems binaries.

+++
[ggml-fl documentation](edge_inference/ggml-fl.md){ .card-link-sd }
```

```{grid-item-card} vLLM on Arm64
:class-card: flagos-card-sd

Standard vLLM HTTP service with W8A8/W4A8-G128 quantized models on Armv9-A CPUs, powered by vllm-plugin-FL, FlagGems, and FlagTree-CPU.

+++
[vLLM Arm64 guide](edge_inference/vllm-arm64.md){ .card-link-sd }
```
````

---

:::{div} call-to-action
:align: center

## Start to Use FlagOS

Join us to co-build an open AI chip development ecosystem

[FlagOS Homepage](https://flagos.io/){ .btn .btn-primary .btn-lg }
:::