# 上游 entry-point 钩子（设计说明）

```{note}
本页收录插件仓库中 `docs/upstream-entrypoint-hook.md` 的设计提案，并记录上游最终采纳的形态。`ModelTC/LightX2V` 现在已在 `lightx2v_platform/set_ai_device.py` 中扫描 `lightx2v.platform_plugins` 组，因此本文提出的缝合点已经存在，插件的 entry-point 激活路径无需改动源码即可生效。落地代码与本文的差异见下文「上游实际落地的改动」一节。
```

**目标仓库：** `ModelTC/LightX2V`
**改动范围：** `lightx2v_platform/set_ai_device.py` 中约十行代码，外加文档
**目标：** 让第三方 pip 包在**不修改任何 LightX2V 源文件**的前提下注册新的 `PLATFORM` 后端（设备 + 算子），即 vLLM 用于硬件后端的那套树外（OOT）插件模型。

## 动机

目前给 `lightx2v_platform` 增加一个芯片后端，必须改动树内文件：

- `lightx2v_platform/base/__init__.py`——导入新的设备类；
- `lightx2v_platform/ops/__init__.py`——增加一个 `elif PLATFORM == "<chip>":` 分支来导入该芯片的算子模块。

于是每个后端要么必须合入上游，要么由用户自行打补丁。对希望把后端作为可安装包交付的生态伙伴而言——例如一个通过 FlagGems 与 FlagCX 同时覆盖多颗芯片的 FlagOS 后端——缺少一个干净的接入点。

vLLM 用 entry-point 插件（`vllm.platform_plugins`）解决了同一个问题；本提案为 LightX2V 增加等价的接入点。

## 时序约束

`lightx2v/utils/registry_factory.py` 在导入时通过**拷贝**平台暂存表来构造框架侧注册表：

```{code-block} python
# lightx2v/utils/registry_factory.py（现状）
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
```

`merge()` 是一次性快照而非实时视图，因此插件的注册只有在该模块被导入**之前**执行才会生效。加载顺序如下：

```{code-block} text
import lightx2v
 └─ lightx2v/__init__.py:  import lightx2v_platform.set_ai_device
      ├─ from lightx2v_platform import *          # 设备注册
      ├─ set_ai_device()                          # 按 PLATFORM 初始化设备
      └─ from lightx2v_platform.ops import *       # 树内算子分支注册
 └─ ... 之后：registry_factory 被导入 -> merge() 对 PLATFORM_* 表拍快照
```

因此正确的接入点是 **`set_ai_device()` 内部**，位于树内算子导入之后、任何 `registry_factory` 导入之前——这正是树内分支填充 `PLATFORM_*` 的位置。

## 提议的改动

在 `lightx2v_platform/set_ai_device.py` 中增加一次 entry-point 扫描：

```{code-block} python
# lightx2v_platform/set_ai_device.py
import os

from loguru import logger

from lightx2v_platform import *


def _load_platform_plugins():
    """通过 entry point 发现树外平台后端。

    第三方包在 'lightx2v.platform_plugins' 组中注册。
    每个 entry point 是一个零参数可调用对象，负责把 Device 类注册进
    PLATFORM_DEVICE_REGISTER，并把算子注册进 PLATFORM_* 算子注册表。

    此处执行 -- 在树内算子导入之后、registry_factory 的 merge() 之前 --
    因此插件的注册会被包含进框架注册表。
    """
    try:
        from importlib.metadata import entry_points
    except Exception:  # pragma: no cover
        return

    try:
        eps = entry_points(group="lightx2v.platform_plugins")
    except TypeError:
        # importlib.metadata < 3.10 返回类字典对象。
        eps = entry_points().get("lightx2v.platform_plugins", [])

    for ep in eps:
        try:
            ep.load()()
            logger.info(f"Loaded LightX2V platform plugin: {ep.name}")
        except Exception as e:
            logger.warning(f"Failed to load platform plugin '{ep.name}': {e}")


def set_ai_device():
    platform = os.getenv("PLATFORM", "cuda")
    _load_platform_plugins()        # <-- 新增：在设备查找 / 算子导入之前
    init_ai_device(platform)
    check_ai_device(platform)


set_ai_device()
from lightx2v_platform.ops import *  # noqa: E402
```

`_load_platform_plugins()` 在 `init_ai_device(platform)` **之前**调用，因此当查找发生时，插件提供的设备（例如 `flagos`）已经存在于 `PLATFORM_DEVICE_REGISTER` 中。

