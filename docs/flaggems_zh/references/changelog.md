# 变更历史

## v5.5

**发布日期**：2026-12-31

- FlagOS 2.3 的组成部分。
- 新增后端优化指南：
  华为昇腾 NPU 优化（存储层级、Triton 编译器选项、性能瓶颈）、
  海光 DCU 优化（硬件资源、DUMMA 指令形状、分组调度）。
- 新增构建与配置选项参考：
  完整的加速器后端矩阵、环境变量、CMake 选项、scikit-build-core 选项、外部 `libtriton_jit` 集成。
- 新增全部支持后端的设备可见性指南。
- 新增测试基础设施：
  Benchmark Case API（`--list-cases`、`--case-id` 回放）、
  动态算子覆盖（`DynamicOpOverride`、`--override`、`--override-config`）、
  外部基线采集（`--profile-only`、`pytest_flaggems_profile_scope`）、
  QA 验收流程、
  参考实现即候选模式（`--ref-as-candidate`）。
- 新增 `tools/repro_dispatch.py`，用于可复现的测试收集与派发检查。
- 测试套件新增 CLI 选项：`--ref`、`--quick`、`--record`、`--output`、`--collect-marks`。
- 将 `flag_gems.fused` 模块更名为 `flag_gems.deprecated`。
- 修正平台表格中的拼写错误：`hugon` → `hygon`。
- 更新实验性算子数量：142 → 139。

## v5.4

**发布日期**：2026-09-28

- FlagOS 2.2 的组成部分。
- 新增工具功能：
  `Op Diff`
- 新增 KernelGen 算子：
  `argsort`、
  `isneginf`、
  `special_bessel_j1`、
  `igammac_`、
  `special_logsumexp`、
  `special_bessel_y1`、
  `bernoulli`、
  `not_equal`、
  `pdist`、
  `norm`、
  `randint_like`、
  `reflection_pad3d`、
  `reflection_pad3d_backward`、
  `_batch_norm_no_update`、
  `_cdist_backward`、
  `renorm`、
  `remainder`、
  `add_rms_norm`、
  `clamp_max`、
  `fractional_max_pool2d`、
  `special_airy_ai`、
  `digamma`
- 新增 SiliconFlow 算子：
  `upsample_linear1d_backward`、
  `geometric`、
  `geometric_`、
  `_scaled_mm`、
  `_scaled_grouped_mm`、
  `segment_reduce`、
  `_segment_reduce_backward`、
  `nanmedian`、
  `unique_dim`、
  `searchsorted`、
  `index_reduce_`
- 新增大模型及融合算子：
  `flash_mla_with_kvcache`、
  `BeamSearchScore`、
  `MatmulBiasActivation`

## v5.3

**发布日期**：2026-06-24

- FlagOS 2.1 的组成部分。
- 为部分矩阵乘算子新增 FlagTune 功能：
  简单且可扩展的 FlagTune API、
  使用 `GROUP_M` 对 `mm` 进行调优
- 新增并优化 FP8 与 MoE 内核：
  FP8 分块 `bmm`、
  `fp8_einsum`、
  优化的融合 MoE 内核、
  `router_gemm`、
  融合 Marlin MoE
- 新增大模型融合算子：
  `fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert`
- 新增神经网络算子：
  `affine_grid_generator`
- 改进 NVIDIA 后端：
  将 SQMMA 描述符迁移至 Triton 3.6 TensorDescriptor API、
  升级至 Triton 3.6、
  升级 NVIDIA 后端使用的 PyTorch
- 改进 Spacemit 和 Enflame 的后端及安装支持。
- 新增 QUICK_MODE，以缩短测试套件运行时间。

## v5.0

**发布日期**：2026-03-26

