# 架构与设计评审中心

**收益与时间。** 10 分钟之后，你就能把一处改动从它的层边界追踪到负责它的模块、
它的符号，以及评审它所需要的证据。

**前置条件。** 如果你刚接触分阶段编译器，先看[流水线总览](../design/02-pipeline-and-selection.md)。
浏览器端可以走完整个流程。CLI 示例需要一个源码 checkout 和
[FlagMega 安装](../start/installation.md)。

```{mermaid}
flowchart TB
  subgraph S6["L6 · Hosts, CLI, serving, query"]
    L6["Hosts, CLI, serving, query"]
  end
  subgraph S5["L5 · Call graph, adapters, device HAL"]
    L5["Call graph, adapters, device HAL"]
  end
  subgraph S4["L4 · Dialects, importers, targets, backends · Artifact reader"]
    direction LR
    L4["Dialects, importers, targets, backends"]
    R["Artifact reader"]
  end
  subgraph S3["L3 · Common passes, stages, selection"]
    L3["Common passes, stages, selection"]
  end
  subgraph S2["L2 · ABI, evaluator, rewrites, e-graph"]
    L2["ABI, evaluator, rewrites, e-graph"]
  end
  subgraph S1["L1 · Typed IR and extension contracts"]
    L1["Typed IR and extension contracts"]
  end
  subgraph S0["L0 · I/O and integrity"]
    L0["I/O and integrity"]
  end

  L6 --> L5 & L4
  L5 -->|"reads package"| R
  L5 --> L2
  L4 --> L3 & L2
  R --> L2
  L3 --> L2 --> L1 --> L0
```

箭头表示被选中的依赖方向。[分层评审](00-architecture.md)解释了允许的边界。
[实时分层图](../atlas/index.md#layer-dependencies)统计的是构建本站所用 checkout 中
实际的 import 数量。

## 三个缩放层级

<div class="grid cards review-cards" markdown="1">

- **Zoom 1 · 宏观设计**

    从[设计评审](#design-reviews)中选一个边界，找出该改动需要保持的不变量。

- **Zoom 2 · 子系统模块与类型图谱**

    打开某个[子系统](../atlas/index.md#subsystems)，查看它的子包依赖、
    关键类型与放置表。

- **Zoom 3 · 模块与函数清单**

    在子系统清单中展开某个文件，查看签名与源码行。用
    [Review Radar](../atlas/radar.md)找出值得检查的耦合、体积与复杂度。

</div>

## 负责范围与非目标

| 评审面 | 负责 | 不负责 |
| --- | --- | --- |
| 设计 | 理由、边界、权衡与评审问题 | 当前的文件与符号清单 |
| Code Atlas | import 边、被选中的类型层级、逐文件符号与源码链接 | 数值等价性或基准结论 |
| Review Radar | 可观测源码属性的排序 | 对架构给出通过/不通过的判定 |
| 基准画廊 | 某个特定负载与设备上的已发布证据 | 对其他目标或场景的性能预测 |

## 关键权衡与不变量

设计页解释一个边界为什么存在。图谱页在构建时从源码派生，其 GitHub 链接指向评审所用的
源码版本。共享的自省引擎同时为本地 checkout 上的 `flagmega query` 服务。

一条 import 边只定位一个依赖。要判断它是否应该在那里，需要检查层契约和具体的调用点。
高扇入的协议可能标志着一个稳定的共享边界，而高扇出的注册表可能只是在做它所在层本身
负责的组装。

每张图都带有自己的负载与测量边界。下面两个系统跑的是不同的模型和目标，所以请在各自
示例的语境里评审每一次对比。

## 设计评审

| 评审 | 子系统下钻 |
| --- | --- |
| [系统分层与分类](00-architecture.md) | [I/O 与错误](../atlas/subsystems/io.md) · [模式匹配与契约](../atlas/subsystems/contracts.md) |
| [核心 IR、融合与 dialect](01-ir-and-dialects.md) | [核心 IR](../atlas/subsystems/ir.md) · [Dialect](../atlas/subsystems/dialects.md) |
| [分阶段流水线、重写与选择](02-pipeline-and-selection.md) | [Pass 与阶段](../atlas/subsystems/passes.md) · [求值与重写引擎](../atlas/subsystems/engines.md) · [导入器](../atlas/subsystems/importer.md) |
| [目标、codegen 与 microkernel](03-targets-and-codegen.md) | [目标](../atlas/subsystems/targets.md) · [共享 codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [ABI、artifact 与运行时](04-abi-artifacts-and-runtime.md) | [ABI](../atlas/subsystems/abi.md) · [Artifact](../atlas/subsystems/artifacts.md) · [运行时](../atlas/subsystems/runtime.md) |
| [数值契约、lint 与 query](05-numerics-and-gates.md) | [宿主与工具](../atlas/subsystems/tooling.md) · [Review Radar](../atlas/radar.md) |

## 已发布基准画廊

这些 SVG 复制自 `flagmega opt figures publish` 产出的示例包。
打开原始尺寸的 SVG 可以看清密集的 trace 标签，打开示例可以看到运行、门禁与
复现命令。

### NVIDIA RTX 5060 Ti · Qwen3.8 27B IQ4_XS

<figure class="review-figure" markdown="1">
![RTX 5060 Ti 上按 MTP 深度实测的 decode 吞吐](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)
<figcaption markdown="1">
FlagMega `g003` 对比 `llama.cpp@aa631e0`，单张 16 GB SM120 GPU，FlagTree
`649f646c0dc5ef4c563f153425113215be359304`。batch-one greedy 扫描在共享的 32 token prefill
之后，用 127 个计时输出 token 测量五个 MTP 深度下主机可见的
decode。虚线柱表示 Strata 端到端测量不可用。
[Open SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg) ·
[Method and runs](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![一个 Qwen3.8 校验步的设备程序时间线](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
<figcaption markdown="1">
`g003` 的 `verify_t6` trace 展示了一次多行校验步期间的设备活动。
吞吐图涵盖了整个推测解码过程中的 draft、acceptance、状态提交与主机回读。
[Open SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
</figcaption>
</figure>

### NVIDIA H800 · Llama 3.2 1B BF16

<figure class="review-figure" markdown="1">
![H800 上实测的 BF16 decode 吞吐](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)
<figcaption markdown="1">
FlagMega `g008` 对比 Hazy Megakernels `7309cec8`，单张 H800 (SM90)，FlagTree
`32c8240b9201d92dbe1d39c822543a3869d62334`。中位数覆盖五次主机可见的
batch-one greedy BF16 decode：32 token 输入、256 token 输出、CUDA Graph 重放、
向主机投递 token 以及流同步。
[Open SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg) ·
[Method and runs](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![一个 H800 BF16 decode 步的设备程序时间线](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
<figcaption markdown="1">
一个 `g008` 设备步展示了相对于同一时钟的程序活动。图例区分了记录区间、
包络与推断区间。请用端到端运行来评估主机可见的性能。
[Open SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
</figcaption>
</figure>

## 代码强制的护栏

```sh
flagmega lint --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query radar --top 15 --json
```

用 `arch/layer-dag` 检查 import 方向，用 `arch/runtime-isolation` 检查无编译器的
运行时边界。[CLI 参考](../reference/cli.md#query)列出了针对算子、阶段、目标、协议与
放置的源码查询。

## 下一步

打开[系统分层与分类](00-architecture.md)阅读 import 契约，或者用
[Code Atlas](../atlas/index.md)从你正在评审的子系统开始。
