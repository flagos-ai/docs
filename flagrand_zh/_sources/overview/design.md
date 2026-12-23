# 设计

FlagRAND 把稳定的公共门面、共享 kernel、各厂商适配层和性能矩阵分开组织。目录结构沿用
FlagGems 的约定：算子在 `ops`，共享实现放在 `rng` 与 `fused`，后端选择与厂商覆盖放在
`runtime/backend`，可复现的入口放在 `scripts`。

## 仓库结构

```text
FlagRAND/
├── src/flagrand/
│   ├── __init__.py              # curand 再导出、生成器类、__version__
│   ├── curand.py                # cuRAND 形态的 Host API 入口
│   ├── _curand_handle.py        # CurandGenerator、RNG 类型常量、seed/offset 校验
│   ├── ops/philox.py            # 规范算子门面（raw32 … lognormal_f64）
│   ├── rng/                     # 生成器引擎、kernel 与数学实现
│   ├── fused/                   # 融合生成/变换与 Poisson 路径
│   ├── runtime/                 # 后端发现、分发与 launcher
│   ├── nvidia/philox.py         # NVIDIA 契约适配
│   ├── corex/philox.py          # 天数 CoreX 适配
│   ├── metax/                   # MetaX 适配：philox、transforms、launcher、memory
│   └── ascend/huawei910c.py     # Ascend 910C 适配
├── conf/operators.yaml          # 算子注册表与必需的测试覆盖
├── conf/backends.yaml           # setup.sh 使用的各后端 Python/Triton/torch 版本
├── benchmark/                   # 各厂商原生对照矩阵
├── tests/accuracy               # 契约、确定性与统计正确性测试
├── scripts/                     # 平台、交付与 CI 入口
├── docker/                      # Ascend 910C 与 MetaX 容器
├── cpp/                         # 可选的 C++ wrapper（CMake 构建）
└── docs/                        # 安装、使用与贡献说明
```

## 算子门面

`src/flagrand/ops/philox.py` 是七个分布算子的规范位置。它不实现 kernel，只把稳定名称绑定到
Host API 函数，并提供注册表使用的短算子名：

| 门面名称 | Host API 函数 |
| --- | --- |
| `raw32` | `generate` |
| `uniform_f32` | `generate_uniform` |
| `uniform_f64` | `generate_uniform_double` |
| `normal_f32` | `generate_normal` |
| `normal_f64` | `generate_normal_double` |
| `lognormal_f32` | `generate_lognormal` |
| `lognormal_f64` | `generate_lognormal_double` |

`flagrand.curand` 承担分发。Philox 调用走 Philox Host API 模块；其他生成器一律委派给
generator 句柄携带的 engine，因此新增一个族只需实现 engine 方法。Poisson 采用同样的分工，
对自带专用采样器的后端走厂商侧 host dispatch。

## 共享实现

| 包 | 职责 |
| --- | --- |
| `rng/` | 生成器引擎（`philox.py`、`xorwow.py`、`mrg32k3a.py`、`mtgp32.py`）及其状态，`_xorwow/` 的 kernel 与数学 profile，`_mtgp32_*` 的状态/参数表/变换模块，以及 Ascend、Hygon、Iluvatar、PPU 使用的厂商变体 |
| `fused/` | 生成与分布变换的融合实现，`fused/poisson.py` 以及各后端共享的 `_internal` Poisson 与变换 kernel |
| `runtime/` | `backend/` 的发现与分发，`compiled_launcher.py` 与 `ascend_launcher.py` 提供缓存二进制启动，`ppu_compiler.py` 做 PPU namespace 归一化，`libtuner.py`、`specialization.py`，以及 `csrc/` 的张量拷贝辅助实现 |

共享代码保持跨芯片可移植；任何依赖厂商编译器、厂商数学库或厂商二进制格式的部分，都放到
对应的厂商目录里。

## 后端组织

厂商选择沿用 FlagGems 的后端结构：

```text
src/flagrand/runtime/backend/
├── __init__.py          # get_vendor_info()、current_vendor()、SpecOpRegistrar
├── device_finder.py     # 厂商发现
├── backend_utils.py     # 厂商描述
└── _<vendor>/ops.py     # 发现、算子覆盖与硬件特化
```

