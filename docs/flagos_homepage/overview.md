# FlagOS Overview

FlagOS is a fully open-source AI system software stack for heterogeneous AI chips, allowing AI models to be developed once and seamlessly ported to a wide range of AI hardware with minimal effort.


## FlagOS architecture

The figure below shows the position of FlagOS in the AI ecosystem and its composition modules.

![FlagOS architecture](images/flagos-architecture-en.png)

FlagOS 2.3 comprises the following core libraries, plugins, domain-specific projects, developer tools, and platform services.

### Open-source core libraries

- Operator libraries
  - **General-purpose operator library**
    - **FlagGems** (v5.5.0)

      FlagGems is a high-performance general-purpose operator library implemented with the Triton programming language and its extended languages. FlagGems is designed to provide a suite of general-purpose operators for large models, accelerating the inference and training of models across multiple backend platforms.

  - **Fused operator libraries**
    - **FlagGems-vllm** (v0.3.0)

      A high-performance operator library designed for multiple hardware backends. It provides optimized implementations of common vLLM operators and supports high-performance inference and deployment for a variety of widely used models.

    - **FlagGems-sglang** (v0.2.0)

      A high-performance operator library designed for multiple hardware backends. It provides optimized implementations of common SGLang operators and supports high-performance inference and deployment for a variety of widely used models.

  - **Multi-domain operator libraries**

    - **FlagDNN** (v0.4.0)

      A deep neural network computing library oriented towards multiple chip backends. It provides high-performance implementations of common deep learning operators.

    - **FlagBLAS** (v0.4.0)

      A computing library that follows the BLAS standard interface and is oriented towards multiple chip backends. It defines core operations for numerical calculations.

    - **FlagFFT** (v0.3.0)

      A JIT-compiled GPU FFT library. It generates CUDA kernels at runtime via Triton/TLE and libtriton_jit, targeting arbitrary-length transforms that cuFFT does not optimally support.

    - **FlagSparse** (v0.4.0)

      A domain-specific operator library that contains operators dedicated to sparse computation scenarios.

    - **FlagTensor** (v0.4.0)

      A high-performance tensor-primitive library implemented in Triton language. It provides optimized implementations of common tensor primitives (unary, binary, and tensor contraction operations) benchmarked against cuTensor baselines.

    - **FlagAttention** (v0.5.0)

      A memory-efficient attention operator library supporting diverse hardware backends, with optimized implementations for multi-head attention, flash attention variants, and other attention mechanisms.

    - **FlagAudio** (v0.4.0)

      A multi-backend computing library that adheres to Audio standard interfaces. It delivers a high-performance computing solution designed for audio signal processing and speech AI applications.

    - **FlagCV** (v0.2.0)

      A computer-vision operator library supporting diverse hardware backends, providing high-performance implementations of common image processing and vision operators.

    - **FlagRAND** (v0.1.0)

      A multi-backend random-number generation library implementing BLAS-compatible random distributions for heterogeneous AI chips.

- **FlagTree** (v0.8.0+triton3.5/3.6/3.7 / CPU v0.2.0)

  FlagTree is an open-source, unified compiler for multiple AI chips. FlagTree is dedicated to building a compiler and associated tooling platform for diverse AI chips, advancing and expanding the upstream and downstream Triton ecosystem, with the goals of supporting existing adaptation solutions, unifying code repositories, and enabling rapid multi-backend support from a single repository. For upstream model users, FlagTree provides unified compilation support across multiple backends; for downstream chip vendors, FlagTree offers reference implementations for integration into the Triton ecosystem.

- **FlagScale** (v2.2.0)

  FlagScale is a comprehensive toolkit designed to support the entire lifecycle of large models. FlagScale builds on the strengths of several prominent open-source projects, including Megatron-LM and vLLM, to provide a robust, end-to-end solution for managing and scaling large models.

- **FlagCX** (v0.15.0)

  FlagCX is a scalable and adaptive unified communication library for cross-chip environments. FlagCX delivers high-performance point-to-point and collective communication capabilities tailored for multi-chip, multi-platform scenarios. By leveraging the native collective communication capabilities of each platform, FlagCX incorporates technologies such as device-buffer IPC and RDMA to enable highly efficient collective communication in both cross-chip and single-chip scenarios, while also providing adaptive tuning capabilities for communication optimization.
### Plugins

The FlagOS ecosystem enablement layer adopts a plugin architecture composed of the following modules. Each module bridges an upstream library and its backend engine with the FlagOS core libraries.

- **vllm-plugin-FL** (v0.3.1 / v0.5.0)

  vllm-plugin-FL extends the inference capabilities of vLLM to diverse AI chips, enabling efficient model serving beyond the original supported hardware. Built on FlagOS's unified multi-chip backend.

- **sglang-plugin-FL** (v0.4.0)

  sglang-plugin-FL is an out-of-tree (OOT) plugin for SGLang, built on FlagOS's unified multi-chip backend. It extends SGLang's inference capabilities across diverse hardware platforms.

- **Torch-FL** (v2.10.1)

  Torch-FL is a custom PyTorch device plugin based on the PrivateUse1 extension mechanism, registering FlagGems high-performance Triton operators as the flagos device backend for unified multi-chip support.

