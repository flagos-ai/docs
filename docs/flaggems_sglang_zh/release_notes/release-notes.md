# 发布说明

本节包含 FlagGems-sglang 的发布信息。

## v0.2.0

## 新特性

**新增特性**：

- 海光与昇腾的 `get_last_loc_triton_safe`，以及 `kpool_build_ragged_layout`。
- 新增 AMD `gfx942` 后端，并修复该架构上失败的六个算子。

**变更特性**：

- 94 个昇腾算子优化后超过原生基线；昇腾内核迁入厂商后端并共用 FP8 cast 辅助函数。
- `next_power_of_2` 调用移出 JIT 函数体。
- `chunk_gated_delta_rule_fwd` 参考实现按 (B, H) 向量化。
- RNG 生成器工厂重构。

## v0.1.0

## 新特性

**新增特性**：

- 以 Triton 实现了 40 个面向 SGLang 推理的算子，覆盖激活与门控、注意力、Mamba/SSM、分块累积求和、混合专家、LoRA 投影、归一化、INT8 量化、旋转位置编码、采样与投机解码。
- 灵活的多后端支持：算子经三级注册器（通用 / 厂商 / 架构）解析，已提供昆仑芯、昇腾、燧原、天数智芯、沐曦、海光、摩尔线程与 NVIDIA 的厂商特化实现，并为 NVIDIA 提供 Hopper 与 Ampere 架构目录。
- 深度性能调优与 Triton 内核调用优化，并配套逐算子的测试与基准套件及精度记录。
