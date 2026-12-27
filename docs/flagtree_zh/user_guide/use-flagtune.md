# 使用 FlagTune

FlagTune 是 FlagTree 的模型引导自动调优器。本页说明如何启用与配置；FlagTune 做什么、优化哪些算子，见[编译器优化与 FlagTune](../FlagTree_overview/compilation_architecture/compiler-optimizations.md)。

## 启用 FlagTune

FlagTune 按进程启用：`FLAGTUNE_ENABLE=1`，去掉空白后必须严格为 `1`，且该开关只在首次读取时生效。

```bash
export FLAGTUNE_ENABLE=1
```

开关未设置时，装饰器的行为与 Triton autotuner 完全一致，走普通自动调优。启用模型后若契约出错，错误会向上抛给调用方，便于集成层套用自己的回退策略；XGBoost 只在真正请求模型时才导入。

## 在已适配的 kernel 上替代 `triton.autotune`

```{code-block} python
from triton.flagtune import flagtune

@flagtune(
    configs=[...],
    key=["M", "N", "K"],
    op_id="flaggems/mm",
    variant="general_tma",
    prune_configs_by={"perf_model": estimate_time, "top_k": 10},
)
@triton.jit
def kernel(...):
    ...
```

- `configs` 与 `key` 的含义与 `triton.autotune` 相同，仍是基线配置集与回退配置集。
- `op_id` 是全局命名空间下的算子标识，`variant` 是单段的实现变体；两者必须同时给出。
- `prune_configs_by` 沿用 Triton 的裁剪键；启用模型时，裁剪后的候选列表由预测出的 Top-K 候选替换。
- `benchmark_mode` 选择 `replay`（默认）或 `event` 计时，`benchmark_retries` 把 `rep` 预算分摊到多次计时采样；其余参数保持 Triton autotuner 的含义。

模型包由 `(platform_key, op_id, variant, dtype_key)` 标识，提供参数空间、输入规则、安全特征表达式、版本元数据与 XGBoost 模型，因此无需预先注册算子，且模型按需加载。

## 直接驱动模型

```{code-block} python
from triton.flagtune import is_enabled, load_model_bundle, make_config_proposer

proposer = make_config_proposer(
    "flaggems/mm",
    "general_tma",
    platform_key="nvidia-h800-80gb-hbm3",
    dtype_key="bf16-bf16-bf16",
)
```

`make_config_proposer` 解析、编译并校验模型包，返回 XGBoost/GA 提案器；`load_model_bundle` 返回模型包本身；`is_enabled()` 报告进程开关状态。

## 包与版本

预测器包与 FlagTree wheel 分开分发，因此发布产物需保留配套的包版本与子模型版本。

## 调优成本与 kernel 延迟分别报告

调优成本与选中 kernel 的延迟是两项独立测量，需分别报告，不能用其一替代另一项。
