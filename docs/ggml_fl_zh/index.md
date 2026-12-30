# ggml-fl 文档中心

```{button-ref} getting_started/getting-started
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

入门指南
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`tag;1.5em;sd-mr-1` 发布说明
:link: release_notes/release-notes
:link-type: doc

后端、各厂商及其验收结果的版本记录。

+++
[了解更多 »](release_notes/release-notes.md)
:::

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概览
:link: overview/overview
:link-type: doc

ggml-fl 是针对未修改的 `llama.cpp` 构建的树外后端，构建在 FlagOS 统一的多芯片后端之上。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 入门指南
:link: getting_started/getting-started
:link-type: doc

后端与厂商插件的环境要求、构建与安装步骤，以及首次推理。

+++
[了解更多 »](getting_started/getting-started.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/user-guide
:link-type: doc

把后端加载进原版 llama.cpp，配置运行参数、执行测试并测量性能。

+++
[了解更多 »](user_guide/user-guide.md)
:::

:::{grid-item-card} {octicon}`file-directory;1.5em;sd-mr-1` 参考资料
:link: reference/reference
:link-type: doc

实测报告与调研记录，附上游源文件链接。

+++
[了解更多 »](reference/reference.md)
:::

::::

---

```{toctree}
:caption: 📑 Release Notes
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 Guides
:maxdepth: 5
:hidden:

overview/overview.md
getting_started/getting-started.md
user_guide/user-guide.md
```

```{toctree}
:caption: 📖 References
:maxdepth: 5
:hidden:

reference/reference.md
```
