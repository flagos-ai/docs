# 发布说明

本节包含 FlagGems-vLLM 的发布信息。

## v0.3.0

- **新增特性**：

  - 新增 EVAS 后端：专用的 FlagGems-vLLM 后端，注意力与 MoE 路径均已优化。
  - 昆仑芯 Runner V2 的采样与语法算子。
  - 昇腾 `hc_split_sinkhorn`（3D 分块内核），以及 910B 上的单内核 `MegaGate`。
  - Flash Linear Attention：六个厂商后端上的 `chunk_kda_fwd`、`fused_kda_gate` / `fused_kda_gate_beta`，以及 packed decode 的融合循环变体。
  - 融合 norm 与 RoPE 算子；tensorview 打包/解包；BW1000 上的 `marlin_gemm`；MTT S5000 上的 `dsv41_o_proj`。

- **变更特性**：

  - MetaX 融合 MoE 对非法路由做安全拒绝。
  - `moe_align_block_size` 忽略非法的 padding expert id。
  - 平头哥稀疏 QSA 跳过未选中的 tile 并重新调优 PPU 启动参数，Qwen4 的 HC combine norm 得到优化。
  - 海光 `build_flashinfer_mixed_sparse` 的 `@libentry` 调度与 tile 配置完成调优。

- **发布状态（发布清单）**
  - G1–G4 已实现。FlagGems 导出 295 个默认算子、3 个条件 copy override 与 17 个兼容算子；FlagGems-vLLM 导出 79 个算子，每个后端 73 条调优条目。
  - EPOCH100 报告覆盖 23 个兼容用例与 36 个推理用例。
- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0218。
- **已知问题**
  - G5 缺少匹配的 EPOCH100 wheel 哈希与完整 CPU 参考结果。

## v0.2.0

- **算子覆盖**:`conf/operators.yaml` 中注册 **254 个算子**(相比 v0.1.0 的 109 个),覆盖 MoE、Flash Attention(标准、变长、MLA、稀疏、NSA)、Flash Linear Attention(FLA/KDA)、DSA/深度稀疏注意力、量化(FP8、FP4、INT8、W8A8、MXFP4)、融合归一化/RoPE、激活融合、线性代数,以及 Qwen4、DeepSeek-v4、RWKV、MiniMax M3 的模型专用内核。
- **硬件后端**:支持 **17 种硬件后端** —— NVIDIA、AMD、昇腾、海光、沐曦、摩尔线程、天数智芯、寒武纪、燧原、昆仑芯、平头哥、清微、壁仞、进迭时空、日出、AIPU、ARM。由 `src/flaggems_vllm/backends.yaml` 注册表驱动,共 21 个 setup profile。EVAS/EPOCH100 在 v0.2.0 时为**规划中(FEP-0218,Provisional)**,已在 v0.3.0 交付。
- **安装**:`tools/setup.sh` 改为注册表驱动;新增 `--no-venv` 模式(厂商镜像)、`--list`、`--dry-run`、`--skip-vllm`、`--skip-compiler`、`--skip-smoke`;将 CUDA 专用的 `cupy-cuda12x` 拆入 `[test-nvidia]` extra;同时接受 `DNN_VENDOR` 和 `FLAGGEMS_VENDOR`。
- **编译器支持**:OpenAI Triton 用于 NVIDIA/AMD;FlagTree 支持全部 17 种后端并提供 TLE(warp 专业化)快路径。
- **DeepSeek V4 算子**:Mega-MoE 输入准备、融合 Q-norm/RoPE/KV-RoPE/量化/插入、融合 KV 压缩/归一化/RoPE/插入稀疏注意力(cutedsl)、融合 Q/KV RMSNorm。
- **Qwen4 算子**:QSA 分页注意力内核、分组 Gemma RMSNorm、超连接(HC)门控归约/注入/合并、PLE 状态 gather/scatter、厂商专用 QSA 写入与分页 MQA 内核。
- **Flash Linear Attention(FLA)**:Chunk Kimi Delta Attention(KDA)多个变体(融合 gate、cumulative g、intra、token 并行、recurrent、packed decode)、chunk 门控 delta 规则(前向与昇腾 intra-npu)、融合循环门控 delta 规则、融合 sigmoid 门控 delta 规则更新、并行原生稀疏注意力(NSA)及其压缩变体。
- **MoE 算子**:通用融合 MoE 接口、GPTQ INT4/MXFP4 融合 MoE(`fused_marlin_moe`)、BF16×BF16→FP32 router GEMM、persistent top-K 解码、逐行 top-K prefill/decode、top-k sigmoid(MiniMax M3)、top-k softplus-sqrt、海光 megamoe FP8/INT8、原地/非原地融合 experts。
- **量化**:缩放 INT8 量化扩展到沐曦、海光、摩尔线程、天数智芯、燧原、昇腾、昆仑芯;分块 FP8 变长 FlashAttention-2(带逐块反量化);分页 FP8/FP4 多查询注意力 logits;动态 INT8 融合(通过 `FLAG_GEMS_W8A8_QUANT_FUSION=quant|quant_oai` 开启);短 INT8 W8A8 归约。
- **注意力**:FP8 einsum、FP8/FP4 分页 MQA logits、带 Context Parallelism 的并行 slot 映射、concat-and-cache MLA。
- **MiniMax M3 算子**:`fp32_router_gemm`、`topk_sigmoid`、`fused_minimax_m3_qknorm_rope_kv_insert`、`vit_flash_attn_wrapper` / `vision_flash_attn_varlen`、OAI MoE(swigluoai_uninterleave)、动态 INT8 融合、短 INT8 归约。H100 上通过 214 项针对性数值测试 + 3 项全图边界测试 + 6 项 W8A8 回归测试;router GEMM 加速比最高 4.06×,per-token INT8 量化最高 7.33×。
- **性能调优**:Chunk 门控 delta 规则、chunk KDA、分组 top-K、融合 add-RMSNorm、MoE 求和、FP8 MQA logits、缩放矩阵乘等核心算子。
- **测试与 CI**:可复现昇腾 dispatch 助手(`tools/repro_ascend_dispatch.py`);vLLM-Ascend 自定义算子 pytest 插件(`tools/ascend/pytest_custom_ops`);单元测试中基于日志的 dispatch 断言(`GEMS` / `GEMS_<VENDOR>` 前缀);由 `.github/backends.json` 和 `.github/backend-capabilities.json` 驱动的多后端 CI。
- **C++ 扩展**:可选 pybind11 算子,通过 `USE_C_EXTENSION=1` 启用。
- **当前阶段分布**(根据 `conf/operators.yaml` 机械计算,以每个算子 `stages` 列表最后一项为当前阶段):stable 33 个、beta 100 个、alpha 120 个、removed 1 个,合计 254 个。

