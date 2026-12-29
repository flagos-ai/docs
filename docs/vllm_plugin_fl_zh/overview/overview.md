# vllm-plugin-FL 概览


```{raw} html
<iframe class="flagos-arch" src="../../atlas/embed/vllm-plugin-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


vllm-plugin-FL 是 [vLLM](https://github.com/vllm-project/vllm) 推理/服务框架的插件，构建在 [FlagOS](https://flagos.io) 这一统一的开源 AI 系统软件栈之上。vllm-plugin-FL 扩展了 vLLM 在多种硬件环境下的能力与性能。在不改变 vLLM 原有接口和使用方式的前提下，同一条命令即可在不同芯片上运行模型推理/服务。vllm-plugin-FL 可与 FlagOS 的其他组件配合使用，包括统一算子库 [FlagGems](https://github.com/flagos-ai/FlagGems)、统一通信库 [FlagCX](https://github.com/flagos-ai/FlagCX) 和统一编译器 [FlagTree](https://github.com/flagos-ai/FlagTree)。

vllm-plugin-FL 通过 Docker 镜像安装，随后在目标芯片上把 vLLM 与 FlagOS 的算子库、通信库和编译器栈集成起来。安装流程参见[快速入门](../getting_started/getting-started.md)，插件提供的能力参见[特性](features.md)。

插件有两条版本线。`main` 对应 vLLM 0.24.0；`0.5.0-dev` 对应 vLLM 0.32.0，后者是 vllm-plugin-FL v0.5.0 的主发布目标。使用 vLLM 0.32.0 版本线时，请从[vLLM 0.32 各平台部署指南](../getting_started/platform-deployment-vllm-0.32.md)中与你芯片对应的部署指南开始。



## 运行时兼容钩子

插件通过 vLLM 的插件入口（`vllm.platform_plugins` 与 `vllm.general_plugins`）安装运行时兼容钩子，不修改已安装的 vLLM 软件包。vLLM 0.32.0 与 Transformers 5 原生的模型配置与类不会在插件里重复实现。

算子适配层走插件的调度管理器，因此后端选择、回退、逐算子策略、算子清单记录与 I/O 诊断仍遵循[算子调度机制](operator-dispatch-mechanism.md)中描述的 FlagOS 统一控制。

```{toctree}
:maxdepth: 2

features.md
operator-dispatch-mechanism.md

```