- 新增数学算子：
  `absolute` (_generated_)、
  `acos`、
  `arcsinh` (_generated_)、
  `arcsinh_` (_generated_)、
  `arcsinh.out` (_generated_)、
  `arctanh_` (_generated_)、
  `asinh_` (_generated_)、
  `ceil`、
  `ceil_`、
  `ceil.out` (_generated_)、
  `diagmma_` (_generated_)、
  `equal`、
  `floor_` (_generated_)、
  `fmin` (_generated_)、
  `fmin.out` (_generated_)、
  `hardswish_` (_generated_)、
  `hypot` (_generated_)、
  `i0` (_generated_)、
  `i0_` (_generated_)、
  `i0.out` (_generated_)、
  `log1p_` (_generated_)、
  `logaddexp` (_generated_)、
  `logaddexp.out` (_generated_)、
  `logical_and_`、
  `logical_or_`、
  `logit` (_generated_)、
  `logit_` (_generated_)、
  `logit.out` (_generated_)、
  `sgn_` (_generated_)、
  `sinh_` (_generated_)、
  `special_i1` (_generated_)、
  `special_i1.out` (_generated_)
- 新增 BLAS 算子：
  `bmm.out`、
  `cutlass_scaled_mm_sm_90`、
  `tril` (_generated_)
- 新增 MoE 算子：
  `dispatch_fused_moe_kernel`、
  `grouped_topk`、
  `inplace_fused_experts`、
  `outplace_fused_experts`
- 新增分布算子：
  `normal_`
- 新增神经网络算子：
  `_upsample_nearest_exact1d`、
  `apply_repetition_penalties` (_generated_)、
  `chunk_gated_delta_rule_fwd`、
  `dswiglu`、
  `embedding_dense_backward`、
  `fused_recurrent_gated_delta_rule_fwd`、
  `hardsigmoid` (_generated_)、
  `hardsigmoid.out` (_generated_)、
  `nll_loss_nd_backward`、
  `nll_loss_nd_forward`、
  `one_hot`、
  `pixel_unshuffle` (_generated_)、
  `pixel_unshuffle.out` (_generated_)、
  `prelu` (_generated_)、
  `reflection_pad1d` (_generated_)、
  `reflection_pad1d.out` (_generated_)、
  `reflection_pad2d` (_generated_)、
  `reflection_pad2d.out` (_generated_)、
  `relu6` (_generated_)、
  `swiglu`、
  `triu_`、
  `unfold_backward`、
  `upsample_bicubic2d`、
  `upsample_linear1d`、
  `upsample_nearest1d`、
  `upsample_nearest3d`
- 新增张量算子：
  `_functional_sym_constrain_range_for_size` (_generated_)、
  `alias_copy` (_generated_)、
  `alias_copy.out` (_generated_)、
  `fill.Scalar_out`、
  `fill.Tensor_out`、
  `lift_fresh_copy` (_generated_)、
  `replication_pad1d` (_generated_)、
  `replication_pad1d.out` (_generated_)、
  `replication_pad3d`、
  `rrelu_with_noise_backward` (_generated_)、
  `selu` (_generated_)、
  `selu_` (_generated_)、
  `slice_backward` (_generated_)、
  `softshrink` (_generated_)、
  `softshrink.out` (_generated_)、
  `t_copy` (_generated_)、
  `t_copy.out` (_generated_)、
  `unfold_backward`、
  `zero` (_generated_)、
  `zero_`、
  `zero.out` (_generated_)
- 移除 Reduction 算子 `moe_sum`。
- 新增 Reduction 算子：
  `bincount`
- 新增 DSA 算子：
  `spare_mla_fwd`

## v4.2

**发布日期**：2026-01-04

- 此版本包含 216 个算子，参见[支持的算子列表](../reference/operators)
- 新增神经网络算子：
  `avg_pool2d`,
  `avg_pool2d_backward`,
  `dgeglu` (*alpha*),
  `dreglu` (*alpha*),
  `geglu` (*alpha*),
  `reglu` (*alpha*),
- 新增 BLAS 算子：
  `baddbmm`,
- 新增卷积算子：
  `conv1d`,
  `conv2d`,
  `conv3d`
- 新增张量算子：
  `copy_`,
  `masked_scatter`,
  `masked_scatter_`,
  `per_token_group_quant_fp8` (*alpha*),
  `scatter_add_`,
  `to_copy`
- 新增 Reduction 算子：
  `moe_sum`,
  `scaled_softmax_backward`,
  `scaled_softmax_forward`
- 新增数学算子：
  `exp_out`,
  `tan`,
  `tan_`,
  `true_divide_out`
- 将张量算子 `continuous` 提升为 Beta 状态
- 将 Reduction 算子 `index` 提升为稳定状态
- 之前的 `upsample` 算子被分为
  `upsample_nearest2d` 和 `upsample_bicubic2d_aa` 两个算子

