# 加速器环境

FlagQuantum 可在上游 PyTorch 的 CPU 上运行，也可在 CUDA 版 PyTorch 的 NVIDIA GPU 上运行，或通过已部署的厂商栈在国产加速器上运行。本页说明如何选择路径、确认依赖要求，并在跑实验前验证所选设备。

## 选择运行路径

| 目标 | 环境 | 设备字符串 | 要求 |
|---|---|---|---|
| CPU | 上游 PyTorch | `cpu` | 兼容的 Python、PyTorch 与 FlagQuantum wheel |
| NVIDIA GPU | CUDA 版上游 PyTorch 与兼容的 NVIDIA 驱动 | `cuda:0` | 可见 GPU、匹配的驱动与运行时、受支持的包平台 |
| 国产加速器 | 厂商驱动、SDK 与 PyTorch 栈，且集成已验证 | 可选 Torch-FL 路径使用 `flagos:0` | 匹配的 Torch-FL 构建与所需的厂商负载 |

`backend="pytorch"` 选择张量后端，`device=` 选择执行设备，`method="statevector"` 选择仿真表示。三者是彼此独立的选项，改一个不会连带改另一个。请使用 `cuda:0`、`flagos:0` 这类显式索引；索引相对于 Python 进程可见的设备，容器与调度器的可见性设置会改变编号。

## 0.4.0 的要求

| 组件 | 要求 |
|---|---|
| Python | `>=3.10,<3.13` |
| 核心 PyTorch 依赖 | `>=2.10,<2.15` |
| 新的上游 CPU/CUDA 环境 | 发布 README 建议 PyTorch 2.13.x 或 2.14.x |
| `invertible` extra | 把 PyTorch 收窄到 `>=2.13,<2.14` |
| `cuda` extra | 追加 `triton>=3.1,<4`；既不安装 GPU 驱动，也不安装 CUDA 版 PyTorch |
| Torch-FL | 与具体 PyTorch 与运行时环境匹配的独立构建，不是核心依赖 |
| 原生二进制平台 | 已发布的 wheel 覆盖 Apple Silicon macOS、Linux x86-64 与 Windows x64 |

## 探测运行时与可用平台

`flagquantum.compute.list_platform_status()` 报告已安装包可使用的平台：

```python
import torch
import flagquantum as fq
from flagquantum.compute import list_platform_status

print("FlagQuantum:", fq.__version__)
print("PyTorch:", torch.__version__)
print("torch.version.cuda:", torch.version.cuda)
print("torch.version.hip:", getattr(torch.version, "hip", None))
print("cuda available:", torch.cuda.is_available(), "count:", torch.cuda.device_count())
for entry in list_platform_status():
    print(entry)
```

已部署可选 Torch-FL 运行时，需按 Torch-FL 发行版的要求在 PyTorch 之前导入 `torch_fl`。

## 验证所选设备

在跑长实验前，先在目标设备上跑两量子比特冒烟测试：构建 Bell 电路、请求概率，并确认结果在容差内为 `[0.5, 0, 0, 0.5]`。然后确认同一设备上能完成一次梯度步：单个 `ry` 旋转、参数 `requires_grad=True`，必须得到实标量损失、`backward()` 后非空 `.grad`，并在一次优化器步后损失下降。

## 解释边界

- Apple 的 PyTorch 设备名 `mps` 与矩阵乘积态仿真方法是两件事；`mps` 后端可用不代表 FlagQuantum 支持该设备。
- 结果张量位于加速器上，并不能证明算子内部没有 host 暂存；需针对具体负载查能力证据。
- 装了系统 CUDA 工具链但 `torch.cuda.is_available() == False`，通常说明 PyTorch 本身是 CPU-only 构建；应安装 CUDA 版 PyTorch 与兼容驱动。
