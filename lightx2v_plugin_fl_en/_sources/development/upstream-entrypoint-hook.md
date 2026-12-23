# Upstream entry-point hook (design note)

```{note}
This page reproduces the design proposal carried in the plugin repository as `docs/upstream-entrypoint-hook.md`, and records what upstream actually adopted. `ModelTC/LightX2V` now scans the `lightx2v.platform_plugins` group in `lightx2v_platform/set_ai_device.py`, so the seam proposed here exists and the plugin's entry-point activation path works without source edits. See [What shipped upstream](#what-shipped-upstream) for the landed code and the differences from this text.
```

**Target:** `ModelTC/LightX2V`
**Scope:** roughly ten lines in `lightx2v_platform/set_ai_device.py`, plus documentation
**Goal:** let a third-party pip package register a new `PLATFORM` backend (device plus operators) without editing any LightX2V source file — the same out-of-tree plugin model vLLM uses for hardware backends.

## Motivation

Adding a chip backend to `lightx2v_platform` today means editing in-tree files:

- `lightx2v_platform/base/__init__.py` — import the new device class;
- `lightx2v_platform/ops/__init__.py` — add an `elif PLATFORM == "<chip>":` branch that imports the chip's op modules.

Every backend must therefore be upstreamed, or the user must patch the repository, before it can be used. For an ecosystem partner shipping a backend as an installable package — such as a FlagOS backend that covers many chips at once through FlagGems and FlagCX — there is no clean seam.

vLLM solved the identical problem with entry-point plugins (`vllm.platform_plugins`); this proposal adds the equivalent seam to LightX2V.

## The timing constraint

`lightx2v/utils/registry_factory.py` builds the framework-facing registries by **copying** the platform staging registries at import time:

```{code-block} python
# lightx2v/utils/registry_factory.py  (current)
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
```

`merge()` is a one-shot snapshot, not a live view, so a plugin's registrations are only picked up if they run **before** this module is imported. The load order is:

```{code-block} text
import lightx2v
 └─ lightx2v/__init__.py:  import lightx2v_platform.set_ai_device
      ├─ from lightx2v_platform import *          # devices register
      ├─ set_ai_device()                          # init device for PLATFORM
      └─ from lightx2v_platform.ops import *       # in-tree op branches register
 └─ ... later: registry_factory imported -> merge() snapshots PLATFORM_* tables
```

The right seam is therefore **inside `set_ai_device()`**, after the in-tree op import and before any `registry_factory` import — exactly where in-tree branches already populate `PLATFORM_*`.

## Proposed change

Add an entry-point scan to `lightx2v_platform/set_ai_device.py`:

```{code-block} python
# lightx2v_platform/set_ai_device.py
import os

from loguru import logger

from lightx2v_platform import *


def _load_platform_plugins():
    """Discover out-of-tree platform backends via entry points.

    Third-party packages register under the 'lightx2v.platform_plugins' group.
    Each entry point is a zero-arg callable that registers its Device class into
    PLATFORM_DEVICE_REGISTER and its ops into the PLATFORM_* op registries.

    Runs here -- after in-tree ops import, before registry_factory's merge() -- so
    plugin registrations are included in the framework registries.
    """
    try:
        from importlib.metadata import entry_points
    except Exception:  # pragma: no cover
        return

    try:
        eps = entry_points(group="lightx2v.platform_plugins")
    except TypeError:
        # importlib.metadata < 3.10 returns a dict-like object.
        eps = entry_points().get("lightx2v.platform_plugins", [])

    for ep in eps:
        try:
            ep.load()()
            logger.info(f"Loaded LightX2V platform plugin: {ep.name}")
        except Exception as e:
            logger.warning(f"Failed to load platform plugin '{ep.name}': {e}")


def set_ai_device():
    platform = os.getenv("PLATFORM", "cuda")
    _load_platform_plugins()        # <-- NEW: before device lookup / ops import
    init_ai_device(platform)
    check_ai_device(platform)


set_ai_device()
from lightx2v_platform.ops import *  # noqa: E402
```

`_load_platform_plugins()` is called **before** `init_ai_device(platform)`, so a plugin-provided device (for example `flagos`) is already present in `PLATFORM_DEVICE_REGISTER` when the lookup happens.

### Plugin side, no further upstream change

```{code-block} toml
# a third-party package's pyproject.toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

```{code-block} python
# lightx2v_fl/__init__.py
def register():
    from . import device     # @PLATFORM_DEVICE_REGISTER("flagos")
    from .ops import register_ops
    register_ops()           # registers into PLATFORM_* op tables
