# LightX2V-Plugin-FL 文档中心

```{button-ref} getting_started/quick-start
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

快速开始
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概述
:link: overview/overview
:link-type: doc

介绍 lightx2v-plugin-FL 是什么，以及 LightX2V 为什么需要一个 `flagos` 元平台，而不是再增加一个按芯片划分的目录。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 快速入门
:link: getting_started/quick-start
:link-type: doc

说明 lightx2v-plugin-FL 的安装要求，并提供从安装到首次运行 WAN 2.1 文生视频的分步指引。

+++
[了解更多 »](getting_started/quick-start.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/configuration
:link-type: doc

注册表键、随包提供的配置 JSON、全部环境变量，以及 FlagGems 缺失时各算子如何回退。

+++
[了解更多 »](user_guide/configuration.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` 开发
:link: development/upstream-entrypoint-hook
:link-type: doc

LightX2V 中使插件可被自动发现的 entry-point 钩子，以及其背后的注册表时序约束。

+++
[了解更多 »](development/upstream-entrypoint-hook.md)
:::

::::

---

```{toctree}
:caption: 📑 发布说明
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 使用指南
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/requirements.md
getting_started/install.md
getting_started/quick-start.md
user_guide/configuration.md
user_guide/operators.md
```

```{toctree}
:caption: 📖 开发
:maxdepth: 5
:hidden:

development/upstream-entrypoint-hook.md
```
