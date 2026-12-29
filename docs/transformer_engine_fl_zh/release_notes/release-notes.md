# 发布说明

本节包含 TransformerEngine-FL 的发布信息。

## v0.4.0

TransformerEngine-FL v0.4.0 继续同步上游 TransformerEngine，并扩展厂商覆盖与 CI 基础设施。

- **新增特性**

  - 新增壁仞 SUPA 厂商后端。
  - 为 NPU 增加 LayerNorm 与 `multi_tensor_adam` 的厂商实现。
  - 燧原后端模块通过迁移 provider 解析。
  - 沐曦支持 vanilla（>=2.13）TE 包布局，通过 `TE_METAX_TE_HOME` 指定。
  - 海光同时支持两种多张量缩放接口。
  - THD 分区索引的参考回退实现。
  - 支持 PPU 单元测试与集成测试。

- **变更特性**

  - 统一 FlagCICD 入口，支持 L0–L4 测试层级与按计划执行，并加入平台矩阵过滤、CI 完成门禁、有界重试与 `/ci` 触发命令。
  - Triton dispatch 调整，并依据完整插件测试套件修复 Triton、NPU 与 FlagOS 后端的可移植性问题。
  - 修复沐曦 TP overlap 与旧版原生 Userbuffers 的兼容性。
  - 第三方子模块回退到上游 v2.17 基线。

- **修复问题**

  - 融合 cross-entropy 的精度与显存占用。

- **发布状态（发布清单）**

  - GA 清单钉住 `v0.4.0`，交付的 TE-FL fork 使用燧原迁移 provider 解析后端模块（PR #165）。单独版本化的 FL 插件与配套钉住的上游 TE 版本不在本次发布内，属 FlagOS 2.4 范围。
  - Triton 与 CUDA 两套 FSA 后端不在 `v0.4.0` 内：未找到同时包含两套 kernel 与其 TE 调度选择器的已打 tag 实现，Megatron 上下文并行原型已关闭且未合并（Megatron-LM-FL #88）。该工作列入 FlagOS 2.4（community #244）。
- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0146, FEP-0147。
## v0.3.0

TransformerEngine-FL v0.3.0 已同步上游 NVIDIA TransformerEngine v2.17。

- **新增特性**

  - FlagOS Triton 融合 RoPE kernel。
  - FlagOS 层归一化算子。
  - `generic_gemm` 支持 bias。
  - 新增厂商后端：清微 TXDA、昇腾与昆仑芯。

## v0.2.0

- **新增特性**

  - TE V2.14 上游同步 — 集成 NVIDIA TransformerEngine 上游 v2.14，纳入 MXFP8/NVFP4 量化、Blackwell（sm120）架构支持、FSDP2 与 DTensor 感知优化器状态、融合 RMSNorm dLN 与 add-through，以及 MoE 分组 MLP 算子。FlagOS 插件系统完全保留，同步了 OP API 签名和多后端兼容补丁。
  - 昆仑芯供应商后端 — 新增昆仑芯芯片供应商算子支持，包含 flash attention 和算子注册。
  - 燧原供应商后端 — 新增燧原（Enflame）芯片供应商算子支持，包含 flash attention 和算子注册。
  - FlagOS 分组 GEMM 算子 — 基于 FlagGems Triton 内核为 FlagOS 后端实现了 `te_general_grouped_gemm`，支持前向和后向计算。

## v0.1.0

TransformerEngine-FL 初始版本。

- **新增特性**

  - 多后端插件架构 — 基于插件的算子调度系统（`OpRegistry`、`OpManager`、`SelectionPolicy`），包含三层后端：FlagOS（默认/Triton）、Vendor（硬件特定）和 Reference（纯 PyTorch）。
  - 供应商后端 — 新增五个硬件供应商后端：海光（DCU）、沐曦（GPU 含 flash attention）、昆仑芯（含 flash attention）、天数智芯（Corex GPU）和 MUSA（摩尔线程 S 系列 GPU）。
  - FlagOS 后端 — 基于 FlagGems 的统一算子调度，集成 FlagCX 通信库。
  - 注意力系统 — 多供应商注意力后端框架，集成 flash attention。
