# 插件工作原理

激活分为两个容易被混为一谈的环节：插件必须完成注册，设备必须在读取 `PLATFORM=flagos` 时可以被解析。本页先讲这两条，再讲随后的两个选择机制——torch 设备识别与集合通信后端选择——以及可能直接中断启动的可用性检查，最后是可选的全 aten 补丁。

## 唯一入口：`register()`

插件贡献的一切都由一个幂等函数 `lightx2v_fl.register()` 串联起来：

```{code-block} python
def register() -> None:
    global _REGISTERED
    if _REGISTERED:
        return

    # 1. 设备 -> PLATFORM_DEVICE_REGISTER（暂存表，在 merge 之前被读取）
    from . import device

    # 2. 算子 -> lightx2v 的最终注册表
    from .ops import register_ops
    register_ops()

    # 3. 可选：全局 aten 补丁（LIGHTX2V_FL_GLOBAL_GEMS=1）
    if os.getenv("LIGHTX2V_FL_GLOBAL_GEMS", "0").lower() in ("1", "true"):
        from .enable import enable_global_flaggems
        enable_global_flaggems()

    _REGISTERED = True
```

`register_ops()` 只是导入四个算子模块，其注册副作用来自模块内的 `@*_REGISTER` 装饰器：

```{code-block} python
def register_ops() -> None:
    from . import attn   # @ATTN_WEIGHT_REGISTER("flagos_flash_attn")
    from . import mm     # @MM_WEIGHT_REGISTER("flagos" / "flagos-fp8" / "flagos-int8")
    from . import norm   # @RMS_WEIGHT_REGISTER("flagos_rms_norm") / @LN_WEIGHT_REGISTER("flagos_layer_norm")
    from . import rope   # @ROPE_REGISTER("flagos_rope")
```

除非设置 `LIGHTX2V_FL_AUTO_REGISTER=0`，包在被导入时会自行调用 `register()`：

```{code-block} python
if os.getenv("LIGHTX2V_FL_AUTO_REGISTER", "1").lower() in ("1", "true"):
    try:
        register()
    except Exception as exc:
        logger.warning(f"[lightx2v-fl] auto-register skipped: {exc}")
```

这里的 `try/except` 是刻意保留的：环境不完整时，`import lightx2v_fl` 仍应成功，而不能连带把 LightX2V 拖垮。

## 激活路径一：entry point（常规路径）

`pyproject.toml` 在 `lightx2v.platform_plugins` 组中声明了一个 entry point：

