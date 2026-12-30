# How the plugin works

Activation has two parts that are easy to confuse: the *plugin* has to be registered, and the *device* has to be resolvable when `PLATFORM=flagos` is read. This page walks both, then the two selection mechanisms that follow — torch device detection and collective backend selection — the availability gate that can stop startup, and finally the optional aten patch.

## One entry point: `register()`

Everything the plugin contributes is wired by a single idempotent function, `lightx2v_fl.register()`:

```{code-block} python
def register() -> None:
    global _REGISTERED
    if _REGISTERED:
        return

    # 1. Device -> PLATFORM_DEVICE_REGISTER (staging table, consumed before merge)
    from . import device

    # 2. Operators -> the *final* lightx2v registries
    from .ops import register_ops
    register_ops()

    # 3. Optional global aten patching (LIGHTX2V_FL_GLOBAL_GEMS=1)
    if os.getenv("LIGHTX2V_FL_GLOBAL_GEMS", "0").lower() in ("1", "true"):
        from .enable import enable_global_flaggems
        enable_global_flaggems()

    _REGISTERED = True
```

`register_ops()` simply imports the four op modules, whose `@*_REGISTER` decorators run as an import side effect:

```{code-block} python
def register_ops() -> None:
    from . import attn   # @ATTN_WEIGHT_REGISTER("flagos_flash_attn")
    from . import mm     # @MM_WEIGHT_REGISTER("flagos" / "flagos-fp8" / "flagos-int8")
    from . import norm   # @RMS_WEIGHT_REGISTER("flagos_rms_norm") / @LN_WEIGHT_REGISTER("flagos_layer_norm")
    from . import rope   # @ROPE_REGISTER("flagos_rope")
```

The package calls `register()` for you on import, unless `LIGHTX2V_FL_AUTO_REGISTER=0`:

```{code-block} python
if os.getenv("LIGHTX2V_FL_AUTO_REGISTER", "1").lower() in ("1", "true"):
    try:
        register()
    except Exception as exc:
        logger.warning(f"[lightx2v-fl] auto-register skipped: {exc}")
```

The `try/except` is deliberate: a partially installed environment must still be able to `import lightx2v_fl` without taking LightX2V down with it.

## Activation path 1 — entry point (the normal path)

`pyproject.toml` exposes an entry point in the group `lightx2v.platform_plugins`:

