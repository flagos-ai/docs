# 配置说明

可配置的内容有两类：配置 JSON 中每个算子槽位解析到哪个实现（注册表键），以及插件自身的行为（环境变量）。

## 注册表键

下列键均由插件在注册阶段写入；在配置字段中使用某个键，就是让对应算子走 FlagOS 路径。

| 注册表 | 键 | 选择它的配置字段 | 实现 |
|---|---|---|---|
| `PLATFORM_DEVICE_REGISTER` | `flagos`（别名 `fl`） | 环境变量 `PLATFORM` | `FlagOSDevice`——设备识别 + 分布式初始化 |
| `ATTN_WEIGHT_REGISTER` | `flagos_flash_attn` | `self_attn_1_type`、`cross_attn_1_type`、`cross_attn_2_type` | `FlagOSFlashAttnWeight` |
| `MM_WEIGHT_REGISTER` | `flagos` | `dit_quant_scheme`（bf16/fp16 路径） | `FlagOSMmWeight` |
| `MM_WEIGHT_REGISTER` | `flagos-fp8` | `dit_quant_scheme`，配合 `dit_quantized: true` | `FlagOSFp8MmWeight` |
| `MM_WEIGHT_REGISTER` | `flagos-int8` | `dit_quant_scheme`，配合 `dit_quantized: true` | `FlagOSInt8MmWeight` |
| `RMS_WEIGHT_REGISTER` | `flagos_rms_norm` | `rms_norm_type` | `FlagOSRmsNormWeight` |
| `LN_WEIGHT_REGISTER` | `flagos_layer_norm` | `layer_norm_type` | `FlagOSLayerNormWeight` |
| `ROPE_REGISTER` | `flagos_rope` | `rope_type` | `FlagOSRope` |

```{note}
`flagos`（非量化）是 MM 的键，不是平台名，尽管二者字符串相同。`PLATFORM=flagos` 选择的是设备；`dit_quant_scheme: "flagos"` 选择的是 bf16/fp16 线性层模板。
```

## 随包提供的配置

### `wan_t2v_flagos.json`

WAN 2.1 文生视频，非量化 DiT。

| 字段 | 取值 | 作用 |
|---|---|---|
| `infer_steps` | `20` | 去噪步数 |
| `target_video_length` | `33` | 生成帧数 |
| `text_len` | `512` | 文本 token 上限 |
| `target_height` / `target_width` | `480` / `832` | 输出分辨率 |
| `self_attn_1_type` | `flagos_flash_attn` | 自注意力 → 插件 |
| `cross_attn_1_type`、`cross_attn_2_type` | `flagos_flash_attn` | 两个交叉注意力槽位 → 插件 |
| `rms_norm_type` | `flagos_rms_norm` | RMSNorm → 插件 |
| `layer_norm_type` | `flagos_layer_norm` | LayerNorm → 插件 |
| `rope_type` | `flagos_rope` | RoPE → 插件 |
| `sample_guide_scale` | `6` | CFG 引导强度 |
| `sample_shift` | `8` | 采样 shift |
| `enable_cfg` | `true` | 开启无分类器引导 |
| `cpu_offload` | `false` | DiT 权重常驻设备 |
| `t5_cpu_offload` | `true` | T5 文本编码器放在 CPU |
| `use_tiling_vae` | `true` | VAE 分块解码 |
| `modulate_type` | `torch` | 调制仍用 torch，不路由到 FlagOS |

### `wan_t2v_flagos_fp8.json`

流水线与六个 `flagos*` 键完全相同，另加量化。此处只列出有差异的字段：

| 字段 | 取值 | 作用 |
|---|---|---|
| `dit_quantized` | `true` | 启用 DiT 量化路径 |
| `dit_quant_scheme` | `flagos-fp8` | 选择 `MM_WEIGHT_REGISTER["flagos-fp8"]` |
| `cpu_offload` | `true` | DiT 权重可在空闲时留在 CPU |
| `lazy_load` | `true` | 权重按需加载而非一次性加载 |

