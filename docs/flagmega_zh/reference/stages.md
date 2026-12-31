# 阶段

阶段是一个具名、已校验的变换，它声明了输入状态和输出状态。
`flagmega stage <name>` 恰好运行其中一个；`--stop-after <name>` 让一次完整编译停在它的
输出上；`--stop-after <output-state>` 则用状态来命名同一条边界。

共有 55 个已注册阶段和四个别名。

| 别名 | 阶段 |
| --- | --- |
| `form-qkv-rope-with-cache` | `decompose-gdn` |
| `fuse-gather-reduce-add-norm-apply` | `fuse-distributed-ops` |
| `fuse-gather-reduce-norm-apply` | `fuse-distributed-ops` |
| `select-tir-variants` | `propose-tir` |

## 阶段表

状态以 `input → output` 的形式给出。下面的顺序遵循主管线；目标扩展可以在分支上插入阶段
（标记为 **ext**）。

### 导入与计算图准备

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `bind-shape-buckets` | `imported → shape_buckets_bound` | 细化 v2 区间 bucket 的符号边界，并专门化 v1 bucket。 |
| `decompose-gdn` | `shape_buckets_bound → decomposed` | 下降 gated delta-net 块。 |
| `form-dense-routing` | `decomposed → dense_routing_formed` | 由兼容的 routing 原语构成 dense routing。 |
| `form-parallel-ple` **(ext)** | `dense_routing_formed → dense_routing_formed` | 构成并行的 per-layer embedding 操作。 |
| `insert-iq4-q8-preparation` **(ext)** | `dense_routing_formed → iq4_q8_prepared` | 为量化路径准备 IQ4 权重 / Q8 激活。 |
| `form-hyper-inject` **(ext)** | `dense_routing_formed → hyper_inject_formed` | 融合门控流更新，并用广播替换重复的拼接。也接受 decomposed、IQ4/Q8 prepared、dense-linear formed 和 routed-bank fused 的 checkpoint。 |
| `form-dsa-attention` **(ext)** | `decomposed → dsa_attention_formed` | 融合 query 归一化与旋转位置编码。在单行路径上融合 decode attention 门控。Ascend c220 还会把私有 head 切片与类型转换融合进 BF16 和 FP16 cache 路径。 |
| `form-interleaved-projection` **(ext)** | `dense_routing_formed → interleaved_projection_formed` | 把互补的 head-interleaved 视图融合进它们的投影。 |
| `form-dense-linear` **(ext)** | `decomposed → dense_linear_formed` | 由兼容的投影原语构成 dense linear 操作。 |
| `fuse-routed-expert-banks` **(ext)** | `dense_routing_formed → routed_expert_banks_fused` | 在目标提供合法下降时，融合完整的 routed 投影组。 |
| `form-hc-pre` **(ext)** | `decomposed → hc_pre_formed` | 构成 hyper-connection 序言操作。符合条件的 Ascend c220 Q4_0 序言默认使用单独的投影与归一化。设置模块 metadata `hc_prologue_cofusion=True` 可在支持该路径的目标上选择共融合路径。 |
| `fuse-shared-expert-and-inject` **(ext)** | `routed_expert_banks_fused → shared_expert_and_inject_fused` | 在 SM90（IQ4_XS）与 Ascend c220（readonly Q4_0）上融合 shared-expert SwiGLU 和门控残差流更新。在 c220 上，流更新还会计算 down 投影。SM120 还会融合批量化的 shared-expert 流更新。也接受 `hc_pre_formed`。 |
| `hoist-call-invariants` | `dense_routing_formed → call_invariants_hoisted` | 先在 Ascend Triton 上打包兼容的兄弟投影，然后提升 call-invariant 表达式。 |

在 SM120 上，批量化的 RMSNorm 与 RoPE 可以使用 token-by-head 的 prefill grid。
decode attention 门控重写要求只有一行 query。批量化的 QSA
门控使用 prefix-top-k prefill 实现及其 cache 契约。

批量化的门控残差注入把共享的门控投影保持为一个
物化的 FP32 tensor。对于带私有分组投影的符号化 SM120 NVFP4 prefill，
down 投影发布 BF16 的 route 分片，残差 kernel 再把它们与原始 FP32 分数合并。静态校验
使用它的紧凑投影调度。

