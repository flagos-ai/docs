# 环境要求

lightx2v-plugin-FL 是插件而非独立发行版：它的代码只在已有的 LightX2V 安装、以及一颗 FlagOS 支持的芯片之上运行。因此需要的是宿主栈，外加两个可选的 FlagOS 库。

## 软件要求

| 组件 | 要求 | 插件是否声明 | 说明 |
|---|---|---|---|
| Python | >= 3.10 | 是——`pyproject.toml` 中的 `requires-python` | |
| PyTorch | 对应芯片的厂商构建 | 否 | 插件导入 `torch` 但不锁定版本，用芯片的 FlagGems 与 LightX2V 栈所期望的构建即可 |
| LightX2V | 包含 `lightx2v_platform` 与 `lightx2v.utils.registry_factory` 的代码副本 | 否 | `Dockerfile_ppu_flagos` 固定 commit `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` |
| FlagGems | 对应芯片的构建，可 `import flag_gems` | 否 | 安装期可选；要真正跑在 FlagGems kernel 上则必需 |
| FlagCX | 对应芯片的构建，可 `import flagcx` | 否 | 可选；仅多卡集合通信用到 |
| loguru | 任意提供 `loguru.logger` 的版本 | 否 | 插件所有模块都会导入；随 LightX2V 依赖集一同安装 |
| pytest | 较新版本即可 | `dev` extra | 仅用于 `pytest -q` |

```{note}
`pyproject.toml` 刻意声明 `dependencies = []`。`lightx2v` 是插件**并置安装**的宿主框架，而 `flag_gems` / `flagcx` 是按芯片分发的厂商构建，无法集中锁定版本。两者缺失时插件退化为 torch 参考实现，因此环境不完整也不会导致导入失败。
```

## 硬件

这里没有可查的芯片清单。`flagos` 后端把 kernel 选择交给 FlagGems，后者在导入时识别厂商并通过 `flag_gems.device` / `flag_gems.vendor_name` 报告；由此可达的芯片就是 FlagOS 支持的芯片——NVIDIA、Ascend、Cambricon、MetaX、MUSA、Kunlun、Iluvatar 等，随 FlagOS 的扩展而增加。

仓库中唯一提供构建脚本的平台是 **PPU-ZW810E**，对应 `Dockerfile_ppu_flagos`。请把它视为已验证的版本组合，而不是设计的边界。

单卡运行不需要 FlagCX；多 rank 运行则需要 FlagCX，或 torch 自带的厂商 CCL。

## 插件依赖的宿主接口

下列内容从已安装的 LightX2V 中导入，是两个项目之间的实际契约。

| 导入项 | 用途 |
|---|---|
| `lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER` / `MM_WEIGHT_REGISTER` / `RMS_WEIGHT_REGISTER` / `LN_WEIGHT_REGISTER` / `ROPE_REGISTER` | 插件写入的最终算子注册表 |
| `lightx2v_platform.registry_factory.PLATFORM_DEVICE_REGISTER` | 由 `set_ai_device()` 读取的设备暂存表 |
| `lightx2v_platform.ops.attn.template.AttnWeightTemplate` | `flagos_flash_attn` 的基类 |
| `lightx2v_platform.ops.mm.template.MMWeightTemplate`、`MMWeightQuantTemplate` | 三个 MM 实现的基类，量化版本还使用 `load_fp8_perchannel_sym` / `load_int8_perchannel_sym` |
| `lightx2v_platform.ops.norm.norm_template.RMSWeightTemplate`、`LayerNormWeightTemplate` | 两个归一化算子的基类 |
| `lightx2v_platform.ops.rope.rope_template.RopeTemplate` | `flagos_rope` 的基类 |
| `lightx2v_platform.base.global_var.AI_DEVICE` | MM 缓冲区加载时使用的目标设备字符串 |

```{warning}
以上均为内部模板类，而非稳定的公开 API。若某个 LightX2V 版本重命名了模板参数，插件会在导入阶段直接失败。请把 LightX2V 固定到与插件版本相匹配的修订。
```
