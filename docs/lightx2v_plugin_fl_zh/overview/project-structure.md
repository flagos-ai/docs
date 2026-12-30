# 项目结构

仓库刻意保持精简：一个 Python 包（含四个算子模块）、两个配置 JSON、一个测试文件，以及关于上游钩子的设计说明。

```{code-block} text
lightx2v-plugin-FL/
├── pyproject.toml                    # 包元数据 + lightx2v.platform_plugins entry point
├── README.md
├── LICENSE                           # Apache-2.0
├── Dockerfile_ppu_flagos             # 参考镜像：PPU-ZW810E + FlagOS（FlagGems + 可选 FlagCX）
├── docs/
│   └── upstream-entrypoint-hook.md   # 面向 ModelTC/LightX2V 的提案（本文档集已改写收录）
├── lightx2v_fl/
│   ├── __init__.py                   # register()、自动注册守卫、LIGHTX2V_FL_AUTO_REGISTER
│   ├── enable.py                     # 可选的全 aten 补丁（flag_gems.enable）
│   ├── device/
│   │   └── __init__.py               # FlagOSDevice：设备识别、is_available、并行环境初始化
│   ├── ops/
│   │   ├── __init__.py               # register_ops()：导入四个算子模块
│   │   ├── attn.py                   # flagos_flash_attn
│   │   ├── mm.py                     # flagos、flagos-fp8、flagos-int8
│   │   ├── norm.py                   # flagos_rms_norm、flagos_layer_norm
│   │   └── rope.py                   # flagos_rope
│   └── configs/
│       ├── wan_t2v_flagos.json       # WAN 2.1 文生视频，非量化 DiT
│       └── wan_t2v_flagos_fp8.json   # WAN 2.1 文生视频，fp8 逐通道量化 DiT
└── tests/
    └── test_smoke.py                 # 纯 CPU 的注册链路与回退正确性测试
```

## 各目录职责

| 路径 | 职责 | 加载时机 |
|---|---|---|
| `lightx2v_fl/__init__.py` | 唯一的注册入口。除非 `LIGHTX2V_FL_AUTO_REGISTER=0`，导入即调用 `register()` | `import lightx2v_fl`，或 `lightx2v.platform_plugins` entry point |
| `lightx2v_fl/device/__init__.py` | `FlagOSDevice`，以 `flagos` 和 `fl` 两个键注册进 `PLATFORM_DEVICE_REGISTER`；负责 torch 设备识别、`is_available()`、`init_device_env()`、`init_parallel_env()` | 由 `register()` 导入 |
| `lightx2v_fl/ops/attn.py` | `FlagOSFlashAttnWeight(AttnWeightTemplate)`——FlagGems 注意力，回退到 `F.scaled_dot_product_attention` | 由 `register_ops()` 导入 |
| `lightx2v_fl/ops/mm.py` | `FlagOSMmWeight` 以及 `FlagOSFp8MmWeight`、`FlagOSInt8MmWeight`，均继承 `MMWeightTemplate` | 由 `register_ops()` 导入 |
| `lightx2v_fl/ops/norm.py` | `FlagOSRmsNormWeight`、`FlagOSLayerNormWeight` | 由 `register_ops()` 导入 |
| `lightx2v_fl/ops/rope.py` | `FlagOSRope(RopeTemplate)`——交错式旋转位置编码 | 由 `register_ops()` 导入 |
| `lightx2v_fl/enable.py` | `enable_global_flaggems()`——进程级 aten 补丁 | 仅在 `LIGHTX2V_FL_GLOBAL_GEMS=1` 时由 `register()` 调用 |
| `lightx2v_fl/configs/*.json` | 可直接使用的 LightX2V 配置，把所有算子字段指向 `flagos*` 键；作为包数据随包发布（`configs/**/*.json`） | 由用户传给 `infer.py` |
| `tests/test_smoke.py` | 四个 CPU 测试：设备注册、算子键、注意力回退与 SDPA 对比、RMSNorm 回退 | `pytest -q` |
| `Dockerfile_ppu_flagos` | 参考构建配方：固定 LightX2V 版本、torch 交由平台环境提供、可选安装 FlagGems/FlagCX、内置导入自检 | 仅在构建参考环境时使用 |

## 有意缺失的部分

- **没有 kernel 源码**。所有计算路径都是带 torch 回退的 FlagGems 调用，仓库中不存在 `triton` 代码。
- **没有内嵌 LightX2V**。插件从已安装的宿主环境中导入 `lightx2v.utils.registry_factory`、`lightx2v_platform.registry_factory`、`lightx2v_platform.base.global_var` 以及各模板类；`pyproject.toml` 未声明任何依赖。
- **没有平台白名单**。代码中没有任何地方枚举支持的芯片，支持集合就是 FlagOS 支持的集合，由 FlagGems 在运行时判断。

```{note}
由于插件继承宿主的模板类（`AttnWeightTemplate`、`MMWeightTemplate`、`MMWeightQuantTemplate`、`RMSWeightTemplate`、`LayerNormWeightTemplate`、`RopeTemplate`），它耦合的是 LightX2V 的内部模板签名，而不是某个公开 API。`Dockerfile_ppu_flagos` 之所以把 LightX2V 固定到特定 commit，原因正在于此；换用其他 LightX2V 版本时，应当预期模板签名差异。
```
