# Benchmark Case API

`pytest --collect-only` 列出 Python 测试节点，而不是 benchmark 内部生成的形状/数据类型/参数组合。
Case API 将轻量的工作负载规划与输入构造分离：`get_case_iter(dtype)` 在不分配张量的情况下描述各个 case，
`build_inputs(case)` 只对选中执行的工作负载进行实例化。

## 列举 Case，然后回放

```bash
python -m pytest benchmark/test_softmax.py::test_softmax --level core --dtypes float32 --list-cases --output /tmp/softmax-cases.json
```

输出格式为 `flaggems.benchmark-case-list/v2`，每个 case 包含 `case_id`、`ordinal`、`dtype`、`shape` 和 `params`。
复制一个确切的 `case_id` 来回放它：

```bash
python -m pytest benchmark/test_softmax.py::test_softmax --level core --dtypes float32 --case-id 'benchmark/test_softmax.py::test_softmax::core::float32::0' --record json --output /tmp/softmax-replay.json
```

重复使用 `--case-id` 可以选择多个工作负载。未知 ID 或请求但未执行的 ID 会导致会话失败。
重复的 CLI ID 以及同时使用 `--list-cases` 和 `--case-id` 均属于使用错误。

ID 格式为 `pytest_nodeid::level::dtype::ordinal`，不是内容哈希。
在列举与回放之间，请保持检出版本、pytest 根目录、形状文件、dtype 过滤器、level、case 顺序及依赖环境的形状过滤器不变。

## 支持的 provider 与旧式 benchmark

常见的一元、二元、标量二元、一元输出、归约、BLAS 和 TransformerEngine GLU benchmark 系列均提供 case 描述。
`GenericBenchmark` 接受两阶段对（two-stage pair）而非 `input_fn`：

```python
import pytest
import torch
from benchmark import base, consts

def case_fn(shape, dtype):
    yield consts.BenchmarkCasePlan(
        shape={"input": shape},
        params={"dim": -1},
        builder_args=(shape,),
    )

def build_inputs_fn(plan, dtype, device):
    x = base.generate_tensor_input(plan.builder_args[0], dtype, device)
    return x, plan.params["dim"]

@pytest.mark.softmax
def test_softmax_cases():
    bench = base.GenericBenchmark(
        op_name="softmax",
        torch_op=torch.nn.functional.softmax,
        case_fn=case_fn,
        build_inputs_fn=build_inputs_fn,
    )
    bench.run()
```

## 验证

```bash
PYTHONPATH=. python -m pytest --confcutdir=tests/core tests/core/test_benchmark_case_contract.py
```
