# 发布说明

本节包含 Megatron-LM-FL 的发布信息。

## v0.4.0

Megatron-LM-FL v0.4.0 继续与上游 Megatron-LM v0.18.2 对齐。

- **新增特性**

  - 新增壁仞（Biren）SUPA 平台后端。
  - 与上游同步 DeepSeek-V4：DSA CP/THD 支持与 core cuDNN 后端、带专家并行重叠的 mHC、packed THD 上下文并行，以及融合内核中的 SBHD CSA 与 DSv4 混合注意力。
  - 融合门控归一化（`rmsnorm` + `silu`）。
  - 通过 TE-FL 2.17 backport 支持 TransformerEngine 融合 cross-entropy。
  - 全量 wheel 打包，平台构建可交付完整包集合。
  - 可选启用的确定性 FLA 开关。

- **变更特性**

  - 格式与 `core_v0.18.2` 对齐，平台适配细节同步收敛。
  - MetaX 构建上 `jit_fuser` 改为 no-op，避免显存泄漏。
  - 监督式 token 投影与 packed transformer 训练的优化。

- **发布状态（发布清单）**

  - GA 清单钉住 `v0.4.0`；FlagScale `v2.2.0` 提供本次发布的训练 recipe：Qwen3.5-27B、Qwen3.5-35B-A3B 与 DeepSeek-V4-Flash 冒烟配置。燧原 Flash 吞吐 recipe 使用八层。
  - 12 月 28 日 Megatron-LM-FL 与 TransformerEngine-FL 的统计为 60/60 组件检查完成，含张量并行训练、权重转换与断点续训。
  - 该 tag 包含 DSA 与 CSA attention。

- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0144, FEP-0145。
- **已知问题**

  - 九项全模型训练与断点续训结果仍缺少完整的模型/平台对应关系，含 recipe、吞吐、单步耗时与峰值显存（community #240）。
  - 共置训练的梯度交换、断点续训、吞吐与峰值显存尚无发布修订版结果；视觉/语言独立放置排入下一版本。
## v0.3.0

Megatron-LM-FL v0.3.0 已同步上游 Megatron-LM v0.18.2，要求 Python >= 3.12。

- **新增特性**

  - 升级到上游 Megatron-LM v0.18.2。
  - 面向 CUDA 类加速器构建的 `flag_gems` paged attention 回退路径，分页注意力分支按设备能力而非设备名选择。
  - 通过平台抽象层支持非 CUDA 加速器运行时。
  - 在 `0.3.0` 候选版本线恢复全量 wheel 打包。

- **变更特性**

  - 平台与设备探测改为优先使用原生加速器，不再走 CUDA 专用路径。
  - 专家数据并行使用进程组 world size。
  - 流水线 P2P 通信器的 stage 属性不再重复。
  - 修正插件平台名与设备名；重跑状态机使用平台设备。
  - MetaX 构建上 `jit_fuser` 保持 no-op，避免显存泄漏。
  - RL 路径：恢复 `NullTokenizer` 的 BOS 与本地实现的 `packed_seq` 保护。

## v0.2.3

- **新增特性**

  - 支持曦望（Sunrise）PT-PU 平台。
  - 新增寒武纪（Cambricon）MLU 平台注册。
  - 昇腾 NPU：推理与 RL 场景的分页注意力与平台收敛。
  - 四类构建场景全量 wheel 打包，并提供顶层入口模块。
  - 以已验证版本声明训练与 RL 运行时依赖；将 `psutil` 声明为运行时依赖。

- **变更特性**

  - 分页注意力分支按设备能力选择而非设备名，非 FlashAttention 平台显式选择加入。
  - RL 面向非 NVIDIA 平台加固；仅在开启 RL CUDA Graph 时构建单序列 `packed_seq_params`；在 local-attention（非 TE）后端启用 RL。
  - 面向非 CUDA 后端，将裸 `torch.cuda` 调用平台化。
  - `jit_fuser` 改为惰性装饰器，使 `--disable-jit-fuser` 生效。
  - TXDA 上报真实的 graph-capture 状态，使优化器可正常 step。
  - 启动时间戳同步改用 float32（ECCL 拒绝 fp64/int64 的 `all_reduce`）。
  - `persist_layer_norm` 在不受支持时优雅降级。

## v0.2.2

- **新增特性**

  - 支持分块 cross-entropy 以降低显存占用。
  - CI 中增量构建并集成 TransformerEngine-FL 运行时。

- **变更特性**

  - 增加燧原（Enflame）单元测试 CI；TE-FL prepare checkout 步骤加入重试；刷新平台测试镜像与 runner 标签。

## v0.2.1

- **新增特性**

  - 支持 `GLM5` / `GLM5.1` / `GLM5.2` 系列的 DSA 结构。
  - 面向 SM90 的融合 DSA 内核。
  - 支持昆仑芯（KunLunXin）平台，并将其余 XME 核心补丁迁入昆仑芯与 Megatron-LM-FL override。
  - 新增燧原（Enflame）后端。
  - MegatronAdaptor 模块的昇腾原生集成。
  - 天垓（Tsingmicro）TXDA 平台升级至 Megatron v0.17.0。
  - 支持 Engram 序列并行，以及 MoE 1F1B 重叠与 MHC 的兼容。
  - Triton MHC 融合内核。

- **变更特性**

  - Override 机制升级。
  - 修复：Megatron-FSDP cherry-pick、Engram `sequence_parallel` 标志、相对上游 Megatron-LM 的 MoE 激活与 MHC 精度、`dualpipev` 与 DSv4、共享存储路径、设备类型探测、未定义的 `tp_cp_size`。

## v0.2.0

- **新增特性**

  - DeepSeek V4 模型支持 — 完整的 DeepSeek V4 架构训练支持，包括 CSA/HCA 注意力变体、用于 MoE token 路由的 Hash Router、多头超连接（mHC）、Engram 辅助记忆模块和多 Token 预测（MTP）增强。新增融合内核：`fused_mhc_kernels`、扩展的 `fused_mla_yarn_rope_apply`。

  - TXDA 平台后端 — 通过 `platform_txda.py` 新增清微芯片支持，包括针对 TXDA 硬件的优化器和流水线调度适配。

  - NPU 平台后端 — 通过 `platform_npu.py` 新增 Ascend NPU 支持，遵循现有的 CUDA/MUSA 平台模式。

  - 多供应商插件调度 — 扩展了 `@override` 装饰器系统，通过 `MG_FL_PREFER` 环境变量进行运行时供应商选择。四级回退：首选供应商 → 默认供应商 → 唯一供应商 → 无。

  - Core 0.17.0 升级 — 同步上游 Megatron-LM Core 0.17.0，保留 FlagScale 特定补丁，包括 Engram DDP 缓冲区分离、异构流水线支持、`qk_layernorm_hidden_dim` 支持和 `cur_platform` 抽象。

## v0.1.0

Megatron-LM-FL 初始版本。

- **新增特性**

  - 插件系统 — `@overridable` / `@override` 装饰器机制，用于平台特定的方法替换，无需修改上游代码。
  - 多平台支持 — 通过 `PlatformBase` 进行硬件抽象，支持 NVIDIA（CUDA）、沐曦（MetaX）、摩尔线程（MUSA）、清微（TXDA）和昇腾（Ascend NPU）的实现。
  - 完整上游兼容性 — 保留所有上游 Megatron-LM 功能，包括高级并行策略（TP、PP、DP、EP、CP）、混合精度（FP16、BF16、FP8）和 GPU 优化内核。
