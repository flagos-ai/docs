# 基准测试

性能数字是关于一次测量的断言，不是关于编译器的断言。本页是 FlagMega 期望一个结果所携带的
方法。它很短，因为规则简单；它很严格，因为大多数糟糕的 benchmark 表都是跳过其中一条造成
的。

## 1. 先定义边界

运行之前先决定计时器里包含什么：

| 问题 | 例子 |
| --- | --- |
| 加载时间算吗？ | 通常不算；写明。 |
| JIT / kernel 编译算吗？ | 通常不算；写明。 |
| 图捕获算吗？ | 稳态 decode 不算；写明。 |
| prompt 摄取算吗？ | 计入 TTFT，或从 decode 中排除；写明。 |
| 采样算吗？ | 如果基线计入 GPU greedy 选择，就计入。 |
| host 往返算吗？ | 如果基线包含一次 CPU token 返回，就计入。 |
| 计入多少 token？ | 固定数量，而不是「直到它停下」。 |

如果两个实现使用不同边界，那这个比较就不是比较。Qwen3.8 示例明确写出它的边界：每个生成
token 的 host 毫秒数，包含 GPU greedy 选择与一次 CPU token 返回，不含加载、JIT、warmup、
state 重置与 prompt 注入。

## 2. 计时前先过正确性门禁

绝不计时一个没过数值门禁的运行。快的错答案仍然是错的。

- 生成的 token 必须与同一 prompt 上新生成的参考一致。
- 所有 logits 必须有限。
- 在 artifact 支持的地方，eager、graph 与 reset 轨迹必须一致。
- 推测解码必须通过目标模型 verify 每个被接受的 token；接受率要报告，而不是假设。

门禁失败就停下。先修数值问题，再收集计时。

## 3. 匹配基线

当以下各项一致（或差异被写明）时，基线才算匹配：

| 维度 | 必须匹配 |
| --- | --- |
| Checkpoint | 同一文件、同一量化、同一哈希 |
| Prompt | 同一文本与模板，包括是否添加 role/system token |
| Sampling | greedy 还是采样；种子；temperature/top-k/top-p |
| Context | prompt 长度、生成长度、KV 容量 |
| Hardware | 同一张卡、同一功耗上限、同一频率（或报告差异） |
| Software | 双方都固定 revision |
| Metric | 同一边界与同一计入 token 数 |

Qwen3.8 示例把原始 prompt 与模型 69 token 的 chat 模板分开比较，因为模板会改变 token 数与
结果。它报告 `llama.cpp` 在同样 127 个 token 上的 `predicted_ms + dur(g,a)`，以及 FlagMega
在同一数量上的完整循环 wall time。

## 4. Warmup 并重复

- 每个 prompt 至少丢弃一次 warmup。
- 每个条件至少跑两次被测运行。
- 当热漂移或频率漂移可能存在时，在实现之间交替顺序。
- 如果测量对驻留敏感，就清缓存，并说明。
- 报告每一次运行，而不是最好那一次。

单次运行是轶事。两次运行加上写明的离散度才是证据。如果两次运行的均值差 0.1%，就称其为
打平。

## 5. 报告结果的形状

对 decode，至少报告：

| 指标 | 为什么 |
| --- | --- |
| 每 token 毫秒数 | 主要的延迟数字。 |
| 每秒 token 数 | 它的倒数，给按吞吐思考的读者。 |
| TTFT | prompt 摄取，与 decode 分开。 |
| p50 / p95 每 token 延迟 | 均值会掩盖卡顿。 |
| 接受率与每步输出 token 数 | 推测解码必需。 |
| 分组件拆解 | draft、verify、commit、host。 |

对推测解码，没有接受率的每秒 token 数无法解读。「每步 2.4 token、接受率 0.478」解释了
结果；单说「49 tok/s」没有。

## 6. 保留负面结果

- 打平也是结果。就按打平报告。
- 退化也是结果。留在表里或留在链接的报告里。
- 当前 tree 无法复现的构建，不是这个 tree 的结果。标注它，并把它排除在头条之外。
- 更早 lineage 的数字（不同 harness、不同打包）不可比较。说明这一点，而不是混进来。