```

Then installing the package is the whole activation story:

```{code-block} shell
pip install lightx2v-plugin-fl
PLATFORM=flagos python lightx2v/infer.py ...
```

```{note}
The snippet above is the proposal's illustrative form, in which operators land in the `PLATFORM_*` staging tables — correct *because* the hook runs before the merge. The shipped 0.1.0 code registers operators into the final `lightx2v.utils.registry_factory` tables instead, so it stays correct even when the hook is absent. Once the hook lands, either placement works; the final-table placement needs no change.
```

## What shipped upstream

The seam below was adopted. In `lightx2v_platform/set_ai_device.py` upstream now scans the group, calls every entry point, and keeps the return value as an optional ops loader for the selected platform:

```{code-block} python
def set_ai_device():
    platform = os.getenv("PLATFORM", "cuda")
    plugin_loaders = _load_platform_plugins(platform)
    ...
    init_ai_device(platform)
    check_ai_device(platform)
    importlib.import_module("lightx2v_platform.ops")
    for entry_point, load_ops in plugin_loaders:
        load_ops()
```

`_load_platform_plugins(platform)` itself does the part this proposal described — `entry_points(group="lightx2v.platform_plugins")`, `ep.load()()`, log per plugin — plus three additions:

| Aspect | This proposal | Landed upstream |
|---|---|---|
| Selection | Load every plugin, ignore the result | Passes `platform` in, calls every entry point, but keeps the returned callable only when `ep.name == platform` and it is callable |
| Ops stage | Plugins register ops inside their own `register()` | Same call still happens; the returned callable is invoked *after* `init_ai_device()` / `check_ai_device()` and after the in-tree `lightx2v_platform.ops` import |
| Failure policy | Warn and skip, always | `RuntimeError` for the selected platform's plugin, warning for unrelated ones |

Two revisions bound the behaviour: `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` carries the earlier no-argument `_load_platform_plugins()` form (which is what the diff below shows), and `main` (`dae480c3`) carries the version with the platform argument and the ops-loader stage.

For this plugin the return-value stage is not used: `lightx2v_fl.register()` registers the device and all operators during the call and returns `None`, so `load_ops` is never collected. That keeps the plugin compatible with both revisions — and it is why [How the plugin works](../overview/how-plugin-works.md) can describe the entry point as the normal activation path, with the import-order route as a fallback for source-tree runs.

## Why this is safe

- **No behaviour change when no plugins are installed.** `entry_points(group=…)` returns empty and the loop is a no-op; in-tree platforms are untouched.
- **Failures are isolated.** A broken plugin logs a warning and is skipped; it cannot crash `set_ai_device()`.
- **No new dependency.** `importlib.metadata` is stdlib on 3.8+.
- **Mirrors a proven design.** It is the same mechanism vLLM uses for out-of-tree hardware backends, so the pattern is already familiar to the ecosystem.

## Optional follow-up

Make the op registries live instead of snapshotted, removing the ordering constraint entirely: have `registry_factory` reference the `PLATFORM_*` tables through a chained lookup rather than copying them with `merge()` at import. That is a larger change and is **not** required for the plugin model — the hook above is sufficient — but it would let plugins register at any time, including after `import lightx2v`.

## Test plan

1. **No-plugin regression.** Existing platforms (`cuda`, `ascend_npu`, …) behave identically; assert `set_ai_device()` output is unchanged.
2. **Plugin discovery.** Install a stub package exposing a dummy `lightx2v.platform_plugins` entry point; assert its device key appears in `PLATFORM_DEVICE_REGISTER` and its op keys reach `lightx2v.utils.registry_factory` after `import lightx2v`.
3. **Failure isolation.** A plugin whose `register()` raises only logs a warning; `set_ai_device()` still completes for the configured `PLATFORM`.

## Appendix — diff against the current file

```{code-block} diff
 import os

+from loguru import logger
+
 from lightx2v_platform import *


+def _load_platform_plugins():
+    try:
+        from importlib.metadata import entry_points
+    except Exception:
+        return
+    try:
+        eps = entry_points(group="lightx2v.platform_plugins")
+    except TypeError:
+        eps = entry_points().get("lightx2v.platform_plugins", [])
+    for ep in eps:
+        try:
+            ep.load()()
+            logger.info(f"Loaded LightX2V platform plugin: {ep.name}")
+        except Exception as e:
+            logger.warning(f"Failed to load platform plugin '{ep.name}': {e}")
+
+
 def set_ai_device():
     platform = os.getenv("PLATFORM", "cuda")
+    _load_platform_plugins()
     init_ai_device(platform)
     check_ai_device(platform)


 set_ai_device()
 from lightx2v_platform.ops import *  # noqa: E402
```

## Related pages

- The two activation paths as they exist today: [How the plugin works](../overview/how-plugin-works.md)
- The entry point the package already declares: [Install](../getting_started/install.md)
