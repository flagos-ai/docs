# Shape、批处理与在线服务

**阅读目标与耗时。** 在 15 分钟内评审 FlagMega 如何将 AOT 静态编译与变长在线大模型推理统一起来——覆盖 Shape 分桶、统一 ABI v3 动态维度、Continuous Batching、Paged KV 与 Prefix Cache、混合注意力/循环状态管理以及多协议 HTTP 服务。

**前置条件。** 若需了解横向执行包 ABI 与运行时隔离契约，请配合阅读[ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)及[文本推理服务指南](../guides/serving.md)。

```{mermaid}
flowchart LR
  H["L6 · HTTP 服务 · OpenAI / Anthropic / Ollama"] --> M["ModelManager"]
  M --> E["ContinuousBatchEngine + Scheduler"]
  M --> G["GGML 会话 · arm-ggml / hexagon-ggml"]
  E --> B["PagedKVBlockManager + RecurrentStateSlotManager"]
  E --> X["RaggedExecutor · 固定地址暂存缓冲"]
  X --> R["L5 · MultiBucketCallGraphRuntime"]
  R --> K["L1–L4 · 静态 / 动态分桶 · Triton 或 C++ ABI"]
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Shape Bucket 与多桶运行时**](#shape-bucketing)（`--bucket`、`MultiBucketCallGraphRuntime`） | **高 · 零适配**（产出 `abi.package/v1` 即可自动复用） | 硬件无关（IR / ABI / 多桶运行时容器均与硬件无关，按桶调度已编译 artifact） | 所有桶必须共享同一份标准 `rdata` 镜像与常规 scratch 内存池（不允许 workspace 含 packet 查找表或持久清零池）；动态桶受 `MAX_CUDA_GRAPH_TOKENS` 上限约束；超出已编译区间的输入直接报错，无运行时动态重编译兜底。 | `tests/features/serving/test_shape_bucketing.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（C++ 多桶 prefill/decode） | ✓ | ✓（K3 多桶打包） | ✗（MCU 仅静态固定 shape） |
| [**运行时动态维度**](#dynamic-dimensions)（`native_runtime_dimensions` / 统一 `flagmega_launch` ABI v3 `flagmega_dim_t`） | **高 · 零适配**（统一 `flagmega_launch(args, dims, dim_count, ctx)` 与 `ftt::dim_t` 传参，完全架构无关） | 硬件无关（ABI `dim_bounds` + 统一 `ftt::dim_t` 入口与 `ftt::runtime::validate_launch`/`bind_dim`） | 严格限定在编译期声明的 `[min, max]` 区间内（每次发射做边界检查）；Triton 与 C++ 绑定固定图流时均通过 `CallGraphCapture` 按 `(stream, ptrs, runtime_dims)` 缓存设备图（零 Padding 单图 Persistent + 设备端 `runtime_dims` 槽位已列为 TODO）；kernel tile 几何仍为静态；ESP32-P4 裸机 runner 当前仍仅构建静态张量。 | `tests/features/serving/test_dynamic_dimensions.py` | ✓ | ✓ | ✓（Triton 动态维） | ✓ | ✓（Triton 动态维） | ✓（C++ ABI v3 + Hexagon `valid_rows`） | ✓（C++ ABI v3 `ftt::dim_t`） | ✓（C++ ABI v3 `ftt::dim_t`） | ✗（裸机 runner 仅编译期静态 shape） |
| [**Continuous Batching 与 Ragged 执行**](#continuous-batching)（`ContinuousBatchEngine`、`RaggedExecutor`、`ragged_paged_attention`） | **较高 · 仅少量参数/声明**（Triton 走共享便携 kernel）；**中 · 需微内核**（C++ 需实现 ragged attention） | 调度器与块管理器完全硬件无关；依赖 `ragged_paged_attention` 与 `ragged_kv_update` kernel | 同步单宿主机循环、decode 优先调度（`max_batched_tokens`/`max_num_seqs` 在编译期封顶）；不支持请求抢占与 CPU KV 换出（物理块不足时仅排队等待）；不支持 Prefill/Decode 分离部署、流水线并行或 token 回调内重入调度。 | `tests/features/serving/test_continuous_batching.py` | ✓（Triton ragged kernel） | ✓（便携 Triton ragged kernel） | ✓（便携 Triton ragged kernel） | ✓（便携 Triton + BI-V150 DSA 阶段） | ✓（便携 Triton ragged kernel） | ✗（尚无 Hexagon ragged attention/KV-update kernel） | ✓（`cpu_native` ragged paged attention） | ✗（尚无 K3 ragged attention kernel） | ✗（无 KV Cache 服务运行时） |
| [**Paged KV Cache 与 Prefix Cache 复用**](#paged-kv-prefix-cache)（`PagedKVBlockManager`、LRU 淘汰） | **高 · 零适配**（纯宿主机页表与 LRU 块管理） | 硬件无关（宿主机页表 + `paged_attention` 状态契约） | Prefix Cache 仅复用**已填满的不可变整页**（尾部未满页需重算）；总块数在启动时静态分配；不支持跨进程/跨节点前缀共享，也不支持换出到主存或 SSD。 | `tests/features/serving/test_paged_kv_prefix_cache.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（单请求 paged KV；无多请求 `ContinuousBatchEngine`） | ✓ | ✓（单请求 paged KV） | ✗（无 Paged KV Cache） |
| [**混合注意力与循环状态管理**](#hybrid-recurrent-state)（`PagedAttention` + `GDN` + `KDA` + `DSA Indexer` + `CompositeState`） | **较高 · 仅少量参数/声明**（Triton 有便携模板）；**中 · 需微内核**（极致性能或 C++ 后端） | 状态 schema 与宿主机生命周期管理硬件无关；依赖对应算子 kernel | 循环状态槽位（`RecurrentStateSlotManager`）上限编译期固定，且不支持像 KV 页那样跨请求共享前缀；高性能特化 kernel 主要集中在 NVIDIA/AMD/Ascend/Hexagon，其余后端走便携回退。 | `tests/features/serving/test_hybrid_recurrent_state.py` | ✓（Paged + GDN + KDA + DSA） | ✓（Paged + GDN；KDA/DSA 走便携 Triton） | ✓（Paged + GDN C220） | ✓（Paged + GDN + BI-V150 DSA） | ✓（便携 Triton kernel） | ✓（Paged + Hexagon GDN 卷积） | ✓（Paged + C++ GDN/KDA） | ✗（K3 尚无 GDN/KDA/DSA kernel） | ✗（仅支持小型前馈模型） |
| [**多协议 HTTP 推理服务**](#http-serving)（OpenAI / Anthropic / Ollama API、SSE 流式、`artifact export-serve`） | **高 · 零适配**（仅需在 `serving/registry/hardware/catalog.py` 登记） | 硬件无关（L6 服务层；需后端运行时或 `ggml` 会话接入） | 单机服务，无内置多机路由、鉴权限流或动态 LoRA 热插拔；Hexagon/ARM 的 `ggml` 会话走单请求模式，未接入 `ContinuousBatchEngine`。 | `tests/features/serving/test_http_serving.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（通过 `hexagon_backend` / `hexagon_ggml` 会话） | ✓（原生 C++ + `arm_ggml` 会话） | ✗（尚未接入 `serving/registry/hardware` 硬件目录） | ✗（裸机 MCU，无 HTTP 服务） |

## 职责归属与非目标

| 切片 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| Shape 分桶与动态维度（L1–L5） | 经验证的区间特化、仿射工作区规划、有界运行时维度传递 | 无界运行时 JIT 编译或动态 kernel tile 搜索 |
| 批处理、分页 KV 与混合状态（L2/L5/L6） | Decode 优先 ragged 调度、不可变前缀页复用、独占循环状态槽 | 跨节点集群调度、请求抢占/CPU 换出或跨机 KV 共享 |
| HTTP 服务与导出（L4/L6） | 多协议适配（OpenAI/Anthropic/Ollama）、生命周期管理与精简服务包 | 多机路由负载均衡、鉴权限流或动态 LoRA 热插拔 |

---

<a id="shape-bucketing"></a>
## 1. Shape 分桶与多桶运行时

### 背景与动机

大模型推理跨越截然不同的形状区间：单 token Decode 受显存带宽与发射开销主导，而多 token Prefill 与推测验证受计算吞吐主导且 token 数动态变化。仅编译单一静态形状会带来严重填充浪费，而无界运行时 JIT 又会破坏 AOT 自验证与确定性内存规划。Shape 分桶将符号维度划分为少量经验证的特化桶，并在各桶间共享只读权重与临时工作区。

### 实现架构

| 层级 | 核心模块与符号 | 职责 |
| --- | --- | --- |
| L1 Schema | `src/flagmega/ir/schemas/shape_bucket.py`（`ShapeBucketSpec`、`compute_segment_list`） | 校验旧版 `flagmega.shape-bucket/v1` 均匀分段与新版 `v2` 显式闭区间（`ranges`、`fix_var_map`、`execution_mode`、`role` 及 `geomean`/`upper`/`midpoint` 代价点策略）。 |
| L3 Pass | `src/flagmega/compiler/core/passes/core/shape_bucket.py`（`bind_shape_buckets`、`refine_shape_bucket`） | 将 `DimVar` 收缩为 `DimConst` 或更窄 `DimVar(low, high)`，折叠张量视图，在 `tokens == 1` 时恢复单 token 专家阶段，并写入 `shape_bucket_binding`（`flagmega.shape-bucket-refinement/v2`）。 |
| L4 ABI | `src/flagmega/artifacts/package/multi_bucket.py`（`bucket_abi_facts`、`workspace_layout`） | 校验 `abi.multi-bucket-package/v1`（`abi.multi_bucket`）、`external_shape_contract` 与 `verify_shared_staging_requests`；将定长池排在仿射池前以保持内存池基址不变。 |
| L5 运行时 | `src/flagmega/runtime/programs/multi_bucket_runtime.py`（`MultiBucketCallGraphRuntime`） | 跨子桶共享单一 `SharedReadonlyPool`（`rdata`）与对齐工作区；通过 `resolve_runtime_dims` 与 `select_bucket` / `bucket_index_for` 在 `RLock` 下路由执行，并支持向小 token 桶尾部借用 Prefill 工作区。 |

### 泛化性与当前限制

- **硬件无关与后端差异**：IR Schema、区间细化、多桶 ABI 校验与 `MultiBucketCallGraphRuntime` 完全硬件无关，任何产出 `abi.package/v1` 的后端均可直接复用；仅单桶 CUDA Graph 流与内存池捕获绑定 CUDA。
- **当前限制**：所有桶必须共享同一份标准 `rdata` 镜像与常规设备工作区（不允许含 `global_lut` 查找表或 `PERSISTENT_ZEROED` 持久清零池）；动态 `cuda_graph` 桶仅允许单一 `tokens` 轴且上限为 `MAX_CUDA_GRAPH_TOKENS = 64`；越界维度直接抛出 `RuntimeContractError`，无运行时 JIT 兜底。

<a id="dynamic-dimensions"></a>
## 2. 运行时动态维度

### 背景与动机

纯静态分桶迫使调用方将不规则批次填充至更大分桶上限，或导致编译桶数量膨胀。有界运行时动态维度使单个已编译桶能直接执行 `[min, max]` 区间内的任意精确尺寸，在不浪费无效计算的前提下保持内存池基址与静态规划确定。

### 实现架构

| 阶段 | 核心模块与符号 | 实现机制 |
| --- | --- | --- |
| 符号维度 IR | `src/flagmega/ir/types/dim_expr.py`（`DimVar`、`DimConst`、`DimExpr`） | 建模有界符号轴，通过带缓存的 SymPy 化简引擎完成 `dim_expr`、`evaluate_dim`、`substitute_dim` 与 `dim_variable_bounds`。 |
| 仿射工作区分配 | `src/flagmega/compiler/core/passes/tir/bufferize/allocators/affine.py`（`allocate_affine_pool`） | 采用二维支配放置 `[o_i + k_i*T, (o_i+c_i) + (k_i+a_i)*T)` 联合排布固定与动态生命周期缓冲，证明对 `[low, high]` 内所有 `T` 均互不重叠。 |
| 执行包 ABI | `src/flagmega/abi/package/runtime_binding.py`（`describe_function_runtime_binding`） | 导出 `runtime_dim_symbols`、`dim_bounds` 与 `external_dim_bindings`，将各符号映射为物理标量形参 `dim_<symbol>`。 |
| 后端发射 | `src/flagmega/abi/native/include/flagmega/runtime.h`、`src/flagmega/compiler/core/codegen/cpp/renderer.py`、`src/flagmega/runtime/backends/cpp/library.py` | C++ 全平台（GPU / CPU / Hexagon / K3 / MCU）与静/动态 shape 共享统一 ABI v3 入口 `flagmega_launch(void **arguments, const flagmega_dim_t *dims, uint32_t dim_count, const FlagmegaLaunchContext *ctx)` 与 `flagmega_dim_count()`，内部形参统一使用 64 位 `ftt::dim_t`；Triton 将动态维标量追加至动态发射描述符。 |
| 运行时校验 | `src/flagmega/runtime/core/shape_unification.py`（`resolve_runtime_dims`） | 在外部输入张量上统一直接 `DimVar` 轴，校验 `dim_bounds`、`<= 2^31 - 1` 与跨步，并由 `evaluate_external_shape` 推导输出形状。 |

### 泛化性与当前限制

- **硬件无关与后端差异**：`DimVar`、仿射内存池规划、`dim_bounds`、`resolve_runtime_dims` 以及 C++ ABI v3 的 `flagmega_dim_t` / `ftt::runtime::validate_launch` / `bind_dim` 全部硬件无关，新增后端零适配继承；各平台仅负责调度执行。
- **当前限制**：维度严格限定于编译期声明的 `[min, max]`（每次发射均校验）；Triton 与 C++/FTT 现已共用 `CallGraphCapture` 托管步进图捕获（在绑定固定图流时支持按 `(stream, 张量地址, runtime_dims)` 缓存动态维设备图，非托管原始图捕获仍拒绝动态维）；Kernel tile 几何仍为静态，尾部通过掩码处理。**TODO（规划项）**：通过 Persistent Kernel（`program_kind = "persistent"`）配合设备端固定地址 `runtime_dims` 标量槽位实现「零 padding 单图覆盖完整动态区间」。

<a id="continuous-batching"></a>
## 3. Continuous Batching 与 Ragged 执行

### 背景与动机

静态批处理会让快序列被动等待慢序列，且把不等长提示词填充为矩形 `[B, S]` 张量会白白消耗算力与带宽。Continuous Batching 在每一步将活跃 Decode token 与分块 Prefill token 紧凑拼接为单一一维流 `[T]` 执行。

### 实现架构

| 组件 | 核心模块与符号 | 单步数据流职责 |
| --- | --- | --- |
| 调度器 | `src/flagmega/serving/engine/scheduler.py`（`ContinuousBatchScheduler`、`BatchStepPlan`） | Decode 优先与分块 Prefill 调度；独立约束 `max_batched_tokens`、`max_num_seqs`、`max_blocks_per_seq` 与 `max_logits_rows`；准入（`_admit`）按最坏情况预留 KV 页避免死锁，并打包扁平元数据（`query_start_loc`、`seq_lens`、`slot_mapping`、`block_table`、`state_slots`）。 |
| 执行器 | `src/flagmega/serving/engine/ragged.py`（`RaggedExecutor`） | 校验 ragged `RefType` 入口契约（`input_ids`、`positions`、`logits_indices` 及状态）；预分配固定地址设备缓冲与 CUDA 锁页暂存缓冲（`_staging` + `_staging_event`）以保持图重放地址稳定；清零新准入循环状态槽并向 `MultiBucketCallGraphRuntime` 或单桶 ragged 运行时提交紧凑切片。 |
| 宿主机引擎 | `src/flagmega/serving/engine/continuous.py`（`ContinuousBatchEngine`） | 驱动同步宿主机主循环（`step`、`generate_batch`、`run_until_complete`），对选定 logit 行采样（贪心快路径或 `sample_logits`），统计 TTFT/ITL/Prefill 指标并触发 token 回调。 |
| 算子核 | `src/flagmega/compiler/ops/attention/codegen/triton/bindings/ragged.py`（`ragged_paged_attention_call`、`ragged_kv_update_call`） | 在一维 token 流上完成 ragged KV 写入与分页注意力计算（支持在线 softmax、`int8_g64` 量化 KV 与稀疏 DSA 索引）；CPU C++ 后端提供 `cpu_native` ragged paged attention。 |

### 泛化性与当前限制

- **硬件无关与后端差异**：`ContinuousBatchScheduler`、`RaggedExecutor` 与 `ContinuousBatchEngine` 完全硬件无关；Triton 后端复用便携 ragged kernel，C++ 后端需实现平台 ragged 注意力算子。
- **当前限制**：同步单宿主机循环、Decode 优先调度且批上限在编译期固定；不支持请求抢占或 CPU KV 换出，不支持 Prefill/Decode 分离部署、流水线并行或回调内重入调度；Hexagon 与 SpacemiT K3 尚无 ragged attention / KV 更新 kernel。

<a id="paged-kv-prefix-cache"></a>
## 4. Paged KV Cache 与 Prefix Cache 复用

### 背景与动机

按最大上下文连续预分配 KV Cache 会造成严重显存碎片，并在多轮对话或共享系统提示词下重复计算相同前缀。分页 KV 管理将缓存切分为定长物理块，使并发与串行请求能零拷贝共享已填满的不可变前缀页。

### 实现架构

- **宿主机页与前缀管理器（`src/flagmega/serving/engine/block_manager.py`）**：`PagedKVBlockManager` 通过五组数据结构管理 `num_blocks` 个 `block_size` 大小的物理页：空闲栈（`_free`）、每请求页表（`_tables`）、引用计数（`_references`）、内容寻址前缀表（`_cache`：`(parent_sha256, token_block) -> (page, hash)`）以及零引用缓存页的 `OrderedDict` LRU 队列（`_idle`）。
- **生命周期与淘汰流程**：
  1. **准入命中（`reuse_prefix`）**：逐页匹配并固定已满前缀页，至少保留最后一个未缓存 token 以产出提示词 logits；命中页从 `_idle` 移出并递增 `_references`。
  2. **按需分配（`allocate_pages`）**：优先从 `_free` 弹出空闲页，仅当 `_free` 耗尽时按 LRU 从 `_idle` 淘汰最久未用页。
  3. **发布（`cache_prefix`）与释放（`free_pages`）**：前向步填满新整页后以链式 SHA-256 哈希发布；请求释放时引用计数归零的已缓存页转入 `_idle`，未缓存页归还 `_free`。
- **物理状态 ABI（`src/flagmega/abi/states/paged_attention.py`、`src/flagmega/ir/schemas/states/paged_attention.py`）**：`PagedAttentionState` 与 `PagedAttentionStateConfig` 在打包物理 KV 池上同时支持旧版单序列与 ragged 多序列契约（支持 `bfloat16`、`float16`、`kv_quant="int8_g64"` 的 `uint8` 及可选 `pooled_ratio`）。

### 泛化性与当前限制

- **硬件无关与后端差异**：页表分配、引用计数、SHA-256 前缀匹配与 LRU 淘汰全部位于宿主机侧且完全硬件无关，仅耦合 `paged_attention` 状态契约。
- **当前限制**：Prefix Cache 仅复用已填满的不可变整页（尾部未满页需重算）；总块数启动时静态分配；不支持跨进程/跨节点共享或主存/SSD 溢出换出；启用 `RecurrentStateSlotManager` 时自动旁路前缀复用。

<a id="hybrid-recurrent-state"></a>
## 5. 混合注意力与循环状态管理

### 背景与动机

混合架构在分页注意力层之间交错线性/循环层（Gated DeltaNet、KDA）与稀疏注意力索引器（DSA）。循环层为每条活跃序列维护定长卷积历史与隐状态张量，需要在多请求并发下严格隔离并在编译器与运行时间保持统一的类型化 ABI。

### 实现架构

| 状态对象 | 源码模块 | 物理契约与运行时职责 |
| --- | --- | --- |
| `GatedDeltaNetState` | `src/flagmega/abi/states/gdn.py`（经由 `runtime/states/` 导出） | 带显式向量 lane 的打包 `convolution`（`BF16`/`FP16`/`FP32`）与 `recurrent`（`FP32`）池；配合 `GatedDeltaNetUpdates` 支持事务化推测验证提交与回滚。 |
| `KdaState` | `src/flagmega/abi/states/kda.py`（经由 `runtime/states/` 导出） | 按非连续 `layer_ids` 索引的堆叠 `convolution` 与 `recurrent` 池（适配交错 KDA/MLA），支持分布式 `logical_types` 与 `chip_index`。 |
| `DsaIndexerState` | `src/flagmega/abi/states/dsa_indexer.py`（经由 `runtime/states/` 导出） | 打包 `BF16` 稀疏索引缓存（宽 `2*index_head_dim+1`），同时支持旧版连续与分页（`indexer_cache_pool` + `block_table`/`slot_mapping`）布局。 |
| `CompositeModelState` | `src/flagmega/runtime/states/composite.py` | 将 `kda`、`paged`、`next_kda` 与可选 `dsa` 组合为统一的持久化复合解码状态容器。 |
| `RecurrentStateSlotManager` | `src/flagmega/serving/engine/block_manager.py` | 为每条活跃请求分配 `[0, max_state_slots)` 内的独占物理槽；`RaggedExecutor` 将 `state_slots` 与 `query_start_loc` 绑定至 GDN/KDA 状态，并在首次准入时清零 `convolution[:, slot]` 与 `recurrent[:, slot]`（`new_state_slots`）。 |

### 泛化性与当前限制

- **硬件无关与后端差异**：状态 Schema、槽位管理与宿主机生命周期硬件无关；Triton 后端复用便携模板，高性能特化算子覆盖 NVIDIA、AMD、Ascend、Iluvatar、Hexagon 与 CPU。
- **当前限制**：`max_state_slots` 在编译期固定；循环状态槽无法像不可变 KV 页那样跨请求共享前缀（故启用 `state_slots` 时 `ContinuousBatchScheduler` 自动关闭 KV 前缀缓存）；SpacemiT K3 与 Espressif 尚无 GDN/KDA/DSA kernel。

<a id="http-serving"></a>
## 6. 多协议 HTTP 服务与精简导出

### 背景与动机

上层应用与本地工具普遍采用 OpenAI、Anthropic 或 Ollama 协议，而生产与端侧部署需要剥离编译器 IR 与构建工具链、同时保留完整完整性校验的精简服务产物。

### 实现架构

| 模块面 | 源码位置 | 路由与契约 |
| --- | --- | --- |
| Ollama 协议 | `src/flagmega/serving/transport/server.py`、`serving/transport/routes_ollama.py` | `OllamaServer`（`ThreadingHTTPServer`）提供 `/api/generate`、`/api/chat`、`/api/pull`、`/api/show`、`/api/tags`、`/api/ps`、`/api/delete`、`/api/hardware`、`/api/version` 与 NDJSON 流式响应。 |
| OpenAI 协议 | `src/flagmega/serving/transport/routes_openai.py` | 提供 `/v1/models`、`/v1/chat/completions`、`/v1/completions` 与 SSE 流（支持 `reasoning_content`、`tool_calls`）。 |
| Anthropic 协议 | `src/flagmega/serving/transport/routes_anthropic.py`、`anthropic_stream.py` | 提供 `/v1/messages` 与 `/v1/messages/count_tokens`，按 Anthropic SSE 事件格式输出。 |
| 模型生命周期 | `src/flagmega/serving/lifecycle/manager.py`（`ModelManager`） | 协调 `ModelStore`、Tokenizer 加载、`keep_alive` 超时卸载、推理互斥（`_infer_lock`）与后端派发（`ArtifactBackend`、`ArmGgmlSession`、`HexagonGgmlServerSession`）。 |
| 精简导出 | `src/flagmega/serving/registry/serve_export.py`（`export_serve_artifact`） | 导出最小 `ServeArtifact`，预解析 kernel 启动选项、`external_writes`、`zeroed_views`、可选 `bank_graph_split_plan`、额外 C++ `--prefill-artifact` 程序或 DFlash2 资产。 |
| 端侧 GGML | `src/flagmega/serving/providers/arm_ggml/`、`src/flagmega/serving/providers/hexagon/` | `arm_ggml`（`flagmega.arm-ggml/v1`，`armv9-cix-p1` / `cpu-aarch64`）校验 SHA-256 锚定的 `arm-ggml.json` 与 9 个必选文件（`rows=[1, 512, 128, 32, 8]`），在 `0700` 临时目录渲染 `share.map` / `ggml-cpu.manifest` 并拉起受管 `llama-server`（`ArmGgmlSession`）；`hexagon_ggml`（`flagmega.hexagon-ggml-serve/v1`）打包与校验解压后的 Hexagon `release.json` 运行时包（分片 manifest、DSP `libhexagon_buffer_runner_skel.so`、宿主机 DLL、`derived.bin`/`init.bin`）供 `HexagonGgmlServerSession` 加载。 |

### 泛化性与当前限制

- **硬件无关与后端差异**：L6 HTTP 路由、流式编码器与 `ModelManager` 硬件无关（新目标在 `serving/registry/hardware/catalog.py` 登记即可）；`arm_ggml` 与 `hexagon_ggml` 隔离了特定平台的 GGML 校验及子进程/DSP 会话逻辑。
- **当前限制**：单机服务，不含内置多机路由、鉴权限流或动态 LoRA 热插拔；`arm_ggml` 与 `hexagon_ggml` 会话走单请求（`-np 1`）路径，未接入 `ContinuousBatchEngine`；SpacemiT K3 尚未接入 HTTP 硬件目录。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/serving/ -q
flagmega artifact verify "$ARTIFACT" --json
flagmega artifact export-serve "$ARTIFACT" --output "$SERVE_BUNDLE"
```

- [系统底座：ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)
- [工作流指南：文本推理服务](../guides/serving.md) · [Artifact 格式参考](../reference/artifact-format.md) · [CLI 命令参考](../reference/cli.md)
- [代码图谱：ABI](../atlas/subsystems/abi.md) · [Runtime](../atlas/subsystems/runtime.md) · [Tooling](../atlas/subsystems/tooling.md)