## v4.1

**发布日期**：2025-11-01

- 新增两个融合形式的 RWKV 算子：
  `rwkv_ka_fusion`、
  `rwkv_mm_sparsity`，
  被 [BlinkDL/Albatross:faster_251101](https://github.com/BlinkDL/Albatross/tree/main/faster_251101)
  RWKV 项目采纳

## v4.0

**发布日期**：2025-10-31

- 总计支持 202 个算子
- 新增线性代数算子：
  `addcdiv`,
  `addcmul`,
  `addmv`,
  `addmv_out`,
  `addr`
- 新增 BLAS 算子：
  `addmm_out`
- 新增数学算子：
  `atan`,
  `atan_`,
  `bitwise_left_shift`,
  `bitwise_right_shift`,
  `clamp_min`,
  `clamp_min_`,
  `exp2`,
  `exp2_`,
  `sqrt_`
- 新增神经网络算子：
  `celu`,
  `celu_`,
  `elu_`,
  `elu_backward`,
  `get_scheduler_metadata`,
  `glu_backward`,
  `moe_align_block_size`,
  `softplus`
- 新增 Reduction 算子：
  `index` (*beta*),
  `std`,
  `trace`
- 新增张量算子：
  `index_add_`,
  `logspace`,
  `max_pool2d_backward`,
  `max_pool2d_with_indices`,
  `topk_softmax`
- Triton JIT C++ 运行时现在包含以下预编译内核：
  `add`,
  `addmm`,
  `argmax`,
  `bmm`,
  `bmm_out`,
  `cat`,
  `contiguous`,
  `embedding`,
  `exponential_`,
  `fill`,
  `flash_attn_varlen_func`,
  `fused_add_rms_norm`,
  `max`,
  `mm`,
  `nonzero`,
  `reshape_and_cache_flash`,
  `rms_norm`,
  `rms_norm_backward`,
  `rotary_embedding`,
  `softmax`,
  `sum`,
  `topk`,
  `zeros`

## v3.0

**发布日期**：2025-07-14

- 总计支持 184 个算子，包含在大模型推理中常用的定制算子
- 新增硬件平台支持：昇腾（Ascend）、AIPU 等
- 新增对 vLLM 框架的兼容，通过对 DeepSeek 模型的推理验证
- 新增 BLAS 算子：
  `dot`,
  `mm_out`
- 新增张量算子：
  `index_put_`,
  `scatter_`,
  `sort_stable`
- 新增线性代数算子：
  `lerp`,
  `sum_dim_out`,
  `sum_out`
- Added math operators:
  `angle`,
  `nan_to_num`,
  `polar`,
  `tanh_backward`
- 新增 Reduction 算子：
  `cummax`,
  `cumsum_out`,
  `eye`,
  `index` (*alpha*),
  `layer_norm_backward`,
  `softmax_backward`
- 新增神经网络算子：
  `batch_norm`,
  `batch_norm_backward`,
  `dropout_backward`,
  `embedding_backward`,
  `flash_attention_forward`,
  `gelu_backward`,
  `glu`,
  `group_norm_backward`,
  `log_softmax` (*stable*),
  `log_softmax_backward`,
  `sigmoid_backward`,
  `silu_backward`,
  `threshold`,
  `threshold_backward`,
  `weight_norm_interface_backward`
- 移除神经网络算子：
  `cross_entropy_loss`,
  `instance_norm`
- 移除线性代数算子：
  `outer` (*fused*),

## v2.2

**发布日期**：2025-04-17

- 新增 BLAS 算子：
  `vdot`
- 新增张量算子：
  `cat`,
  `constant_pad_nd`,
  `contiguous` (*alpha*),
  `diag`,
  `diag_embed`,
  `fill`,
  `fill_`,
  `hstack`,
  `index_add`,
  `index_put`,
  `isin`,
  `kron`,
  `linspace`,
  `masked_fill`,
  `masked_fill_`,
  `quantile`,
  `repeat_interleave_self_tensor`,
  `repeat_interleave_tensor`,
  `scatter`,
  `select_scatter`,
  `slice_scatter`,
  `sort`,
  `stack`,
  `vstack`,
  `where_out` (*stable*),
- 新增线性代数算子：
  `diagonal_backward`
- 新增卷积算子：
  `_conv_depthwise2d`,
- 新增神经网络算子：
  `_upsample_bicubic2d_aa`,
  `elu`,
  `gelu_`,
  `instance_norm` (*fused*),
  `mse_loss`,
  `nll_loss_backward`,
  `nll_loss_forward`,
  `nll_loss2d_backward`,
  `nll_loss2d_forward`,
  `relu_`,
  `scaled_dot_product_attention`,
  `scaled_dot_product_attention_backward`,
  `scaled_dot_product_attention_forward`,
  `sigmoid_`,
  `silu_`,
  `upsample_nearest2d`,
  `weight_norm_interface`,
- 新增数学算子：
  `abs_`,
  `add_`,
  `bitwise_and_`,
  `bitwise_not_`,
  `bitwise_or_`,
  `clamp_`,
  `cos_`,
  `div_mode_`,
  `exp_`,
  `floor_divide_`,
  `log`,
  `log_sigmoid`,
  `logical_and`,
  `logical_not`,
  `logical_or`,
  `logical_xor`,
  `mul_`,
  `pow_`,
  `reciprocal_`,
  `remainder`,
  `remainder_`,
  `rsqrt_`,
  `sin_`,
  `sub_`,
  `tanh_`
- 新增 Reduction 算子：
  `argmin`,
  `count_nonzero`,
  `cummin`,
  `gather`,
  `gather_backward`
- 新增科学算子：
  `erf_`
- 新增 Distribution 算子：
  `randperm`

## v2.1

**发布日期**：2024-09-05

- 新增张量算子：
  `_unique2`,
  `arange`,
  `flip`,
  `full`,
  `full_like`,
  `index_select`,
  `masked_fill` (*alpha*),
  `masked_select`,
  `ones`,
  `ones_like`,
  `pad`,
  `repeat`,
  `tile`,
  `unique`,
  `where`,
  `zeros`,
  `zeros_like`
- 新增神经网络算子：
  `embedding`
- 新增数学算子：
  `allclose`,
  `floor_divide`,
  `isclose`,
  `isfinite`,
  `maximum`,
  `minimum`,
  `true_divide`,
  `trunc_divide`
- 新增 Distribution 算子：
  `exponential_`,
  `multinomial`,
  `nonzero`,
  `normal`,
  `rand`,
  `rand_like`,
  `randn`,
  `randn_like`,
  `topk`,
  `uniform_`
- 新增科学算子：
  `erf`,
  `resolve_conj`,
  `resolve_neg`

## v2.0

**发布日期**：2024-05-31

- 新增 BLAS 算子：
  `mv`,
  `outer`
- 新增数学算子：
  `bitwise_and`,
  `bitwise_not`,
  `bitwise_or`,
  `clamp`,
  `cos`,
  `eq`,
  `ge`,
  `gt`,
  `isinf`,
  `isnan`,
  `le`,
  `lt`,
  `ne`,
  `neg`,
  `or`,
  `sigmoid`
  `sin`,
  `tanh`,
- 新增 Reduction 算子：
  `all`,
  `amax`,
  `any`,
  `argmax`,
  `cross_entropy_loss`,
  `group_norm`,
  `log_softmax` (*alpha*),
  `max`,
  `min`,
  `prod`,
  `rms_norm`,
  `rms_norm_backward`,
  `rms_norm_forward`,
  `sum`,
  `var_mean`,
  `vector_norm`,
- 新增神经网络算子：
  `apply_rotary_position_embedding`,
  `fused_add_rms_norm`,
  `gelu_and_mul`,
  `outer` (*alpha*),
  `silu_and_mul`,
  `silu_and_mul_out`,
  `skip_layer_norm`

## v1.0

**发布日期**：2024-05-10

- 新增 BLAS 算子：
  `addmm`,
  `bmm`,
  `mm`
- 新增数学算子：
  `abs`,
  `add`,
  `div`,
  `dropout`,
  `exp`,
  `gelu`,
  `mul`,
  `pow`,
  `reciprocal`,
  `relu`,
  `rsqrt`,
  `silu`,
  `sub`,
  `triu`
- 新增 Reduction 算子：
  `cumsum`,
  `layer_norm`,
  `mean`,
  `softmax`
