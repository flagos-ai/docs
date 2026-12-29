# 要求

## 支持的硬件

| 平台 | 设备 | 描述 |
|------|------|------|
| **NVIDIA** | CUDA GPU | 完整功能支持（默认） |
| **MetaX** | MetaX GPU | MetaX 平台 |
| **Moore Threads** | MUSA GPU | Moore Threads MUSA 平台 |
| **TXDA** | Tsingmicro GPU | Tsingmicro TXDA 平台 |
| **NPU** | Ascend NPU | Ascend 910B / CANN 8.0+ |

训练与推理还已在以下平台上完成端到端验证：

| 平台 | 设备检查命令 | 可见设备环境变量 | FlagTree 后端 |
|------|--------------|------------------|---------------|
| 沐曦 MetaX | `mx-smi` | `MACA_VISIBLE_DEVICES` | `metax` |
| 海光 Hygon | `hy-smi` | `HIP_VISIBLE_DEVICES` | `hcu` |
| 昇腾 Ascend | `npu-smi info` | `ASCEND_RT_VISIBLE_DEVICES` | `ascend` |
| 平头哥 PPU | `ppu-smi` | `CUDA_VISIBLE_DEVICES` | `ppu` |

上游 `v0.4.0` 的 `README.md` 列出十一家受支持的芯片厂商：NVIDIA、昇腾、摩尔线程、T-Head、燧原、海光、沐曦、天数智芯、昆仑芯、清微智能与壁仞。上表只收录本文档集提供了端到端安装路径的平台；各平台的验证状态见[发布说明](../release_notes/release-notes.md)。

```{note}
上游 Megatron-LM 在 0.17.0 版本把 Python 下限提到 3.12 并停止支持 Python 3.10；Megatron-LM-FL v0.4.0 沿用同一下限。
```

分步操作请参见[安装](../getting_started/install.md)。

## 操作系统

Linux（官方），WSL2（有限支持）

## FlagOS 组件及版本

与 Megatron-LM-FL 配套使用的完整 FlagOS 软件栈，以及各平台验证通过的版本：

| 组件 | 角色 | 沐曦 MetaX | 海光 Hygon | 昇腾 Ascend | 平头哥 PPU |
|------|------|-----------|-----------|------------|-----------|
| Megatron-LM-FL | 训练引擎（本组件） | `0.4.0` | `0.4.0` | `0.4.0` | `0.4.0` |
| TransformerEngine-FL | Transformer 算子层 | `0.4.0` | `0.4.0` | `0.4.0` | `0.4.0` |
| FlagScale | 编排与配置层 | `2.1.0` | `2.1.0` | `2.1.0` | `2.1.0` |
| FlagTree | FlagOS 编译器（替换 Triton） | `0.7.0+triton3.6` | `0.7.0+triton3.6` | `0.7.0+triton3.5` | `0.7.0+triton3.6` |
| FlagGems | 基于 Triton 的算子库 | `5.4.0` | `5.4.0` | `5.4.0` | `5.4.0` |

FlagScale 一行保留在端到端验证完成时的 `v2.1.0` 线；FlagScale 自身最新 tag 为 `v2.2.0`，见其发布说明。 FlagGems 固定为 `v5.4.0`，其最新稳定 tag 为 `v5.5.0`。

FlagTree 与 FlagGems 仅在 FlagOS 算子层（`te_fl_prefer: flagos`）下需要；厂商算子层不需要二者。
