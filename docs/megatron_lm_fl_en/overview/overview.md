# Megatron-LM-FL Overview


```{raw} html
<iframe class="flagos-arch" src="../../atlas_en/embed/megatron-lm-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


Megatron-LM-FL is a fork of [NVIDIA Megatron-LM](https://github.com/NVIDIA/Megatron-LM) that introduces a **plugin-based architecture** for supporting diverse AI chips, built on top of [FlagOS](https://github.com/flagos-ai), a unified open-source AI system software stack.

While upstream Megatron-LM is optimized exclusively for NVIDIA GPUs, Megatron-LM-FL extends it with a hardware abstraction layer that enables training on multiple platforms — including NVIDIA (CUDA), MetaX, Moore Threads (MUSA), TXDA (Tsingmicro), NPU (Ascend), Enflame, and KunlunXin — with minimal code intrusion to the core library.

## Supported Chips

The plugin architecture covers the vendor platforms listed in the upstream
`README.md` Supported Chips table. Every entry below is marked supported
upstream; per-model and per-feature validation still depends on the release
notes for that platform.

| Chip vendor | Status |
| --- | --- |
| NVIDIA | Supported |
| Ascend | Supported |
| Moore Threads | Supported |
| T-Head | Supported |
| Enflame | Supported |
| Hygon | Supported |
| MetaX | Supported |
| Iluvatar | Supported |
| KunLunXin | Supported |
| Tsingmicro | Supported |
| Biren | Supported |

## Performance and scaling

Upstream Megatron-LM publishes the scaling results that this fork inherits, measured on NVIDIA H100 clusters with a 131,072-token vocabulary and 4,096-token sequences: MFU rises from 41% for the smallest model to 47–48% for the largest, a 462B-parameter run was benchmarked on 6,144 H100 GPUs, and strong scaling of the 175B GPT-3 model from 96 to 4,608 GPUs reduces MFU from 47% to 42% as communication becomes exposed.

These are upstream NVIDIA measurements reported in the repository `README.md`, not vendor-platform results on FlagOS chips; per-platform throughput has to be measured on the platform itself. The upstream summary is at the [Megatron Bridge performance page](https://docs.nvidia.com/nemo/megatron-bridge/latest/performance-summary.html).
