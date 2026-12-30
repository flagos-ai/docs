# FlagRAND 文档中心

```{button-ref} getting_started/install
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

安装 FlagRAND
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概览
:link: overview/overview
:link-type: doc

了解 FlagRAND 是什么、提供哪些随机数生成器族与输出，以及仓库的组织方式。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 快速上手
:link: getting_started/requirements
:link-type: doc

环境要求、安装步骤，以及产出 `summary.json` 的硬件验收流程。

+++
[了解更多 »](getting_started/install.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/api
:link-type: doc

公共 Host API 的接口、输出约定，以及已经验证过的硬件平台。

+++
[了解更多 »](user_guide/api.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` 开发指南
:link: development/development
:link-type: doc

算子登记、正确性与性能口径，以及 CI 分层约定。

+++
[了解更多 »](development/development.md)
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
:caption: 📚 指南
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/requirements.md
getting_started/install.md
getting_started/hardware-acceptance.md
user_guide/api.md
user_guide/supported-hardware.md
development/development.md
```
