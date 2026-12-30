# 测试 Python 算子

*FlagGems* 使用 `pytest` 来驱动算子精度测试和性能基准测试。
项目使用 Triton 的 `triton.testing.do_bench` 来执行内核层级的性能评估。

## 1. 算子精度测试

要在特定的后端硬件（如 CUDA）上运行测试：

```shell
pytest tests/test_${name}.py
```

下面的命令执行在 CPU 上的精度测试：

```shell
pytest tests/test_${case}.py --ref cpu
```

## 2. 在具体模型下执行精度测试

```shell
pytest examples/${name}_test.py
```

## 3. 测试算子的性能

在 CUDA 平台上测试算子的性能：

```shell
pytest benchmark/test_foo.py -s
```

下面的命令对算子执行端到端的性能基准测试：

```shell
pytest benchmark/test_foo.py -s --ref cpu
```

## 4. 测试套件支持的命令行选项

除了 `pytest` 内置的选项（例如按关键字过滤的 `-k`、按标记过滤的 `-m`、
在首个失败处停止的 `-x`）之外，`tests/conftest.py` 还注册了一些
*FlagGems* 专用的选项，方便你更精细地控制精度测试的执行方式。

| 选项              | 取值                         | 说明                                                                                          |
| ------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `--ref`            | `<device>`（默认），`cpu`     | 计算参考结果所使用的设备，*FlagGems* 的输出会与该参考结果进行比较。                             |
| `--quick`          | 开关                          | 缩减 `tests/accuracy_utils.py` 使用的形状/数据类型组合，用于更快的冒烟测试。                     |
| `--record`         | `none`（默认），`log`，`json` | 将测试执行细节记录到日志文件或 JSON 报告中。                                                     |
| `--output`         | 路径                          | 使用 `--record json` 时的输出文件，默认为 `accuracy_result.json`。                              |
| `--collect-marks`  | 路径                          | 不执行测试，而是将收集到的每个测试的标记（marker）导出到指定的 YAML 文件。                         |

例如，要在 CPU 上快速抽查一个算子并保留 JSON 报告：

```shell
pytest tests/test_softmax.py --ref cpu --quick --record json --output softmax_result.json
```

## 5. 基于标记的过滤

每个精度测试都会以它所覆盖的算子名称作为标记（marker），
例如 `tests/test_fliplr.py` 中的 `@pytest.mark.fliplr`。
这样无论测试位于哪个文件中，你都可以运行一个或多个算子的测试：

```shell
pytest tests/ -m "fliplr or rms_norm"
```

## 6. 报告与覆盖率集成

*FlagGems* 的 CI 使用 [`pytest-md-report`](https://pypi.org/project/pytest-md-report/)
插件把一次测试运行转换为 Markdown 摘要，并用 [`coverage`](https://coverage.readthedocs.io/)
包裹整个调用过程来收集单元测试覆盖率：

```shell
coverage run -m pytest -s tests/test_foo.py \
    --md-report --md-report-verbose=1 --md-report-output=summary.md
coverage html
```

关于覆盖率报告的更多细节，请参阅[单元测试覆盖率](coverage)页面。
