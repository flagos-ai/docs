# FlagCV Documentation

```{button-ref} getting_started/install
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

Getting Started
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

What FlagCV is, where it sits in FlagOS, and how the runtime, lowering and backend layers fit together.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Getting Started
:link: getting_started/install
:link-type: doc

Installation requirements, the CMake build with `FLAGCV_BACKENDS`, and a C++ flip program from source to output.

+++
[Learn more »](getting_started/install.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` User Guide
:link: user_guide/cpp-operators
:link-type: doc

Call the C++ operator interfaces, validate a backend, and benchmark against native references.

+++
[Learn more »](user_guide/cpp-operators.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` Operator Development
:link: development/operator-development
:link-type: doc

Add an operator to FlagCV: the public entry point, its lowering, the kernel and the compile plan.

+++
[Learn more »](development/operator-development.md)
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
getting_started/requirements.md
getting_started/install.md
getting_started/quick-start.md
user_guide/cpp-operators.md
user_guide/testing.md
user_guide/benchmarking.md
development/operator-development.md
```

```{toctree}
:caption: 📖 References
:maxdepth: 5
:hidden:

reference/environment-variables.md
```