`device_finder.py` 从运行时识别厂商，`activate_backend()` 加载对应描述与 ops 模块。后端通过
`SpecOpRegistrar` 注册覆盖；公共 API 和通用的 Philox、变换路径不需要知道最终由哪个厂商响应。

## 厂商适配的隔离边界

MetaX 适配层最清楚地体现了预期边界，其他厂商遵循同样的模式：

1. 七个 Host API 在 `runtime/backend/_metax/ops.py` 完成分流，不会进入 NVIDIA 专用分发器。
2. raw、float32 与 float64 的 Philox kernel 全部位于 `src/flagrand/metax/philox.py`，
   不导入共享的 `rng/philox.py`、direct kernel，也不导入 NVIDIA 的 kernel。
3. `src/flagrand/metax/transforms.py` 固定 C550 上验证过的 uniform 与 Box–Muller 变换，
   float32 正态与对数正态使用可移植数学路径。
4. `src/flagrand/metax/launcher.py` 在首次 JIT 编译后缓存 `CompiledKernel`，通过 MACA
   Triton 的 binder specialization key 复用编译结果。
5. counter 处理、seed/offset 推进、bulk/split 与 replay 语义与共享契约保持一致。

Hygon 从另一个方向体现了同一种拆分：新增实现集中在 `_hygon/ops.py`，HIP 库只作为基准对照，
后端由 HIP `gfx936`、`hcu` target、`hy-smi` 查询或显式 `FLAGRAND_VENDOR=hygon` 选中。

## 算子注册表

`conf/operators.yaml` 是实现与测试之间的契约。每个公共 API 都要登记它在
`flagrand.ops.philox` 下的入口、标签、kind、dtype、正确性测试、各平台正确性测试、性能测试
和阶段：

```{code-block} yaml
ops:
  - id: raw32
    description: Counter-based Philox4x32-10 raw 32-bit output.
    for:
      - flagrand.ops.philox.raw32
    dtypes: [int32]
    accuracy_test: tests/accuracy/test_philox_cuda.py
    performance_test: benchmark/test_random_perf.py
    stages:
      - stable: '0.1'
```

上面的片段省略了真实条目中的 `labels`、`kind` 和 `platform_accuracy_tests`。

`tools/validate_operator_registry.py` 核对注册表与公共 API 清单一致——七个 Philox 算子、
21 个生成器族分布算子和 4 个 Poisson 算子——并检查 ID 唯一、引用的测试文件和 pytest marker
存在。新增生成器族以 `alpha: '0.2'` 登记，从而保持稳定集合的默认覆盖不变。

## 性能矩阵与结果格式

`benchmark/` 为每个厂商保留一套矩阵，并共享 runner：

| 目录 | 平台 |
| --- | --- |
| `benchmark/nvidia_matrix/` | NVIDIA H20，对照原生 cuRAND |
| `benchmark/corex_matrix/` | 天数 BI-V150，对照 CoreX host RNG |
| `benchmark/ppu_matrix/` | PPU-ZW810E，对照 `libacrand.so` |
| `benchmark/muxi_matrix/` | MetaX C550，对照 mcRAND |
| `benchmark/hygon_matrix/` | Hygon BW1000，对照 hipRAND |
| `benchmark/ascend_910c/` | Ascend 910C，对照 CANN |
| `benchmark/rng_delivery/` | 四生成器与 Poisson 交付矩阵 |

每次运行都把 `manifest.json`、`records.jsonl`、`records.csv` 与逐次汇总和计时样本放在一起。
统一 runner 把它们聚合成各芯片一致的 `summary.json`，根字段为 `timestamp`、
`total_duration`、`env`、`result` 和 `profile`，每个交付项包含 `customized`、`accuracy`
与 `performance`。

## 测试、脚本与容器

- `tests/accuracy` 保存契约、确定性与统计测试，由 `pyproject.toml` 中声明的 pytest marker
  选择。
- `scripts/ci/run_backend_ci.sh <backend>` 是唯一的硬件入口；`scripts/ci/backend_env.sh <backend>`
  准备厂商环境，`scripts/delivery/` 保留离线交付包装脚本。
- `scripts/check_quality.sh` 执行提交前的静态检查。
- `docker/ascend910c/` 与 `docker/metax/` 是仓库维护的两套容器配方；`cpp/` 保存可选的 C++
  wrapper，用 CMake 构建并有独立 workflow 覆盖。