### 向量化与打包

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `propose-vectorization` | `call_invariants_hoisted → vectorization_candidates` | 提议 lane 几何。 |
| `apply-vectorization` | `vectorization_candidates → vectorized` | 提交选定的向量化。 |
| `propose-packing` | `vectorized → packing_candidates` | 提议打包的权重/激活布局。 |
| `apply-packing` | `packing_candidates → packed` | 提交打包。 |
| `propagate-function-boundary-layouts` | `packed → boundary_layout_propagated` | 跨函数边界传播布局。 |
| `post-function-boundary-pack-propagation` | `boundary_layout_propagated → boundary_layout_cleaned` | 打包之后清理边界。 |

当目标对执行域有兼容实现、且权重可以离线打包时，FP16 dense 投影使用 K-major 打包。
TIR 校验要求每个传输源及其共享 workspace 的元素 dtype 一致。

### 归一化统计与 attention 分解

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `thread-norm-stats` | `boundary_layout_cleaned → stats_threaded` | 把归一化统计穿透函数传递。 |
| `decompose-paged-attention` | `stats_threaded → attention_decomposed` | 分解 paged attention。 |
| `form-add-norm-stats` | `attention_decomposed → stats_combined` | 合并 add + norm 统计。 |

普通的 split-KV decode 使用固定的单 owner mesh，并把 softmax
概率与 value 累加保持在 FP32 中。带显式
多 owner mesh、persistent program kind 或在线 BF16 概率
profile 的 attention 使用标准的 partial/combine 分解。续跑一个被编辑过的 checkpoint 时，
该阶段会再次检查这些要求。

### 分布

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `remove-unused-functions` | `stats_combined → unused_functions_removed` | 丢弃不可达的函数。 |
| `pre-distribution-freeze` | `unused_functions_removed → distribution_constants_frozen` | 冻结分布所需的常量。 |
| `propose-distribution` | `distribution_constants_frozen → distribution_candidates` | 提议 SBP/placement 候选。 |
| `auto-distributed` | `distribution_candidates → distributed` | 提交一个分布方案。 |
| `post-distribution-thaw` | `distributed → distribution_constants_open` | 分布之后重新放开常量。 |
| `fold-materialized-packed-qkv-combine` | `distribution_constants_open → qkv_combine_folded` | 折叠打包的 QKV combine。 |
| `lower-packed-qkv-combine` | `qkv_combine_folded → qkv_combine_lowered` | 下降合并后的 QKV 路径。 |
| `sink-norm-stats-boxing` | `qkv_combine_lowered → norm_stats_boxing_sunk` | 下沉 norm-stat boxing。 |
| `propagate-post-auto-distributed-function-boundary-layouts` | `norm_stats_boxing_sunk → distributed_boundary_layout_propagated` | 分布之后传播布局。 |
| `finalize-norm-stats-bindings` | `distributed_boundary_layout_propagated → norm_bindings_finalized` | 定稿 norm-stat 绑定。 |
| `sink-finalized-norm-stats-boxing` | `norm_bindings_finalized → finalized_norm_stats_boxing_sunk` | 下沉定稿后的 boxing。 |
| `lower-add-norm-stats` | `finalized_norm_stats_boxing_sunk → add_norm_stats_lowered` | 下降 add + norm 统计。 |
| `lower-vectorization-contracts` | `add_norm_stats_lowered → vector_contracts_lowered` | 下降向量化契约。 |
| `fuse-attention-gate` | `vector_contracts_lowered → attention_gate_fused` | 融合 attention 门控。 |
| `fuse-norm-stats-apply` | `attention_gate_fused → fused_norm` | 融合 norm-stat 的应用。 |

### 常量与分布式算子融合

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `constant-cse` | `fused_norm → canonical_constants` | 为 SM120 Triton 下降符合条件的复制型 NVFP4 投影，然后对常量去重。 |
| `lift-constant-parameters` | `canonical_constants → constant_parameters_lifted` | 把可证明为常量的参数提升到调用方。 |
| `freeze-constants` | `constant_parameters_lifted → frozen_constants` | 冻结常量岛。 |
| `fuse-distributed-ops` | `frozen_constants → distributed_ops_fused` | 融合分布式算子，包括 paged-attention 的门控 combine。 |
| `lower-tuple-boxing` | `distributed_ops_fused → tuple_boxing_lowered` | 下降 tuple boxing。 |