两个量化模板复用 `MMWeightQuantTemplate` 的 `load_fp8_perchannel_sym` / `load_int8_perchannel_sym`，即与其他 LightX2V 平台相同的权重布局：fp8 或 int8 存储，配一个逐通道对称 scale，命名为 `<去掉 .weight 的权重名>.weight_scale`。

```{note}
非量化配置完全没有设置 `dit_quant_scheme`，依赖 LightX2V 的默认（非量化）MM 路径。若所用 LightX2V 版本要求该字段，把它设为 `flagos` 即可显式选中 `FlagOSMmWeight`。
```

## 环境变量

| 变量 | 默认值 | 读取位置 | 作用 |
|---|---|---|---|
| `PLATFORM` | `cuda`（LightX2V 默认） | LightX2V 的 `set_ai_device()` | 必须为 `flagos`（或 `fl`）才会选中本后端 |
| `LIGHTX2V_FL_AUTO_REGISTER` | `1` | `lightx2v_fl/__init__.py`，导入时 | 为 `1`/`true` 时，`import lightx2v_fl` 会调用 `register()`；设为 `0` 改为手动控制注册 |
| `LIGHTX2V_FL_GLOBAL_GEMS` | `0` | `lightx2v_fl.register()` | 为 `1`/`true` 时执行 `flag_gems.enable()`，进程级降级通用 aten 算子 |
| `LIGHTX2V_FL_GEMS_UNUSED` | 未设置（空） | `lightx2v_fl/enable.py` | 逗号分隔的 aten 算子名，从全局补丁中排除，以 `unused=[...]` 传入。仅在 `LIGHTX2V_FL_GLOBAL_GEMS=1` 时有意义 |
| `LIGHTX2V_FL_DISABLE_FLAGCX` | `0` | `lightx2v_fl/device/__init__.py` | 为 `1`/`true` 时跳过 FlagCX，使用厂商原生集合通信后端 |
| `RANK` | `0` | `FlagOSDevice.init_parallel_env()` | 用于 `init_process_group(backend=...)` 以及 `set_device(rank % device_count())` |
| `SKIP_PLATFORM_CHECK` | 未设置（`False`） | LightX2V `check_ai_device()` | 由宿主读取，插件不读。设为 `1`/`True` 时，`is_available()` 为假的平台只打告警；不设置它，FlagGems 无法导入时 `PLATFORM=flagos` 根本起不来 |
| `DTYPE` | `BF16` | `RopeTemplate`（宿主） | `flagos_rope` 的输出 dtype（`BF16` 或 `FP16`，其他取值会导致导入期断言失败） |

```{warning}
`LIGHTX2V_FL_AUTO_REGISTER` 与 `LIGHTX2V_FL_GLOBAL_GEMS` 在 `lightx2v_fl` **导入**时读取；`LIGHTX2V_FL_GEMS_UNUSED` 在应用 aten 补丁时读取；`LIGHTX2V_FL_DISABLE_FLAGCX` 在初始化并行环境时读取。请在启动前设置进程环境，运行中再修改不会生效。
```

## 常见组合

| 目标 | 设置 |
|---|---|
| 单卡跑完整 FlagOS 路径 | `PLATFORM=flagos` + 默认配置 |
| 同时降级通用 torch 算子 | 追加 `LIGHTX2V_FL_GLOBAL_GEMS=1` |
| 排除某个出现回退的 aten 算子 | 追加 `LIGHTX2V_FL_GEMS_UNUSED=<算子名>` |
| 与厂商 CCL 做对比 | 追加 `LIGHTX2V_FL_DISABLE_FLAGCX=1` |
| 手动注册（关闭自动注册） | `LIGHTX2V_FL_AUTO_REGISTER=0`，随后自行调用 `lightx2v_fl.register()` |

## 相关页面

- 每个键对应实现的行为，以及何时回退到 torch：[算子实现](operators.md)
- 为什么 `PLATFORM=flagos` 必须在 LightX2V 加载前可见：[插件工作原理](../overview/how-plugin-works.md)
