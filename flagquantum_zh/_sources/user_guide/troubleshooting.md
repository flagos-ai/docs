# 常见问题与排查

请从下面的环境报告入手，而不是从报错的那个单元格入手：多数安装、设备与结果问题都能由解释器、wheel 与设备字符串定位，这三项本身就回答了很大一部分反馈。

## 收集环境报告并跑 CPU 冒烟测试

用与应用或 notebook 内核相同的解释器执行：

```python
import importlib.metadata as metadata, platform, sys
print("Python:", sys.version.split()[0], "|", platform.system(), platform.machine())
print("Interpreter:", sys.executable)
for package in ("flagquantum", "torch"):
    try:
        print(package, metadata.version(package))
    except metadata.PackageNotFoundError:
        print(package, "NOT INSTALLED in this interpreter")

import torch, flagquantum as fq
print("CUDA build:", torch.version.cuda, "| available:", torch.cuda.is_available())
options = fq.ExecutionOptions(method="statevector", backend="pytorch", device="cpu")
result = fq.run(fq.Circuit(2).h(0).cx(0, 1), outputs=fq.probabilities(), options=options)
print("Bell probabilities:", result.probabilities.tolist())
```

CPU 上冒烟测试通过，就能把「安装坏了」与「这条设备路径没部署」分开，这是第一个要确定的分支。

## 安装与导入问题

**`pip` 报 "No matching distribution found"。** 0.4.0 声明 Python `>=3.10,<3.13`，wheel 覆盖 Apple Silicon macOS、Linux x86-64 与 Windows x64。先查解释器版本与架构：

```bash
python --version
python -c "import platform, sys; print(sys.executable, platform.system(), platform.machine())"
```

发布了源码包，不代表不受支持的平台能构建或运行。Apple Silicon 上应使用 ARM64 解释器配 ARM64 wheel。

**安装成功但导入失败。** 安装与执行用了不同解释器。把 `python -m pip show flagquantum torch` 与失败进程的 `sys.executable` 对比；notebook 中要选对内核，并在改动二进制依赖后重启内核。

**依赖解析拒绝当前 PyTorch 版本。** 核心发布要求 `torch>=2.10,<2.15`，而 `invertible` extra 收窄到 `>=2.13,<2.14`，因此 2.14.x 环境无法满足该 extra。安装后跑 `python -m pip check`，厂商托管环境里用 `--dry-run` 预演解析。

## 设备与加速器问题

**CUDA 不可用。** CPU-only 的 PyTorch 构建不会因为装了系统 CUDA 工具链而变成 CUDA 版。检查 `torch.version.cuda`、`torch.cuda.is_available()` 与可见设备数，然后安装 CUDA 版 PyTorch 与兼容驱动。

**设备字符串被拒绝，或张量落在不同设备上。** 先回到显式 CPU 路径 `ExecutionOptions(method="statevector", backend="pytorch", device="cpu")` 与冒烟测试，再转到明确受支持的加速器路径，并把电路参数放到该设备上。国产加速器的逻辑 `flagos` 路径需要匹配的 Torch-FL 运行时；不要自行编造设备字符串。Apple 的 `mps` 设备名与矩阵乘积态方法是两件事。

## 结果看起来不对

**`x(0)` 落在意外的索引上。** 量子比特 0 是最高位：两量子比特下，零态施加 `x(0)` 得到索引 2，`x(1)` 得到索引 1。见 [结果约定](result-conventions.md)。

**概率张量多出一维。** 单电路保留批次维，两量子比特返回形状 `(1, 4)`。

**报 "Tensor object is not callable"。** `result.statevector()` 与 `result.expectation()` 是方法，而 `result.probabilities` 与 `result.counts` 按属性访问。

**计数每次运行都不同。** 计数来自有限次采样；概率对仿真态是精确的。

## 自动微分与训练问题

一个最小可训练性检查能回答多数训练反馈：单个 `ry` 旋转、参数 `requires_grad=True`，以 `fq.expectation(fq.Z(0))` 为预测，损失为 `(prediction - target).square().mean()`，再执行一次 `optimizer.step()`。

- 损失必须是实标量，`loss.ndim == 0` 且 `loss.requires_grad`。
- `backward()` 后 `theta.grad` 必须非空，并与解析导数 `-2 * (cos(theta) - target) * sin(theta)` 一致。
- 该有界示例中更新后损失必须下降；打印更新前的损失会掩盖结果。

若损失不是标量、梯度为空或更新后损失不动，问题在目标图而不在仿真器。
