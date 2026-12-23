# 发布说明

## v0.1.0

FlagRAND 的首个发布版本，版本号 `0.1.0`。

### 生成器族

- **Philox4x32-10**，作为稳定的 Host API 接口。
- **XORWOW**、**MRG32K3A** 与 **MTGP32**，通过同一个 generator 句柄提供，各自带有自己的
  流与延续语义。

### 输出

- 原始 32 位字（`generate`）。
- float32 与 float64 均匀分布（`generate_uniform`、`generate_uniform_double`）。
- float32 与 float64 正态分布（`generate_normal`、`generate_normal_double`）。
- float32 与 float64 对数正态分布（`generate_lognormal`、
  `generate_lognormal_double`）。
- 整数 Poisson 计数（`generate_poisson`），使用标量 lambda，并支持 lambda 为零。

### 平台与适配层

- NVIDIA、天数 CoreX、PPU、华为 Ascend、沐曦 MetaX 与海光的后端适配，统一通过
  `runtime/backend/_<vendor>/ops.py` 分发。
- Ascend、海光、天数、沐曦与 PPU 的缓存二进制启动路径，同时保留可移植 JIT 路径用于对照。
- 各厂商的性能矩阵，以及跨芯片一致的 `summary.json` 格式。

### Ascend 910B CANN 9.0 运行时支持

- MRG32K3A 的 Ascend 自定义 launcher 与 stream 查找在 CANN 9.0 与 CANN 9.1 软件栈上可用；
  `conf/backends.yaml` 为 CANN 9.0 固定 `triton_ascend==3.2.1`。
- 镜像 MTGP32 Ascend 状态环的前 256 字，使非对齐的 `POS_TBL` 读取在 CANN 9.0 的
  `bishengir` 编译器下保持连续。
- Ascend 逐元素 FP64 与 MTGP32 Poisson 的 stage grid 上限设为 4096，并以 grid-stride
  循环执行，以满足 CANN 9.0 `rtKernelLaunch` 的 `coreDim` 限制。

### MRG32K3A FP64 lookahead 优化

- MRG32K3A FP64 lookahead 的输出改用 `aclrtMemcpyAsync` 拷贝，并在外部读取状态或切换模式
  之前按需同步状态。

### 本版本的状态

七个 Philox 分布 API 登记为 `stable: '0.1'`。XORWOW、MRG32K3A、MTGP32 的分布条目与四个
Poisson 条目登记为 `alpha: '0.2'`，仍在按设备做性能迭代；使用它们需要在 runner 上显式给出
算子列表。各生成器的状态语义与当前状态的证据见 [RNG 生成器族](../overview/rng-families.md)。
