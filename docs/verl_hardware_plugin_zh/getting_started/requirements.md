# 要求

## 支持的硬件

| 厂商 | 设备 | 设备类型 | 通信 | 状态 |
|------|------|----------|------|------|
| NVIDIA | CUDA GPU | `cuda` | NCCL / FlagCX | 支持（FlagOS 引擎已验证） |
| 沐曦 MetaX | MetaX GPU（CUDA 兼容） | `cuda` | NCCL API / MCCL | 支持 |
| 天数智芯 Iluvatar | BI-V150（CUDA 兼容） | `cuda` | IXCCL | 支持 |
| 寒武纪 | MLU | `mlu` | CNCL | 支持 |
| 燧原 Enflame | GCU | `gcu` | ECCL / FlagCX | 支持 |
| 摩尔线程 | MUSA | `musa` | MCCL | 支持 |
| Intel | Data Center GPU Max / Arc | `xpu` | xccl (oneCCL) | 支持 |
| Google | TPU v6e、v7x | `tpu` | tpu_dist | 支持 |
| AWS | Trainium2 | `neuron` | Neuron collectives / NIXL | 实验性 |
| 壁仞 Biren | SUPA（CUDA 兼容） | `supa` | BCCL | 示例（需厂商支持） |
| AMD | MI300X / MI355X | - | RCCL；MoRI-IO 权重同步 | 平台内建（verl 核心） |
| 华为 | Ascend 910B | `npu` | HCCL | 内建（verl 核心） |

上表每一项在上游仓库中都是**参考实现**：它们是供厂商适配的示例与模板，完整的生产级支持与维护需要与相应硬件厂商协作。

## 操作系统

Linux（官方支持）。

## 软件

- Python >= 3.10
- [verl](https://github.com/verl-project/verl) >= 0.9.0
- PyTorch（与目标设备及厂商栈匹配）
- 对于 FlagOS 引擎：FlagCX（可选，通过 `USE_FLAGCX` 启用）、FlagGems（可选算子加速）

各平台的软件栈（厂商驱动、固件、`torch_mlu` 等 torch 扩展，以及 CNCL/MCCL/IXCCL 等通信库）由相应硬件厂商提供。细节见各平台安装指南。