Qwen3.8 示例三样都做了：它把原始 prompt 的 MTP 结果报告为打平，把更早的 75.9 tok/s
lineage 标注为当前 tree 未复现，并说明 draft 与单个 K = 10240 点积不是逐位相等。

## 7. 让图表可溯源

一张图应该指名它的输入、它的变换与它的哈希。在 Qwen3.8 示例中，每张图都由已编译 artifact
的一次捕获调用渲染而成；源与派生数据集存放在本地发布物的 `figures/` 下。有了发布的 JSON，
就可以从它固定的源重新渲染一张图。

```sh
flagmega opt figures render \
  --source examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/sources/graph-trace.json \
  --output examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/graph-trace.svg
```

在一次优化运行期间，`flagmega opt figures collect` 改为从记录的状态派生每张图，不管任务指标
是什么都画 decode 吞吐（tokens/s）；`flagmega opt figures publish --output <dir>` 复制那份
bundle 连同它固定的快照，供 tutorial 提交。见 [Developer skill](../agents/skill.md)。

没有 provenance 的图表是装饰。有 provenance 的图表是证据。

## 检查清单

- [ ] 运行前已定义边界。
- [ ] 数值门禁已通过。
- [ ] 基线在 checkpoint、prompt、sampling、context、hardware、software、metric 上匹配。
- [ ] warmup 已丢弃；至少两次被测运行。
- [ ] 所有运行都已报告；包含打平与退化。
- [ ] 推测结果携带接受率与每步 token 数。
- [ ] 图表有固定的源。
- [ ] 计时前已 verify artifact。

## FlagTree CI 中的 decode 性能门禁

FlagTree 的 `FlagMega-Test` 复用当前 job 已安装的 FlagTree 与 FlagMega。现有示例步骤在
NVIDIA 上跑 Llama、Qwen3 与 Qwen4 IQ4_XS，在 AMD 上跑 Qwen3，在 Ascend 上跑 Qwen4 Q4_0，
针对面向 `main` 的 pull request。共享的 `ci/run-performance-gates.py` runner 报告每个模型的
中位 decode 延迟、可用时的基线对比，以及结果。每个门禁都记录其原始样本、revision 与测量
边界。

[Llama 3.2 1B 示例](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md#ci-decode-gate-with-random-weights)
从本地 seed-2026 checkpoint 编译全部 16 个 BF16 layer，verify `nvidia-sm90` PDL artifact，
然后检查 logits 有限、greedy 选择与 KV 长度。它在 128 个固定 prompt token 之后，对 100 步
greedy decode 测量五个同步 host 时间样本。计时器包含 GPU token 选择与 GPU 回灌。Checkpoint
生成、artifact 加载、JIT 与 prompt 摄取都在计时器之外。H800 基线保存原始样本与构建
provenance。匹配的配置强制执行 10% 的中位变慢上限。没有匹配基线的 SM90 配置只报告实测
延迟，不做对比。已发布的 H800 目录结果使用 Instruct checkpoint、CUDA Graph replay 与 host
token 回读。

Qwen3 门禁用本地生成的随机权重（seed 2026）构建一个临时的 Qwen3-1.7B BF16 artifact，
verify 它，并在计时前检查 logits 有限且 greedy token 与 logits 一致。

该示例的 `benchmark/performance_baseline.json` 为每个 target 与 GPU 记录五次实测延迟、硬件
与 provenance。门禁用当前构建测五个样本，若其中位数比记录的中位数高超过 10% 则失败。每个
样本测量 128 个 warmup token 之后 100 步 decode 的每 token 同步 host 时间，包含 GPU token
选择与回灌。已记录的 CI 基线覆盖 H100 与 AMD gfx1100 runner。新 runner 需要先为其硬件测出
基线才能跑该门禁。

要在已有 FlagMega 环境中独立构建该 artifact，运行

```sh
OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python examples/02-qwen3-1.7b/benchmark/build_performance_artifact.py \
    --target nvidia-sm90 --output /tmp/qwen3-1.7b-artifact
```

## 下一步

- [示例 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) —— 该方法端到端的落地。
- [Artifact](artifacts.md) —— 测量之前先 verify。
- [Agent 提示词](../agents/prompts.md) —— 如何让 agent 产出站得住的结果。
