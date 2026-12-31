# 性能基准测试

性能数字是对一次测量的声明，而不是对编译器本身的声明。本文说明 FlagMega 要求每一份评测结果都必须遵循的方法。篇幅很短，因为规则本身很简单；要求很严，因为绝大多数糟糕的评测表都是因为跳过了其中某一条。

## 1. 先定义测量边界

在开始运行之前，先明确计时器内部包含哪些开销：

| 问题 | 示例 |
| --- | --- |
| 是否计入加载时间？ | 通常不计入；需明确说明。 |
| 是否计入 JIT / kernel 编译时间？ | 通常不计入；需明确说明。 |
| 是否计入 CUDA Graph 捕获时间？ | 稳态 decode 通常不计入；需明确说明。 |
| 是否计入 prompt 注入时间？ | 计入 TTFT，或排除在 decode 之外；需明确说明。 |
| 是否计入采样开销？ | 若基线包含 GPU 贪心选择，则应同样包含。 |
| 是否计入主机往返（host round-trip）？ | 若基线包含一次 CPU token 回传，则应同样包含。 |
| 统计多少个 token？ | 固定数量，而不是“直到停止”。 |

如果两个实现的测量边界不同，它们之间就不构成有效对比。Qwen3.8 示例明确给出了边界定义：每个生成 token 的主机端毫秒数，包含 GPU 贪心选择与一次 CPU token 回传，不包含加载、JIT、预热、状态重置和 prompt 注入。

## 2. 计时前先通过正确性门禁

绝不要对未通过数值门禁的运行进行计时。跑得很快的错误答案依然是错的。

- 在同一 prompt 下，生成的 token 必须与最新生成的参考结果一致。
- 所有 logits 必须为有限值（finite）。
- 在 artifact 支持的范围内，eager、graph 与 reset 轨迹必须一致。
- 投机解码（speculative decoding）必须通过目标模型验证每一个被接受的 token；接受率必须实测报告，不能假定。

如果门禁失败，请立即停止。先修复数值问题，再采集耗时数据。

## 3. 对齐基线条件

只有当以下全部维度一致（或明确声明差异）时，基线才是对齐的：

| 维度 | 必须一致的内容 |
| --- | --- |
| Checkpoint | 同一文件、同一量化格式、同一哈希 |
| Prompt | 同一文本与模板，包括是否添加了 role/system token |
| 采样方式 | 贪心或采样；随机种子；temperature/top-k/top-p |
| 上下文配置 | prompt 长度、生成长度、KV 容量 |
| 硬件环境 | 同一张卡、同一功耗上限、同一频率（或明确报告差异） |
| 软件版本 | 双方固定的代码修订版本 |
| 指标定义 | 相同的测量边界与相同的计费 token 数 |

Qwen3.8 示例分别对比了原始 prompt 与模型自带的 69-token 对话模板，因为模板会改变 token 数及运行结果。它报告了相同 127 个 token 下 `llama.cpp` 的 `predicted_ms + dur(g,a)`，以及相同 token 数下 FlagMega 完整循环的端到端墙钟时间。

## 4. 预热并多次重复

- 每个 prompt 至少丢弃一次预热运行（warmup）。
- 每个条件至少执行两次正式测量运行。
- 当可能存在热节流或频率漂移时，交替执行不同实现的测试顺序。
- 如果测量对缓存驻留敏感，请清空缓存并明确说明。
- 报告每一次运行结果，而不是只挑最好的一次。

单次运行只是个例；带波动范围的两次运行才构成证据。如果两次运行的均值仅相差 0.1%，请直接称之为平手（tie）。

## 5. 报告结果的完整形态

对于 decode 评测，至少应报告以下指标：

| 指标 | 原因 |
| --- | --- |
| ms per token | 核心延迟指标。 |
| Tokens per second | 延迟的倒数，便于以吞吐视角理解。 |
| TTFT | prompt 注入耗时，与 decode 分开统计。 |
| p50 / p95 单 token 延迟 | 均值会掩盖尖峰卡顿。 |
| 接受率与每步输出 token 数 | 投机解码的必填指标。 |
| 分组件耗时拆解 | draft、verify、commit、host 各阶段开销。 |

对于投机解码，没有接受率的 tokens/second 数字是无法解读的。“每步 2.4 tokens，接受率 0.478”能够解释结果；单单一个“49 tok/s”不能。

## 6. 保留负面结果

- 平手也是结果，请如实标记为平手。
- 性能回退也是结果，请保留在主表格或关联报告中。
- 当前代码树无法复现的构建结果，不属于当前代码树的结果。请加注标签，不要放入核心结论。
- 早期分支/谱系的数据（测试框架不同、打包方式不同）不具备可比性，应明确说明，不要混为一谈。