```{code-block} toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

`ModelTC/LightX2V` **already scans that group**, in `lightx2v_platform/set_ai_device.py`. The current upstream file calls `_load_platform_plugins(platform)` before `init_ai_device(platform)`, and for every entry point it calls `ep.load()()`, i.e. it calls `lightx2v_fl.register()`:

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

Two consequences follow, and both matter for this plugin:

- **Ordering is guaranteed by upstream, not by the user.** Plugin registration runs before the device lookup, before the in-tree `lightx2v_platform.ops` import, and therefore before `lightx2v.utils.registry_factory` snapshots the `PLATFORM_*` tables with `merge()`. That is the seam the design note asked for, and it has landed.
- **The hook has a two-stage contract.** The value returned by the entry point is treated as an optional *ops loader*; upstream keeps it only when `ep.name == platform` and the return value is callable. `lightx2v_fl.register()` returns `None`, so the second stage is skipped — the operators were already registered inside the first call.

So the entry-point route needs no source edits and no ordering rules:

```{code-block} shell
pip install lightx2v-plugin-fl
PLATFORM=flagos python lightx2v/infer.py ...
```

Upstream is stricter than the design note proposed in one respect: a plugin that fails to load is fatal *only* when it is the plugin for the selected platform (upstream raises `RuntimeError` for the selected platform and merely warns for unrelated ones). With `PLATFORM=flagos`, a broken `lightx2v_fl` import therefore stops startup loudly instead of silently falling back.

Two upstream revisions pin the behaviour: `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` — the commit `Dockerfile_ppu_flagos` pins — where `_load_platform_plugins()` takes no `platform` argument and the returned callable is not used, and `main` (`dae480c3`), which has the platform argument, the ops-loader second stage and the fail-fast rule. Both call the plugin's entry point before `init_ai_device()`, so this path works on either.

## Activation path 2 — import order (fallback)

The plugin's own `README.md` documents a second path that needs no installed metadata: import the package before the framework.

```{code-block} python
import lightx2v_fl   # noqa: F401  — registers device + ops
import lightx2v      # now loads with PLATFORM=flagos already resolvable
```

This is what the reference container's `CMD` does, and it is the path to use when you run the plugin from a source checkout without `pip install` — a bare `PYTHONPATH` entry has no distribution metadata, so `importlib.metadata` cannot see the entry point. With the package installed normally, path 1 covers it and this is redundant but harmless, since `register()` is idempotent.

```{warning}
`import lightx2v_fl` registers the operators and the device class, but it does **not** set `PLATFORM`. LightX2V reads `PLATFORM` (default `cuda`) in `set_ai_device()`, so `PLATFORM=flagos` still has to be in the environment for the `flagos` device to be the one that is initialised.
```

## The registry snapshot gotcha

`lightx2v/utils/registry_factory.py` builds the framework-facing tables by **copying** the platform staging tables at import time:

```{code-block} python
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
QKV_NORM_ROPE_REGISTER.merge(PLATFORM_QKV_NORM_ROPE_REGISTER)
FUSED_MOE_REGISTER.merge(PLATFORM_FUSED_MOE_REGISTER)
```

`merge()` is a one-shot snapshot, not a live view, and it raises if a key already exists in the target table. Anything written into a `PLATFORM_*` table *after* that line exists in the staging table but is invisible to the framework.

The plugin splits its registrations by *consumer*, which makes it insensitive to that order:

- **Operators** are registered straight into the final tables (`lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER`, `MM_WEIGHT_REGISTER`, `RMS_WEIGHT_REGISTER`, `LN_WEIGHT_REGISTER`, `ROPE_REGISTER`). Those are ordinary dictionaries for the rest of the process, so op registration survives either load order — including the case where the framework was imported first.
- **The device** cannot take that shortcut: `set_ai_device()` resolves the platform through `PLATFORM_DEVICE_REGISTER`, a staging table consulted before any merge. It is therefore registered eagerly by `register()`, and it has to be there before `init_ai_device(platform)` runs — which the upstream hook guarantees, and which the import-order path achieves by importing the plugin first.

## The availability gate

`set_ai_device()` does more than look the platform up: after `init_ai_device()` it calls `check_ai_device(platform)`, which raises unless `PLATFORM_DEVICE_REGISTER[platform].is_available()` returns true. `FlagOSDevice.is_available()` is strict — it returns `False` unless `flag_gems` imports *and* the detected torch device reports `is_available()`:

```{code-block} python
@staticmethod
def is_available() -> bool:
    try:
        import flag_gems  # noqa: F401
    except Exception:
        logger.warning("[lightx2v-fl] flag_gems not importable; flagos unavailable.")
        return False
    dev = _detect_torch_device()
    mod = getattr(torch, dev, None)
    try:
        return mod is not None and mod.is_available()
    except Exception:
        return dev == "cuda"
```

The practical consequence: **`PLATFORM=flagos` without an importable `flag_gems` fails at `import lightx2v`**, with `AI device for platform 'flagos' is not available`. The plugin's torch fallbacks still exist and still protect individual kernel calls, but they do not rescue a platform-level availability check. Upstream provides the escape hatch — `SKIP_PLATFORM_CHECK=1` turns the failure into a warning:

```{code-block} shell
SKIP_PLATFORM_CHECK=1 PLATFORM=flagos python lightx2v/infer.py ...
```

Use it only for wiring checks: the run that follows is torch reference code wearing a `flagos` label.

## Device detection

`_detect_torch_device()` answers one question: which torch device module should the plugin drive? It tries three sources in order:

1. `flag_gems.device` — FlagGems has already run its own device detection at import, so its answer is authoritative inside the FlagOS stack.
2. A direct probe of the torch device modules, so a capability check still works when `flag_gems` is not importable.
3. `"cuda"` as the last resort.

| Probe order | torch attribute | Reported device |
|---|---|---|
| 1 | `torch.cuda` | `cuda` (NVIDIA / AMD ROCm / Iluvatar / MetaX via cuda-compat) |
| 2 | `torch.mlu` | `mlu` (Cambricon) |
| 3 | `torch.npu` | `npu` (Ascend) |
| 4 | `torch.musa` | `musa` (Moore Threads) |
| 5 | `torch.xpu` | `xpu` (Intel / Kunlun) |

The class is registered twice, so `PLATFORM=fl` is accepted as a short alias:

```{code-block} python
@PLATFORM_DEVICE_REGISTER("flagos")
class FlagOSDevice:
    ...

