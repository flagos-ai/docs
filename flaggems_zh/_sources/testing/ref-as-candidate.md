# 参考实现即候选

`--ref-as-candidate` 将一个显式声明的参考实现放到正确性测试和标准 benchmark 的候选一侧执行。
该选项默认为 false。

## 正确性测试

测试仍然保持为普通的 pytest 函数。显式选择候选实现：

```python
from flag_gems.testing.reference import get_candidate

def test_example():
    candidate = get_candidate("example", reference=explicit_reference)
    expected_inputs, candidate_inputs = build_independent_inputs()
    expected = explicit_reference(*expected_inputs)
    actual = candidate(*candidate_inputs)
    original_comparison(actual, expected)
```

普通模式会解析当前的 `flag_gems` 公开导出（包括覆盖）。
参考模式使用传入的可调用对象，不查找真实的候选实现。

`negative` 是首个迁移的测试：

```sh
pytest tests/test_negative.py -m negative --ref-as-candidate
pytest tests/test_negative.py -m negative --ref-as-candidate --ref cpu
```

被选中的测试必须声明一个可调用的参考实现，并在候选一侧调用它。
缺少声明或捕获到契约错误时，不能通过 skip/xfail 掩盖；
一次全部跳过的运行会被判定为失败。

## Benchmark

标准 benchmark 在 Gems 派发之外，将声明的 `torch_op` 作为候选实现。
原有的输入、计时器和指标全部保留。
每次候选计时都必须调用该可调用对象；记录中会标识 `candidate_source: reference`。

```sh
pytest benchmark/test_add.py -m add --level core --ref-as-candidate
```

该模式与覆盖、仅参考、预检、性能分析、case 列举/查询、标记收集、
仅收集以及并行执行均不兼容。