## v0.1.0

- **新增特性**:
  - FlagGems-vLLM 作为 FlagOS 一部分首次发布。
  - 105 个算子(157 个导出 op),面向 vLLM 推理场景优化。
  - 支持 17 个后端厂商(NVIDIA、AMD、昇腾、海光、天数智芯等)。
  - MoE 算子:`moe_align_block_size`、`grouped_topk`、`fused_experts_impl`、`moe_sum`。
  - Flash Attention:`flash_attention_forward`、`flash_attn_varlen_func`、`flash_mla`、`triton_unified_attention`。
  - 量化:FP8、INT8、FP4 算子,用于激活与权重量化。
  - 融合内核:RMS norm、RoPE、注意力、激活函数。
  - 模型专用算子:Qwen4、DeepSeek-v4、RWKV。
- **架构**:
  - 基于 Triton 的算子实现,支持 FlagTree 编译器。
  - NVIDIA Ampere/Hopper 预置 autotune 配置。
  - 通过 pybind11 支持 C++ 扩展(可选)。
  - 面向 vLLM 插件无缝集成的直接调用接口。
- **已知问题**:
  - 部分算子处于 alpha/beta 阶段(见[算子列表](../reference/operator_list.md))。
  - 非 NVIDIA 后端 autotune 配置尚不成熟。
  - C++ 扩展构建需要手动设置 `USE_C_EXTENSION=1`。

## 规划中

- 更多 MoE 优化。
- 扩展 Flash Attention 变体。
- 改进多后端 autotune 覆盖。
- 性能数据库集成。
- 增强调试工具。

## 版本号

FlagGems-vLLM 使用语义化版本:
- **主版本**(x.0.0):破坏性 API 变更。
- **次版本**(0.x.0):新算子、新特性、向后兼容变更。
- **修订版本**(0.0.x):缺陷修复、性能改进。

发布与 **FlagGems**(上游依赖;包内声明 `flag-gems` 未固定版本,发布清单钉住 `v5.5.0`)和 **vllm-plugin-fl**(下游消费者)协同。
