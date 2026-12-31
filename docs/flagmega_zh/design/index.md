# 特性与架构评审中心

**阅读目标与耗时。** 在 10 分钟内从具体 Feature 的纵向全链路切入完成评审——核查各后端支持矩阵、
泛化成本、已知限制与回归测试——并进一步验证改动是否遵守 L0–L6 分层边界与实时源码依赖图。

**前置条件。** 评审 PR 前可先查看[变更评审指南](../guides/reviewing-changes.md)，
或直接从[特性矩阵与泛化总览](../features/index.md)进入目标 Feature 域。

<a id="three-zoom-levels"></a>
## 三个缩放层级

<div class="grid cards review-cards" markdown="1">

- **缩放层级 1 · 垂直 Feature 评审**

    从[8 个 Feature 评审域](#feature-reviews)切入，端到端审视一项能力如何穿过
    IR → Pass → ABI → Codegen → Runtime/HAL → Serving，并查看本域后端支持表、已知限制与 `tests/features/` 回归测试。

- **缩放层级 2 · 横向架构底座**

    查阅[系统底座契约](#core-foundations)，确认 L0–L6 依赖方向、Core 与 Slice 隔离、ABI/Artifact 契约及数值门禁。

- **缩放层级 3 · 实时代码图谱与评审雷达**

    下钻至[代码图谱](../atlas/index.md)核对真实 import 边、类型继承与逐文件符号链接，或用[评审雷达](../atlas/radar.md)定位耦合、体量与复杂度热点。

</div>

<a id="feature-reviews"></a>
## Feature 评审域

FlagMega 评审文档以 **8 个高内聚的垂直 Feature 域**为主轴，与 `tests/features/` 保持 1 对 1 映射。
跨领域泛化分级与 9 大后端列定义见[特性矩阵与泛化总览](../features/index.md)。

| Feature 域 | 纵向切片覆盖范围 | 回归测试与图谱下钻 |
| --- | --- | --- |
| [**1. 编译器核心、IR 与架构治理**](../features/compiler-core.md) | 12 阶段可编辑 Python IR、E-graph 重写融合、数值校验、候选代价模型、静态内存规划、`lint`/`query`/`opt`。 | `tests/features/compiler_core/` · [IR](../atlas/subsystems/ir.md) · [Passes](../atlas/subsystems/passes.md) · [Tooling](../atlas/subsystems/tooling.md) |
| [**2. 代码生成后端与产物打包**](../features/backends-and-packaging.md) | Triton/TLE、C++/FTT 预编译后端、嵌入式 `bFLT`/SPERT ELF64 打包、`--topology`、`--placement`。 | `tests/features/backends/` · [Targets](../atlas/subsystems/targets.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [**3. Shape、批处理与在线服务**](../features/serving-and-batching.md) | Shape 分桶、统一 ABI v3 动态维度、Continuous Batching、Paged KV 与 Prefix Cache、混合 GDN/KDA/DSA 状态、多协议 HTTP 服务。 | `tests/features/serving/` · [ABI](../atlas/subsystems/abi.md) · [Runtime](../atlas/subsystems/runtime.md) · [推理服务指南](../guides/serving.md) |
| [**4. 执行模型与硬件加速**](../features/execution-and-acceleration.md) | 协作网格 Megakernel、多程序 DAG、PDL、设备图捕获、TMA、硬件矩阵引擎、L2 预取、算子 Profiling 与图追踪。 | `tests/features/execution/` · [Targets](../atlas/subsystems/targets.md) · [Runtime](../atlas/subsystems/runtime.md) |
| [**5. 内存管理与权重卸载**](../features/memory-and-offloading.md) | 正交 `HostHal × DeviceHal`、`mmap` 驻留、MoE 冷专家异步卸载、设备侧专家 LRU 缓存、宿主机托管查表、Hexagon 分块 `rdata`、SSD 缺口。 | `tests/features/memory_offloading/` · [Runtime](../atlas/subsystems/runtime.md) · [Artifacts](../atlas/subsystems/artifacts.md) |
| [**6. 推测解码与采样**](../features/speculative-and-sampling.md) | 可配置采样、MTP 推测解码、DFlash2 编译式草稿器、事务式多状态校验与回滚。 | `tests/features/speculative/` · [Runtime](../atlas/subsystems/runtime.md) · [Tooling](../atlas/subsystems/tooling.md) |
| [**7. 量化格式与权重导入**](../features/quantization-and-formats.md) | Safetensors/GGUF 导入、Block-FP8、NVFP4、GGUF/K-Quant、IQ4_XS、端侧分组整数量化、INT8 KV Cache。 | `tests/features/quantization/` · [Weight quantization](../atlas/subsystems/weight_quantization.md) · [Importers](../atlas/subsystems/importer.md) |
| [**8. 多芯片分布式执行**](../features/distributed.md) | Mesh 张量并行、`distributed.*` 显式 Boxing、多芯片 `rdata` v4、FlagCX 集合通信与跨芯片完成契约。 | `tests/features/distributed/` · [多卡分布式指南](../guides/distributed.md) · [Runtime](../atlas/subsystems/runtime.md) |

<a id="core-foundations"></a>
## 系统底座契约

横向架构契约为所有 Feature 守住无环分层与核心纯净边界。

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

图中箭头展示代表性依赖方向，[实时分层依赖图](../atlas/index.md#layer-dependencies)统计构建本站所用源码检出中的实际 import 次数。

| 底座契约 | 子系统下钻 |
| --- | --- |
| [系统分层与五轴分类法](00-architecture.md) | [I/O and errors](../atlas/subsystems/io.md) · [Pattern matching and contracts](../atlas/subsystems/contracts.md) |
| [核心 IR、融合与 Dialect](01-ir-and-dialects.md) | [Core IR](../atlas/subsystems/ir.md) · [Dialects](../atlas/subsystems/dialects.md) |
| [分阶段管线、重写与选择](02-pipeline-and-selection.md) | [Passes and stages](../atlas/subsystems/passes.md) · [Evaluation and rewrite engines](../atlas/subsystems/engines.md) · [Importers](../atlas/subsystems/importer.md) |
| [Target、代码生成后端与微内核](03-targets-and-codegen.md) | [Targets](../atlas/subsystems/targets.md) · [Shared codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md) |
| [ABI、自验证 v2 Artifact 与运行时隔离](04-abi-artifacts-and-runtime.md) | [ABI](../atlas/subsystems/abi.md) · [Artifacts](../atlas/subsystems/artifacts.md) · [Runtime](../atlas/subsystems/runtime.md) |
| [数值契约、Lint 门禁与 Agent 查询](05-numerics-and-gates.md) | [Hosts and tooling](../atlas/subsystems/tooling.md) · [Review Radar](../atlas/radar.md) |

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 评审界面 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| Feature 评审文档 | 端到端纵向设计、后端支持矩阵、泛化成本、已知限制与 `tests/features/` 映射 | 实时文件与符号清单 |
| 系统底座契约 | 横向分层不变量、扩展协议、ABI 与数值门禁 | 单一特性的产品路线 |
| 代码图谱（Code Atlas） | import 依赖边、关键类型继承关系、逐文件符号及源码链接 | 数值等价性或基准测试结论 |
| 评审雷达（Review Radar） | 可观测源码指标的排序视图 | 对架构做出通过/不通过的最终裁定 |
| 基准测试图集（Benchmark gallery） | 针对特定工作负载与设备的已发布实测证据 | 对其他 target 或上下文的性能预测 |

<a id="published-benchmark-gallery"></a>
## 已发布基准测试图集

以下 SVG 均从 `flagmega opt figures publish` 生成的示例产物包中复制而来。如需查看密集的 trace 标签，请打开原始尺寸 SVG；如需查看多次运行记录、门禁结果与复现命令，请查阅对应示例页面。

### NVIDIA RTX 5060 Ti · Qwen3.8 27B IQ4_XS

<figure class="review-figure" markdown="1">
![RTX 5060 Ti 上不同 MTP 深度的实测 decode 吞吐量](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)
<figcaption markdown="1">
在单张 16 GB SM120 GPU（FlagTree `649f646c0dc5ef4c563f153425113215be359304`）上对比 FlagMega `g003` 与 `llama.cpp@aa631e0`。该 batch=1 贪心采样扫描覆盖 5 个 MTP 深度，在共享 32-token prefill 后对 127 个输出 token 测量主机侧可见的 decode 耗时。虚线柱表示缺少 Strata 端到端测量值。
[打开 SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg) ·
[方法与运行记录](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![Qwen3.8 单次验证步的设备程序时间线](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
<figcaption markdown="1">
`g003` 的 `verify_t6` trace 展示了单次多行验证步中的设备活动情况。上方吞吐量图表涵盖完整推测解码运行中的 draft、接受判定、状态提交与主机回读。
[打开 SVG](../models/assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
</figcaption>
</figure>

### NVIDIA H800 · Llama 3.2 1B BF16

<figure class="review-figure" markdown="1">
![H800 上实测的 BF16 decode 吞吐量](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)
<figcaption markdown="1">
在单张 H800（SM90，FlagTree `32c8240b9201d92dbe1d39c822543a3869d62334`）上对比 FlagMega `g008` 与 Hazy Megakernels `7309cec8`。中位数取自 5 次主机侧可见的 batch=1 贪心 BF16 decode 运行，输入 32 token、输出 256 token，包含 CUDA Graph 回放、token 传回主机及流同步。
[打开 SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg) ·
[方法与运行记录](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md)
</figcaption>
</figure>

<figure class="review-figure" markdown="1">
![H800 单次 BF16 decode 步的设备程序时间线](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
<figcaption markdown="1">
单次 `g008` 设备步在统一时钟下展示了各程序的执行活动。图例区分了实测区间、包络区间与推断范围；评估主机侧可见性能请以上述端到端运行结果为准。
[打开 SVG](../models/assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
</figcaption>
</figure>

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query radar --top 15 --json
```

使用 `arch/layer-dag` 检查 import 方向，使用 `arch/module-slice-boundaries` 检查 Core 与垂直切片隔离，使用 `arch/runtime-isolation` 检查无编译器依赖的运行时边界。[CLI 参考](../reference/cli.md#query)列出了面向 op、stage、target、protocol 和文件放置的源码查询命令。

<a id="next"></a>
## 下一步

打开[特性矩阵与泛化总览](../features/index.md)端到端评审目标能力，按[变更评审指南](../guides/reviewing-changes.md)核查 PR，或进入 [Code Atlas](../atlas/index.md) 查看实时代码图谱。
