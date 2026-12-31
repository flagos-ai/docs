---
sd_hide_title: true
---

# Documentation

:::{div} flagos-header
:align: center

# FlagOS

A unified, open-source system software stack designed for a variety of AI chips
:::

```{toctree}
:maxdepth: 2
:class: flagos-guide-root-toctree
:hidden:

overview.md
whats_new.md
model_support.md
chip_adaptation_guide/adaptation_guide_index.md
edge_inference/index.md
```

---

:::::{tab-set}
:class: flagos-component-tabs

::::{tab-item} FlagOS Core Libraries

FlagOS core libraries form the foundation of the multi-chip software stack. Operator libraries (FlagGems and its fused variants, plus multi-domain libraries for DNN, BLAS, FFT, sparse, tensor, attention, audio, vision, and random number generation) provide high-performance, Triton-based implementations that run on diverse hardware backends. FlagTree is the unified compiler that lowers Triton kernels to target hardware through a shared intermediate representation, so a single optimization applies across chips. FlagCX handles collective communication for distributed training and inference. FlagScale ties it all together as the lifecycle toolkit from training through deployment.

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

::::

::::{tab-item} FlagOS Plugins for Diverse Chips

FlagOS plugins bridge the gap between upstream AI frameworks and diverse hardware. Each plugin extends a popular training or inference framework — vLLM, SGLang, PyTorch, Megatron-LM, TransformerEngine, veRL, and LightX2V — with FlagOS's unified multi-chip backend, so workloads run on domestic and non-NVIDIA accelerators without modifying the framework itself. FlagOS 2.3 adds lightx2v-plugin-FL for video-generation inference and extends hardware coverage across all existing plugins.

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

::::

::::{tab-item} FlagOS Domain-Specific Projects

FlagOS domain-specific projects extend the multi-chip software stack into specialized application areas. FlagQuantum brings high-performance distributed quantum circuit simulation to multi-GPU environments, using the same FlagOS backend infrastructure as the broader ecosystem.

````{grid} 1 1 3 3
:gutter: 3
:class: flagos-grid-sd

```{grid-item-card} FlagQuantum
:class-card: flagos-card-sd

A high-performance distributed quantum statevector simulator built on PyTorch, enabling quantum circuit simulation across multiple GPUs.

+++
{{flagquantum_url}}
```
````

::::

::::{tab-item} FlagOS Developer Tools

FlagOS developer tools help operators, developers, and AI agents build, optimize, and validate kernels and models across diverse chips. KernelGen auto-generates Triton operators from natural language. FlagMega is a staged whole-model compiler that exposes 46 editable pipeline stages so developers and coding agents can inspect, modify, and resume compilation at any point. FlagPrism provides multi-backend debugging and performance analysis for Triton programs. FlagOS-Compressor handles checkpoint quantization. FlagOS Skills integrates the entire ecosystem into agent-based workflows.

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

::::

::::{tab-item} FlagOS Platform Services

FlagOS platform services complete the ecosystem with model release automation, hardware benchmarking, and CI/CD infrastructure. FlagRelease automates cross-chip migration, validation, and release of open-source large models, publishing model images and deployment configurations across hardware platforms. FlagPerf evaluates AI hardware performance under real software-stack conditions. FlagCICD provides a CI/CD toolchain that reduces fragmentation and adaptation costs across diverse AI chips.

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

::::

::::{tab-item} FlagOS Edge AI

FlagOS extends multi-chip AI optimization from data centers to personal computers and edge devices. On resource-constrained hardware — where memory, bandwidth, and power budgets are tight and CPU, GPU, and NPU architectures vary widely — FlagOS applies low-bit quantization, whole-model compilation, and heterogeneous compute scheduling to run large models efficiently without a discrete GPU. FlagOS 2.3 adds ggml-fl, a hardware-acceleration backend for llama.cpp targeting RISC-V and non-mainstream ISAs, and validates Qwen4-35B-A3B local inference on AMD, Qualcomm, Spacemit, and Eswin platforms.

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

::::

:::::

---

:::{div} call-to-action
:align: center

## Start to Use FlagOS

Join us to co-build an open AI chip development ecosystem

[FlagOS Homepage](https://flagos.io/){ .btn .btn-primary .btn-lg }
:::
