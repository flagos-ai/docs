# Megatron-LM-FL 概览


```{raw} html
<iframe class="flagos-arch" src="../../atlas/embed/megatron-lm-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


Megatron-LM-FL 是 [NVIDIA Megatron-LM](https://github.com/NVIDIA/Megatron-LM) 的一个分支，引入了**基于插件的架构**以支持多种 AI 芯片，构建在 [FlagOS](https://github.com/flagos-ai)（统一开源 AI 系统软件栈）之上。

上游 Megatron-LM 专为 NVIDIA GPU 优化，而 Megatron-LM-FL 通过硬件抽象层将其扩展，使其能够在多个平台上进行训练 — 包括 NVIDIA（CUDA）、MetaX、Moore Threads（MUSA）、TXDA（Tsingmicro）、NPU（Ascend）、燧原（Enflame）和昆仑芯（KunlunXin）— 同时对核心库的代码侵入最小。

## 支持的芯片

插件架构覆盖上游 `README.md`「Supported Chips」表中列出的厂商平台。下表各条上游均标为支持；具体模型与特性的验证情况仍以对应平台的发行说明为准。

| 芯片厂商 | 状态 |
| --- | --- |
| NVIDIA | 支持 |
| 昇腾（Ascend） | 支持 |
| 摩尔线程（Moore Threads） | 支持 |
| 平头哥（T-Head） | 支持 |
| 燧原（Enflame） | 支持 |
| 海光（Hygon） | 支持 |
| 沐曦（MetaX） | 支持 |
| 天数智芯（Iluvatar） | 支持 |
| 昆仑芯（KunLunXin） | 支持 |
| 清微（Tsingmicro） | 支持 |
| 壁仞（Biren） | 支持 |

## 性能与扩展性

本 fork 继承上游 Megatron-LM 公布的扩展性结果，测于 NVIDIA H100 集群，词表 131,072、序列长度 4,096：MFU 从最小模型的 41% 升到最大模型的 47–48%，462B 参数模型在 6,144 张 H100 上完成测试，175B GPT-3 从 96 张强扩展到 4,608 张时，因通信开销暴露，MFU 由 47% 降到 42%。

这些是仓库 `README.md` 中的上游 NVIDIA 测量值，不是 FlagOS 芯片上的厂商平台结果；各平台吞吐需在该平台上实测。上游汇总见 [Megatron Bridge 性能页](https://docs.nvidia.com/nemo/megatron-bridge/latest/performance-summary.html)。
