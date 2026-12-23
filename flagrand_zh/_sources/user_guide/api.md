# API

FlagRAND 提供 cuRAND 形态的 Host API。generator 句柄承载状态，每次分布调用写入由你分配的
张量，同一套调用代码在所有受支持的后端上都可用。

下面的接口来自 `src/flagrand/curand.py`、`src/flagrand/_curand_handle.py` 与
`src/flagrand/ops/philox.py`。未在此列出的内容属于内部启动细节，不属于公共契约。

## Generator 句柄

| 函数 | 签名 |
| --- | --- |
| 创建 | `create_generator(rng_type=CURAND_RNG_PSEUDO_PHILOX4_32_10, *, seed=0, offset=0) -> CurandGenerator` |
| 重设种子 | `set_pseudo_random_generator_seed(generator, seed) -> CurandGenerator` |
| 设置 offset | `set_generator_offset(generator, offset) -> CurandGenerator` |
| 读取状态 | `generator.seed`、`generator.offset` |

`rng_type` 接受导出的常量，也接受短别名：

| 常量 | 字符串值 | 别名 |
| --- | --- | --- |
| `CURAND_RNG_PSEUDO_PHILOX4_32_10` | `pseudo_philox4_32_10` | `philox`、`philox4_32_10` |
| `CURAND_RNG_PSEUDO_XORWOW` | `pseudo_xorwow` | `xorwow` |
| `CURAND_RNG_PSEUDO_MRG32K3A` | `pseudo_mrg32k3a` | `mrg32k3a` |
| `CURAND_RNG_PSEUDO_MTGP32` | `pseudo_mtgp32` | `mtgp32` |

seed 的取值范围校验为 `[0, 2^64 - 1]`，offset 必须非负。两个 setter 都返回传入的
generator 对象，因此可以链式调用。对非 Philox 族重设种子或设置 offset 会重置该族的 engine
状态，也就是丢弃原有流，而不是回退到流中的某个位置。

这些名字都从包的顶层再导出，因此 `flagrand.create_generator` 与
`flagrand.curand.create_generator` 是同一个函数。

## 分布调用

| 函数 | 签名 | 输出 |
| --- | --- | --- |
| `generate` | `generate(generator, out, **kwargs)` | 原始 32 位字，`int32` 存储 |
| `generate_uniform` | `generate_uniform(generator, out, **kwargs)` | `float32` 均匀分布 |
| `generate_uniform_double` | `generate_uniform_double(generator, out, **kwargs)` | `float64` 均匀分布 |
| `generate_normal` | `generate_normal(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float32` 正态分布 |
| `generate_normal_double` | `generate_normal_double(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float64` 正态分布 |
| `generate_lognormal` | `generate_lognormal(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float32` 对数正态分布 |
| `generate_lognormal_double` | `generate_lognormal_double(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float64` 对数正态分布 |
| `generate_poisson` | `generate_poisson(generator, out, lam, **kwargs)` | `int32` Poisson 计数 |

所有调用都适用的约定：

- `out` 是目标设备上预先分配好的张量。调用只填充它，不会分配或改变其大小。
- 原始字是存放在 `int32` 中的 uint32 值。消费时按无符号解释其比特。
- `mean` 与 `stddev` 仅限关键字传参。对对数正态而言，它们描述底层正态变量，输出为
  `exp(normal(mean, stddev))`。
- 正态与对数正态成对消费生成器取值，元素个数必须为偶数。raw、均匀分布与 Poisson 接受任意
  非负个数。
- `lam` 是整次调用共享的标量。lambda 为零是受支持的退化分布。
- 文档参数之外的关键字参数是后端启动选项，不属于可移植契约，仅用于诊断。

## 算子名称

`src/flagrand/ops/philox.py` 是注册表使用的规范算子门面，短名绑定到同一批 Host API 函数：

```{code-block} python
import torch
from flagrand import curand
from flagrand.ops import philox

generator = curand.create_generator("philox", seed=7)
out = torch.empty(4096, dtype=torch.int32, device="cuda")

philox.raw32(generator, out)        # same as curand.generate(generator, out)
philox.uniform_f32(generator, out)  # same as curand.generate_uniform
```

| 门面名称 | Host API 函数 |
| --- | --- |
| `raw32` | `generate` |
| `uniform_f32` / `uniform_f64` | `generate_uniform` / `generate_uniform_double` |
| `normal_f32` / `normal_f64` | `generate_normal` / `generate_normal_double` |
| `lognormal_f32` / `lognormal_f64` | `generate_lognormal` / `generate_lognormal_double` |

Poisson 没有 Philox 门面别名，直接调用 `curand.generate_poisson`。

## 示例

在当前流上生成均匀分布：

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("philox", seed=20261020)
values = torch.empty(1 << 20, dtype=torch.float32, device="cuda")
curand.generate_uniform(generator, values)
```

非标准正态分布及其对数正态对应物：

```{code-block} python
normal = torch.empty(65536, dtype=torch.float32, device="cuda")
curand.generate_normal(generator, normal, mean=0.2, stddev=0.7)

lognormal = torch.empty(65536, dtype=torch.float64, device="cuda")
curand.generate_lognormal_double(generator, lognormal, mean=0.2, stddev=0.7)
```

Poisson 调用的 seed 重放：

```{code-block} python
counts = torch.empty(65536, dtype=torch.int32, device="cuda")
curand.generate_poisson(generator, counts, lam=10.0)

curand.set_pseudo_random_generator_seed(generator, 20261020)
curand.generate_poisson(generator, counts, lam=10.0)  # repeats the first call
```

原始字，以及按无符号解释的方式：

```{code-block} python
raw = torch.empty(4096, dtype=torch.int32, device="cuda")
curand.generate(generator, raw)
unsigned = raw.to(torch.int64) & 0xFFFFFFFF
```

## Engine 类

每个生成器族都有一个 engine 类，句柄以 `generator.engine` 持有它：`PhiloxGenerator`、
`XorwowGenerator`、`Mrg32k3aGenerator` 和 `Mtgp32Generator`，均从 `flagrand.rng` 与包
顶层导出。engine 持有状态与各族的分布实现方法；`flagrand.curand` 的函数负责在 Philox 快
路径与 engine 路径之间选择。

这种分工带来两个实用结论，详见 [RNG 生成器族](../overview/rng-families.md)：

- MTGP32 拒绝非零初始 offset，也拒绝带非零 offset 的 `reset`，与 cuRAND 对 Host MTGP32
  的限制一致。
- 延续状态与族相关。对 XORWOW 和 MTGP32 来说，设备状态、游标和 raw 缓存都参与其中，因此
  `seed` 加 Python 侧 offset 计数并不构成完整恢复。

## 兼容性说明

- Host API 以 cuRAND 的操作名作为功能参照，并不承诺与 cuRAND 逐位相同：每个原生库按自身
  契约验证，验收 manifest 会记录这一区分。
- 兼容二进制可能提供相同 API 但不同的数值契约。例如在 Ascend 910C 上，FP64 API 以 binary64
  存储数值，但底层正态输入的随机分辨率仍为 float32，FP64 的 `exp` 会产生非零低位，却不增加
  随机熵。
- 公共 API 与其背后的测试位于仓库的 `src/flagrand` 与 `tests/accuracy`；调用链见
  [设计](../overview/design.md)。
