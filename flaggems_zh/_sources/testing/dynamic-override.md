# 使用动态算子覆盖进行测试

`flag_gems.dynamic_registry` 和 `flag_gems.cli_override` 模块允许测试进程在运行时替换绑定到
`flag_gems.<op_name>` 属性上的实现，而无需改动算子源代码。

## 1. 在 Python 中覆盖一个算子

```python
import torch
import flag_gems
from flag_gems.dynamic_registry import DynamicOpOverride

def my_softmax(input, dim=-1, dtype=None):
    return torch.softmax(input, dim=dim, dtype=dtype)

with DynamicOpOverride() as registry:
    registry.override("softmax", my_softmax)
    x = torch.randn(10, 10, device=flag_gems.device)
    result = flag_gems.softmax(x)  # 使用 my_softmax
# 此处恢复原有的 flag_gems.softmax
```

如果不使用上下文管理器，请显式调用 `restore()` 或 `restore_all()`。

## 2. 从独立文件加载实现

```python
registry.override_from_file(
    op_name="softmax",
    filepath="./candidates/softmax_v2.py",
    func_name="my_softmax",  # 省略时默认为 op_name
)
```

一次调用覆盖多个算子：

```python
registry.override_batch_from_files({
    "softmax": ("./candidates/softmax_v2.py", "my_softmax"),
    "rms_norm": "./candidates/rms_norm_v2.py",
})
```

## 3. 从命令行驱动覆盖

```shell
pytest tests/test_softmax.py \
    --override softmax:./candidates/softmax_v2.py:my_softmax
```

对于更大批量的覆盖，可使用 YAML 配置文件：

```yaml
overrides:
  softmax:
    file: ./candidates/softmax_v2.py
    function: my_softmax
  rms_norm: ./candidates/rms_norm_v2.py
  layer_norm: ./candidates/layer_norm_v2.py:my_layer_norm
```

```shell
pytest tests/test_softmax.py --override-config ./overrides.yaml
```

`--override` 与 `--override-config` 可以组合使用；`--override` 条目优先生效。

## 4. 与 `pytest` 集成

`--override` 和 `--override-config` 选项已经集成到 `tests/conftest.py` 和
`benchmark/conftest.py` 中，无需修改任何测试代码：

```shell
pytest tests/test_softmax.py --override softmax:./candidates/softmax_v2.py:my_softmax
pytest benchmark/test_reduction_perf.py --override sum:./candidates/sum_v2.py:my_sum --level core -s
```

## 5. 未使用的覆盖会导致测试运行失败

`override_from_file` 会为加载的候选实现包装一个调用追踪器。
如果 `restore()` 或 `restore_all()` 执行时发现有被追踪的覆盖从未被调用，
它将抛出 `AssertionError`——拼错的算子名或不可达的候选实现会直接导致测试失败，
而不是产生一次静默无效的运行。

## 6. 多个实现的并发测试

每个 `DynamicOpOverride` 只在其自身进程内修改属性，
因此相互独立的 pytest 调用可以并发测试不同的实现：

```shell
pytest tests/test_softmax.py --override softmax:./variant_a.py &
pytest tests/test_softmax.py --override softmax:./variant_b.py &
pytest tests/test_softmax.py &   # 基线，无覆盖
wait
```

> [!WARNING]
> 在*单个*进程内，不同 `DynamicOpOverride` 实例产生的覆盖彼此并不隔离。
> 建议每个进程/测试会话只使用一个注册表，并通过 `with` 语句限定其作用域。

## 仅候选实现分析

`--profile-only --case-id <id>` 会从 `--list-cases` 的结果中精确回放一个 case。
FlagGems 会构造输入，先执行 `--profile-warmup` 次调用，
然后在一个可选的外部采集上下文中执行 `--profile-iterations` 次调用：

```python
from contextlib import contextmanager
import pytest

class CapturePlugin:
    @pytest.hookimpl
    @contextmanager
    def pytest_flaggems_profile_scope(self, backend, case_id):
        start_capture()
        try:
            yield
        finally:
            stop_capture()

pytest.main(pytest_args, plugins=[CapturePlugin()])
```

## 仅候选实现预检

`--preflight-only` 会对每个 case 调用一次选中的候选实现并同步设备——
它不会运行正确性参考、benchmark 预热/计时，也不会计算加速比：

```bash
python -m pytest -q benchmark/test_addmm_.py --level core \
  --preflight-only --override addmm_:/path/candidate.py:run \
  --record json --output /tmp/preflight.json
```