### 插件侧（无需进一步的上游改动）

```{code-block} toml
# 第三方包的 pyproject.toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

```{code-block} python
# lightx2v_fl/__init__.py
def register():
    from . import device     # @PLATFORM_DEVICE_REGISTER("flagos")
    from .ops import register_ops
    register_ops()           # 注册进 PLATFORM_* 算子表
```

此后安装本包就是全部激活步骤：

```{code-block} shell
pip install lightx2v-plugin-fl
PLATFORM=flagos python lightx2v/infer.py ...
```

```{note}
上面的代码片段是提案中的示意形式：算子写入 `PLATFORM_*` 暂存表——这在钩子先于 merge 执行的前提下是正确的。已发布的 0.1.0 代码改为直接写入 `lightx2v.utils.registry_factory` 的最终表，因此在钩子缺失时同样正确。钩子合入之后两种方式都成立，现有实现无需改动。
```

## 上游实际落地的改动

下面的缝合点已被采纳。上游 `lightx2v_platform/set_ai_device.py` 现在会扫描该组、调用每个 entry point，并把返回值当作所选平台的可选算子加载回调：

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

`_load_platform_plugins(platform)` 本身完成了本文描述的部分——`entry_points(group="lightx2v.platform_plugins")`、`ep.load()()`、逐插件打日志——并额外做了三件事：

| 方面 | 本文的提案 | 上游落地形态 |
|---|---|---|
| 选择 | 加载全部插件，忽略返回值 | 传入 `platform`，仍调用每个 entry point，但只在 `ep.name == platform` 且返回值可调用时保留它 |
| 算子阶段 | 插件在自己的 `register()` 中注册算子 | 同一次调用仍然发生；返回值会在 `init_ai_device()` / `check_ai_device()` 之后、树内 `lightx2v_platform.ops` 导入之后被调用 |
| 失败策略 | 一律告警并跳过 | 所选平台的插件抛 `RuntimeError`，其他插件仅告警 |

两个修订版本界定了该行为：`00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` 是早期不带参数的 `_load_platform_plugins()` 形态（也就是下面附录 diff 所示的版本），`main`（`dae480c3`）则是带平台参数与算子加载第二段的版本。

对本插件而言第二段用不到：`lightx2v_fl.register()` 在调用过程中就完成了设备与全部算子注册，返回 `None`，因此 `load_ops` 永远不会被收集。这既让插件同时兼容两个修订版本，也解释了[插件工作原理](../overview/how-plugin-works.md)为何可以把 entry point 当作常规激活路径，而把导入顺序方式降为源码目录运行时的回退。

## 为什么是安全的

- **未安装插件时行为不变。** `entry_points(group=…)` 返回空，循环是空操作，树内平台不受影响。
- **失败被隔离。** 有问题的插件只打印告警并被跳过，不会让 `set_ai_device()` 崩溃。
- **不引入新依赖。** `importlib.metadata` 在 3.8+ 属标准库。
- **沿用经过验证的设计。** 这正是 vLLM 用于树外硬件后端的机制，生态对此已熟悉。

## 可选的后续工作

把算子注册表从快照改为实时视图，彻底取消顺序约束：让 `registry_factory` 通过链式查找引用 `PLATFORM_*` 表，而不是在导入时用 `merge()` 拷贝。这是一项更大的改动，且对插件模型**并非必需**——上面的钩子已经足够——但它能让插件在任意时刻注册，包括 `import lightx2v` 之后。

## 测试计划

1. **无插件回归。** 现有平台（`cuda`、`ascend_npu` 等）行为完全一致；断言 `set_ai_device()` 的输出不变。
2. **插件发现。** 安装一个暴露 dummy `lightx2v.platform_plugins` entry point 的桩包；断言其设备键出现在 `PLATFORM_DEVICE_REGISTER` 中，且 `import lightx2v` 后其算子键进入 `lightx2v.utils.registry_factory`。
3. **失败隔离。** 让 `register()` 抛异常的插件只产生告警；`set_ai_device()` 仍按配置的 `PLATFORM` 正常完成。

## 附录——与当前文件的差异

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

## 相关页面

- 当前实际存在的两条激活路径：[插件工作原理](../overview/how-plugin-works.md)
- 包中已声明的 entry point：[安装](../getting_started/install.md)
