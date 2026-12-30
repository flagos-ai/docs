# 算子 profiling

算子 profiling 工具用于测量模型服务实际执行了什么。一次 profiling 运行会针对
固定的服务负载导出：

- 模型的算子与 kernel 清单，
- 每个 kernel 的 input shape 与 dtype，
- 每个算子与 kernel 的调用次数，
- 每一行的 kernel 耗时及其在总运行时间中的占比。

工具位于插件仓库的
[`tools/operator_profile`](https://github.com/flagos-ai/vllm-plugin-FL/tree/v0.5.0/tools/operator_profile)。
它们封装 vLLM 原生的 torch profiler，因此一次运行即可对比 plugin 部署与原生 vLLM
基线，且不改变 vLLM 的 rank 策略：所有 rank 都正常 profiling，离线解析只读取
rank 0。

## 环境要求

- Linux，具备 Bash、`curl`、`flock` 与 Python 3.10 或更高版本。离线 trace 解析
  只依赖 Python 标准库。
- 服务阶段需要当前分支已安装的 vLLM 与插件，以及受支持的加速卡。模型支持范围、
  kernel 可用性与服务参数取决于所安装的分支和硬件。

## 工作流

工作流分为四层，彼此独立：

| 层次 | 脚本 | 作用 |
|-------|--------|------|
| 服务 | `serve.sh` | `vllm serve` 的薄封装，只追加原生 torch profiler 配置并检查输出目录 |
| 驱动 | `profile.sh` | 等待健康检查、发送预热批次、调用 `/start_profile`、发送被测批次、调用 `/stop_profile`，随后解析 rank 0 |
| 解析 | `extract_operator_shapes.py` | 流式读取明文或 gzip 的 PyTorch trace，选取运行期 rank 0，按 `External id` 关联 CPU API 与 kernel，并校验事件与耗时守恒 |
| 对比 | `generate_flagos_coverage.py` | 按 `rule/rule_coverage.py` 中的证据规则，对比插件清单与原生基线 |

```{note}
工具 README 记录了它从 `main` 迁移到 `0.4.0-dev` 的过程，并描述的是 vLLM 0.28.0
的细节；而 `0.5.0-dev` 的 README 只是把同一套工作流链接给 vLLM 0.32.0。在你使用的
分支上，请先确认 profiler 配置字段以及 `/start_profile`、`/stop_profile` 接口的
行为与本文一致，再把运行结果作为发布证据。
```

`run_concurrent_requests.py` 生成 token 精确的请求，复用预热 prompt 进行测量，
并校验 completion usage。`rule/rule_map.py` 定义算子身份；
`eager_reference.py` 可选地补充来自 eager 运行的、显式标识的参考数据。

负载固定为：64 个并发请求，每个请求 4096 个输入 token、256 个输出 token。第一批
为预热，只有第二批落在 profiling 窗口内。

## 执行一次 profiling

所有命令都在插件仓库根目录执行。每个场景使用 `/workspace/op_profile` 下的独立
目录，重跑时替换该目录。目录名由归一化后的模型名、实现、执行模式、输入长度和
输出长度组成，连字符替换为下划线，例如
`qwen3.6_35b_a3b_plugin_graph_4096_256` 和
`deepseek_v4_flash_plugin_graph_4096_256`。

1. 启动服务。模型和其余 `vllm serve` 参数仍需显式给出：

```bash
RUN_DIR=/workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256
VLLM_PLUGINS=fl USE_FLAGTUNE=0 bash tools/operator_profile/serve.sh \
  /models/Qwen3.6-35B-A3B qwen "$RUN_DIR" \
  --tensor-parallel-size 2 \
  --max-model-len 32768 \
  --max-num-seqs 64 \
  --no-enable-prefix-caching \
  --trust-remote-code \
  --compilation-config \
    '{"cudagraph_capture_sizes":[1,2,4,8,16,32,64]}'
```

2. 清空插件选择，用同一场景再跑一次原生 vLLM 基线：

```bash
RUN_DIR=/workspace/op_profile/qwen3.6_35b_a3b_native_graph_4096_256
VLLM_PLUGINS="" bash tools/operator_profile/serve.sh \
  /models/Qwen3.6-35B-A3B qwen "$RUN_DIR" \
  --tensor-parallel-size 2 \
  --max-model-len 32768 \
  --max-num-seqs 64 \
  --no-enable-prefix-caching \
  --trust-remote-code \
  --compilation-config \
    '{"cudagraph_capture_sizes":[1,2,4,8,16,32,64]}'
```

3. 服务启动后，在另一个终端采集 profile：

```bash
bash tools/operator_profile/profile.sh qwen \
  /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256
```

graph 运行不要加 `--enforce-eager`，只有 eager 运行才需要加。不要设置
`VLLM_USE_BREAKABLE_CUDAGRAPH`，vLLM 会保持其按模型和版本的原生选择。

`USE_FLAGTUNE=0` 关闭可选的远端 FlagOSTune 代价模型，同时保留 FlagGems kernel 及其
本地 Triton 自动调优，使离线运行不依赖 FlagOSTune 模型下载。若远端 FlagOSTune 模型
可用且确属测试的一部分，再去掉该变量。

`serve.sh` 在启动前会删除旧的 FlagGems 证据文件。路径来自
`FLAGGEMS_ENABLE_OPLIST_PATH`，默认为 `<run-dir>/flaggems_enable_oplist.txt`；
`profile.sh` 从运行目录推导出同一默认值。这样可避免并发运行共用证据，也避免旧的
插件证据混入原生基线。`profile.sh` 会拒绝已包含 trace 的输出目录。

## 输出文件

| 文件 | 内容 |
|------|---------|
| `operator_list.csv` | 归一化的算子清单，含稳定的算子 ID 与每行占 rank 0 运行期 kernel 总耗时的比例。列为 `operator_id`、`operator_name`、`operator_kind`、`kernel_name`、`kernel_time_percent(%)` |
| `kernel_time.csv` | API 与 kernel 的调用次数、耗时及其运行时间占比。列为 `operator_name`、`refer`、`kernel_name`、`kernel_call_count`、`kernel_time_us`、`percent` |
| `kernel_shape_dtype.csv` | kernel、算子、shape 与 dtype 的映射变体 |
| `summary.json` | trace 范围、映射覆盖率与守恒性校验 |
| `flaggems_enable_oplist.txt` | 生成时的插件证据 |

`operator_list.csv` 中的耗时占比以受 profiling 的 GPU kernel 总时长为分母，不含
CPU 时间和端到端墙钟时间。`1.23` 表示 `1.23%`，低于 `0.01%` 的值写为 `<0.01`，
表头已带 `%` 单位。

若无法唯一确定算子归属，`operator_name` 保持 `null`，除非提供了唯一的 eager
参考 API。运行期 shape 或 dtype 缺失时同样保持 `null`，并带有明确的映射状态。
CUDA Graph 重放不会暴露每个 kernel 的输入张量，因此 graph 模式下的 shape 与 dtype
覆盖属于尽力而为；任何 kernel 都不会被丢弃。`summary.json.conservation` 下的每一项
校验都必须为 `true`。

## 与原生基线对比

在重新解析任一侧清单后，重新执行覆盖率命令。解析脚本和 `profile.sh` 都不会自动
更新覆盖率 CSV。

```bash
python3 tools/operator_profile/generate_flagos_coverage.py \
  --baseline /workspace/op_profile/qwen3.6_35b_a3b_native_graph_4096_256/results/operator_list.csv \
  --plugin /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results/operator_list.csv \
  --flaggems-oplist /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results/flaggems_enable_oplist.txt \
  --output /workspace/op_profile/qwen3.6_35b_a3b_flagos_coverage/operator_flagos_coverage.csv
```

该命令还会在明细报告旁写出 `operator_flagos_coverage_summary.csv`，包含
`covered_operator_count`、`undetermined_operator_count`、
`total_operator_count` 与 `coverage_percent(%)`。证据不足的算子其
`flagos_covered` 与 `flagos_type` 留空，并仍计入总数。覆盖率按算子种类统计，不按
调用次数或执行时间加权。

使用 `--flaggems-oplist` 时，命令会导入已安装 FlagGems 的
`FULL_CONFIG_BY_FUNC` 注册表来解析 ATen 注册。所有观测到的 Triton 算子计入
已覆盖；其他算子需要可审计的 FlagGems 证据。某个 ATen API 只有在记录的 FlagGems
可调用对象通过已安装的 FlagGems 注册表映射到该 API 时才计为已覆盖；没有 enable
算子清单时，ATen 覆盖率报告为未确定，而不是否。通信用仍计入分母，需要 FlagCX
证据才能计入分子。

## graph 结果的可选 eager 参考

CUDA Graph 重放会隐藏部分 kernel 输入。为补齐这些字段，可提供一次 eager 运行的
结果，要求同模型、同实现（原生或插件）、同 GPU 平台、同软件版本以及相关的服务
配置一致——只允许执行模式不同。解析脚本会校验 rank 与运行范围并记录源 CSV 的
校验和，但不会替你核对环境，因为历史结果文件不含完整的环境清单。

```bash
python3 tools/operator_profile/extract_operator_shapes.py \
  --trace-dir /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/profile \
  --output-dir /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results \
  --eager-reference /workspace/op_profile/qwen3.6_35b_a3b_plugin_eager_4096_256/results
```

若要对新的 graph profile 使用参考，改为把 eager 结果目录作为 `profile.sh` 的第三个
参数传入。匹配使用包含模板参数的完整 kernel 名称；由 Inductor 生成的
`triton_poi_*`、`triton_red_*`、`triton_per_*` 与 `triton_for_*` kernel 被排除，
手写 Triton kernel 仍可匹配。

参考只影响展示与覆盖率标注，不会提高 `summary.json` 中报告的直接 graph 覆盖率，
清单仍基于原始 graph 证据构建。
