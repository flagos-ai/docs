# FlagScale v2.1.0 发布说明

## 新特性

- **训练可观测性** —— 落后节点检测可标出掉队节点（#1215）、性能监控集成（#1216）、低开销的 GPU 进度心跳（#1243）。
- **模型支持** —— Qwen3.5 权重转换（#1231）、Qwen3.5 MoE 转换与非均匀流水并行（#1233）、面向当前 Megatron-LM-FL 的 Qwen3-VL 更新（#1235）、Qwen-GR00T 的 Orca 训练特性（#1228）、GLM5 训练支持（#1227）、Qwen3.6 LLM 与权重转换（#1273），以及超出上一条发布线的 DeepSeek-V4 修复（#1232）。
- **插件与多平台架构** —— Override 插件升级：函数级 Megatron-LM-FL override 与跨平台设备分发（#1214）；昇腾 NPU 的 MegatronAdaptor 原生集成（#1226）。
- **权重工具链** —— GR00T 跨节点权重可移植性（#1219）。
- **VLA 服务** —— PI0 / PI0.5 / Qwen-GR00T / GR00T N1.5 统一到单一 `run_serve_vla.py` 入口（#1225）。
- **CI/CD 与工程** —— 昇腾与沐曦构建/测试 CI（#1250）、天垓 TXDA 平台（#1254）、S5000 镜像与端到端验证（#1260）、海光 BW1000 CI（#1272）、Apache 2.0 头注释（#1240）、功能测试金值刷新（#1244）。

### 不属于本版本

DeepSeek-V4（#1195）、初版 Qwen3.5 支持（#1196）、DeepSeek-V3 的 `--skip-mtp` 导出（#1202）与初版统一多芯 CI（#1209）已在上一条发布线（`v2.0.0-rc2.post1` / `v2.0.0`）中，不计入本版本的交付内容。

### 多平台验证

与 Megatron-LM-FL v0.3.0、TransformerEngine-FL v0.3.0 一起完成端到端验证：

| 平台 | FlagTree 后端 | 可见设备环境变量 | 已验证内容 |
|------|---------------|------------------|------------|
| 沐曦 MetaX | `metax` | `MACA_VISIBLE_DEVICES` | Qwen3 训练，八卡 |
| 海光 Hygon | `hcu` | `HIP_VISIBLE_DEVICES` | Qwen3 训练，单机 |
| 昇腾 Ascend | `ascend` | `ASCEND_RT_VISIBLE_DEVICES` | Qwen3 训练，单卡与多卡 |
| 平头哥 PPU | `ppu` | `CUDA_VISIBLE_DEVICES` | Qwen3 训练，八卡，已启用 FlagOS 算子栈 |

分步操作请参见[多平台训练与测试](../getting_started/multi-platform-training.md)。

## 变更特性

- **训练性能** —— DeepSeek-V4 TFLOPs 统计（#1230）、DualPipeV 调度修复（#1207）、PI0.5 预训练加载显存峰值降低（#1221）。
