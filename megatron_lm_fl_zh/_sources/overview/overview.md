# Megatron-LM-FL 概览


```{raw} html
<iframe class="flagos-arch" src="../../atlas/embed/megatron-lm-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


Megatron-LM-FL 是 [NVIDIA Megatron-LM](https://github.com/NVIDIA/Megatron-LM) 的一个分支，引入了**基于插件的架构**以支持多种 AI 芯片，构建在 [FlagOS](https://github.com/flagos-ai)（统一开源 AI 系统软件栈）之上。

上游 Megatron-LM 专为 NVIDIA GPU 优化，而 Megatron-LM-FL 通过硬件抽象层将其扩展，使其能够在多个平台上进行训练 — 包括 NVIDIA（CUDA）、MetaX、Moore Threads（MUSA）、TXDA（Tsingmicro）、NPU（Ascend）、燧原（Enflame）和昆仑芯（KunlunXin）— 同时对核心库的代码侵入最小。

## 2.3 计划

Megatron-LM-FL 2.3 面向三款模型 —— Qwen3.5-27B、Qwen3.5-35B-A3B 与 DeepSeek-V4-Flash-Base —— 在沐曦、昇腾、海光三家厂商平台上的适配与发版，并产出性能矩阵。同一版本配合 TransformerEngine-FL 向 TE-Plugin-FL 的架构升级，并新增面向多模态训练的 ViT Colocated 模式。详见[特性](features.md)与[发布说明](../release_notes/release-notes.md)。以上均为 2.3 计划项，不代表已交付能力。
