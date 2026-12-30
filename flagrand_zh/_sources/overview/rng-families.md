# RNG 生成器族

FlagRAND 在统一的 Host API 形态下提供四个生成器族。Host API 以 cuRAND 的操作名作为功能
参照，验证范围覆盖生成器递推、状态延续、seed 可重复性和分布数学。

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("xorwow", seed=20261020)
counts = torch.empty(65536, dtype=torch.int32, device="cuda")
curand.generate_poisson(generator, counts, lam=10.0)
curand.set_pseudo_random_generator_seed(generator, 20261020)
curand.generate_poisson(generator, counts, lam=10.0)  # repeat the first call
```

可选名称为 `philox`、`xorwow`、`mrg32k3a` 和 `mtgp32`，并导出 `CURAND_RNG_PSEUDO_*`
常量；`philox` 与 `philox4_32_10` 指向同一个生成器。raw uint32 字使用 `torch.int32`
存储，读取时按无符号解释其比特。Poisson 同样使用整数存储，分布参数为标量 lambda。正态与
对数正态接受 `mean` 和 `stddev`；对对数正态而言，它们是底层正态变量的参数。

## 支持的输出与数量约束

| Host API | 输出 dtype | 元素个数 | Philox | XORWOW | MRG32K3A | MTGP32 |
| --- | --- | --- | --- | --- | --- | --- |
| `generate` | `int32` | 任意非负 | stable | alpha | alpha | alpha |
| `generate_uniform` | `float32` | 任意非负 | stable | alpha | alpha | alpha |
| `generate_uniform_double` | `float64` | 任意非负 | stable | alpha | alpha | alpha |
| `generate_normal` | `float32` | 偶数 | stable | alpha | alpha | alpha |
| `generate_normal_double` | `float64` | 2 的倍数 | stable | alpha | alpha | alpha |
| `generate_lognormal` | `float32` | 偶数 | stable | alpha | alpha | alpha |
| `generate_lognormal_double` | `float64` | 2 的倍数 | stable | alpha | alpha | alpha |
| `generate_poisson` | `int32` | 任意非负 | alpha | alpha | alpha | alpha |

表中的 `stable` 与 `alpha` 就是 `conf/operators.yaml` 里的登记阶段：七个 Philox 分布 API
为 `stable: '0.1'`，新增生成器族与 Poisson 条目为 `alpha: '0.2'`，仍在按设备做性能迭代。
选择 alpha 算子需要在 runner 上显式给出算子列表，例如 `--ops` 或 `--distributions`；默认的
稳定集合保持不变。

## 状态与序列约定

每个族有自己的延续模型。恢复一条流、拆分一次调用，或比较两个库时，这些差异都会体现出来。

### Philox4x32-10

Philox 保留标量 raw-word offset 语义：counter 字为 `(0, 0, counter_low, counter_high)`，
offset 以 raw word 为单位推进。可移植序列在所有后端上是同一套映射；厂商适配层可以改变
kernel、启动策略和数学实现，但不会改变 counter 契约。

### XORWOW

XORWOW 复用项目既有 XORWOW kernel 的六字持久流与后端实现。seed 映射使用 SplitMix64。
每次调用交织固定的 32768 条流。重置 seed 并重放相同的调用序列可以得到相同结果。只有在完整的
流行上（成对的正态输出为两行），连续多次调用的拼接才等价于一次调用；任意的分段调用会从流 0
重新开始交织。这与 cuRAND 的 `2^67` jump 初始化不是一回事。

由于延续状态保存在六字的设备状态中，仅凭 `seed` 加 Python 侧的 `offset` 计数并不能还原任意
早先的调用形态；图重放会推进设备状态，但不会更新该计数。

### MRG32K3A

MRG32K3A 使用两个三阶模递推和 `2^76` 的流间隔。默认 131072 条流配合持久游标决定输出顺序，
同分布调用在分段 shape 之间保持顺序。早先的 65536 条流布局仍可用 `nstreams=65536` 选择；
改变这个数量会改变交织后的输出序列。新默认值占用 3 MiB 生成器状态，在 C550 上实测的初始化
开销（CPU 构造、传输与同步）从约 0.42 秒升到 0.85 秒，位于稳态计时区间之外。

raw 取值范围是 `[1, 4294967087]`，而非全部 uint32。double 均匀分布由两个 base-modulus
数字组合而成，而不是把一个 float32 值做类型转换；默认的倒数乘法保持整数序列不变，但相对
除法变体可能改变最终浮点比特，实测比较距离为两个 binary64 可表示值。正态与对数正态使用
Box–Muller 的两个输出。每种精度在出现奇数尾部后都保留一个待用的标准正态值；其他分布以及
另一种精度不会动它，而下一次正态或对数正态调用会把当时的参数作用到这个待用值上。推断状态
延续时，要把这些待用值及其标志一并考虑。

### MTGP32

MTGP32 复用既有实现的 192 组参数和 256 字更新顺序。一次部分更新中未被消费的字会保留在
raw 缓存里，即使下一次调用切换了分布也一样。任意 offset 与 skipahead 都不支持，这与 cuRAND
对 Host MTGP32 的限制一致：非零初始 offset，以及带非零 offset 的 `reset`，都会报错。

物理 `engine.state` 可能领先于已消费的 `engine.offset`。可恢复的延续状态包括状态张量、
seed、已消费 offset、物理前沿、raw 缓存和缓存起点；只有状态张量是不够的。

## Poisson 转换

Poisson 使用一张缓存好的 Walker alias 表，由众数附近的 Poisson 概率质量函数递推构建。被
截断的每个尾部都有几何界，低于未归一化众数权重的 `1e-18` 倍。整数 alias 阈值带来约 32 位
分辨率的有限精度舍入。lambda 为零作为退化分布受支持；固定 lambda 下，表及其设备副本会被
复用。

Philox 与 XORWOW 把 raw 生成和 alias 采样融合在一起，XORWOW 的融合能精确保留先前的
raw-then-transform 输出和最终状态。MRG32K3A 在输出不超过 262144 时使用融合，更大的调用
把生成与转换分开，因为该路径在 C550 上更快，两条路径保持相同的输出与延续状态。MTGP32 在
调用起始和结束都落在完整的 256 字更新上时融合生成与转换，相邻字对共享递推读取；其他调用
使用独立的转换 kernel。每个 Poisson 输出消费两个 raw 字，MRG32K3A 更小的余数范围在桶选择
和阈值中都有考虑。

## 实测证据与迭代状态

四个生成器族最新的一次完整实测来自 C550 交付轮次，对应源码 commit
`2e9233d912d7cf3536a583217c668947cb28e3fa`：32 个 API、1,888 个配对点，32/32 个 API
的 shape 几何平均达到或超过 `0.95`；正确性执行记录为 475 passed、0 failed、8 skipped；Poisson
四生成器等权几何平均 `1.588938`，MTGP32 八 API 等权几何平均 `1.614291`。对应的固定矩阵为
44 个 raw/uniform/Poisson shape、42 个正态/对数正态 shape，以及五个 Poisson lambda
（0.1、1、10、30、1000）；`FLAGRAND_PERF_PROFILE=smoke` 则把每个新 API 缩减为三个 shape。

更早的开发期测量按设备分别进行，与当前交付结果不可互换：

| 设备 | 记录的软件栈 | 原生 baseline | 该轮结论 |
| --- | --- | --- | --- |
| MetaX C550 | Torch `2.8.0+metax3.7.0.7`、Triton `3.1.0` | mcRAND `100000` | Poisson 70 个配对行；MTGP32 族几何平均 0.877，低于目标 |
| Hygon BW1000 | DTK 25.04、Torch `2.4.1`、Triton `3.6.0` | hipRAND `300001` | 该轮按设备保留结果，未给出生成器族级结论 |
| PPU-ZW810E | Torch `2.9.0`、Triton `3.6.0` | ACRAND `1400` | MTGP32 双 warp 布局在 `ppu-llc` 中失败；ACRAND 的八个 MTGP32 API 均返回 `Unimplemented API` |
| MTT S5000 | MUSA 4.3.5、Torch `2.5.0`、`torch_musa 2.5.0+f46274a`、Triton `3.1.0` | muRAND `100105` | 336 个配对测量与 48 项可重复性/分布检查，无 API 报错 |

结果始终按设备、生成器与 API 分开记录，每个加速比都与该设备上记录的对应原生库版本配对。
新的 checkout 应重新执行交付流程，而不是沿用这些历史比值；完整矩阵、shape 覆盖与计时口径
保留在仓库的
[`docs/usage/rng-families.md`](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/rng-families.md)。

验收工具会写出 `summary.json`、`api_summary.json` 和 `performance_statistics.json`。
`performance_statistics.json` 给出按 API 等权的几何平均，其四个 result 条目为 `XORWOW`、
`MRG32K3A`、`MTGP32` 和 `POISSON`：

```{code-block} python
import json
from pathlib import Path

root = Path("results/c550-full-32")
summary = json.loads((root / "summary.json").read_text())
statistics = json.loads((root / "performance_statistics.json").read_text())
for name, metrics in statistics["result"].items():
    print(name, summary["result"][name]["accuracy"]["status"])
    for api, geometric_mean in metrics["api_geometric_means"].items():
        print(api, geometric_mean, metrics["api_meets_target"][api])
```

`tests/accuracy/test_rng_families.py` 比较独立的标量递推、状态延续、seed 重置、当前流、
尾部、分布矩和抽样 CDF 值，其 `accuracy_result.json` 保留数值测量与判定条件。
