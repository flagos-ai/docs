# FlagRAND Documentation

```{button-ref} getting_started/install
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

Install FlagRAND
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

What FlagRAND is, which generator families and outputs it exposes, and how the repository is organized.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Getting Started
:link: getting_started/requirements
:link-type: doc

Requirements, installation, and the hardware acceptance procedure that produces `summary.json`.

+++
[Learn more »](getting_started/install.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` User Guide
:link: user_guide/api
:link-type: doc

The public host API surface, its outputs, and the platforms that have been exercised with it.

+++
[Learn more »](user_guide/api.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` Development
:link: development/development
:link-type: doc

Operator registration, correctness and performance conventions, and the CI layering.

+++
[Learn more »](development/development.md)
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
getting_started/hardware-acceptance.md
user_guide/api.md
user_guide/supported-hardware.md
development/development.md
```
