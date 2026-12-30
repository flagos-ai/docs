# FlagGems-vLLM 概览

```{raw} html
<iframe class="flagos-arch" src="../../atlas_zh/embed/flaggems-vllm.html" title="组件架构" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```

**FlagGems-vLLM** 是面向 vLLM 推理场景的高性能算子库,隶属于 [FlagOS](https://flagos.io/Home) 生态。它使用 [Triton](https://github.com/openai/triton) 编程语言(以及面向非 NVIDIA/AMD 后端的 [FlagTree](https://github.com/flagos-ai/flagtree/) 编译器)提供 vLLM 专用融合算子的优化实现。

FlagGems-vLLM 专注于加速 vLLM 中大规模语言模型(LLM)推理的算子,包括:

- **MoE(混合专家)算子**:`moe_align_block_size`、`grouped_topk`、`fused_experts_impl`、`topk_softmax`、`dispatch_fused_moe_kernel`
- **融合注意力内核**:`flash_attention_forward`、`flash_attn_varlen_func`、`triton_unified_attention`、`flash_mla`、`sparse_attn_triton`、`parallel_nsa`
- **量化算子**:`per_token_group_quant_fp8`、`scaled_int8_quant`、`fp8_fp4_mqa_logits`、`act_quant_triton`、`triton_scaled_mm`
- **RoPE 与归一化融合**:`fused_add_rms_norm`、`fused_inv_rope_fp8_quant`、`apply_rotary_pos_emb`、`fused_q_kv_rmsnorm`、`mrope`
- **激活函数融合**:`gelu_and_mul`、`silu_and_mul`、`geglu`、`swiglu`
- **模型专用内核**:Qwen4(`qwen4_*`)、DeepSeek-v4(`stage_deepseek_v4_*`、`fused_deepseek_v4_*`)、RWKV(`rwkv_*`)、MiniMax M3(`fp32_router_gemm`、`topk_sigmoid`、`fused_minimax_m3_*`)
- **Flash Linear Attention (FLA)**:`chunk_kda`、`chunk_gated_delta_rule`、`fused_recurrent_gated_delta_rule`、`parallel_nsa_compression`
- **DSA / 稀疏注意力**:`bucket_sort_topk`、`flash_mla_sparse_fwd`、`fused_kv_compress_norm_rope_insert_sparse_attn_cutedsl`

当前版本在 `conf/operators.yaml` 中注册 **254 个算子**,通过 `flaggems_vllm` Python 包对外导出。

## 与 FlagGems 和 vllm-plugin-fl 的关系

三个仓库在 FlagOS 生态中协同工作,职责各不相同:

- **[FlagGems](https://github.com/flagos-ai/FlagGems)**:通用算子库,通过 `flag_gems.enable()` / `flag_gems.use_gems()` 提供 PyTorch 算子替换。**FlagGems-vLLM 依赖 FlagGems**,部分 FlagGems-vLLM 算子在内部调用 FlagGems 算子(如 `flag_gems.bmm_out`、`flag_gems.mm_w8a8_int8`、`reshape_and_cache_flash`)。
- **FlagGems-vLLM**(本项目):面向 vLLM 推理场景的专用/融合算子库,通过 `flaggems_vllm` 包暴露。**只支持直接调用**(`flaggems_vllm.<op>()`);**不**注册到 PyTorch 调度,也**不**提供 `flaggems_vllm.use_gems`。
- **[vllm-plugin-fl](https://github.com/flagos-ai/vllm-plugin-fl)**:vLLM 插件层,调用 `flag_gems.enable()` 启用通用算子,并显式调用 `flaggems_vllm.<op>()` 使用 vLLM 专用融合算子。

**调用链**:

```text
vLLM
    -> vllm-plugin-fl
            -> flag_gems.enable()            # 通用 PyTorch 算子替换
            -> flaggems_vllm.<op>()          # vLLM 专用融合算子
                                                   (部分算子在内部调用 flag_gems)
```

## 支持的后端

FlagGems-vLLM 支持 **17 种硬件后端**(NVIDIA + 16 种非 NVIDIA):

- **NVIDIA**:Ampere/Hopper,预置 autotune 配置,通过 FlagTree 提供 TLE 快路径(成熟度 ★★★★★)
- **AMD**:ROCm GPU,使用 OpenAI Triton(成熟度 ★★★☆☆)
- **昇腾(Ascend,华为)**:Ascend 910B/950DT,需要 FlagTree(成熟度 ★★☆☆☆)
- **海光(DCU)、沐曦(MetaX,C 系列)、摩尔线程(MTT)、天数智芯(CoreX)、寒武纪(MLU)、燧原(GCU)、昆仑芯(XPU)**
- **平头哥(PPU)、清微(Tsingmicro)、壁仞(Biren)、进迭时空(SpacemiT)、日出(Sunrise)**(使用厂商镜像,通过 `--no-venv` 安装)
- **AIPU、ARM**

后端根据检测到的硬件自动选择,也可通过 `DNN_VENDOR` / `FLAGGEMS_VENDOR` 强制指定。各厂商的具体配置见[非 NVIDIA 后端](../user_guide/usage.md#非-nvidia-后端)。

EVAS/EPOCH100 后端支持**规划中(FEP-0218,Provisional)**,本版本尚未提供。

## 编译器:Triton vs FlagTree

- **OpenAI Triton**:适用于 NVIDIA 和 AMD(ROCm)。
- **[FlagTree](https://github.com/flagos-ai/flagtree/)**:通过厂商专用代码生成支持全部 17 种后端,并提供多个算子使用的 TLE(warp 专业化)快路径(例如稀疏 FlashMLA prefill)。不使用 FlagTree 时这些算子会回退到可移植内核,结果正确但速度明显变慢。

## 快速示例

```python
import torch
import flag_gems
import flaggems_vllm

# 前置条件:启用 FlagGems 通用算子
flag_gems.enable()

# MoE token 对齐
num_tokens = 128
topk = 2
num_experts = 16
block_size = 32

topk_ids = torch.randint(
    low=0, high=num_experts,
    size=(num_tokens, topk),
    device='cuda', dtype=torch.int32
)

sorted_ids, expert_ids, num_tokens_post_pad = flaggems_vllm.moe_align_block_size(
    topk_ids=topk_ids,
    block_size=block_size,
    num_experts=num_experts,
)
print(f"对齐后: {sorted_ids.shape}, experts: {expert_ids.shape}, pad 后 token 数: {num_tokens_post_pad}")
```

## 下一步

- [特性](features.md) — 关键特性与设计规则
- [安装 FlagGems-vLLM](../getting_started/install.md)
- [基本用法](../user_guide/usage.md)
- [算子列表](../reference/operator_list.md) — 254 个注册算子

```{toctree}
:hidden:

features.md
```
