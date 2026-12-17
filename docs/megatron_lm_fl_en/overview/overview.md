# Megatron-LM-FL Overview


```{raw} html
<iframe class="flagos-arch" src="../../atlas_en/embed/megatron-lm-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


Megatron-LM-FL is a fork of [NVIDIA Megatron-LM](https://github.com/NVIDIA/Megatron-LM) that introduces a **plugin-based architecture** for supporting diverse AI chips, built on top of [FlagOS](https://github.com/flagos-ai), a unified open-source AI system software stack.

While upstream Megatron-LM is optimized exclusively for NVIDIA GPUs, Megatron-LM-FL extends it with a hardware abstraction layer that enables training on multiple platforms — including NVIDIA (CUDA), MetaX, Moore Threads (MUSA), TXDA (Tsingmicro), NPU (Ascend), Enflame, and KunlunXin — with minimal code intrusion to the core library.

## 2.3 plan

Megatron-LM-FL 2.3 targets three models — Qwen3.5-27B, Qwen3.5-35B-A3B and DeepSeek-V4-Flash-Base — on three vendor platforms: MetaX, Ascend and Hygon, with a published performance matrix. The same release coordinates with the TransformerEngine-FL architecture upgrade to TE-Plugin-FL and adds a ViT Colocated mode for multimodal training. See [Features](features.md) and the [release notes](../release_notes/release-notes.md) for details. These are 2.3 plans, not shipped behaviour.
