# 算子注册表

完整的算子注册表（含各算子阶段、测试与 benchmark 入口）维护在 [FlagAttention conf/operators.yaml](https://github.com/flagos-ai/FlagAttention/blob/main/conf/operators.yaml)。

> [!IMPORTANT]
> 当前仅有 FlashAttention 与 Piecewise Attention 标记为 `stable`；其余算子族均为 `alpha`，参数与后端约束仍可能变化。

| 算子族 | 公开导入入口 | 主要布局/用途 | 梯度支持 | 阶段 |
| --- | --- | --- | --- | --- |
| FlashAttention | `flag_attn.flash_attention` | 稠密注意力；`q: [B,Hq,M,D]`、`k/v: [B,Hkv,N,D]`；支持 MQA/GQA、dropout 与辅助输出 | 前向 + 反向 | Stable |
| Piecewise Attention | `flag_attn.piecewise_attention` | 根据 token 距离在两套 Q/K 之间选择的稠密注意力 | 前向 + 反向 | Stable |
| Split-KV FlashAttention | `flag_attn.flash_attention_split_kv` | 长 KV 解码及 query 并行度较低的任务 | 前向 | Alpha |
| Paged Attention | `flag_attn.paged_attention` | 在 paged KV cache 上执行单 token query | 前向 | Alpha |
| MiniMax M3 稀疏注意力 | 六个 `flag_attn.minimax_m3_*` 函数 | 以 128 token page 为单位打分、Top-K、稀疏 prefill/decode | 推理 | Alpha |
| Parallel NSA | `flag_attn.parallel_nsa`、`flag_attn.parallel_nsa_compression` | Native Sparse Attention 及压缩；支持定长和 packed varlen | 前向 + 反向 | Alpha |
| InfLLM-V2 | `flag_attn.infllmv2_attention`、`infllmv2_decode` | 带 block 选择的 continuous-packed causal prefill，以及变长 decode | 前向 + 反向（prefill） | Alpha |
| Parallel MoBA | `flag_attn.parallel_moba` | 带 causal chunk routing 的变长 Mixture-of-Block-Attention | 前向 + 反向 | Alpha |
| Hy3 attention | `flag_attn.hy3_attention` | FP8 paged block-sparse prefill 与六种 BF16/FP8 decode 变体；通过 `flag_attn.hy3_attention_prepare()` 使用 `Hy3*Inputs` 契约准备输入 | 推理 | Alpha |
| Inkling FA4 relative attention | `flag_attn.inkling_fa4_rel_attention` | 带相对位置 logit 的 paged varlen attention；Triton 与 Hopper TLE 后端 | 推理 | Alpha |
| Chunk GLA | `flag_attn.chunk_gla` | 递归 gated linear attention；`[B,T,H,D]`，支持定长及 packed varlen | 前向 + 反向 | Alpha |
| Chunk Gated Delta Rule | `flag_attn.chunk_gated_delta_rule` | 分块 delta-rule 递归；支持 head-first/sequence-first | 前向 | Alpha |
| GDN2 | `flag_attn.chunk_gdn2` | 原生 Triton/TLE 及厂商路径的分块 GDN2 prefill | 前向/推理 | Alpha |
| Kimi Delta Attention | `flag_attn.chunk_kda` | 特化的分块 KDA 推理；约束随当前后端变化 | 推理 | Alpha |
| Log-Linear Attention | `flag_attn.log_linear_attn`、`chunk_log_linear_attn` | 带多级 gate scale 的稠密 log-linear attention；TLE kernel，另在 Ascend 上有原生 Triton kernel | 前向 | Alpha |
| Parallax | `flag_attn.parallel_parallax` | 参数化局部线性注意力；prefill、decode、KV-cache decode 三阶段 | 前向 + 反向（prefill） | Alpha |
| Wall Attention | `flag_attn.parallel_wall_attn` | 带可选 sink bias 的 gated 窗口注意力，支持 packed varlen | 前向 + 反向 | Alpha |
| SageAttention | `flag_attn.sage_attention`、`from flag_attn.sageattention import per_block_int8` | Q/K 分块 INT8 量化及 attention；支持 HND/NHD | 前向 | Alpha |
| DiffKV attention | `flag_attn.diffkv_attention` | K/V 头维不对称的 paged decode；Triton 与 TLE 路径 | 推理 | Alpha |
| Forgetting Attention | `flag_attn.parallel_forgetting_attn` | 带逐 token log forget gate 的注意力；Ascend、Hopper TLE 或便携 Triton | 前向 | Alpha |
| Fused AttnRes | `flag_attn.fused_attnres` | 对 RMS 归一化后的残差源做 softmax 混合，可选融合输出 RMSNorm | 推理 | Alpha |

**Inkling FA4 后端选择。** `backend=` 接受 `"auto"`（默认）、`"triton"` 或 `"tle"`，`INKLING_FA4_BACKEND` 环境变量作用相同；`auto` 优先使用 TLE，当 TLE 不可用或布局不受支持时回退到 Triton。
