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
