# FlagRAND 概览

FlagRAND 为 Philox4x32-10、XORWOW、MRG32K3A 和 MTGP32 四个伪随机数生成器族提供
Triton Host API。公共接口覆盖 raw 32 位原始字、float32 与 float64 均匀分布、正态与对数
正态分布，以及整数 Poisson 计数。Host API 以 cuRAND 的操作名作为功能参照，因此一段写法
接近 cuRAND 的调用代码，可以在多种加速器上运行而无需改动周边程序。

FlagRAND 是 FlagOS 的一部分。FlagOS 是统一的、开源的 AI 系统软件栈，把模型、系统和芯片
整合在一起。FlagRAND 沿用 FlagGems 在算子、后端、正确性测试与性能测试上的组织方式，并通过
后端适配层接入各家芯片，而不是把厂商专用代码塞进公共 API。

## 接口产出什么

| 输出 | Host API（cuRAND 名称） | 存储 dtype | 说明 |
| --- | --- | --- | --- |
| 原始字 | `generate` | `int32` | 按无符号 32 位解释其比特 |
| 均匀分布 | `generate_uniform` | `float32` | 映射到 `(0, 1]` 区间 |
| 均匀分布 double | `generate_uniform_double` | `float64` | 平台 binary64 口径 |
| 正态分布 | `generate_normal` | `float32` | 通过 `mean`、`stddev` 关键字参数指定 |
| 正态分布 double | `generate_normal_double` | `float64` | 平台 binary64 口径 |
| 对数正态分布 | `generate_lognormal` | `float32` | `mean`、`stddev` 描述其底层正态变量 |
| 对数正态分布 double | `generate_lognormal_double` | `float64` | 平台 binary64 口径 |
| Poisson | `generate_poisson` | `int32` | 标量 `lam` 参数，输出整数计数 |

状态保存在 generator 句柄中：创建一次、设置种子，之后每次调用传入预先分配好的输出张量：

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("philox", seed=20261020)
out = torch.empty(1024, dtype=torch.float32, device="cuda")
curand.generate_uniform(generator, out)
```

正态与对数正态调用（含各自的 double 版本）以成对的方式消费生成器取值，因此输出元素个数
必须为偶数。raw、均匀分布与 Poisson 调用接受任意非负元素个数。

## 生成器族与成熟度

七个 Philox 分布 API 是稳定接口，在 `conf/operators.yaml` 中登记为 `stable: '0.1'`。
XORWOW、MRG32K3A 和 MTGP32 通过同一个 generator 句柄提供同样的七个分布调用，四个生成器
族还各自提供 Poisson 路径；这些条目登记为 `alpha: '0.2'`，仍按设备做性能迭代。

- [RNG 生成器族](rng-families.md) 说明每个生成器的状态语义、支持的输出、Poisson 转换方式，
  以及当前状态背后的实测证据。
- [设计](design.md) 说明源码结构：算子门面、共享的 `rng`、`fused` 与 `runtime` 包、
  各厂商适配层、算子注册表和性能矩阵。

## 这里的“正确”和“快”指什么

随机算子的正确性不是拿 CPU 浮点实现做逐元素对齐。FlagRAND 校验生成器递推、状态延续、
seed 重放、输出取值范围、分布矩和抽样 CDF 值，并把原生库自身的契约与 FlagRAND 的可移植
序列契约分开记录。两个库在相同 seed 下不必返回相同顺序的数值，验收 manifest 会记录这一点，
而不是把它藏起来。

性能按端到端 Host API 时间度量：持久 generator、预分配输出、带同步的 `total_ms_median`。
每个 API 的得分是该 API 全部 shape 上相对同设备原生库比值的算术平均，每个 API 都必须达到
`0.95x` 以上。不计算跨 API 平均，也不设上限。

## 关于本站

本站保持精选。通用页面与仓库内容保持一致且完整；各芯片的验收材料以表格形式汇总，给芯片、
SDK 版本、覆盖的生成器、对照 baseline 和结论，并深链到仓库中保留完整矩阵的文件。页面上的
数值均来自仓库文档，不做推算。

```{toctree}
:maxdepth: 2

rng-families.md
design.md
```
