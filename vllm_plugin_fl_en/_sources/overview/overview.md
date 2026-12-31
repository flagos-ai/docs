# vllm-plugin-FL Overview

```{raw} html
<iframe class="flagos-arch" src="../_static/vllm-plugin-fl.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```

vllm-plugin-FL is a plugin for the [vLLM](https://github.com/vllm-project/vllm) inference/serving framework, built on top of [FlagOS](https://flagos.io), a unified open-source AI system software stack. vllm-plugin-FL extends vLLM's capabilities and performance across diverse hardware environments. Without changing vLLM's original interfaces or usage patterns, the same command can run model inference/serving on different chips. vllm-plugin-FL works with other FlagOS components, including the unified operator library [FlagGems](https://github.com/flagos-ai/FlagGems), the unified communication library [FlagCX](https://github.com/flagos-ai/FlagCX), and the unified compiler [FlagTree](https://github.com/flagos-ai/FlagTree).

vllm-plugin-FL is installed from a Docker image and then integrates vLLM with the FlagOS operator, communication, and compiler stack on the target chip. See [Getting Started](../getting_started/getting-started.md) for the installation flow and [Features](features.md) for what the plugin provides.

The plugin ships two release lines. `main` targets vLLM 0.32.0, which is the primary release target of vllm-plugin-FL v0.5.0; the vLLM 0.24.0 line continues on the `0.3.1` branch. On the vLLM 0.32.0 line, start from the deployment guide for your chip in [Platform deployment guides for vLLM 0.32](../getting_started/platform-deployment-vllm-0.32.md).


## Runtime compatibility hooks

The plugin installs its runtime compatibility hooks through vLLM's plugin entry points (`vllm.platform_plugins` and `vllm.general_plugins`) without modifying the installed vLLM package. Model configs and classes that are native to vLLM 0.32.0 and Transformers 5 are not duplicated in the plugin.

Operator adapters run through the plugin dispatch manager, so backend selection, fallback, per-operator policy, operator-list recording and I/O diagnostics keep following the common FlagOS controls described in [Operator dispatch mechanism](operator-dispatch-mechanism.md).

```{toctree}
:maxdepth: 2

features.md
operator-dispatch-mechanism.md

```