- **Megatron-LM-FL** (v0.4.0)

  Megatron-LM-FL extends the distributed training capabilities of Megatron-LM to diverse AI chips, supporting scalable large-model training across heterogeneous hardware.

- **TransformerEngine-FL** (v0.4.0)

  TransformerEngine-FL extends the transformer acceleration capabilities of Transformer Engine to diverse AI chips, enabling hardware-agnostic training acceleration.

- **verl-FL** (v0.2.0)

  verl-FL extends the reinforcement learning capabilities of veRL to diverse AI chips, broadening the hardware coverage for RL-based training workflows.

- **lightx2v-plugin-FL** (v0.1.0)

  lightx2v-plugin-FL is a plugin for the LightX2V video-generation inference engine, exposing a `flagos` meta-platform backend on FlagOS's unified multi-chip stack.

- **verl-hardware-plugin**

  Multi-chip hardware platform and engine plugins for upstream verl RL post-training workloads across NVIDIA, MetaX, Iluvatar, Cambricon MLU, Enflame, and Intel XPU hardware.

vllm-plugin-FL, Megatron-LM-FL, TransformerEngine-FL, and verl-FL can be used together with FlagScale. When only one or two capabilities are required — such as training, inference, or reinforcement learning — the corresponding module can independently bridge its upstream library and backend engine with the relevant FlagOS core library modules, offering the flexibility to meet diverse user deployment scenarios.
### Domain-specific projects

- **FlagOS-Robo** (v0.1.0)

  FlagOS-Robo is a chip-agnostic framework for training and deploying Vision Language Models (VLMs) and Vision Language Action (VLA) models across edge-to-cloud scenarios in Embodied Intelligence. It treats VLMs as the "brain" for task planning and VLA models as the "cerebellum" for generating robot control actions.

- **FlagQuantum** (v0.1.0)

  FlagQuantum is a high-performance distributed quantum statevector simulator built on PyTorch, enabling quantum circuit simulation across multiple GPUs with automatic sharding and resharding.

### Developer tools

- **KernelGen** (v2.3.0)

  KernelGen is an operator auto-generation tool. KernelGen is designed to construct operator definitions through natural language prompts, retrieve existing similar operator definitions, automatically execute operator accuracy and performance testing, generate accuracy and performance test results, and produce Triton Kernels.

- **FlagMega** (v0.1.0)

  FlagMega is a staged model compiler and runtime for FlagTree — an agent-driven, multi-backend AI compiler from model to optimized megakernels.

- **FlagPrism** (v0.1.0)

  FlagPrism is a multi-backend debugging and performance-analysis toolkit for Triton programs.

- **FlagOS-Compressor** (v0.2.0)

  FlagOS-Compressor is a checkpoint conversion and quantization tool for local Hugging Face model directories.

- **FlagOS Skills** (v1.1.0)

  FlagOS Skills are agent-compatible capabilities designed to streamline key FlagOS workflows, including deployment, operator development, migration, adoption, and performance evaluation. Compatible with Claude Code, Cursor, Codex, and any agent supporting the Agent Skills standard.

- **Online Laboratory**

  An online laboratory providing cloud-based development environments for FlagOS projects.
### Platform services

- **FlagRelease** (v0.1.0)

  FlagRelease is a platform dedicated to the automatic migration, adaptation and release of large models for multi-architecture AI chips. FlagRelease aims to enable mainstream large models to be migrated, validated, and released on diverse domestic AI hardware with lower cost and higher efficiency through automated, standardized, and intelligent adaptation workflows.

- **FlagPerf** (v1.2.0)

  FlagPerf is an integrated AI hardware evaluation engine. FlagPerf aims to establish an industry practice-oriented indicator system and evaluate the actual performance of AI hardware under combinations of software stacks (model + framework + compiler).

- **FlagCICD** (v0.1.0)

  FlagCICD is a CI/CD toolchain that streamlines large-model development across diverse AI chips, eliminating fragmentation and cutting adaptation costs.

- **KernelGenBench** (v0.2.0)

  KernelGenBench is a benchmark framework for evaluating LLM and agent-based Triton kernel generation across multiple hardware platforms.

### Edge AI

- **ggml-fl** (v0.1.0)

  ggml-fl is an out-of-tree backend that builds against unmodified llama.cpp, bringing llama.cpp inference to diverse AI chips on FlagOS's unified multi-chip stack.

## Day 0 supported models

FlagOS 2.3 provides Day 0 adaptation support for the following 31 models:

MiniCPM-o4.5, MiniMax M2.7, Qwen3.6-35B-A3B, DeepSeek-V4, MiniCPM5-1B,
Hy-MT2-30A3, Hy-MT2-1.8B, Hy-MT2-7B, MiniMax M3, GLM-5.2,
Hy3, Qwen3.8-2.4T-A95B, Qwen3.8-27B, Qwen3.8-Flash-Next, GLM-5.3-Flash,
Hy4 preview, MiniCPM5-2B, Xing4.0-29B-A4B, Qwen-Image-2.1, MiniCPM-V4.7-1B,
MiniCPM-V4.7-35B-A3B, MiniMax-M3.1-Flash, MiniCPM-OCR, MiniCPM-OCR-Jev,
Hy4 flash, Hy4, Xing4.1-Preview, Innata-0, MiniCPM5-15B-A2.5B,
Qwen4-35B-A3B, streamDLM
