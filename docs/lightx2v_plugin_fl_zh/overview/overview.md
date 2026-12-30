# lightx2v-plugin-FL 概述

lightx2v-plugin-FL 是 [LightX2V](https://github.com/ModelTC/LightX2V) 的树外（OOT）后端，构建于 FlagOS 统一多芯片栈之上：计算交给统一算子库 [FlagGems](https://github.com/FlagOpen/FlagGems)，集合通信交给跨芯片通信库 [FlagCX](https://github.com/FlagOpen/FlagCX)。它向 LightX2V 贡献的东西只有一件——一个名为 `flagos` 的平台——以及在该平台之下、以 `flagos*` 为键注册的一组权重模板实现。

LightX2V 本身没有被改动。插件是一个普通的 pip 包，它把设备类和算子模板写入 LightX2V 自己的注册表——时机或是在 `import lightx2v_fl` 时，或是在 `import lightx2v` 期间经由上游 `set_ai_device()` 已在扫描的 `lightx2v.platform_plugins` entry point。此后同一条 `PLATFORM=flagos` 命令即可在所有 FlagOS 支持的芯片上运行。

## 为什么要一个 flagos 元平台

LightX2V 已经通过 `lightx2v_platform` 抽象了国产芯片，但这种抽象是按芯片组织的：每个厂商占据自己的 `ops/<attn|mm|norm|rope>/<chip>/` 目录，并配有一整套手写 kernel。支持一颗新芯片意味着新写一个目录并合入上游，也就是 N 颗芯片对应 N 套适配。

`flagos` 把这件事反过来做。它是一个 `PLATFORM` 后端，覆盖 FlagOS 支持的**所有**芯片，因为它把后端通常自己要负责的两件事都委托了出去：

- 计算交给 FlagGems：它在导入时自动识别底层厂商（NVIDIA / Ascend / Cambricon / MetaX / MUSA / Kunlun / Iluvatar / …），同一套 Triton kernel 跑在所有平台上；
- 通信交给 FlagCX：它以 `flagcx` 的 `ProcessGroup` 后端形式接入 PyTorch。

| | 按芯片划分的后端（`ops/<op>/<chip>/`） | `flagos` 元平台 |
|---|---|---|
| kernel 来源 | 各厂商手写 | FlagGems Triton kernel，厂商自动识别 |
| 通信 | 厂商原生 CCL | FlagCX `ProcessGroup`（回退到厂商 CCL） |
| 新增芯片 | 新目录 + kernel + 上游 PR | 新的 FlagGems/FlagCX 构建，插件与 LightX2V 均无需改动 |
| LightX2V 侧代码量 | 每颗芯片一个包 | 一个后端、一套注册表键 |

由此带来的直接结果：FlagOS 新增一颗芯片后，它在 LightX2V 中通过本插件即可使用，不需要新的 LightX2V 适配。

## 架构

```{code-block} text
┌──────────────────────────────────────────────┐
│            LightX2V (host framework)         │
│   registry_factory: MM/ATTN/RMS/ROPE keys    │
└────────────────┬─────────────────────────────┘
                 │ "flagos*" registry keys
┌────────────────▼─────────────────────────────┐
│          lightx2v-plugin-FL (this repo)      │
│  device/  ops/{attn,mm,norm,rope}  enable.py │
└──────────┬────────────────────────┬──────────┘
   compute │                   comm │
┌──────────▼─────────┐   ┌──────────▼──────────┐
│      FlagGems      │   │        FlagCX       │
│  (Triton kernels)  │   │  (ProcessGroup PG)  │
└────────┬───────────┘   └──────────┬──────────┘
   NVIDIA · Ascend · Cambricon · MetaX · MUSA · Kunlun · Iluvatar · …
```

图中的三层分别对应仓库里的三个目录：

- `lightx2v_fl/device/`——`flagos` 设备：torch 设备识别、`torch.distributed` 初始化，以及选用 `flagcx` 还是厂商 CCL 的判断。
- `lightx2v_fl/ops/`——按算子族划分的模块（`attn`、`mm`、`norm`、`rope`），每个模块注册一个 LightX2V 权重模板，内部先尝试 FlagGems，失败则走 torch 参考实现。
- `lightx2v_fl/enable.py`——可选的全局 FlagGems aten 补丁，用于那些不经过权重模板的通用 torch 算子。

## 插件注册了什么

| 注册表 | 键 | 选择的对象 |
|---|---|---|
| `PLATFORM_DEVICE_REGISTER` | `flagos`（别名 `fl`） | 设备类：torch 设备识别 + 分布式初始化 |
| `ATTN_WEIGHT_REGISTER` | `flagos_flash_attn` | 注意力（FlagGems 注意力，回退 torch SDPA） |
| `MM_WEIGHT_REGISTER` | `flagos` | 非量化 bf16/fp16 线性层 |
| `MM_WEIGHT_REGISTER` | `flagos-fp8` | fp8 逐通道对称权重，反量化后计算 |
| `MM_WEIGHT_REGISTER` | `flagos-int8` | int8 逐通道对称权重，反量化后计算 |
| `RMS_WEIGHT_REGISTER` | `flagos_rms_norm` | RMSNorm |
| `LN_WEIGHT_REGISTER` | `flagos_layer_norm` | LayerNorm |
| `ROPE_REGISTER` | `flagos_rope` | 旋转位置编码 |

配置 JSON 通过 `self_attn_1_type`、`cross_attn_1_type`、`rms_norm_type`、`layer_norm_type`、`rope_type` 和 `dit_quant_scheme` 引用这些键。映射关系与随包提供的配置见[配置说明](../user_guide/configuration.md)。

## 插件不做什么

- **不携带 kernel**。每条计算路径要么调用 FlagGems，要么走 torch 参考实现；具体选用哪颗芯片的 Triton kernel 由 FlagGems 负责。
- **不做权重转换**。两个量化模板直接复用 `MMWeightQuantTemplate` 已有的加载函数，因此为其他 LightX2V 平台生成的权重文件可直接加载。
- **不在安装期依赖** `flag_gems` 或 `flagcx`。两者都是可选导入，缺任意一个时插件退化为 torch 并打印告警，而不是让导入失败。

## 状态

仓库当前版本为 0.1.0，自述为 MVP 骨架：注册链路、注册表键和 torch 回退已经就位，并在 FlagGems 提供对应 API 的地方调用 FlagGems。按芯片选择 kernel 以及数值对齐（尤其是 fp8/int8 量化 GEMM）仍需在真实硬件上验证。详见[发布说明](../release_notes/release-notes.md)。

```{toctree}
:maxdepth: 2

how-plugin-works.md
project-structure.md
```
