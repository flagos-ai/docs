# 推测解码与采样

**阅读目标与耗时。** 在 10 分钟内评审 FlagMega 的端到端采样与推测解码垂直切片——涵盖设备/宿主机可配置采样、MTP 多 Token 推测循环、硬件无关的 DFlash2 编译式草稿器，以及多状态事务式推测校验与回滚。

**前置条件。** 混合 KV/GDN/PLE 状态契约见[Shape、批处理与在线服务](serving-and-batching.md#hybrid-recurrent-state)，执行包边界见[ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)。

```{mermaid}
flowchart LR
  S1["L4/L6 · 可配置采样\n设备侧贪婪 / 宿主机 Top-k,p"]
  D1["L4 · DFlash2Importer\ncommit + draft 标准 IR 产物"] --> D2["L6 · CompiledDFlash2DrafterRuntime\nVocabShortlist + DeviceHal"]
  M1["L6 · MTP 推测循环\n1 <= k <= 5 贪婪前缀接受"] --> V["L5 · VerifyTransaction\n多状态原子提交 / 回滚"]
  D2 --> V
  V --> G["L5 · DeviceHal 图重放\n或 Eager 自动回退"]
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**可配置采样**](#sampling)（`greedy`、temperature、top-k、top-p） | **高 · 零适配**（宿主机采样器 + 便携 `greedy_sample` kernel） | 宿主机采样器硬件无关（`serving/core/sampling.py`）+ 设备侧 `greedy_sample` kernel | 非贪婪采样需将 logits 回传宿主机后执行（存在 D2H 拷贝开销）；无设备侧束搜索（beam search）、结构化 JSON/语法约束解码或重复惩罚 kernel。 | `tests/features/speculative/test_sampling.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗（无 LLM 采样服务） |
| [**MTP 多 Token 预测推测解码**](#mtp-speculative)（`serving/speculative/step.py`） | **较高 · 仅少量参数/声明**（宿主机循环通用；多 token verify bucket 编译即可用） | 宿主机推测循环硬件无关；依赖多 token verify bucket 与对应 artifact | 草稿长度严格限定 `1 <= k <= 5`；**仅支持贪婪前缀接受**（不支持随机/拒绝采样推测解码）；仅限 batch-one 流程（未接入多请求 `ContinuousBatchEngine`）；要求目标后端实现完整事务式验证与状态回滚。 | `tests/features/speculative/test_mtp_speculative.py` | ✓（已在 `sm120` Qwen3.8 27B 实测） | ✓（便携推测运行时 + Triton verify kernel 支持） | ✓（verify bucket 编译通过即可运行） | ✓（verify bucket 编译通过即可运行） | ✓（verify bucket 编译通过即可运行） | ✓（Hexagon `gdn_spec_verify` 与推测校验路径） | ✓（verify bucket 编译通过即可运行） | ✗（K3 未接入推测运行时） | ✗（不适用） |
| [**DFlash2 推测草稿器**](#dflash2-drafter)（`compiler/models/dflash2/`、`compiled_drafter.py`、`vocab_map.py`、`dflash2_speculative.py`） | **较高 · 仅少量参数/声明**（全链路模型/硬件无关；SM120 高速微内核由编译器调度器自动选择） | `DFlash2Importer` 将 `commit` 与 `draft` 图（`nn.dynamic_conv`、前缀 `sdpa`、可选 `q8_0` 线性层）编译为标准 Triton artifact；`CompiledDFlash2DrafterRuntime`、`VocabShortlist` 与 `candidate_selector_walk_torch` 全程走 `DeviceHal` 与 artifact 元数据 | 仅支持 batch-one 推测会话；要求目标模型 artifact 具备 speculative verification bucket 与 tap 元数据。 | `tests/features/speculative/test_dflash2_compiled_pipeline.py`, `tests/features/speculative/test_dflash2_drafter.py` | ✓（`sm120` 自动选中 `dynamic_conv/sm120_fast` + `sdpa/sm120_flash` + `sm120_q8_mma`；`sm89`/`sm90` 走便携 Triton） | ✓（已验证将 `commit` 与 `draft` 编译为 `amd-gfx1201` Triton artifact） | ✓（标准 High-Level IR 算子，可走便携 Triton 编译） | ✓（标准 High-Level IR 算子，可走便携 Triton 编译） | ✓（标准 High-Level IR 算子，可走便携 Triton 编译） | ✗（未接入 Hexagon DFlash2 运行时） | ✓（可通过 `CompiledDFlash2DrafterRuntime` 在 CPU 端运行） | ✗（无 K3 DFlash2 草稿器） | ✗（不适用） |
| [**事务式推测校验与状态回滚**](#transactional-verify)（`verify_transaction.py`） | **较高 · 仅少量参数/声明**（Eager 回滚零适配；图重放经 `DeviceHal` 统一抽象） | 状态回滚契约、流/事件排序与图捕获重放（`graph_cls`/`graph_ctx`/`instantiate_graph`）全部收敛到 `DeviceHal` | 所有有状态层（KV + GDN/卷积）均须显式保留提交点（仅截断 KV 会被拒绝）；当 `DeviceHal` 提供 `graph_cls`/`graph_ctx` 时启用图重放，否则自动退回 eager 执行。 | `tests/features/speculative/test_transactional_verify.py` | ✓（事务校验 + HAL 图捕获快速路径） | ✓（支持 HAL 流/事件/图接口；禁图时退回 Eager） | ✓（经 `DeviceHal` 走 Eager 回退） | ✓（经 `DeviceHal` 走 Eager 回退） | ✓（经 `DeviceHal` 走 Eager 回退） | ✓（Hexagon shadow-state 校验） | ✓（经 `DeviceHal` 走 Eager 回退） | ✗（K3 未接入推测校验） | ✗（不适用） |

---

<a id="sampling"></a>
## 1. 可配置采样

**背景与动机。** 贪婪解码留在设备侧可省去全词表 logits 回传开销，在线服务则同时需要可复现的
temperature、top-k 与 top-p 采样。

**实现架构。**
- **设备侧贪婪路径：** `nn.greedy_sample` 经 `GreedySampleCandidateProvider` 降级为
  `distributed_argmax`（及 `sm120` `two_pass`）设备 kernel，仅回传单个 token ID。
- **宿主机采样路径：** `src/flagmega/serving/core/sampling.py` 提供 `SamplingConfig(temperature,
  top_k, top_p, seed)` 与 `sample_logits(logits, config, generator=...)`，`temperature == 0`
  走 `argmax`，否则执行温度缩放、top-k 截断、`top_p` 核采样掩码与独立随机种子 `torch.multinomial`，
  覆盖 `ContinuousBatchEngine`、`hexagon_backend` 与 `backend_requests`。

**泛化性与限制。** 评为 **高 · 零适配**。非贪婪模式有 logits D2H 开销；尚无设备侧束搜索、语法约束或重复惩罚 kernel。

<a id="mtp-speculative"></a>
## 2. MTP 多 Token 预测推测解码

**背景与动机。** Batch-one 解码受访存带宽制约；单次前向并行校验 `k + 1` 行可将权重读取成本摊薄
到多个被接受的草稿 token。

**实现架构。**
- **核心模块：** `src/flagmega/serving/speculative/step.py`（`SpeculativeStep`、
  `longest_greedy_prefix`、`speculative_step`）。
- **事务协议：** 严格校验 `1 <= k <= 5` 与 `target.supports_batched_prefix_commit`（拒绝
  decode-1 模拟）。每轮调用 `draft.propose(pending_token, k)` 与单次批量
  `target.verify_many((pending_token, *candidates))` 获取 `k + 1` 个贪婪输出，按
  `longest_greedy_prefix` 接受前缀加 1 个修正/奖励 token，并顺序提交：`proposal.prepare_commit`
  → `verification.commit_rows(accepted + 1)` → `proposal.commit()`，`finally` 中保证关闭。

**泛化性与限制。** 评为 **较高 · 仅少量参数/声明**。只要编译出多 token verify bucket 即可跨后端复用，但限定 `1 <= k <= 5`、仅支持贪婪前缀接受，且仅限 batch-one（未接入 `ContinuousBatchEngine`）。

<a id="dflash2-drafter"></a>
## 3. DFlash2 推测草稿器

**背景与动机。** 基于目标隐藏层抽头的轻量块草稿模型能在极低草稿延迟下获得远高于简单预测头的
多 token 接受率。

**实现架构。**
- **编译器与 Artifact 主路径（模型/硬件无关）：**
  - **导入器：** `src/flagmega/compiler/models/dflash2/`（`DFlash2Config`、`DFlash2Importer`、
    `blocks.py`、`quantize.py`）将任意 `DFlash2DraftModel` checkpoint（BF16 或 group-32
    `q8_0` 量化）解析为两个标准 High-Level IR 模块（`commit` 与 `draft`），完全使用 FlagMega
    标准算子（`nn.rms_norm`、`math.matmul`、`nn.dynamic_conv`、`nn.rotary_embedding`、
    支持动态 `prefix_tokens` 的 `nn.scaled_dot_product_attention`、`math.silu`、`tensors.*`）。
  - **目标自适应微内核调度：** 在 `nvidia-sm120` 上由编译器调度器自动选择
    `dynamic_conv/sm120_fast`、`sdpa/sm120_flash`（小块前缀注意力）与
    `quantized_matmul/sm120_q8_mma`；在其余目标（`nvidia-sm90`、`amd-gfx1201` 等）上自动选择
    便携 Triton kernel（`dynamic_conv/portable`、`sdpa/portable`、`quantized_matmul/portable`）。
  - **Serving 与打包：** `src/flagmega/serving/speculative/`（`drafter_protocol.py`、`vocab_map.py`、
    `compiled_drafter.py`、`dflash2_speculative.py`）提供参数化 `VocabShortlist`、设备无关
    `candidate_selector_walk_torch` 与基于 `DeviceHal` 同步的 `CompiledDFlash2DrafterRuntime`；
    `src/flagmega/artifacts/speculative/dflash2.py` 支持为任意 Triton 目标打包 `commit/` + `draft/`
    编译产物。

**泛化性与限制。** 评为 **较高 · 仅少量参数/声明**。DFlash2 全链路已完全纳入标准编译器与 artifact 体系，零模型与硬件硬编码；当前仅支持 batch-one 推测会话。

<a id="transactional-verify"></a>
## 4. 事务式推测校验与状态回滚

**背景与动机。** 混合注意力 + GDN/卷积 + PLE 模型每步都会改写循环状态；若拒绝草稿时仅截断
KV `seq_lens`，循环与卷积状态将被破坏。

**实现架构。**
- **核心模块：** `src/flagmega/runtime/host_staged/verify_transaction.py`（`VerifyTransaction`）与
  `src/flagmega/runtime/host_staged/verify.py`（`HostStagedVerify`）。
- **多状态原子提交：** 为每个宽度复用地址稳定缓冲（`outputs`、`logits`、`packed_q8_staging`、
  `seeds`、`next_tokens_8`）、`taps_ready`/`committed` 事件与 `commit_stream`。`verify_into`
  写入逐行轨迹而不改写活跃指针；`commit_verify(n_keep, ...)` 在 `commit_stream` 上发射
  `verify_commit_fused_960cta`，原子推进 Paged KV、DSA 索引缓存、PLE 历史与 GDN 循环/卷积状态
  （支持可选 `lazy_gdn` 刷回）。`_require_committed` 阻止存在未提交前缀时继续推进。
- **图快速路径与回退：** `VerifyTransaction` 将事件、流、图捕获（`graph_cls`/`graph_ctx`）与
  图实例化（`instantiate_graph`）全部收敛到 `DeviceHal`。提供图捕获的后端（如 NVIDIA 经
  `cuda_async_submit().instantiate(graph)`，且未设 `FLAGMEGA_DISABLE_CUDA_GRAPH=1`）按流、
  模式与张量 `(data_ptr, shape, dtype, stride)` 守卫重放；其余后端自动回退到 eager `launch()`。

**泛化性与限制。** 评为 **较高 · 仅少量参数/声明**。事务提交契约、HAL 流/事件抽象与 eager 路径可跨后端复用（含 Hexagon shadow-state 校验），任何实现 `graph_cls`/`graph_ctx`/`instantiate_graph` 的 `DeviceHal` 均可自动启用图重放。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/speculative/ -q
flagmega query deps serving.speculative --json
```

- [Feature 评审：Shape、批处理与在线服务](serving-and-batching.md#hybrid-recurrent-state)
- [Feature 评审：内存管理与权重卸载](memory-and-offloading.md#host-staged-tables)
- [已发布实测证据：RTX 5060 Ti 上的 Qwen3.8 27B IQ4_XS MTP](../models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)
