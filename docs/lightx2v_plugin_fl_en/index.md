# lightx2v-plugin-FL Documentation

```{button-ref} getting_started/quick-start
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

Quick Start
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

What lightx2v-plugin-FL is, why LightX2V gets a `flagos` meta-platform instead of another per-chip directory, and how the pieces are laid out.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Getting Started
:link: getting_started/quick-start
:link-type: doc

Outlines the installation requirements for lightx2v-plugin-FL and provides step-by-step instructions from install to a first WAN 2.1 text-to-video run.

+++
[Learn more »](getting_started/quick-start.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` User Guide
:link: user_guide/configuration
:link-type: doc

Registry keys, the bundled config JSONs, every environment knob, and what each operator does when FlagGems is missing.

+++
[Learn more »](user_guide/configuration.md)
:::

:::{grid-item-card} {octicon}`code;1.5em;sd-mr-1` Development
:link: development/upstream-entrypoint-hook
:link-type: doc

The entry-point hook in ModelTC/LightX2V that makes the plugin discoverable, plus the registry-timing constraint behind it.

+++
[Learn more »](development/upstream-entrypoint-hook.md)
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
user_guide/configuration.md
user_guide/operators.md
```

```{toctree}
:caption: 📖 Development
:maxdepth: 5
:hidden:

development/upstream-entrypoint-hook.md
```