```{code-block} toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

`ModelTC/LightX2V` **已经在扫描这个组**，位置是 `lightx2v_platform/set_ai_device.py`。当前上游文件在 `init_ai_device(platform)` 之前调用 `_load_platform_plugins(platform)`，并对每个 entry point 执行 `ep.load()()`，也就是实际调用了 `lightx2v_fl.register()`：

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

由此得到两个结论，对本插件都很关键：

- **顺序由上游保证，而不是由用户保证。** 插件注册发生在设备查找之前、树内 `lightx2v_platform.ops` 导入之前，因此也发生在 `lightx2v.utils.registry_factory` 用 `merge()` 对 `PLATFORM_*` 表拍快照之前。这正是[上游设计说明](../development/upstream-entrypoint-hook.md)所要求的缝合点，且已经落地。
- **钩子是两段式契约。** entry point 的返回值被当作可选的**算子加载回调**：只有 `ep.name == platform` 且返回值可调用时上游才会保留它。`lightx2v_fl.register()` 返回 `None`，所以第二段被跳过——算子已经在第一次调用里注册完毕。

因此 entry-point 方式不需要改任何源码，也没有导入顺序要求：

```{code-block} shell
pip install lightx2v-plugin-fl
PLATFORM=flagos python lightx2v/infer.py ...
```

上游在一处比设计说明更严格：插件加载失败只在它是**当前所选平台**的插件时才是致命错误（上游对所选平台抛 `RuntimeError`，对其他插件仅告警）。因此在 `PLATFORM=flagos` 下，`lightx2v_fl` 导入失败会直接中断启动，而不是静默回退。

两个上游修订版本可以固定这一行为：`00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a`——即 `Dockerfile_ppu_flagos` 锁定的提交——其中 `_load_platform_plugins()` 不带 `platform` 参数，且不使用返回值；以及 `main`（`dae480c3`），带平台参数、算子加载第二段和上述快速失败规则。两者都在 `init_ai_device()` 之前调用插件 entry point，因此该路径在两个版本上都成立。

## 激活路径二：导入顺序（回退方式）

插件自身的 `README.md` 还记录了不需要已安装元数据的第二条路径：在框架之前导入本包。

```{code-block} python
import lightx2v_fl   # noqa: F401  —— 注册设备与全部算子
import lightx2v      # 此时 PLATFORM=flagos 已可解析
```

参考容器的 `CMD` 用的就是这条路径，它适用于不执行 `pip install`、直接从源码目录运行插件的场景——仅通过 `PYTHONPATH` 引入的目录没有发行元数据，`importlib.metadata` 看不到其中的 entry point。正常安装之后，路径一已经覆盖该场景，这条路径冗余但无害，因为 `register()` 是幂等的。

```{warning}
`import lightx2v_fl` 会注册算子与设备类，但**不会**设置 `PLATFORM`。LightX2V 在 `set_ai_device()` 中读取 `PLATFORM`（默认 `cuda`），因此仍必须把 `PLATFORM=flagos` 放进环境变量，被初始化的才会是 `flagos` 设备。
```

## 注册表快照这个坑

`lightx2v/utils/registry_factory.py` 在导入时通过**拷贝**平台暂存表来构造框架侧注册表：

```{code-block} python
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
QKV_NORM_ROPE_REGISTER.merge(PLATFORM_QKV_NORM_ROPE_REGISTER)
FUSED_MOE_REGISTER.merge(PLATFORM_FUSED_MOE_REGISTER)
```

`merge()` 是一次性快照，而不是实时视图；若目标表中已存在同名键，它会直接抛异常。在该行之后写入 `PLATFORM_*` 表的内容虽然存在于暂存表中，框架却永远看不到。

插件通过按**消费方**拆分注册来绕开这一限制：

- **算子**直接注册进最终注册表（`lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER`、`MM_WEIGHT_REGISTER`、`RMS_WEIGHT_REGISTER`、`LN_WEIGHT_REGISTER`、`ROPE_REGISTER`）。这些表就是普通字典，在整个进程生命周期内保持有效，所以算子注册不受 merge 顺序影响——即使框架先被导入也不会丢失。
- **设备**无法走这条捷径：`set_ai_device()` 通过 `PLATFORM_DEVICE_REGISTER` 解析平台，而那是 merge 之前使用的暂存表。因此 `register()` 会尽早主动注册设备，且必须赶在 `init_ai_device(platform)` 执行之前——上游钩子保证了这一点，导入顺序路径则通过先导入插件达到同样效果。

## 可用性检查

`set_ai_device()` 不只做平台查找：`init_ai_device()` 之后它还会调用 `check_ai_device(platform)`，只要 `PLATFORM_DEVICE_REGISTER[platform].is_available()` 不返回真值就抛异常。`FlagOSDevice.is_available()` 判定很严格——只有 `flag_gems` 可导入**且**识别到的 torch 设备报告 `is_available()` 时才返回 `True`：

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

实际后果是：**`flag_gems` 无法导入时，`PLATFORM=flagos` 会在 `import lightx2v` 阶段失败**，报错 `AI device for platform 'flagos' is not available`。插件的 torch 回退依然存在，也依然保护每一次 kernel 调用，但它救不了平台级可用性检查。上游提供了逃生口——`SKIP_PLATFORM_CHECK=1` 会把失败降级为告警：

```{code-block} shell
SKIP_PLATFORM_CHECK=1 PLATFORM=flagos python lightx2v/infer.py ...
```

只建议用它做接线检查：这样跑起来的是挂着 `flagos` 名号的 torch 参考实现。

## 设备识别

`_detect_torch_device()` 只回答一个问题：插件应当驱动哪个 torch 设备模块。它按顺序尝试三个来源：

1. `flag_gems.device`——FlagGems 在导入时已完成设备识别，在 FlagOS 栈内它的结论最具权威性。
2. 直接探测 torch 的设备模块，使得 `flag_gems` 无法导入时能力检查仍然可用。
3. 兜底返回 `"cuda"`。

| 探测顺序 | torch 属性 | 返回的设备名 |
|---|---|---|
| 1 | `torch.cuda` | `cuda`（NVIDIA / AMD ROCm / Iluvatar / MetaX，经由 cuda-compat） |
| 2 | `torch.mlu` | `mlu`（Cambricon） |
| 3 | `torch.npu` | `npu`（Ascend） |
| 4 | `torch.musa` | `musa`（Moore Threads） |
| 5 | `torch.xpu` | `xpu`（Intel / Kunlun） |

设备类注册了两次，因此 `PLATFORM=fl` 也可作为简写：

```{code-block} python
@PLATFORM_DEVICE_REGISTER("flagos")
class FlagOSDevice:
    ...