SM120 的 RMSNorm/Q8 与融合的 GDN/Q8 kernel 接受较短的静态 batch。
生产级调优几何可以在受支持的形状范围内选择不同的 tile 大小。
这些融合消费 `math.q8_1_prepare` 的 BF16 输入形式。
FP32 的 `math.q6_k_q8_1_prepare` 写出不同的打包布局，并使用它自己的下降。

### TIR

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `propose-tir` | `tuple_boxing_lowered → selected_tir_variants` | 当目标暴露 Triton 实现时，融合符合条件的 router 投影与 top-k，然后提议 TIR 变体。 |
| `lower-tir` | `selected_tir_variants → selected_tir` | 把选定的计算图下降到 TIR。 |
| `canonicalize-packed-qkv-weights` | `selected_tir → canonicalized_tir` | 规范化打包的 QKV 权重，并为选定的 planar kernel 打包 readonly Q4_0 权重与 expert bank。Ascend 的 split-K 词表 GEMV 写出一个独立的转置 FP16 码平面，并保留原始的 FP16 scale。 |
| `plan-tir-alignments` | `canonicalized_tir → aligned_tir` | 规划 TIR 对齐。 |
| `lower-tensor-subspans` | `aligned_tir → tensor_subspans_lowered` | 下降 tensor 子区间。 |
| `propose-microkernels` | `tensor_subspans_lowered → microkernel_candidates` | 提议 microkernel。 |
| `select-microkernels` | `microkernel_candidates → selected_microkernels` | 选择 microkernel，并把 readonly Q4_0 权重（包括传给 outlined 函数的常量实参）重新打包进选定的行、矩阵或 tile 转置布局。 |
| `finalize-tir-package` | `selected_microkernels → packaged_tir` | 定稿 TIR 包。 |

### 内存与调度

| 阶段 | 状态 | 用途 |
| --- | --- | --- |
| `plan-function-memory` | `packaged_tir → memory_placed_tir` | 放置函数内存。 |
| `bufferize` | `memory_placed_tir → allocated_tir` | 分配 buffer 与偏移。 |
| `materialize-execution-functions` | `allocated_tir → scheduled_tir` | 物化执行函数。 |
| `plan-memory-synchronization` | `scheduled_tir → synchronized_tir` | 规划同步。 |
| `lower-transfer-pipeline-regions` | `synchronized_tir → bufferized_tir` | 下降传输流水线；此时模块已具备可执行条件。 |

## 最重要的边界

| 边界 | 为什么停在这里 |
| --- | --- |
| `propose-distribution` / `distribution_candidates` | 在分布方案被提交之前做选择。 |
| `propose-vectorization`, `propose-packing` | 选择 lane 几何或打包布局。 |
| `lift-constant-parameters` | 在普通 Python 常量表达式被冻结之前编辑它们。 |
| `propose-tir` / `selected_tir_variants` | 选择 TIR 实现及其 per-kernel 启动几何。 |
| `propose-microkernels` 和 `select-microkernels` | 选择 microkernel。 |
| `bufferize` | 改变分配策略（在此阶段之前续跑）。 |

## 阶段不是什么

- 它不是 pass。一个阶段可以在一个 `PassManager` 下包含多个功能性 pass。
- 它不是 checkpoint 格式。checkpoint 是产出的 Python IR；阶段是
  产出它的那个变换。
- 它在一次完整编译中不是可选的。`compile` 按顺序运行各组；`stage` 为了刻意编辑而
  乱序运行其中一步。

## 下一步

- [CLI 参考](cli.md) —— `stage`、`--stop-after` 和 `--decisions`。
- [流水线](../design/02-pipeline-and-selection.md) —— 阅读地图与各项保证。
- [编辑与续跑](../guides/edit-and-resume.md) —— 在实践中使用边界。

用 `compile --stop-after` 搭配 `--bucket ID` 可以只检查一个区间。产出的绑定
会保留区间边界以便续跑。点 bucket 会折叠为固定维度。