PLATFORM_DEVICE_REGISTER._dict.setdefault("fl", FlagOSDevice)
```

`init_device_env()` only logs: the detected torch device, plus `flag_gems.vendor_name` and `flag_gems.device` when FlagGems is importable.

## Collective backend selection

`init_parallel_env()` is called by `lightx2v/infer.py` when the config sets `parallel`. It picks a `torch.distributed` backend, initialises it, then pins the rank to a device (`rank % device_count()`). The selection is a three-step fall-through:

```{code-block} text
LIGHTX2V_FL_DISABLE_FLAGCX=1 ?
  yes -> vendor-native CCL for the detected device
  no  -> import flagcx
           ok   -> "cpu:gloo,<dev>:flagcx"   (CPU-side collectives stay on gloo)
           fail -> warn, then vendor-native CCL
```

| Detected device | Vendor-native backend |
|---|---|
| `cuda` | `nccl` |
| `npu` | `hccl` |
| `mlu` | `cncl` |
| `musa` | `mccl` |
| `xpu` | `ccl` |
| anything else | `nccl` |

Importing `flagcx` is what registers the `flagcx` `ProcessGroup` backend in torch, so the heterogeneous `cpu:gloo,<dev>:flagcx` form is only used after a successful import. The disable knob exists for environments where a vendor CCL is better validated than FlagCX — the plugin then behaves like an ordinary vendor backend for communication while still using FlagGems for compute.

## Global aten patching (optional)

LightX2V routes its heavy linear / attention / norm work through weight templates, which the plugin overrides. A model still issues plenty of *generic* torch ops — softmax, elementwise, reductions — that never reach a template. `enable_global_flaggems()` lowers those too, by calling `flag_gems.enable()` at the aten dispatch level:

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py ...
```

It is opt-in because it changes torch behaviour for the entire process, and it accepts an exclusion list for ops that regress on a given model or chip:

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 LIGHTX2V_FL_GEMS_UNUSED=softmax,mean PLATFORM=flagos python lightx2v/infer.py ...
```

The list is passed straight through as `flag_gems.enable(unused=[...])`. If `flag_gems` cannot be imported, the function logs `[lightx2v-fl] cannot enable global FlagGems` and returns without raising.

This knob also changes how the unquantised linear path reaches FlagGems: `lightx2v_fl/ops/mm.py` implements `_linear()` as plain `F.linear`, on the assumption that the global patch has already lowered `linear`/`addmm`/`mm` to FlagGems kernels when the knob is on. With the knob off, `flagos` and `flagos-fp8`/`flagos-int8` still work, but their GEMM runs on torch.

## Failure containment

Several separate guards keep a degraded installation usable:

| Guard | Location | Behaviour |
|---|---|---|
| Auto-register | `lightx2v_fl/__init__.py` | Failure logs `auto-register skipped: …`; `import lightx2v_fl` still succeeds |
| Entry-point load | `lightx2v_platform/set_ai_device.py` (upstream) | Fatal for the selected platform, a warning for unrelated plugins |
| Platform availability | `lightx2v_platform/base/base.py` (upstream) | Raises unless `is_available()`; `SKIP_PLATFORM_CHECK=1` downgrades it to a warning |
| FlagGems resolution | `ops/attn.py`, `ops/norm.py`, `ops/rope.py` | Imported inside `try/except`; the symbol stays `None` and the op uses torch |
| Per-call fallback | every `apply()` | A FlagGems exception is caught, a warning is emitted, and the torch reference runs |

The last two rows are what the runtime prints described in [Operators](../user_guide/operators.md) report: you can see, per op family, whether the FlagGems kernels or the torch fallback are actually running.
