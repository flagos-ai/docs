# FlagCV 文档中心

```{button-ref} getting_started/install
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

快速上手
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概览
:link: overview/overview
:link-type: doc

FlagCV 是什么、它在 FlagOS 中的位置，以及运行时、降级与后端各层如何配合。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 快速上手
:link: getting_started/install
:link-type: doc

安装要求、使用 `FLAGCV_BACKENDS` 的 CMake 构建，以及一个从源码到输出的 C++ flip 程序。

+++
[了解更多 »](getting_started/install.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/cpp-operators
:link-type: doc

调用 C++ 算子接口、验证后端，并与原生参考实现对比性能。

+++
[了解更多 »](user_guide/cpp-operators.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` 算子开发
:link: development/operator-development
:link-type: doc

为 FlagCV 添加算子：公开入口、降级实现、内核与编译计划。

+++
[了解更多 »](development/operator-development.md)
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
user_guide/cpp-operators.md
user_guide/testing.md
user_guide/benchmarking.md
development/operator-development.md
```

```{toctree}
:caption: 📖 参考资料
:maxdepth: 5
:hidden:

reference/environment-variables.md
```
