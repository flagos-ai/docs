# 开发指南

FlagRAND 沿用 FlagGems 的贡献模式：公共入口、厂商发现与厂商覆盖分层，正确性和性能证据与
kernel 保存在同一个仓库里。

## 后端目录

```text
src/flagrand/
├── ops/                         # 稳定的分布 API
├── rng/                         # 共享 Philox 及其余生成器族
├── fused/_internal/             # 共享的融合生成与变换
└── runtime/backend/
    ├── device_finder.py         # 厂商发现
    ├── backend_utils.py         # 厂商描述
    └── _<vendor>/               # 注册、算子覆盖与硬件特化
```

海光的新增实现集中在 `_hygon/ops.py`，原生库只供 `benchmark/hygon_matrix/` 作为 baseline
使用。其他后端保留各自的 `corex/`、`metax/`、`nvidia/` 和 `ascend/` kernel 模块，由对应的
`runtime/backend/_<vendor>/ops.py` 调用。新增厂商特化沿用同样的目录形态，共享代码保持跨芯片
可复用。

## 算子登记

每个公共 API 都必须在 `conf/operators.yaml` 中登记，指向 `flagrand.ops.philox` 下的稳定
接口、正确性测试和性能测试。`tools/validate_operator_registry.py` 核对注册表与完整的 32 个
API 清单一致（七个 Philox 条目，加上 21 个生成器族分布条目和 4 个 Poisson 条目）、ID 唯一，
以及测试文件和对应 pytest marker 存在：

```{code-block} shell
python tools/validate_operator_registry.py
```

只登记算子而没有测试，或添加了注册表未引用的测试 marker，都会让这项检查失败。

## 正确性口径

随机算子不以逐元素对齐 CPU 浮点实现作为正确性证明。测试分层进行：

- Philox raw32 已知向量（golden vector）；
- 整段与分段调用的一致性，以及 offset 流连续性；
- seed 重放；
- 输出范围与有限性；
- 均匀分布矩；
- 正态与对数正态的均值、方差，以及分布尾部。

各厂商的 FP64 行为按该 baseline 的真实契约验证。存储 dtype 与随机有效位数不是同一个命题，
测试要把两者分开看待。

```{code-block} shell
pytest -q tests/accuracy
```

## 性能口径

`benchmark` 中的正式数据都是端到端口径。每个 case 先 warmup，再重复计时并取中位数；计时区间
在操作前后同步设备，并分别保存 enqueue、device 和 total 指标。

验收使用每个 shape 的 `baseline total_ms_median / FlagRAND total_ms_median`，并在单个 API
内聚合。不计算跨 API 平均，不设加速比上限，也不删除慢点。

## CI 分层

| Workflow | 用途 |
| --- | --- |
| `.github/workflows/linter.yml` | 代码风格 |
| `.github/workflows/build-check.yml` | 构建并检查 wheel 与 sdist |
| `.github/workflows/unittest.yaml` | 依据 `.github/backends.json` 选择硬件后端，并调用可复用的 `.github/workflows/backend-test.yaml` |
| `.github/workflows/weekly.yaml` | 每周后端矩阵 |
| `.github/workflows/cpp-wrapper-test.yaml` | C++ wrapper 测试 |
| `.github/workflows/command.yaml` | PR 命令 |
| `.github/workflows/triage.yaml` | 分诊自动化 |

硬件任务使用五个自托管 runner 标签：`nvidia-h20`、`iluvatar`、`thead`、`cann9` 和
`hygon`，分别对应 `.github/backends.json` 中的 `nvidia`、`iluvatar`、`thead`、
`ascend-cann900` 与 `hygon` 后端。海光使用同一个统一 runner，原生基准为 DTK hipRAND，
离线交付不依赖该 Actions 标签。沐曦使用规范后端名 `metax`，兼容 `muxi` 与 `maca` 别名；
由于 C550 节点尚未登记 runner 标签，目前在其容器内手工运行。

`scripts/ci/run_backend_ci.sh <backend>` 是唯一的硬件入口。它记录环境、检查注册表、执行
runner 自测、运行正确性与性能矩阵，并写出交付用的 `summary.json`。

正式验收示例：

```{code-block} shell
./setup.sh thead
source scripts/ci/backend_env.sh thead
FLAGRAND_RUN_ID="ppu_$(date +%Y%m%d_%H%M%S)" \
FLAGRAND_PERF_PROFILE=acceptance \
bash scripts/ci/run_backend_ci.sh thead
```

后端与结果目录的映射如下：

| 后端 | 结果目录 |
| --- | --- |
| `nvidia` | `nvidia_results/ci_<RUN_ID>/summary.json` |
| `hygon` | `hygon_results/ci_<RUN_ID>/summary.json` |
| `metax` | `muxi_results/ci_<RUN_ID>/summary.json` |
| `iluvatar` | `corex_results/ci_<RUN_ID>/summary.json` |
| `thead` | `ppu_results/ci_<RUN_ID>/summary.json` |
| `ascend-cann900` | `ascend_910c_results/ci_<RUN_ID>/summary.json` |

## 提交之前

```{code-block} shell
python tools/validate_operator_registry.py
pre-commit run --all-files
pytest -q tests/accuracy
```

同一批检查也可以通过一个静态入口执行：

```{code-block} shell
bash scripts/check_quality.sh
```

这些检查使用的开发安装方式为 `python -m pip install -e ".[dev]"`，见
[安装 FlagRAND](../getting_started/install.md)。
