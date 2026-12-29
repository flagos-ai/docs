# 发布说明

## v0.1.0

lightx2v-plugin-FL 的首个版本。按其 README 的定位，这是一个 **MVP 骨架**：注册链路、注册表暴露面和 torch 回退已经完整，并在 FlagGems 暴露所需符号的地方调用 FlagGems。

### 已实现

- **`flagos` 元平台**——一个 `PLATFORM` 后端覆盖 FlagOS 支持的全部芯片，以 `flagos` 注册并提供 `fl` 别名，取代按芯片划分的算子目录。
- **FlagOS 委托**——计算交给 FlagGems（Triton kernel，厂商自动识别），集合通信交给 FlagCX（`flagcx` `ProcessGroup` 后端）；两者缺失时退化为纯 torch 路径。
- **两条激活路径**——`lightx2v.platform_plugins` entry-point 组（`flagos = "lightx2v_fl:register"`），上游 `set_ai_device()` 已在扫描它；以及零上游改动的、先导入插件的回退方式。
- **对快照安全的注册**——算子注册进 `lightx2v.utils.registry_factory` 的最终表，不受 `PLATFORM_*` 暂存表一次性 `merge()` 拷贝的影响；设备则提前注册进 `PLATFORM_DEVICE_REGISTER`，因为 `set_ai_device()` 在该 merge 之前就要查找它。
- **七个算子键**——`flagos_flash_attn`、`flagos`、`flagos-fp8`、`flagos-int8`、`flagos_rms_norm`、`flagos_layer_norm`、`flagos_rope`，覆盖注意力、线性层（bf16/fp16、fp8 与 int8 逐通道）、RMSNorm、LayerNorm 与交错式 RoPE。
- **处处可回退**——任何算子都不会导致导入失败；每次 FlagGems 调用都被包裹，注意力与 RoPE 路径还会报告自己选择的后端。
- **可选的全 aten 补丁**——`LIGHTX2V_FL_GLOBAL_GEMS` 把通用 torch 算子（softmax、逐元素、归约）降到 FlagGems，并用 `LIGHTX2V_FL_GEMS_UNUSED` 排除出现回退的算子。
- **设备与通信选择**——优先用 FlagGems 识别 torch 设备，失败则直接探测；FlagCX 可导入时使用 `cpu:gloo,<dev>:flagcx`，否则用厂商原生 CCL，并可用 `LIGHTX2V_FL_DISABLE_FLAGCX` 强制后者。
- **两个随包配置**——`wan_t2v_flagos.json`（非量化 WAN 2.1 文生视频）与 `wan_t2v_flagos_fp8.json`（fp8 逐通道、CPU offload、按需加载）。
- **参考构建脚本**——面向 PPU-ZW810E 的 `Dockerfile_ppu_flagos`，固定 LightX2V 版本，FlagGems/FlagCX 为可选步骤。
- **CPU 冒烟测试**——设备注册、七个算子键、注意力回退与 `scaled_dot_product_attention` 对比（`atol=1e-4`）、RMSNorm 回退形状。
- **上游设计说明**——面向 `ModelTC/LightX2V` 的 entry-point 钩子提案，含时序约束与测试计划。

### 仍需在真实硬件上验证

仓库自带的测试运行在 CPU 上、验证的是注册链路而非 kernel，因此以下内容尚不能视为已确立：

- **按芯片的 kernel 选择。** 每个算子族最终解析到哪个 FlagGems 符号、是否为该厂商的最佳 kernel，取决于所安装的 FlagGems 构建。注意力模块在导入时一次性解析符号，并探测三种不同形态的 API；只有在硬件上运行才能确定实际命中哪一种。
- **fp8 / int8 数值对齐。** 量化模板逐通道反量化并以 `float16` 计算后再做 GEMM。与参考量化路径的数值一致性——逐张量缩放与逐通道缩放的误差、`float16` 累加精度限制——需要对照各厂商实现进行测量。
- **varlen 注意力性能。** varlen 路径对每条序列单独启动一次 kernel，而非打包调用，多序列批次的吞吐尚未测量。
- **多卡通信。** `flagcx` 路径（`cpu:gloo,<dev>:flagcx`）与厂商 CCL 回退尚未在规模化场景下做基准测试或压力测试。
- **全局 aten 补丁覆盖范围。** 哪些通用算子能获益、哪些需要写入 `LIGHTX2V_FL_GEMS_UNUSED`，取决于模型与芯片。
- **`is_available()` 在各芯片上的行为。** 不同芯片的 FlagGems 构建导出的符号集合不同（`device`、`vendor_name`、`rms_norm`、`layer_norm`、`apply_rotary_pos_emb`、`ops.attention`），判断结果随之变化。

以上任何一项都可能在不改变 API 的情况下改变后端的实际性能，这也是版本号停在 0.1.0、README 称仓库为骨架的原因。

- **发布状态（发布清单）**
  - 插件交付 Wan T2V 配置，以及注意力、归一化与 RoPE 的 dispatch。
- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0143。
- **已知问题**
  - 发布记录缺少 Qwen-Image-2.1 recipe，以及设备级质量与生成耗时对比。
- **下一版本**
  - 纳入 `v0.1.0` 之后合入的 MiniMax-H3 PPU recipe。