PLATFORM_DEVICE_REGISTER._dict.setdefault("fl", FlagOSDevice)
```

`init_device_env()` 只负责打日志：识别到的 torch 设备，以及 FlagGems 可导入时的 `flag_gems.vendor_name` 与 `flag_gems.device`。

## 集合通信后端选择

配置里打开 `parallel` 时，`lightx2v/infer.py` 会调用 `init_parallel_env()`。它先选定 `torch.distributed` 后端并完成初始化，再把当前 rank 绑定到设备（`rank % device_count()`）。选择过程是三级回落：

```{code-block} text
LIGHTX2V_FL_DISABLE_FLAGCX=1 ?
  是   -> 使用识别到的设备对应的厂商原生 CCL
  否   -> import flagcx
           成功 -> "cpu:gloo,<dev>:flagcx"   （CPU 侧集合通信仍走 gloo）
           失败 -> 告警，然后退回厂商原生 CCL
```

| 识别到的设备 | 厂商原生后端 |
|---|---|
| `cuda` | `nccl` |
| `npu` | `hccl` |
| `mlu` | `cncl` |
| `musa` | `mccl` |
| `xpu` | `ccl` |
| 其他 | `nccl` |

正是 `import flagcx` 这一动作向 torch 注册了 `flagcx` 的 `ProcessGroup` 后端，因此异构写法 `cpu:gloo,<dev>:flagcx` 只在导入成功之后才会使用。禁用开关适用于厂商 CCL 验证程度优于 FlagCX 的环境：此时通信层面等同于普通厂商后端，计算仍走 FlagGems。

## 全局 aten 补丁（可选）

LightX2V 把重量级的线性层、注意力和归一化都走权重模板，这部分由插件接管。但模型仍会直接发出大量**通用** torch 算子——softmax、逐元素运算、归约——它们根本不经过模板。`enable_global_flaggems()` 通过在 aten 分发层调用 `flag_gems.enable()`，把这些也降级到 FlagGems：

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py ...
```

该功能默认关闭，因为它会改变整个进程的 torch 行为；同时它支持排除列表，用于屏蔽在特定模型或芯片上出现回退的算子：

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 LIGHTX2V_FL_GEMS_UNUSED=softmax,mean PLATFORM=flagos python lightx2v/infer.py ...
```

该列表会原样传给 `flag_gems.enable(unused=[...])`。若 `flag_gems` 无法导入，函数打印 `[lightx2v-fl] cannot enable global FlagGems` 后直接返回，不抛异常。

这个开关同时决定了非量化线性层如何到达 FlagGems：`lightx2v_fl/ops/mm.py` 中的 `_linear()` 就是普通的 `F.linear`，前提是开关打开时全局补丁已经把 `linear`/`addmm`/`mm` 降到 FlagGems kernel。开关关闭时 `flagos`、`flagos-fp8`、`flagos-int8` 依然可用，只是其 GEMM 跑在 torch 上。

## 失败隔离

多个彼此独立的保护点让不完整的环境依然可用：

| 保护点 | 位置 | 行为 |
|---|---|---|
| 自动注册 | `lightx2v_fl/__init__.py` | 失败时打印 `auto-register skipped: …`，`import lightx2v_fl` 仍然成功 |
| entry point 加载 | `lightx2v_platform/set_ai_device.py`（上游） | 所选平台失败即致命，其他插件失败仅告警 |
| 平台可用性 | `lightx2v_platform/base/base.py`（上游） | `is_available()` 不成立即抛异常，`SKIP_PLATFORM_CHECK=1` 降级为告警 |
| FlagGems 符号解析 | `ops/attn.py`、`ops/norm.py`、`ops/rope.py` | 导入被 `try/except` 包裹，符号保持 `None`，算子走 torch |
| 单次调用回退 | 各 `apply()` | 捕获 FlagGems 异常，发出告警，执行 torch 参考实现 |

最后两行正是[算子实现](../user_guide/operators.md)中所述运行时打印所反映的信息：可以按算子族看出实际跑的是 kernel 还是回退路径。