Qwen3.8 示例同时践行了这三点：将原始 prompt 下的 MTP 结果报告为平手，将早期 75.9 tok/s 的谱系标注为当前代码树未复现，并说明 draft 结果与单次 K = 10240 点积并非按位相等。

## 7. 让图表可追溯

每张图表都应指明其输入、变换方式及哈希值。在 Qwen3.8 示例中，每张图均由已编译 artifact 的单次捕获运行渲染生成；源数据与派生数据集保存在本地发布目录的 `figures/` 下。只要具备已发布的 JSON，即可从固定的数据源重新渲染图表：

```sh
flagmega opt figures render \
  --source examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/sources/graph-trace.json \
  --output examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/graph-trace.svg
```

在优化运行过程中，`flagmega opt figures collect` 会从已记录的状态中派生所有图表，无论任务指标是什么，均绘制 decode 吞吐（tokens/s）；`flagmega opt figures publish --output <dir>` 则会将整套图表连同固定的快照一起复制到指定目录，便于教程提交入库。详见[开发者 Skill](../agents/skill.md)。

没有溯源信息的图表只是装饰，具备溯源信息的图表才是证据。

## 检查清单

- [ ] 运行前已定义测量边界。
- [ ] 已通过数值正确性门禁。
- [ ] 基线在 checkpoint、prompt、采样、上下文、硬件、软件、指标上全部对齐。
- [ ] 已丢弃预热运行，且至少完成两次正式测量。
- [ ] 报告了全部运行结果，包含平手与回退。
- [ ] 投机解码结果附带接受率与每步输出 token 数。
- [ ] 所有图表均具备固定数据源。
- [ ] 计时前已完成 artifact 校验。

## FlagTree CI 中的 Decode 性能门禁

FlagTree 的 `FlagMega-Test` 任务会复用当前作业已安装的 FlagTree 与 FlagMega。现有示例步骤针对合入 `main` 的 PR，在 NVIDIA 上运行 Llama、Qwen3 与 Qwen4 IQ4_XS，在 AMD 上运行 Qwen3，在 Ascend 上运行 Qwen4 Q4_0。共享脚本 `ci/run-performance-gates.py` 会报告每个模型的中位 decode 延迟、可用的基线对比以及门禁结果；每项门禁都会记录原始样本、软件修订版本与测量边界。

[Llama 3.2 1B 示例](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md#ci-decode-gate-with-random-weights)会从本地 seed-2026 checkpoint 编译全部 16 层 BF16 网络，校验 `nvidia-sm90` PDL artifact，随后检查 logits 有限性、贪心选择及 KV 长度。它会在 128 个固定 prompt token 之后，对 100 步贪心 decode 采集 5 组同步主机耗时样本。计时包含 GPU token 选择与 GPU 反馈；checkpoint 生成、artifact 加载、JIT 与 prompt 注入均在计时范围之外。H800 基线保存了原始样本与构建溯源信息。匹配配置时会执行 10% 中位延迟回退上限检查；未匹配基线的 SM90 配置仅报告实测延迟而不做对比。目录中公开发布的 H800 结果则采用 Instruct checkpoint、CUDA Graph 回放及主机端 token 回读。

Qwen3 门禁使用本地生成的随机权重（seed 2026）构建一个临时 Qwen3-1.7B BF16 artifact，完成校验，并在计时前确认 logits 为有限值且贪心 token 与 logits 一致。

示例中的 `benchmark/performance_baseline.json` 按 target 和 GPU 记录了 5 组实测延迟、硬件信息与溯源信息。门禁会用当前构建测量 5 组样本，若其中位数超过已记录中位数的 10% 则判定失败。每组样本测量在 128 个预热 token 之后连续 100 步 decode 的单 token 同步主机耗时，包含 GPU token 选择与反馈。当前已记录的 CI 基线覆盖 H100 与 AMD gfx1100 runner。新增 runner 在启用门禁前需先采集其硬件的实测基线。

如需在现有 FlagMega 环境中独立构建该 artifact，可运行：

```sh
OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python examples/02-qwen3-1.7b/benchmark/build_performance_artifact.py \
    --target nvidia-sm90 --output /tmp/qwen3-1.7b-artifact
```

## 下一步

- [示例 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) —— 端到端践行本评测方法的完整案例。
- [Artifact 产物](artifacts.md) —— 测量前先完成校验。
- [Agent 提示词](../agents/prompts.md) —— 如何引导 agent 产出经得起推敲的评测结果。
