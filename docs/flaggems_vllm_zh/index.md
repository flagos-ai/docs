# FlagGems-vLLM 文档

FlagGems-vLLM 是面向 vLLM 推理场景的高性能算子库,隶属于 [FlagOS](https://flagos.io/) 生态。它提供 254 个经过优化的 Triton/FlagTree 内核,覆盖 MoE 路由、Flash Attention 变体、量化、融合归一化/RoPE 以及模型专用算子(Qwen4、DeepSeek-v4、RWKV、MiniMax M3),支持 **17 种硬件后端**(NVIDIA、AMD、昇腾、海光、沐曦、摩尔线程、寒武纪、燧原、天数智芯、昆仑芯、平头哥、清微、壁仞、进迭时空、日出、AIPU、ARM)。

```{button-ref} getting_started/getting-started
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

快速入门
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概览
:link: overview/overview
:link-type: doc

介绍架构、特性以及与 FlagGems、vllm-plugin-fl 的关系。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 快速入门
:link: getting_started/getting-started
:link-type: doc

前置条件、通过 `tools/setup.sh` 或 pip 安装,以及 17 种后端的配置矩阵。

+++
[了解更多 »](getting_started/getting-started.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/user-guide
:link-type: doc

基本用法、vllm-plugin-fl 集成、非 NVIDIA 后端、调试与平台支持。

+++
[了解更多 »](user_guide/user-guide.md)
:::

:::{grid-item-card} {octicon}`beaker;1.5em;sd-mr-1` 测试与基准
:link: user_guide/run-tests-and-benchmark
:link-type: doc

单元测试、覆盖率、基准命令、性能结果以及 MiniMax M3 验证。

+++
[了解更多 »](user_guide/run-tests-and-benchmark.md)
:::

::::

---

EVAS/EPOCH100 后端支持**规划中(FEP-0218,Provisional)**,本版本尚未提供。

```{toctree}
:caption: 📑 发布说明
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 指南
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/getting-started.md
user_guide/user-guide.md
user_guide/run-tests-and-benchmark.md
```

```{toctree}
:caption: 📖 参考
:maxdepth: 5
:hidden:

reference/operator_list.md
```
