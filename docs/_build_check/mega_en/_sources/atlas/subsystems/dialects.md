# Dialects (L4)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L0"]
  n1["L1"]
  n2["L2"]
  n3["L3"]
  n4["L4"]
  n5["L6"]
  n6["flagmega.dialects"]
  n7["flagmega.dialects.ftt"]
  n8["flagmega.dialects.hardware"]
  n9["flagmega.dialects.models"]
  n10["flagmega.dialects.quantized"]
  n4 -->|19| n7
  n4 -->|15| n8
  n4 -->|20| n10
  n5 -->|2| n6
  n5 -->|1| n7
  n5 -->|1| n8
  n7 -->|32| n0
  n7 -->|279| n1
  n7 -->|52| n2
  n7 -->|2| n3
  n8 -->|6| n0
  n8 -->|30| n1
  n9 -->|3| n0
  n9 -->|14| n1
  n10 -->|11| n0
  n10 -->|58| n1
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0__Projection["_Projection"]
  C0__Projection : +cost()
  class C1__RmsProjection["_RmsProjection"]
  C1__RmsProjection : +normalize_attrs()
  class C2_Q8Consumer["Q8Consumer"]
  C2_Q8Consumer : +weight_encoding
  C2_Q8Consumer : +weight_block_n
  C2_Q8Consumer : +weight_block_k
  C2_Q8Consumer : +output_data_type
  C2_Q8Consumer : +output_lanes
  C2_Q8Consumer : +logical_n
  C2_Q8Consumer : +normalize_attrs()
  C2_Q8Consumer : +infer_type()
  class C3_Q8Contract["Q8Contract"]
  C3_Q8Contract : +graph_schema
  C3_Q8Contract : +plan_hash
  C3_Q8Contract : +numerical_profile
  C3_Q8Contract : +numerical_profile_hash
  C3_Q8Contract : +native_interface
  C3_Q8Contract : +q8_abi
  C3_Q8Contract : +normalize_attrs()
  class C4_DialectSpec["DialectSpec"]
  C4_DialectSpec : +name
  C4_DialectSpec : +ops_module
  C4_DialectSpec : +rules_module
  class C5_PagedAttentionWork["PagedAttentionWork"]
  C5_PagedAttentionWork : +num_query_heads
  C5_PagedAttentionWork : +num_kv_heads
  C5_PagedAttentionWork : +max_context_length
  C5_PagedAttentionWork : +cache_block_size
  C5_PagedAttentionWork : +query_heads_per_kv_head()
  C5_PagedAttentionWork : +context_pages()
  class C6__PackingPlan["_PackingPlan"]
  C6__PackingPlan : +lane
  C6__PackingPlan : +tensor_axis
  C6__PackingPlan : +q_parameter_axis
  C6__PackingPlan : +k_parameter_axis
  C6__PackingPlan : +trig_axis
  class C7_GdnGeometry["GdnGeometry"]
  C7_GdnGeometry : +rows
  C7_GdnGeometry : +conv_channels
  C7_GdnGeometry : +conv_kernel_size
  C7_GdnGeometry : +num_key_heads
  C7_GdnGeometry : +num_value_heads
  C7_GdnGeometry : +key_dim
  C7_GdnGeometry : +value_width()
  C7_GdnGeometry : +state_views()
  C7_GdnGeometry : +tensor_views()
  C7_GdnGeometry : +conv_weight_shapes()
  C7_GdnGeometry : +q8_view()
  class C8_AddNormStats["AddNormStats"]
  C8_AddNormStats : +input
  C8_AddNormStats : +addend
  C8_AddNormStats : +axis
  C8_AddNormStats : +use_mean
  C8_AddNormStats : +inplace_output_parameters
  C8_AddNormStats : +normalize_attrs()
  C8_AddNormStats : +infer_type()
  C8_AddNormStats : +evaluate()
  C8_AddNormStats : +cost()
  C8_AddNormStats : +cost_factors()
  class C9_GatherReduceAddNormApply["GatherReduceAddNormApply"]
  C9_GatherReduceAddNormApply : +input
  C9_GatherReduceAddNormApply : +addend
  C9_GatherReduceAddNormApply : +scale
  C9_GatherReduceAddNormApply : +bias
  C9_GatherReduceAddNormApply : +axis
  C9_GatherReduceAddNormApply : +epsilon
  C9_GatherReduceAddNormApply : +normalize_attrs()
  C9_GatherReduceAddNormApply : +infer_type()
  C9_GatherReduceAddNormApply : +evaluate()
  C9_GatherReduceAddNormApply : +cost()
  class C10_GatherReduceNormApply["GatherReduceNormApply"]
  C10_GatherReduceNormApply : +partial_stats
  C10_GatherReduceNormApply : +value
  C10_GatherReduceNormApply : +scale
  C10_GatherReduceNormApply : +bias
  C10_GatherReduceNormApply : +materialized_stats_type
  C10_GatherReduceNormApply : +axis
  C10_GatherReduceNormApply : +normalize_attrs()
  C10_GatherReduceNormApply : +infer_type()
  C10_GatherReduceNormApply : +evaluate()
  C10_GatherReduceNormApply : +cost()
  class C11_GatherReduceQKVRoPEWithCache["GatherReduceQKVRoPEWithCache"]
  C11_GatherReduceQKVRoPEWithCache : +qkv
  C11_GatherReduceQKVRoPEWithCache : +q_scale
  C11_GatherReduceQKVRoPEWithCache : +k_scale
  C11_GatherReduceQKVRoPEWithCache : +q_bias
  C11_GatherReduceQKVRoPEWithCache : +k_bias
  C11_GatherReduceQKVRoPEWithCache : +cos
  C11_GatherReduceQKVRoPEWithCache : +normalize_attrs()
  C11_GatherReduceQKVRoPEWithCache : +infer_type()
  C11_GatherReduceQKVRoPEWithCache : +infer_effect()
  C11_GatherReduceQKVRoPEWithCache : +evaluate()
  C11_GatherReduceQKVRoPEWithCache : +cost()
  class C12_MatMulNormStats["MatMulNormStats"]
  C12_MatMulNormStats : +const_evaluable
  C12_MatMulNormStats : +lhs
  C12_MatMulNormStats : +rhs
  C12_MatMulNormStats : +addend
  C12_MatMulNormStats : +transpose_a
  C12_MatMulNormStats : +transpose_b
  C12_MatMulNormStats : +normalize_attrs()
  C12_MatMulNormStats : +infer_type()
  C12_MatMulNormStats : +evaluate()
  C12_MatMulNormStats : +cost()
  C12_MatMulNormStats : +cost_factors()
  class C13_PackedMatMul["PackedMatMul"]
  C13_PackedMatMul : +lhs
  C13_PackedMatMul : +rhs
  C13_PackedMatMul : +scale
  C13_PackedMatMul : +addend
  C13_PackedMatMul : +fused_reduce
  C13_PackedMatMul : +output_data_type
  C13_PackedMatMul : +normalize_attrs()
  C13_PackedMatMul : +ir_attrs()
  C13_PackedMatMul : +infer_type()
  C13_PackedMatMul : +evaluate()
  C13_PackedMatMul : +cost()
  C13_PackedMatMul : +cost_factors()
  class C14_PackedProjectionArgmax["PackedProjectionArgmax"]
  C14_PackedProjectionArgmax : +lhs
  C14_PackedProjectionArgmax : +rhs
  C14_PackedProjectionArgmax : +scale
  C14_PackedProjectionArgmax : +bias
  C14_PackedProjectionArgmax : +partial_stats
  C14_PackedProjectionArgmax : +result_type
  C14_PackedProjectionArgmax : +infer_type()
  class C15_PackedQKVCacheFront["PackedQKVCacheFront"]
  C15_PackedQKVCacheFront : +qkv
  C15_PackedQKVCacheFront : +cos
  C15_PackedQKVCacheFront : +sin
  C15_PackedQKVCacheFront : +state
  C15_PackedQKVCacheFront : +layer_id
  C15_PackedQKVCacheFront : +advance_sequence
  C15_PackedQKVCacheFront : +normalize_attrs()
  C15_PackedQKVCacheFront : +infer_type()
  C15_PackedQKVCacheFront : +infer_effect()
  C15_PackedQKVCacheFront : +evaluate()
  class C16_PackedQKVParallelLinear["PackedQKVParallelLinear"]
  C16_PackedQKVParallelLinear : +input
  C16_PackedQKVParallelLinear : +q_weight
  C16_PackedQKVParallelLinear : +k_weight
  C16_PackedQKVParallelLinear : +v_weight
  C16_PackedQKVParallelLinear : +q_bias
  C16_PackedQKVParallelLinear : +k_bias
  C16_PackedQKVParallelLinear : +normalize_attrs()
  C16_PackedQKVParallelLinear : +ir_attrs()
  C16_PackedQKVParallelLinear : +infer_type()
  C16_PackedQKVParallelLinear : +evaluate()
  C16_PackedQKVParallelLinear : +cost()
  C16_PackedQKVParallelLinear : +cost_factors()
  class C17_RMSPackedQKVParallelLinear["RMSPackedQKVParallelLinear"]
  C17_RMSPackedQKVParallelLinear : +input
  C17_RMSPackedQKVParallelLinear : +q_weight
  C17_RMSPackedQKVParallelLinear : +k_weight
  C17_RMSPackedQKVParallelLinear : +v_weight
  C17_RMSPackedQKVParallelLinear : +q_bias
  C17_RMSPackedQKVParallelLinear : +k_bias
  C17_RMSPackedQKVParallelLinear : +normalize_attrs()
  C17_RMSPackedQKVParallelLinear : +infer_type()
  C17_RMSPackedQKVParallelLinear : +evaluate()
  class C18_PackedQKVParallelLinearCombine["PackedQKVParallelLinearCombine"]
  C18_PackedQKVParallelLinearCombine : +qkv
  C18_PackedQKVParallelLinearCombine : +output_type
  C18_PackedQKVParallelLinearCombine : +normalize_attrs()
  C18_PackedQKVParallelLinearCombine : +infer_type()
  C18_PackedQKVParallelLinearCombine : +evaluate()
  C18_PackedQKVParallelLinearCombine : +cost()
  C18_PackedQKVParallelLinearCombine : +cost_factors()
  class C19_PagedAttentionCombine["PagedAttentionCombine"]
  C19_PagedAttentionCombine : +max_state
  C19_PagedAttentionCombine : +sum_state
  C19_PagedAttentionCombine : +acc_state
  C19_PagedAttentionCombine : +layout
  C19_PagedAttentionCombine : +hidden_size
  C19_PagedAttentionCombine : +output_data_type
  C19_PagedAttentionCombine : +normalize_attrs()
  C19_PagedAttentionCombine : +ir_attrs()
  C19_PagedAttentionCombine : +infer_type()
  C19_PagedAttentionCombine : +evaluate()
  C19_PagedAttentionCombine : +cost_factors()
  C19_PagedAttentionCombine : +cost()
  class C20_PagedAttentionGatedCombine["PagedAttentionGatedCombine"]
  C20_PagedAttentionGatedCombine : +max_state
  C20_PagedAttentionGatedCombine : +sum_state
  C20_PagedAttentionGatedCombine : +acc_state
  C20_PagedAttentionGatedCombine : +gate
  C20_PagedAttentionGatedCombine : +layout
  C20_PagedAttentionGatedCombine : +hidden_size
  C20_PagedAttentionGatedCombine : +normalize_attrs()
  C20_PagedAttentionGatedCombine : +ir_attrs()
  C20_PagedAttentionGatedCombine : +infer_type()
  C20_PagedAttentionGatedCombine : +evaluate()
  C20_PagedAttentionGatedCombine : +cost_factors()
  C20_PagedAttentionGatedCombine : +cost()
  class C21_PagedAttentionPartial["PagedAttentionPartial"]
  C21_PagedAttentionPartial : +q
  C21_PagedAttentionPartial : +state
  C21_PagedAttentionPartial : +layer_id
  C21_PagedAttentionPartial : +scale
  C21_PagedAttentionPartial : +layout
  C21_PagedAttentionPartial : +hidden_size
  C21_PagedAttentionPartial : +normalize_attrs()
  C21_PagedAttentionPartial : +ir_attrs()
  C21_PagedAttentionPartial : +infer_type()
  C21_PagedAttentionPartial : +infer_effect()
  C21_PagedAttentionPartial : +evaluate()
  C21_PagedAttentionPartial : +cost()
  class C22_PagedAttentionSplit["PagedAttentionSplit"]
  C22_PagedAttentionSplit : +q
  C22_PagedAttentionSplit : +state
  C22_PagedAttentionSplit : +layer_id
  C22_PagedAttentionSplit : +scale
  C22_PagedAttentionSplit : +layout
  C22_PagedAttentionSplit : +hidden_size
  C22_PagedAttentionSplit : +normalize_attrs()
  C22_PagedAttentionSplit : +ir_attrs()
  class C23_PartialRmsPackedDenseMatMulGlu["PartialRmsPackedDenseMatMulGlu"]
  C23_PartialRmsPackedDenseMatMulGlu : +raw
  C23_PartialRmsPackedDenseMatMulGlu : +scale
  C23_PartialRmsPackedDenseMatMulGlu : +bias
  C23_PartialRmsPackedDenseMatMulGlu : +gate_weight
  C23_PartialRmsPackedDenseMatMulGlu : +up_weight
  C23_PartialRmsPackedDenseMatMulGlu : +partial_stats
  C23_PartialRmsPackedDenseMatMulGlu : +normalize_attrs()
  C23_PartialRmsPackedDenseMatMulGlu : +infer_type()
  C23_PartialRmsPackedDenseMatMulGlu : +evaluate()
  C23_PartialRmsPackedDenseMatMulGlu : +cost()
  C23_PartialRmsPackedDenseMatMulGlu : +cost_factors()
  class C24_RmsPackedDenseMatMulGlu["RmsPackedDenseMatMulGlu"]
  C24_RmsPackedDenseMatMulGlu : +raw
  C24_RmsPackedDenseMatMulGlu : +scale
  C24_RmsPackedDenseMatMulGlu : +bias
  C24_RmsPackedDenseMatMulGlu : +gate_weight
  C24_RmsPackedDenseMatMulGlu : +up_weight
  C24_RmsPackedDenseMatMulGlu : +epsilon
  C24_RmsPackedDenseMatMulGlu : +normalize_attrs()
  C24_RmsPackedDenseMatMulGlu : +infer_type()
  C24_RmsPackedDenseMatMulGlu : +evaluate()
  C24_RmsPackedDenseMatMulGlu : +cost()
  C24_RmsPackedDenseMatMulGlu : +cost_factors()
  class C25_DispatchedExpertsGateUp["DispatchedExpertsGateUp"]
  C25_DispatchedExpertsGateUp : +supports_broadcast_lifting
  C25_DispatchedExpertsGateUp : +q
  C25_DispatchedExpertsGateUp : +router_expert_ids
  C25_DispatchedExpertsGateUp : +gate_input_scale
  C25_DispatchedExpertsGateUp : +gate_weight
  C25_DispatchedExpertsGateUp : +gate_proj_scale
  C25_DispatchedExpertsGateUp : +normalize_pattern_attr()
  C25_DispatchedExpertsGateUp : +normalize_attrs()
  C25_DispatchedExpertsGateUp : +python_call()
  C25_DispatchedExpertsGateUp : +gate_inputs()
  C25_DispatchedExpertsGateUp : +infer_type()
  C25_DispatchedExpertsGateUp : +evaluate()
  C25_DispatchedExpertsGateUp : +cost_factors()
  class C26_SparseExpertsDownCombine["SparseExpertsDownCombine"]
  C26_SparseExpertsDownCombine : +supports_broadcast_lifting
  C26_SparseExpertsDownCombine : +activations
  C26_SparseExpertsDownCombine : +router_expert_ids
  C26_SparseExpertsDownCombine : +down_input_scale
  C26_SparseExpertsDownCombine : +down_weight
  C26_SparseExpertsDownCombine : +down_proj_scale
  C26_SparseExpertsDownCombine : +normalize_pattern_attr()
  C26_SparseExpertsDownCombine : +python_call()
  C26_SparseExpertsDownCombine : +normalize_attrs()
  C26_SparseExpertsDownCombine : +down_attrs()
  C26_SparseExpertsDownCombine : +combine_inputs()
  C26_SparseExpertsDownCombine : +infer_type()
  C26_SparseExpertsDownCombine : +evaluate()
  C26_SparseExpertsDownCombine : +cost_factors()
  class C27_SplitKDenseGluEpilogue["SplitKDenseGluEpilogue"]
  C27_SplitKDenseGluEpilogue : +supports_broadcast_lifting
  C27_SplitKDenseGluEpilogue : +partial
  C27_SplitKDenseGluEpilogue : +infer_type()
  C27_SplitKDenseGluEpilogue : +evaluate()
  C27_SplitKDenseGluEpilogue : +cost()
  class C28_SplitKDenseGluProjection["SplitKDenseGluProjection"]
  C28_SplitKDenseGluProjection : +supports_broadcast_lifting
  C28_SplitKDenseGluProjection : +value
  C28_SplitKDenseGluProjection : +weight
  C28_SplitKDenseGluProjection : +infer_type()
  C28_SplitKDenseGluProjection : +evaluate()
  C28_SplitKDenseGluProjection : +cost()
  class C29_VectorizedAddNormStats["VectorizedAddNormStats"]
  C29_VectorizedAddNormStats : +local16_order
  C29_VectorizedAddNormStats : +lhs
  C29_VectorizedAddNormStats : +rhs
  C29_VectorizedAddNormStats : +binary_op
  C29_VectorizedAddNormStats : +lhs_pack
  C29_VectorizedAddNormStats : +rhs_pack
  C29_VectorizedAddNormStats : +normalize_attrs()
  C29_VectorizedAddNormStats : +infer_type()
  C29_VectorizedAddNormStats : +evaluate()
  C29_VectorizedAddNormStats : +cost()
  C29_VectorizedAddNormStats : +cost_factors()
  class C30_VectorizedCast["VectorizedCast"]
  C30_VectorizedCast : +const_evaluable
  C30_VectorizedCast : +value
  C30_VectorizedCast : +new_type
  C30_VectorizedCast : +vectorize_axes
  C30_VectorizedCast : +rounding_contract
  C30_VectorizedCast : +normalize_pattern_attr()
  C30_VectorizedCast : +normalize_attrs()
  C30_VectorizedCast : +infer_type()
  C30_VectorizedCast : +evaluate()
  C30_VectorizedCast : +python_attrs()
  C30_VectorizedCast : +cost()
  class C31_VectorizedRoPE["VectorizedRoPE"]
  C31_VectorizedRoPE : +input
  C31_VectorizedRoPE : +cos
  C31_VectorizedRoPE : +sin
  C31_VectorizedRoPE : +rotary_dim
  C31_VectorizedRoPE : +normalize_attrs()
  C31_VectorizedRoPE : +infer_type()
  C31_VectorizedRoPE : +evaluate()
  C31_VectorizedRoPE : +cost_factors()
  C31_VectorizedRoPE : +cost()
  class C32_MatMulResidual["MatMulResidual"]
  C32_MatMulResidual : +value
  C32_MatMulResidual : +weight
  C32_MatMulResidual : +residual
  C32_MatMulResidual : +prefetch_residual
  C32_MatMulResidual : +normalize_attrs()
  C32_MatMulResidual : +infer_type()
  C32_MatMulResidual : +evaluate()
  C32_MatMulResidual : +cost_factors()
  class C33_RmsDenseMatMulGlu["RmsDenseMatMulGlu"]
  C33_RmsDenseMatMulGlu : +value
  C33_RmsDenseMatMulGlu : +norm_weight
  C33_RmsDenseMatMulGlu : +gate_weight
  C33_RmsDenseMatMulGlu : +up_weight
  C33_RmsDenseMatMulGlu : +epsilon
  C33_RmsDenseMatMulGlu : +weight_bias
  C33_RmsDenseMatMulGlu : +normalize_attrs()
  C33_RmsDenseMatMulGlu : +infer_type()
  C33_RmsDenseMatMulGlu : +evaluate()
  C33_RmsDenseMatMulGlu : +cost_factors()
  class C34_RmsLmHeadArgmax["RmsLmHeadArgmax"]
  C34_RmsLmHeadArgmax : +value
  C34_RmsLmHeadArgmax : +norm_weight
  C34_RmsLmHeadArgmax : +weight
  C34_RmsLmHeadArgmax : +epsilon
  C34_RmsLmHeadArgmax : +weight_bias
  C34_RmsLmHeadArgmax : +infer_type()
  C34_RmsLmHeadArgmax : +evaluate()
  C34_RmsLmHeadArgmax : +cost_factors()
  class C35_RmsQkvProj["RmsQkvProj"]
  C35_RmsQkvProj : +hidden
  C35_RmsQkvProj : +norm_weight
  C35_RmsQkvProj : +q_weight
  C35_RmsQkvProj : +k_weight
  C35_RmsQkvProj : +v_weight
  C35_RmsQkvProj : +cosine
  C35_RmsQkvProj : +split_arguments()
  C35_RmsQkvProj : +verify_arity()
  C35_RmsQkvProj : +verify_parameter_types()
  C35_RmsQkvProj : +python_call()
  C35_RmsQkvProj : +infer_effect()
  C35_RmsQkvProj : +normalize_attrs()
  C35_RmsQkvProj : +infer_type()
  C35_RmsQkvProj : +cost_factors()
  C35_RmsQkvProj : +cost()
  C0__Projection <|-- C1__RmsProjection
  C3_Q8Contract <|-- C2_Q8Consumer
  C0__Projection <|-- C32_MatMulResidual
  C1__RmsProjection <|-- C33_RmsDenseMatMulGlu
  C1__RmsProjection <|-- C34_RmsLmHeadArgmax
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/dialects/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L1) | `flagmega.dialects` | 37 | 1 | 2 | 2 | 0 | 3 |
| [`src/flagmega/dialects/ftt/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/__init__.py#L1) | `flagmega.dialects.ftt` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/ftt/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/__init__.py#L1) | `flagmega.dialects.ftt` | 56 | 0 | 0 | 0 | 21 | 0 |
| [`src/flagmega/dialects/ftt/ops/add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1) | `flagmega.dialects.ftt` | 174 | 1 | 9 | 5 | 9 | 3 |
| [`src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L1) | `flagmega.dialects.ftt` | 215 | 1 | 7 | 2 | 10 | 5 |
| [`src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L1) | `flagmega.dialects.ftt` | 164 | 1 | 5 | 2 | 8 | 4 |
| [`src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L1) | `flagmega.dialects.ftt` | 300 | 1 | 8 | 3 | 14 | 9 |
| [`src/flagmega/dialects/ftt/ops/matmul_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L1) | `flagmega.dialects.ftt` | 246 | 1 | 6 | 2 | 13 | 8 |
| [`src/flagmega/dialects/ftt/ops/matmul_promotion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_promotion.py#L1) | `flagmega.dialects.ftt` | 6 | 0 | 0 | 3 | 1 | 0 |
| [`src/flagmega/dialects/ftt/ops/packed_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1) | `flagmega.dialects.ftt` | 308 | 1 | 10 | 4 | 10 | 15 |
| [`src/flagmega/dialects/ftt/ops/packed_projection_argmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L1) | `flagmega.dialects.ftt` | 33 | 1 | 1 | 2 | 5 | 2 |
| [`src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L1) | `flagmega.dialects.ftt` | 111 | 1 | 4 | 2 | 12 | 6 |
| [`src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L1) | `flagmega.dialects.ftt` | 396 | 2 | 10 | 1 | 13 | 18 |
| [`src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L1) | `flagmega.dialects.ftt` | 113 | 1 | 6 | 3 | 6 | 5 |
| [`src/flagmega/dialects/ftt/ops/paged_attention_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L1) | `flagmega.dialects.ftt` | 167 | 1 | 7 | 2 | 11 | 6 |
| [`src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L1) | `flagmega.dialects.ftt` | 65 | 1 | 6 | 1 | 7 | 3 |
| [`src/flagmega/dialects/ftt/ops/paged_attention_partial.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L1) | `flagmega.dialects.ftt` | 134 | 1 | 6 | 2 | 8 | 3 |
| [`src/flagmega/dialects/ftt/ops/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L1) | `flagmega.dialects.ftt` | 38 | 1 | 2 | 1 | 6 | 2 |
| [`src/flagmega/dialects/ftt/ops/paged_attention_split_common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L1) | `flagmega.dialects.ftt` | 262 | 0 | 10 | 2 | 8 | 8 |
| [`src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L1) | `flagmega.dialects.ftt` | 140 | 1 | 6 | 1 | 10 | 3 |
| [`src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1) | `flagmega.dialects.ftt` | 198 | 1 | 11 | 4 | 11 | 7 |
| [`src/flagmega/dialects/ftt/ops/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L1) | `flagmega.dialects.ftt` | 167 | 2 | 16 | 3 | 10 | 3 |
| [`src/flagmega/dialects/ftt/ops/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L1) | `flagmega.dialects.ftt` | 89 | 2 | 7 | 2 | 6 | 4 |
| [`src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L1) | `flagmega.dialects.ftt` | 120 | 1 | 6 | 2 | 10 | 4 |
| [`src/flagmega/dialects/ftt/ops/vectorized_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L1) | `flagmega.dialects.ftt` | 163 | 1 | 6 | 2 | 13 | 8 |
| [`src/flagmega/dialects/ftt/ops/vectorized_rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L1) | `flagmega.dialects.ftt` | 166 | 1 | 5 | 2 | 11 | 13 |
| [`src/flagmega/dialects/ftt/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/__init__.py#L1) | `flagmega.dialects.ftt` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/ftt/passes/decompose_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/decompose_paged_attention.py#L1) | `flagmega.dialects.ftt` | 73 | 0 | 1 | 1 | 6 | 8 |
| [`src/flagmega/dialects/ftt/rules/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/__init__.py#L1) | `flagmega.dialects.ftt` | 19 | 0 | 0 | 1 | 4 | 0 |
| [`src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L1) | `flagmega.dialects.ftt` | 129 | 0 | 4 | 1 | 5 | 8 |
| [`src/flagmega/dialects/ftt/rules/decompose_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1) | `flagmega.dialects.ftt` | 344 | 1 | 12 | 5 | 7 | 7 |
| [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L1) | `flagmega.dialects.ftt` | 205 | 0 | 4 | 1 | 7 | 14 |
| [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1) | `flagmega.dialects.ftt` | 79 | 0 | 2 | 4 | 6 | 4 |
| [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L1) | `flagmega.dialects.ftt` | 125 | 0 | 5 | 2 | 7 | 14 |
| [`src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L1) | `flagmega.dialects.ftt` | 159 | 0 | 6 | 1 | 8 | 14 |
| [`src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L1) | `flagmega.dialects.ftt` | 163 | 0 | 4 | 2 | 7 | 9 |
| [`src/flagmega/dialects/ftt/rules/promote_packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1) | `flagmega.dialects.ftt` | 1148 | 1 | 27 | 2 | 8 | 15 |
| [`src/flagmega/dialects/ftt/rules/vectorize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/__init__.py#L1) | `flagmega.dialects.ftt` | 29 | 0 | 0 | 2 | 10 | 0 |
| [`src/flagmega/dialects/ftt/rules/vectorize/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1) | `flagmega.dialects.ftt` | 13 | 0 | 0 | 10 | 1 | 0 |
| [`src/flagmega/dialects/ftt/rules/vectorize/binary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L1) | `flagmega.dialects.ftt` | 79 | 1 | 3 | 2 | 4 | 2 |
| [`src/flagmega/dialects/ftt/rules/vectorize/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L1) | `flagmega.dialects.ftt` | 164 | 1 | 3 | 2 | 6 | 8 |
| [`src/flagmega/dialects/ftt/rules/vectorize/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L1) | `flagmega.dialects.ftt` | 109 | 1 | 3 | 2 | 4 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L1) | `flagmega.dialects.ftt` | 147 | 1 | 3 | 2 | 6 | 10 |
| [`src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L1) | `flagmega.dialects.ftt` | 83 | 1 | 3 | 2 | 6 | 7 |
| [`src/flagmega/dialects/ftt/rules/vectorize/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L1) | `flagmega.dialects.ftt` | 67 | 1 | 4 | 2 | 9 | 3 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L1) | `flagmega.dialects.ftt` | 47 | 0 | 1 | 2 | 11 | 1 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L1) | `flagmega.dialects.ftt` | 311 | 0 | 15 | 1 | 8 | 9 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py#L1) | `flagmega.dialects.ftt` | 49 | 0 | 1 | 1 | 4 | 3 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L1) | `flagmega.dialects.ftt` | 155 | 0 | 3 | 1 | 7 | 10 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L1) | `flagmega.dialects.ftt` | 194 | 0 | 11 | 1 | 7 | 6 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L1) | `flagmega.dialects.ftt` | 179 | 0 | 10 | 1 | 4 | 6 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py#L1) | `flagmega.dialects.ftt` | 73 | 0 | 1 | 1 | 7 | 8 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L1) | `flagmega.dialects.ftt` | 60 | 0 | 4 | 1 | 2 | 4 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py#L1) | `flagmega.dialects.ftt` | 47 | 0 | 1 | 1 | 4 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py#L1) | `flagmega.dialects.ftt` | 57 | 0 | 1 | 1 | 4 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py#L1) | `flagmega.dialects.ftt` | 71 | 0 | 2 | 1 | 5 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L1) | `flagmega.dialects.ftt` | 273 | 0 | 13 | 1 | 4 | 4 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py#L1) | `flagmega.dialects.ftt` | 51 | 0 | 1 | 1 | 4 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1) | `flagmega.dialects.ftt` | 41 | 0 | 1 | 8 | 2 | 7 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py#L1) | `flagmega.dialects.ftt` | 39 | 0 | 1 | 1 | 4 | 3 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L1) | `flagmega.dialects.ftt` | 215 | 0 | 13 | 1 | 4 | 8 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L1) | `flagmega.dialects.ftt` | 126 | 0 | 5 | 1 | 6 | 9 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py#L1) | `flagmega.dialects.ftt` | 67 | 0 | 1 | 1 | 4 | 6 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L1) | `flagmega.dialects.ftt` | 130 | 0 | 4 | 1 | 8 | 5 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py#L1) | `flagmega.dialects.ftt` | 40 | 0 | 1 | 1 | 7 | 4 |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L1) | `flagmega.dialects.ftt` | 113 | 0 | 6 | 1 | 6 | 2 |
| [`src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L1) | `flagmega.dialects.ftt` | 227 | 2 | 6 | 2 | 9 | 7 |
| [`src/flagmega/dialects/ftt/rules/vectorize/unary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L1) | `flagmega.dialects.ftt` | 78 | 1 | 3 | 2 | 5 | 2 |
| [`src/flagmega/dialects/ftt/rules/vectorize/utility.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1) | `flagmega.dialects.ftt` | 245 | 0 | 9 | 17 | 7 | 7 |
| [`src/flagmega/dialects/ftt/services.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/services.py#L1) | `flagmega.dialects.ftt` | 58 | 0 | 1 | 1 | 16 | 1 |
| [`src/flagmega/dialects/hardware/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/__init__.py#L1) | `flagmega.dialects.hardware` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/__init__.py#L1) | `flagmega.dialects.hardware` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/__init__.py#L1) | `flagmega.dialects.hardware` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm120/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/__init__.py#L1) | `flagmega.dialects.hardware` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py#L1) | `flagmega.dialects.hardware` | 7 | 0 | 0 | 2 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py#L1) | `flagmega.dialects.hardware` | 16 | 0 | 1 | 2 | 0 | 1 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/__init__.py#L1) | `flagmega.dialects.hardware` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/__init__.py#L1) | `flagmega.dialects.hardware` | 7 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1) | `flagmega.dialects.hardware` | 272 | 0 | 10 | 4 | 5 | 11 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L1) | `flagmega.dialects.hardware` | 188 | 5 | 15 | 1 | 8 | 11 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L1) | `flagmega.dialects.hardware` | 215 | 2 | 17 | 1 | 7 | 5 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py#L1) | `flagmega.dialects.hardware` | 94 | 0 | 1 | 2 | 1 | 2 |
| [`src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1) | `flagmega.dialects.hardware` | 36 | 0 | 2 | 6 | 1 | 4 |
| [`src/flagmega/dialects/hardware/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/__init__.py#L1) | `flagmega.dialects.hardware` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/__init__.py#L1) | `flagmega.dialects.hardware` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/hardware/spacemit/k3/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/__init__.py#L1) | `flagmega.dialects.hardware` | 79 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L1) | `flagmega.dialects.hardware` | 551 | 1 | 28 | 3 | 5 | 14 |
| [`src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L1) | `flagmega.dialects.hardware` | 343 | 5 | 14 | 1 | 10 | 4 |
| [`src/flagmega/dialects/models/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/__init__.py#L1) | `flagmega.dialects.models` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/models/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/__init__.py#L1) | `flagmega.dialects.models` | 7 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L1) | `flagmega.dialects.models` | 156 | 1 | 4 | 1 | 7 | 9 |
| [`src/flagmega/dialects/models/ops/qwen3_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L1) | `flagmega.dialects.models` | 155 | 1 | 6 | 1 | 5 | 6 |
| [`src/flagmega/dialects/models/ops/qwen4_hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L1) | `flagmega.dialects.models` | 139 | 1 | 5 | 1 | 5 | 7 |
| [`src/flagmega/dialects/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/__init__.py#L1) | `flagmega.dialects.quantized` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/__init__.py#L1) | `flagmega.dialects.quantized` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/__init__.py#L1) | `flagmega.dialects.quantized` | 16 | 0 | 0 | 0 | 9 | 0 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1) | `flagmega.dialects.quantized` | 88 | 1 | 5 | 4 | 6 | 2 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1) | `flagmega.dialects.quantized` | 150 | 2 | 4 | 13 | 6 | 10 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L1) | `flagmega.dialects.quantized` | 56 | 1 | 4 | 2 | 7 | 2 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L1) | `flagmega.dialects.quantized` | 222 | 2 | 13 | 3 | 8 | 7 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py#L1) | `flagmega.dialects.quantized` | 27 | 1 | 1 | 1 | 5 | 2 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py#L1) | `flagmega.dialects.quantized` | 22 | 1 | 0 | 1 | 4 | 0 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py#L1) | `flagmega.dialects.quantized` | 20 | 1 | 0 | 1 | 4 | 0 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L1) | `flagmega.dialects.quantized` | 58 | 1 | 3 | 1 | 7 | 2 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L1) | `flagmega.dialects.quantized` | 74 | 0 | 10 | 3 | 4 | 3 |
| [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L1) | `flagmega.dialects.quantized` | 39 | 1 | 4 | 1 | 8 | 2 |
| [`src/flagmega/dialects/quantized/nvfp4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/__init__.py#L1) | `flagmega.dialects.quantized` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/quantized/nvfp4/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/__init__.py#L1) | `flagmega.dialects.quantized` | 5 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/dialects/quantized/nvfp4/ops/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L1) | `flagmega.dialects.quantized` | 26 | 0 | 1 | 3 | 0 | 4 |
| [`src/flagmega/dialects/quantized/nvfp4/ops/ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1) | `flagmega.dialects.quantized` | 124 | 3 | 8 | 4 | 8 | 3 |
| [`src/flagmega/dialects/quantized/nvfp4/ops/packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L1) | `flagmega.dialects.quantized` | 70 | 2 | 7 | 1 | 5 | 3 |
| [`src/flagmega/dialects/quantized/q6_k_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/__init__.py#L1) | `flagmega.dialects.quantized` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/dialects/quantized/q6_k_q8_1/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/__init__.py#L1) | `flagmega.dialects.quantized` | 5 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L1) | `flagmega.dialects.quantized` | 44 | 1 | 4 | 3 | 7 | 2 |

## Module inventory

??? note "src/flagmega/dialects/__init__.py"

    [`src/flagmega/dialects/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L1)

    Built-in dialect registration.

    **Classes**

    - [`DialectSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L10)
        - Fields `name: str`, `ops_module: str`, `rules_module: str | None = None`

    **Functions and methods**

    - [`register_builtin_dialect_ops() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L28) · C901 2
    - [`register_builtin_dialects() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L33) · C901 3

??? note "src/flagmega/dialects/ftt/__init__.py"

    [`src/flagmega/dialects/ftt/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/__init__.py#L1)

    FTT dialect.

??? note "src/flagmega/dialects/ftt/ops/__init__.py"

    [`src/flagmega/dialects/ftt/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/__init__.py#L1)

    Target-independent FTT representation operations.

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.ops.gather_reduce_add_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.ops.gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.ops.gather_reduce_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.ops.matmul_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_projection_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_qkv_cache_front`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_qkv_parallel_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_qkv_parallel_linear_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L1)
    - [`flagmega.dialects.ftt.ops.paged_attention_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L1)
    - [`flagmega.dialects.ftt.ops.paged_attention_gated_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L1)
    - [`flagmega.dialects.ftt.ops.paged_attention_partial`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L1)
    - [`flagmega.dialects.ftt.ops.paged_attention_split`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L1)
    - [`flagmega.dialects.ftt.ops.partial_rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.dialects.ftt.ops.rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.dialects.ftt.ops.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L1)
    - [`flagmega.dialects.ftt.ops.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L1)

??? note "src/flagmega/dialects/ftt/ops/add_norm_stats.py"

    [`src/flagmega/dialects/ftt/ops/add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)

    Residual addition and normalization statistics with optional Sum materialization.

    **Classes**

    - [`AddNormStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L36) · Bases `OpDefinition` · Add a materialized or Sum-partial input and publish value plus statistics.
        - Fields `input = input_parameter(is_tensor())`, `addend = input_parameter(is_tensor())`, `axis = attribute_parameter()`, `use_mean = attribute_parameter()`, `inplace_output_parameters = (addend, None)`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L52) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L60) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L75) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L92) · C901 2
        - [`cost_factors(cls, inputs: Sequence[Node], attrs: Mapping[str, object], return_type: IRType) -> OpCostFactors | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L113) · C901 3 · Describe partial materialization over the requested output region.

    **Functions and methods**

    - [`_typed_node(node_id: str, value_type: IRType) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L156) · C901 1
    - [`_local_cost_tensor(value: IRType) -> TensorType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L160) · C901 1
    - [`_fixed_tensor_nbytes(value: TensorType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L166) · C901 1
    - [`_sum_optional(lhs: int | None, rhs: int | None) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L170) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.schemas.partial_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/partial_materialization.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py"

    [`src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L1)

    Fused partial materialization, residual add, and normalization apply.

    **Classes**

    - [`GatherReduceAddNormApply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L42) · Bases `OpDefinition` · Materialize a Sum-partial value and normalize the residual result.
        - Fields `input = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `addend = input_parameter(is_tensor(), memory_effect=MemoryEffect.CHIP_READ)`, `scale = input_parameter(is_tensor(), memory_effect=MemoryEffect.CHIP_READ)`, `bias = input_parameter(is_tensor(), memory_effect=MemoryEffect.CHIP_READ)`, `axis = attribute_parameter()`, `epsilon = attribute_parameter()`, `use_mean = attribute_parameter()`, `round_before_scale = attribute_parameter(default=False)`, `output_dtype = attribute_parameter(default=None)`, `input_dtype = attribute_parameter(default=None)`, `has_bias = attribute_parameter(default=True)`, `inplace_output_parameters = (addend, None)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE, MemoryEffect.CHIP_WRITE)`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L71) · C901 3
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L99) · C901 4
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L136) · C901 5
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L177) · C901 2

    **Functions and methods**

    - [`_norm_attrs(attrs: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L196) · C901 1
    - [`_typed_node(node_id: str, value_type: IRType) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L207) · C901 1
    - [`_sum_optional(lhs: int | None, rhs: int | None) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L211) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py"

    [`src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L1)

    Fused partial-statistics reduction and normalization apply.

    **Classes**

    - [`GatherReduceNormApply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L34) · Bases `OpDefinition` · Consume compact Sum-partial statistics without materializing a copy.
        - Fields `partial_stats = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `value = input_parameter(is_tensor(), name='input')`, `scale = input_parameter(is_tensor())`, `bias = input_parameter(is_tensor())`, `materialized_stats_type = attribute_parameter()`, `axis = attribute_parameter()`, `epsilon = attribute_parameter()`, `use_mean = attribute_parameter()`, `round_before_scale = attribute_parameter(default=False)`, `output_dtype = attribute_parameter(default=None)`, `input_dtype = attribute_parameter(default=None)`, `has_bias = attribute_parameter(default=True)`, `inplace_input_parameters = (value,)`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L58) · C901 4
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L91) · C901 4
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L114) · C901 3
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L136) · C901 1

    **Functions and methods**

    - [`_norm_attrs(attrs: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L153) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py"

    [`src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L1)

    Fused partial-QKV reduction, normalization, RoPE, and cache update.

    **Classes**

    - [`GatherReduceQKVRoPEWithCache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L46) · Bases `OpDefinition` · Consume compact Sum-partial Q/K/V without materializing their sums.
        - Fields `qkv = input_parameter(is_tuple(), memory_effect=MemoryEffect.CHIP_READ.across_partial_owners())`, `q_scale = input_parameter(is_tensor())`, `k_scale = input_parameter(is_tensor())`, `q_bias = input_parameter(is_tensor())`, `k_bias = input_parameter(is_tensor())`, `cos = input_parameter(is_tensor())`, `sin = input_parameter(is_tensor())`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(8))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `advance_sequence = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.BOOL), parameter_kind=ParameterKind.ATTRIBUTE)`, `materialized_qkv_type = attribute_parameter()`, `logical_qkv_type = attribute_parameter()`, `q_axis = attribute_parameter()`, `q_epsilon = attribute_parameter()`, `q_use_mean = attribute_parameter()`, `q_round_before_scale = attribute_parameter(default=False)`, `k_axis = attribute_parameter()`, `k_epsilon = attribute_parameter()`, `k_use_mean = attribute_parameter()`, `k_round_before_scale = attribute_parameter(default=False)`, `round_qk_intermediates = attribute_parameter(default=True)`, `rotary_dim = attribute_parameter(default=None)`, `qkv_layout = attribute_parameter()`, `attention_layout = attribute_parameter()`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L107) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L122) · C901 5
        - [`infer_effect(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> Effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L144) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L148) · C901 2
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L179) · C901 1

    **Functions and methods**

    - [`_base_qkv_attrs(attrs: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L193) · C901 1
    - [`_validate_partial_and_view_types(partial: TupleType, materialized: TupleType, logical: TupleType, *, allow_local_subview: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L217) · C901 9
    - [`_reshape_physical_value(value, value_type: IRType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L287) · C901 3

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.packed_qkv_parallel_linear_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.attention.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/qkv_rope_with_cache.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.ops.tensors.reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/reshape.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/matmul_norm_stats.py"

    [`src/flagmega/dialects/ftt/ops/matmul_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L1)

    Dense matmul with explicit residual value and additive statistics results.

    **Classes**

    - [`MatMulNormStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L37) · Bases `OpDefinition` · A directly implementable matmul/materialize/add/statistics operation.
        - Fields `const_evaluable = True`, `lhs = input_parameter(is_tensor())`, `rhs = input_parameter(is_tensor())`, `addend = input_parameter(is_tensor())`, `transpose_a = attribute_parameter(default=False)`, `transpose_b = attribute_parameter(default=False)`, `rhs_layout = attribute_parameter(default=None)`, `axis = attribute_parameter()`, `use_mean = attribute_parameter()`, `addend_cast_dtypes = attribute_parameter(default=())`, `output_data_type = attribute_parameter(default=None)`, `reduction_order = attribute_parameter(default='relaxed')`, `inplace_output_parameters = (addend, None)`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L55) · C901 6
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L89) · C901 6
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L131) · C901 8
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L185) · C901 2
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L201) · C901 5 · Price the local epilogue without an intermediate projection load/store.

    **Functions and methods**

    - [`_sum_optional(lhs: int | None, rhs: int | None) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L242) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.ops.matmul_promotion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_promotion.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/matmul_promotion.py"

    [`src/flagmega/dialects/ftt/ops/matmul_promotion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_promotion.py#L1)

    Projection promotion used by FTT ops.

    **Internal imports**

    - [`flagmega.ir.fusion.projection_promotion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_promotion.py#L1)

??? note "src/flagmega/dialects/ftt/ops/packed_matmul.py"

    [`src/flagmega/dialects/ftt/ops/packed_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1)

    Matrix multiplication over a typed-vector packed RHS.

    **Classes**

    - [`PackedMatMul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L38) · Bases `OpDefinition` · ``lhs @ rhs`` with an typed-vector RHS.
        - Fields `lhs = input_parameter(is_tensor())`, `rhs = input_parameter(is_tensor())`, `scale = input_parameter(_OPTIONAL_TENSOR)`, `addend = input_parameter(_OPTIONAL_TENSOR)`, `fused_reduce = attribute_parameter(default=False)`, `output_data_type = attribute_parameter(default=DType.FLOAT32)`, `rhs_layout = attribute_parameter(default='k_major')`, `reduction_order = attribute_parameter(default='relaxed')`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L58) · C901 2
        - [`ir_attrs(cls, attrs: Mapping[str, object]) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L71) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L80) · C901 15
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L141) · C901 3
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L172) · C901 1
        - [`cost_factors(cls, inputs: Sequence[Node], attrs: Mapping[str, object], return_type: IRType) -> OpCostFactors | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L179) · C901 10 · Describe the K-major SIMT GEMV candidate in target-scalable units.

    **Functions and methods**

    - [`_verify_packed_matmul_epilogue(cls, inputs, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L273) · C901 7
    - [`_local_cost_tensor(value: IRType) -> TensorType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L294) · C901 1
    - [`_fixed_tensor_nbytes(value: TensorType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L300) · C901 1
    - [`_ceil_div(value: int, divisor: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L304) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/distributed/boxing.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)
    - [`flagmega.ir.types.vector_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/vector_layout.py#L1)

??? note "src/flagmega/dialects/ftt/ops/packed_projection_argmax.py"

    [`src/flagmega/dialects/ftt/ops/packed_projection_argmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L1)

    Operand and result signature for the selected packed projection epilogue.

    **Classes**

    - [`PackedProjectionArgmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L16) · Bases `OpDefinition` · Selected TIR dispatch for a closed packed projection and greedy sample.
        - Fields `lhs = input_parameter(is_tensor())`, `rhs = input_parameter(is_tensor())`, `scale = input_parameter(_OPTIONAL_TENSOR)`, `bias = input_parameter(_OPTIONAL_TENSOR)`, `partial_stats = input_parameter(_OPTIONAL_TENSOR, memory_effect=MemoryEffect.READ.across_partial_owners())`, `result_type = attribute_parameter()`, `norm = attribute_parameter(default={})`, `round_logits = attribute_parameter(default=False)`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L29) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py"

    [`src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L1)

    Reduce packed projection partials and publish rotary Q and paged K/V.

    **Classes**

    - [`PackedQKVCacheFront`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L32) · Bases `OpDefinition` · Reduce in FP32, round once to projection precision, then rotate and append.
        - Fields `qkv = input_parameter(is_tuple(), memory_effect=MemoryEffect.CHIP_READ.across_partial_owners())`, `cos = input_parameter(is_tensor())`, `sin = input_parameter(is_tensor())`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(4))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `advance_sequence = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.BOOL), parameter_kind=ParameterKind.ATTRIBUTE)`, `materialized_qkv_type = attribute_parameter()`, `logical_qkv_type = attribute_parameter()`, `rotary_dim = attribute_parameter(default=None)`, `reuse_slot_mapping = attribute_parameter(default=False)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE, MemoryEffect.NONE)`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L52) · C901 4
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L62) · C901 6
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L86) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L90) · C901 4

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.gather_reduce_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_qkv_parallel_linear_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.attention.update_paged_attention_kv_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/update_paged_attention_kv_cache.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py"

    [`src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L1)

    Q/K/V projection over three independent K-major VectorType weights.

    **Classes**

    - [`PackedQKVParallelLinear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L48) · Bases `OpDefinition`
        - Fields `input = input_parameter(is_tensor() & has_rank(2))`, `q_weight = input_parameter(is_tensor() & has_rank(2))`, `k_weight = input_parameter(is_tensor() & has_rank(2))`, `v_weight = input_parameter(is_tensor() & has_rank(2))`, `q_bias = input_parameter(_OPTIONAL_TENSOR)`, `k_bias = input_parameter(_OPTIONAL_TENSOR)`, `v_bias = input_parameter(_OPTIONAL_TENSOR)`, `q_input_scale = input_parameter(_OPTIONAL_TENSOR)`, `k_input_scale = input_parameter(_OPTIONAL_TENSOR)`, `v_input_scale = input_parameter(_OPTIONAL_TENSOR)`, `q_weight_scale = input_parameter(_OPTIONAL_TENSOR)`, `k_weight_scale = input_parameter(_OPTIONAL_TENSOR)`, `v_weight_scale = input_parameter(_OPTIONAL_TENSOR)`, `num_heads = attribute_parameter()`, `num_kv_heads = attribute_parameter()`, `output_data_type = attribute_parameter()`, `rhs_layout = attribute_parameter(default='k_major')`, `reduction_order = attribute_parameter(default='relaxed')`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L69) · C901 4
        - [`ir_attrs(cls, attrs: Mapping[str, object]) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L87) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L97) · C901 18
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L196) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L232) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L236) · C901 7
    - [`RMSPackedQKVParallelLinear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L300) · Bases `OpDefinition` · Stage a BF16 RMS-normalized activation before a packed QKV projection.
        - Fields `input = input_parameter(is_tensor() & has_rank(2))`, `q_weight = input_parameter(is_tensor() & has_rank(2))`, `k_weight = input_parameter(is_tensor() & has_rank(2))`, `v_weight = input_parameter(is_tensor() & has_rank(2))`, `q_bias = input_parameter(is_none())`, `k_bias = input_parameter(is_none())`, `v_bias = input_parameter(is_none())`, `q_input_scale = input_parameter(is_none())`, `k_input_scale = input_parameter(is_none())`, `v_input_scale = input_parameter(is_none())`, `q_weight_scale = input_parameter(is_none())`, `k_weight_scale = input_parameter(is_none())`, `v_weight_scale = input_parameter(is_none())`, `norm_scale = input_parameter(is_tensor() & has_rank(1))`, `norm_stats = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `num_heads = attribute_parameter()`, `num_kv_heads = attribute_parameter()`, `output_data_type = attribute_parameter()`, `rhs_layout = attribute_parameter(default='k_major')`, `reduction_order = attribute_parameter(default='relaxed')`, `epsilon = attribute_parameter()`, `round_before_scale = attribute_parameter()`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L327) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L340) · C901 4
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L384) · C901 2

    **Functions and methods**

    - [`_unpack_k_major(value, value_type: TensorType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear.py#L288) · C901 2

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.packed_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.nn.matmul.qkv_parallel_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/matmul/qkv_parallel_linear.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.ops.tensors.bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/bitcast.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py"

    [`src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L1)

    Materialize the coupled optional split-K results of packed Q/K/V.

    **Classes**

    - [`PackedQKVParallelLinearCombine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L35) · Bases `OpDefinition` · Sum Q/K/V components, then round to each materialized result dtype.
        - Fields `qkv = input_parameter(is_ir_type())`, `output_type = attribute_parameter(positional=True)`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L46) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L53) · C901 2
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L62) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L70) · C901 2
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L88) · C901 5

    **Functions and methods**

    - [`_sum_optional(values: tuple[int | None, ...]) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_parallel_linear_combine.py#L109) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.partial_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/partial_materialization.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/paged_attention_combine.py"

    [`src/flagmega/dialects/ftt/ops/paged_attention_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L1)

    Merge explicit paged-attention online-softmax states.

    **Classes**

    - [`PagedAttentionCombine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L43) · Bases `OpDefinition`
        - Fields `max_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `sum_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `acc_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `layout = attribute_parameter()`, `hidden_size = attribute_parameter()`, `output_data_type = attribute_parameter()`, `output_type = attribute_parameter()`, `split_hierarchy_axis = attribute_parameter()`, `split_count = attribute_parameter()`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L55) · C901 6
        - [`ir_attrs(cls, attrs: Mapping[str, object]) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L81) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L88) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L102) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L114) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L118) · C901 1

    **Functions and methods**

    - [`combine_cost_factors(inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L131) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.paged_attention_split_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/distributed/boxing.py#L1)
    - [`flagmega.ir.ops.nn.attention.attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/attention_layout.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py"

    [`src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L1)

    Materialize split attention and apply an explicit sigmoid gate.

    **Classes**

    - [`PagedAttentionGatedCombine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L18) · Bases `OpDefinition`
        - Fields `max_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `sum_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `acc_state = input_parameter(is_tensor(), memory_effect=MemoryEffect.READ.across_partial_owners())`, `gate = input_parameter(is_tensor())`, `layout = attribute_parameter()`, `hidden_size = attribute_parameter()`, `output_data_type = attribute_parameter()`, `output_type = attribute_parameter()`, `split_hierarchy_axis = attribute_parameter()`, `split_count = attribute_parameter()`
        - [`normalize_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L31) · C901 1
        - [`ir_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L35) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L39) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L50) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L57) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_gated_combine.py#L61) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.paged_attention_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_combine.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/paged_attention_partial.py"

    [`src/flagmega/dialects/ftt/ops/paged_attention_partial.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L1)

    Explicit per-partition online-softmax states for paged attention.

    **Classes**

    - [`PagedAttentionPartial`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L38) · Bases `OpDefinition`
        - Fields `q = input_parameter(is_tensor() & has_rank(3))`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ.partitioned_by_argument(2))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `scale = attribute_parameter()`, `layout = attribute_parameter()`, `hidden_size = attribute_parameter()`, `probability_rounding = attribute_parameter(default='normalized')`, `softmax_block_size = attribute_parameter(default=64)`, `softmax_traversal = attribute_parameter(default='forward')`, `split_hierarchy_axis = attribute_parameter()`, `split_count = attribute_parameter()`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L59) · C901 3
        - [`ir_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L75) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L79) · C901 1
        - [`infer_effect(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> Effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L90) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L94) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L117) · C901 2

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.paged_attention_split_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.attention.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/paged_attention_split.py"

    [`src/flagmega/dialects/ftt/ops/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L1)

    Single-owner paged attention with an implementation-owned split workspace.

    **Classes**

    - [`PagedAttentionSplit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L15) · Bases `PagedAttention` · A complete decode attention result with no distributed partials.
        - Fields `q = input_parameter(is_tensor() & has_rank(3))`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ.partitioned_by_argument(2))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `scale = attribute_parameter()`, `layout = attribute_parameter()`, `hidden_size = attribute_parameter()`, `probability_rounding = attribute_parameter(default='none')`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L29) · C901 2
        - [`ir_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split.py#L36) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.attention.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/paged_attention.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/paged_attention_split_common.py"

    [`src/flagmega/dialects/ftt/ops/paged_attention_split_common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L1)

    Shared type/value utilities for explicit paged-attention split states.

    **Functions and methods**

    - [`create_partial_state_type(attention_type: IRType, layout: Sequence[str], hidden_size: int, split_hierarchy_axis: int, split_count: int) -> TupleType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L17) · C901 5 · Create the reference FP32 max/sum/acc partial-state tuple.
    - [`create_combine_output_type(max_state: IRType, sum_state: IRType, acc_state: IRType, layout: Sequence[str], hidden_size: int, output_data_type: DataType, output_type: IRType, split_hierarchy_axis: int, split_count: int) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L81) · C901 8 · Validate and discharge P(Max)/P(Sum)/P(Sum) into ``output_type``.
    - [`can_combine_to(partial_state: DistributedType, output_type: DistributedType, split_hierarchy_axis: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L154) · C901 7 · Port reference ``PagedAttentionSplitTypeUtility.CanCombineTo``.
    - [`hierarchy_axis_policies(policies: Sequence[object], placement_rank: int) -> tuple[int | None, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L179) · C901 6
    - [`uses_hierarchy_axis(policy: object, hierarchy_axis: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L193) · C901 3
    - [`unpack_dim_to_scalar(value, value_type: TensorType, dim_axis: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L201) · C901 2
    - [`pack_dim_from_scalar(value, dtype: DataType, dim_axis: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L214) · C901 2
    - [`_layout_axes(layout: Sequence[str]) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L227) · C901 2
    - [`_require_split_count(axis: int, count: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L234) · C901 3
    - [`_require_hidden_size(shape: Sequence[object], head_axis: int, dim_axis: int, hidden_size: int, lanes: int=1) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_split_common.py#L241) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py"

    [`src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L1)

    Sum-partial RMS statistics, complete-row BF16 normalization, and packed GLU.

    **Classes**

    - [`PartialRmsPackedDenseMatMulGlu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L48) · Bases `OpDefinition` · Consume actual Sum-partial owners; the sixth input is not broadcast data.
        - Fields `raw = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `scale = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `bias = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `gate_weight = input_parameter(is_tensor() & has_rank(4))`, `up_weight = input_parameter(is_tensor() & has_rank(4))`, `partial_stats = input_parameter(is_tensor() & has_rank(3), memory_effect=MemoryEffect.READ.across_partial_owners())`, `epsilon = attribute_parameter()`, `norm_tree_group_size = attribute_parameter()`, `norm_partial_group_size = attribute_parameter()`, `norm_math_mode = attribute_parameter(default='fast')`, `round_before_scale = attribute_parameter(default=False)`, `activation = attribute_parameter(default='silu')`, `round_activation = attribute_parameter(default=True)`, `gate_clamp_max = attribute_parameter(default=None)`, `up_clamp = attribute_parameter(default=None)`, `packed_layout = attribute_parameter(default='k_major_n8_k16')`, `reduction_order = attribute_parameter(default='relaxed')`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L80) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L84) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L106) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L117) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L123) · C901 3

    **Functions and methods**

    - [`_compatible_statistics_domain(partial, statistics)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/partial_rms_packed_dense_matmul_glu.py#L31) · C901 3

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.matmul.packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/matmul/packed_dense_matmul_glu.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py"

    [`src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1)

    Complete-row RMS, a BF16 materialization, and packed dense GLU.

    **Classes**

    - [`RmsPackedDenseMatMulGlu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L28) · Bases `OpDefinition` · The raw operand is normalized before the inner GLU.
        - Fields `raw = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `scale = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `bias = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `gate_weight = input_parameter(is_tensor() & has_rank(4))`, `up_weight = input_parameter(is_tensor() & has_rank(4))`, `epsilon = attribute_parameter()`, `norm_tree_group_size = attribute_parameter()`, `norm_partial_group_size = attribute_parameter()`, `norm_math_mode = attribute_parameter(default='fast')`, `round_before_scale = attribute_parameter(default=False)`, `activation = attribute_parameter(default='silu')`, `round_activation = attribute_parameter(default=True)`, `gate_clamp_max = attribute_parameter(default=None)`, `up_clamp = attribute_parameter(default=None)`, `packed_layout = attribute_parameter(default='k_major_n8_k16')`, `reduction_order = attribute_parameter(default='relaxed')`, `supports_broadcast_lifting = False`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L57) · C901 4
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L75) · C901 7
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L99) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L109) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L115) · C901 3

    **Functions and methods**

    - [`norm_stats_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L133) · C901 1
    - [`hierarchical_square_sum(raw, attrs, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L139) · C901 3 · Separate-RN hierarchy reference, not a bit oracle for fast native FMA.
    - [`evaluate_rms(raw, square_sum, scale, bias, attrs, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L156) · C901 2
    - [`norm_apply_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L164) · C901 1
    - [`glu_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L172) · C901 1
    - [`composition_nodes(inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L180) · C901 1 · Typed reference composition, also reused by selection's shape proof.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.matmul.packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/matmul/packed_dense_matmul_glu.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/sparse_experts.py"

    [`src/flagmega/dialects/ftt/ops/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L1)

    Owner-local fusions of independently distributed expert stages.

    **Classes**

    - [`DispatchedExpertsGateUp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L25) · Bases `OpDefinition`
        - Fields `supports_broadcast_lifting = False`, `q = input_parameter(floating_tensor(2, packed=True))`, `router_expert_ids = input_parameter(ROUTER_IDS)`, `gate_input_scale = input_parameter(EXPERT_SCALE)`, `gate_weight = input_parameter(floating_tensor(3))`, `gate_proj_scale = input_parameter(EXPERT_SCALE)`, `up_input_scale = input_parameter(EXPERT_SCALE)`, `up_weight = input_parameter(floating_tensor(3))`, `up_proj_scale = input_parameter(EXPERT_SCALE)`, `output_dtype = attribute_parameter(default=None)`, `round_projections = attribute_parameter(default=False)`, `round_activation = attribute_parameter(default=False)`, `gate_clamp_max = attribute_parameter(default=None)`, `up_clamp = attribute_parameter(default=None)`, `weight_block_n = attribute_parameter(default=128)`, `weight_block_k = attribute_parameter(default=128)`, `reduction_order = attribute_parameter(default='relaxed')`
        - [`normalize_pattern_attr(cls, name, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L27) · C901 2
        - [`normalize_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L55) · C901 1
        - [`python_call(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L59) · C901 1
        - [`gate_inputs(cls, inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L63) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L67) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L71) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L79) · C901 1
    - [`SparseExpertsDownCombine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L85) · Bases `OpDefinition`
        - Fields `supports_broadcast_lifting = False`, `activations = input_parameter(floating_tensor(3, packed=True))`, `router_expert_ids = input_parameter(ROUTER_IDS)`, `down_input_scale = input_parameter(EXPERT_SCALE)`, `down_weight = input_parameter(floating_tensor(3))`, `down_proj_scale = input_parameter(EXPERT_SCALE)`, `router_expert_weights = input_parameter(floating_tensor(2))`, `round_projection = attribute_parameter(default=False)`, `output_dtype = attribute_parameter(default=None)`, `round_weighted_output = attribute_parameter(default=False)`, `cast_output = attribute_parameter(default=False)`, `weight_block_n = attribute_parameter(default=128)`, `weight_block_k = attribute_parameter(default=128)`, `reduction_order = attribute_parameter(default='relaxed')`
        - [`normalize_pattern_attr(cls, name, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L87) · C901 2
        - [`python_call(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L112) · C901 1
        - [`normalize_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L116) · C901 2
        - [`down_attrs(cls, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L126) · C901 1
        - [`combine_inputs(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L133) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L137) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L147) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L156) · C901 2

    **Functions and methods**

    - [`stage(definition, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L17) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_common.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_dispatch.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_gate_up.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/dialects/ftt/ops/split_k_dense_glu.py"

    [`src/flagmega/dialects/ftt/ops/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L1)

    Explicit FP32 split projection and BF16-rounded complete GLU boundary.

    **Classes**

    - [`SplitKDenseGluProjection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L22) · Bases `OpDefinition`
        - Fields `supports_broadcast_lifting = False`, `value = input_parameter(is_tensor() & has_rank(2))`, `weight = input_parameter(is_tensor() & has_rank(2))`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L28) · C901 4
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L44) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L51) · C901 1
    - [`SplitKDenseGluEpilogue`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L58) · Bases `OpDefinition`
        - Fields `supports_broadcast_lifting = False`, `partial = input_parameter(is_tensor() & has_rank(2))`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L63) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L76) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L84) · C901 1

    **Functions and methods**

    - [`_shape(value, dtype, shape, label)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L12) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py"

    [`src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L1)

    Packed residual addition with explicit ordered owner-local statistics.

    **Classes**

    - [`VectorizedAddNormStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L36) · Bases `OpDefinition`
        - Fields `local16_order = LOCAL16_ORDER`, `lhs = input_parameter(is_tensor())`, `rhs = input_parameter(is_tensor())`, `binary_op = attribute_parameter(default='add')`, `lhs_pack = attribute_parameter(default=None)`, `rhs_pack = attribute_parameter(default=None)`, `result_unpack = attribute_parameter(default=None)`, `axis = attribute_parameter(default=-1)`, `use_mean = attribute_parameter(default=False)`, `local_reduction_order = attribute_parameter()`, `supports_broadcast_lifting = False`, `supports_materialized_pre_ops_partial_results = True`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L59) · C901 4
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L71) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L88) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L93) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L106) · C901 3

    **Functions and methods**

    - [`binary_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L30) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.vectorized_binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_binary.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/vectorized_cast.py"

    [`src/flagmega/dialects/ftt/ops/vectorized_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L1)

    Cast between vector element layouts without changing scalar values.

    **Classes**

    - [`VectorizedCast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L38) · Bases `OpDefinition` · Convert vector elements and repack lane groups on logical axes.
        - Fields `const_evaluable = True`, `value = input_parameter(is_tensor())`, `new_type = attribute_parameter(positional=True)`, `vectorize_axes = attribute_parameter(positional=True)`, `rounding_contract = attribute_parameter(default='relaxed')`
        - [`normalize_pattern_attr(cls, name, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L46) · C901 3
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L61) · C901 5
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L87) · C901 8
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L130) · C901 1
        - [`python_attrs(cls, node: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L143) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L151) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/cast.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.tensor_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/tensor_geometry.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/ops/vectorized_rope.py"

    [`src/flagmega/dialects/ftt/ops/vectorized_rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L1)

    RoPE over typed-vector physical layouts.

    **Classes**

    - [`VectorizedRoPE`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L36) · Bases `OpDefinition` · Apply RoPE with the rotary pair and SIMD lane encoded in VectorType.
        - Fields `input = input_parameter(is_tensor() & has_rank(3))`, `cos = input_parameter(is_tensor() & has_rank(3))`, `sin = input_parameter(is_tensor() & has_rank(3))`, `rotary_dim = attribute_parameter(default=None)`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L51) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L55) · C901 13
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L113) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L146) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_rope.py#L150) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.attention.rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rope.py#L1)
    - [`flagmega.ir.ops.nn.attention.rotary_distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rotary_distribution.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/ftt/passes/__init__.py"

    [`src/flagmega/dialects/ftt/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/__init__.py#L1)

    FTT-specific compiler passes.

??? note "src/flagmega/dialects/ftt/passes/decompose_paged_attention.py"

    [`src/flagmega/dialects/ftt/passes/decompose_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/decompose_paged_attention.py#L1)

    Select and apply the FTT paged-attention split.

    **Functions and methods**

    - [`decompose_paged_attention(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/decompose_paged_attention.py#L24) · C901 8

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.dialects.ftt.rules.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/__init__.py"

    [`src/flagmega/dialects/ftt/rules/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/__init__.py#L1)

    FTT-oriented high-level rewrite rules.

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.combine_packed_qkv_parallel_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L1)
    - [`flagmega.dialects.ftt.rules.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)
    - [`flagmega.dialects.ftt.rules.lower_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py"

    [`src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L1)

    Post-AutoDistribution lowering for the packed Q/K/V combine boundary.

    **Functions and methods**

    - [`fold_materialized_packed_qkv_parallel_linear_combine_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L16) · C901 3 · Port the reference exact materialized-identity fold.
    - [`lower_packed_qkv_parallel_linear_combine_rule(*, materialize_rounding=False) -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L41) · C901 8 · Port the reference remaining partial combine to generic tuple Boxing.
    - [`_is_materialized_tuple(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L116) · C901 1
    - [`_is_three_field_partial_tuple(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/combine_packed_qkv_parallel_linear.py#L121) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/distributed/boxing.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/decompose_paged_attention.py"

    [`src/flagmega/dialects/ftt/rules/decompose_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)

    Expose split-KV paged-attention states before distributed search.

    **Classes**

    - [`PagedAttentionWork`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L24) · The attention workload facts a context-split plan must consult.
        - Fields `num_query_heads: int`, `num_kv_heads: int`, `max_context_length: int`, `cache_block_size: int`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L39) · C901 4
        - [`query_heads_per_kv_head(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L57) · C901 1 · The GQA group: query heads that share one KV stream.
        - [`context_pages(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L63) · C901 1 · Cache pages the context can occupy; the coarse context work unit.

    **Functions and methods**

    - [`paged_attention_work(module: IRModule) -> PagedAttentionWork | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L69) · C901 6 · Read the attention workload facts out of the module's attention ops.
    - [`_is_non_singleton_ragged(state_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L92) · C901 1
    - [`_work_of_attention_node(node: Node, module: IRModule) -> PagedAttentionWork`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L97) · C901 2
    - [`paged_attention_split_plan(placements, work: PagedAttentionWork)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L114) · C901 5 · Choose the context-split hierarchy axis from the attention workload.
    - [`_admissible_split_axes(placements, rank: int) -> list[tuple[int, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L155) · C901 5
    - [`_split_plan_order(candidate: tuple[int, int], placements, rank: int, work: PagedAttentionWork) -> tuple[int, int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L169) · C901 1
    - [`_remaining_owner_extent(placements, rank: int, split_axis: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L189) · C901 3 · Participants left to carry the query-head axis beside the split.
    - [`head_divisible_paged_attention_split_plan(placements, query_heads)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L200) · C901 7 · The smallest context-split axis that keeps every query head count shardable.
    - [`decompose_paged_attention_rule(split_hierarchy_axis: int=0, split_count: int=1, *, plan_for_node=None) -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L238) · C901 7 · Use the reference split-state decomposition for causal query chunks.

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.paged_attention_partial`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/paged_attention_partial.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py"

    [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L1)

    Fuse residual materialization/statistics with its sole NormApply consumer.

    **Functions and methods**

    - [`fuse_gather_reduce_add_norm_apply_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L18) · C901 1 · Fuse one private materialization and its consumer; shared uses stay intact.
    - [`_rewrite(result, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L33) · C901 14
    - [`_projection_from(node: Node | None, source_id: str, indices: set[int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L189) · C901 1
    - [`_users(module: IRModule) -> dict[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L194) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.gather_reduce_add_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_add_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.builtin.get_item`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/get_item.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

??? note "src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py"

    [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1)

    Fuse a private partial-statistics boxing into normalization apply.

    **Functions and methods**

    - [`fuse_gather_reduce_norm_apply_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L19) · C901 1 · Fuse one private materialization and its consumer; shared uses stay intact.
    - [`_rewrite(result, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L30) · C901 4

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_norm_apply.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py"

    [`src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L1)

    Fuse proven private QKV statistics only after distribution has selected layouts.

    **Functions and methods**

    - [`_scalar_dtype(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L19) · C901 1
    - [`_scalar_shape(node, lane_axis=-1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L24) · C901 2
    - [`_trace(node, module, removed, *, casts=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L32) · C901 10
    - [`fuse_gather_reduce_qkv_rope_with_cache_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L58) · C901 1
    - [`_rewrite(match, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L66) · C901 14

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.gather_reduce_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/gather_reduce_qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

??? note "src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py"

    [`src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L1)

    Fuse a private split-K projection, rotary pair, and ordered cache append.

    **Functions and methods**

    - [`fuse_packed_qkv_cache_front_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L20) · C901 1
    - [`_trace_field(value, index, module, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L37) · C901 2
    - [`_constant(module, identifier)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L45) · C901 1
    - [`_publishes_current_slot(module, identifier)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L50) · C901 6 · Recognize a one-token cache publication that leaves seq_lens intact.
    - [`_can_reuse_slot_mapping(module, root, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L73) · C901 10
    - [`_rewrite(match, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L100) · C901 14

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.packed_qkv_cache_front`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_qkv_cache_front.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

??? note "src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py"

    [`src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L1)

    Fuse a private MatMul producer with AddNormStats into one multi-result op.

    **Functions and methods**

    - [`lower_add_norm_stats_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L16) · C901 9
    - [`_projection_producer(node: Node, module: IRModule) -> tuple[Node, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L117) · C901 3 · Trace storage views and proven lossless promotions to the producer.
    - [`_users(module: IRModule, node_id: str) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L133) · C901 1
    - [`_private_addend_casts(addend: Node, consumer_id: str, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L137) · C901 5 · Move private local conversions into the epilogue, never erase rounding.

    **Internal imports**

    - [`flagmega.dialects.ftt.ops.matmul_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.ops.matmul_promotion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_promotion.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/promote_packing.py"

    [`src/flagmega/dialects/ftt/rules/promote_packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1)

    FTT AutoPacking candidate generation and selected-layout application.

    **Classes**

    - [`FttPackingPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L49)
        - Fields `op_names = frozenset({'math.block_scaled_matmul', 'math.matmul', 'math.vectorized_matmul', 'nn.dense_matmul_glu', 'nn.matmul_glu', 'nn.qkv_parallel_linear'})`
        - [`__init__(self, *, vector_bytes: int, k_pack: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L59) · C901 2
        - [`identity(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L71) · C901 1 · Readable PyFTT rule registration, with no machine identity.
        - [`propose(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L78) · C901 1
        - [`candidate_points(self, module: IRModule, *, prefer_logical_matmul: bool=False, target=None) -> tuple[SelectionPoint, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L92) · C901 13 · Enumerate only the candidates registered by portable PyFTT rules.
        - [`apply(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L237) · C901 15
        - [`_pack_vectorized_matmul(self, node: Node, module: IRModule, candidate: Candidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L344) · C901 4 · Apply reference ``PackMatMulRhsKMajor`` without scalarizing the graph.
        - [`_pack_qkv_parallel_linear(self, node: Node, module: IRModule, candidate: Candidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L457) · C901 6
        - [`_pack_dense_matmul(self, node: Node, module: IRModule, candidate: Candidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L629) · C901 3
        - [`_pack_dense_glu(self, node: Node, module: IRModule, candidate: Candidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L712) · C901 4
        - [`_can_pack_dense_matmul(self, node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L812) · C901 3
        - [`_vectorized_k_major_parameters(self, node: Node, module: IRModule) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L827) · C901 4
        - [`_can_pack_vectorized_matmul(self, node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L854) · C901 4
        - [`_qkv_k_major_parameters(self, node: Node, module: IRModule) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L868) · C901 5
        - [`_can_pack_qkv(self, node: Node, module: IRModule, parameters, constant_values) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L898) · C901 5
        - [`_can_pack_dense_glu(self, node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L918) · C901 5
        - [`_can_pack(self, node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L937) · C901 6
        - [`_dense_k_major_parameters(self, dtype: DType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L958) · C901 2

    **Functions and methods**

    - [`_matmul_leading_rows(node: Node, module: IRModule) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L39) · C901 2 · Product of the matmul LHS non-reduction extents (the GEMM M), or None.
    - [`_norm_consumer_predicate(users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L973) · C901 6
    - [`_packed_matmul_default_selector(module, prefer_logical_matmul, feeds_norm)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L996) · C901 6
    - [`_supports_packed_projection(node, module, target, layout, constant_values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1018) · C901 6
    - [`_can_decompose_qkv(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1066) · C901 1
    - [`_decompose_logical_qkv(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1072) · C901 6
    - [`_product(values: tuple[int, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1105) · C901 2
    - [`_parameter_transform_source(weight: Node, module: IRModule) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1112) · C901 2 · Trace an imported &#91;N,K&#93; transpose back to a reusable formal.
    - [`_is_offline_parameter_transform(node_id: str, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1126) · C901 1
    - [`_parameter_transform_origin(weight: Node, module: IRModule) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1131) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_validation.py#L1)
    - [`flagmega.passes.functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/__init__.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/__init__.py#L1)

    FTT rules for automatic vectorization.

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.unary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/base.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)

    AutoVectorize contracts used by the FTT dialect.

    **Internal imports**

    - [`flagmega.rules.vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/binary.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/binary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L1)

    Vectorize scalar binary expressions into VectorizedBinary candidates.

    **Classes**

    - [`VectorizeBinary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L19)
        - Fields `name = 'VectorizeBinary'`, `op_names = frozenset({'math.add', 'math.mul'})`, `layout_input_indices = (0, 1)`
        - [`__init__(self, *, lane_bytes: int=16, max_axes: int=2) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L24) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L33) · C901 2
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L45) · C901 2

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/matmul.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L1)

    M/N/K vectorization candidates for rank-2 MatMul.

    **Classes**

    - [`VectorizeMatMul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L20)
        - Fields `name = 'VectorizeMatMul'`, `op_names = frozenset({'math.matmul'})`, `output_layout_anchor = True`
        - [`__init__(self, *, lane_bytes: int=16, max_axes: int=2) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L25) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L34) · C901 8
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L104) · C901 3

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.vectorized_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_matmul.py#L1)
    - [`flagmega.ir.types.vector_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/vector_layout.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/norm.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L1)

    Vectorize RMSNorm on its reduction axis.

    **Classes**

    - [`VectorizeRMSNorm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L18)
        - Fields `name = 'VectorizeRMSNorm'`, `op_names = frozenset({'nn.rms_norm'})`, `layout_input_indices = (0,)`
        - [`__init__(self, *, lane_bytes: int=16) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L23) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L26) · C901 5
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L65) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L1)

    Vectorize normalization apply while statistics remain scalar FP32.

    **Classes**

    - [`VectorizeNormApply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L20)
        - Fields `name = 'VectorizeNormApply'`, `op_names = frozenset({'nn.norm_apply'})`, `layout_input_indices = (0,)`
        - [`__init__(self, *, lane_bytes: int=16) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L27) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L30) · C901 10
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L93) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L1)

    Vectorize additive normalization statistics on the reduction suffix.

    **Classes**

    - [`VectorizeNormStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L15)
        - Fields `name = 'VectorizeNormStats'`, `op_names = frozenset({'nn.norm_stats'})`, `layout_input_indices = (0,)`, `layout_output = False`
        - [`__init__(self, *, lane_bytes: int=16) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L21) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L24) · C901 7
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L59) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/policy.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L1)

    FTT AutoVectorize rule registration and orchestration.

    **Classes**

    - [`FttVectorizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L22)
        - [`__init__(self, *, lane_bytes: int, max_axes: int=2) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L24) · C901 3
        - [`identity(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L38) · C901 1 · Readable rule-set identity, deliberately independent of a machine.
        - [`register_rules(self, registry: VectorizeRuleRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L44) · C901 1
        - [`register_propagation_rules(self, registry: VectorizeRuleRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L62) · C901 2

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/binary.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/matmul.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/norm_stats.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.unary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L1)

    Pack/de-vectorize propagation rules.

    **Functions and methods**

    - [`propagation_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L18) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.broadcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.concat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.fold`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.unary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L1)

    Push Pack/Unpack through binary dataflow.

    **Functions and methods**

    - [`_pack_binary_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L21) · C901 1
    - [`_pack_binary(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L25) · C901 2
    - [`_binary_unpack_matches(node: Node, module: IRModule, operand_index: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L63) · C901 5
    - [`_binary_unpack(node: Node, module: IRModule, operand_index: int) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L83) · C901 1
    - [`_unpack_axes(unpack: Node, lane_count: int) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L133) · C901 2
    - [`_pack_axes(pack: Node, lane_count: int) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L139) · C901 2
    - [`binary_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L145) · C901 1
    - [`_operand_pack_matches(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L171) · C901 1
    - [`_operand_pack(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L177) · C901 4
    - [`_restored_operand(module, value, packing)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L197) · C901 9 · V when the operand is Unpack(V) or V's exact lane Bitcast and its pack rebuilds V.
    - [`_operand_restore_matches(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L229) · C901 1
    - [`_operand_restore(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L235) · C901 3 · Read a packed value directly instead of re-packing its restored view.
    - [`_operand_pad_matches(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L246) · C901 1
    - [`_operand_pad(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L253) · C901 5
    - [`_result_lanes(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/binary.py#L275) · C901 8 · Give arithmetic its exact public result representation and tail mask.

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.vectorized_binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_binary.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py#L1)

    Push final-axis demands into projections with an output_lanes contract.

    **Functions and methods**

    - [`block_scaled_matmul_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py#L11) · C901 3

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L1)

    Propagate Pack into broadcast coordinates and vector element lanes.

    **Functions and methods**

    - [`_pack_broadcast(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L19) · C901 10
    - [`_broadcast_unpack(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L94) · C901 7
    - [`broadcast_propagation_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/broadcast.py#L138) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L1)

    Propagate typed-vector boundaries through element-width-changing casts.

    **Functions and methods**

    - [`_make(node_id: str, op: str, inputs: tuple[Node, ...], attrs, metadata) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L19) · C901 1
    - [`_pack_contract(node: Node, rank: int) -> tuple[tuple[int, ...], tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L32) · C901 1
    - [`_pack_cast_plan(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L39) · C901 5
    - [`_pack_cast_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L63) · C901 1
    - [`_pack_cast(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L67) · C901 1
    - [`_cast_unpack_plan(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L95) · C901 6
    - [`_cast_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L127) · C901 1
    - [`_cast_unpack(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L131) · C901 1
    - [`_fold_nop_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L165) · C901 2
    - [`_fold_nop(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L172) · C901 1
    - [`cast_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/cast.py#L186) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/cast.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.vector_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/vector_layout.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L1)

    Propagate typed vector boundaries through variadic concat.

    **Functions and methods**

    - [`_make(node_id, op, inputs, attrs, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L16) · C901 1
    - [`_pack_contract(node: Node, rank: int) -> tuple[tuple[int, ...], tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L29) · C901 1
    - [`_unpack_contract(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L36) · C901 2
    - [`_packable(value: Node, axes: tuple[int, ...], lanes: tuple[int, ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L47) · C901 1
    - [`_pack_concat_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L52) · C901 3
    - [`_pack_concat(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L62) · C901 1
    - [`_concat_unpack_contract(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L91) · C901 6
    - [`_concat_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L113) · C901 1
    - [`_concat_unpack(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L117) · C901 3
    - [`concat_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/concat.py#L171) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py#L1)

    reference Gather packing: feature Pack belongs on the embedding table.

    **Functions and methods**

    - [`embedding_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py#L19) · C901 8

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/cast.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L1)

    Fold inverse Pack/Unpack representation boundaries.

    **Functions and methods**

    - [`_pack_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L11) · C901 4
    - [`_unpack_pack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L26) · C901 3
    - [`_axes(node: Node, lane_count: int) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L37) · C901 2
    - [`fold_boundary_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/fold.py#L43) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py#L1)

    Preserve one two-result projection while satisfying per-field lane demands.

    **Functions and methods**

    - [`interleaved_projection_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py#L11) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py#L1)

    Pack KDA's activation producer once without changing its state write order.

    **Functions and methods**

    - [`kda_recurrent_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py#L11) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py#L1)

    Preserve one six-result projection while satisfying per-field lane demands.

    **Functions and methods**

    - [`kda_input_projection_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py#L12) · C901 5
    - [`kda_input_projection_input_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py#L47) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L1)

    Propagate typed vector boundaries through layout-preserving tensor ops.

    **Functions and methods**

    - [`_pack_axes(node: Node, rank: int) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L25) · C901 1
    - [`_unpack_contract(node: Node, module: IRModule) -> tuple[Node, tuple[int, ...], tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L32) · C901 1
    - [`_make(node_id: str, op: str, inputs: tuple[Node, ...], attrs: Mapping[str, object], metadata: Mapping[str, object]) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L42) · C901 1
    - [`_pack_permute_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L61) · C901 1
    - [`_pack_permute(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L65) · C901 1
    - [`_permute_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L95) · C901 1
    - [`_permute_unpack(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L99) · C901 1
    - [`_scaled_shape(values: tuple[int, ...], axes: tuple[int, ...], lanes: tuple[int, ...]) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L135) · C901 3
    - [`_pack_shape_op_matches(node: Node, module: IRModule, op: str, attr: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L148) · C901 4
    - [`_pack_shape_op(node: Node, module: IRModule, op: str, attr: str) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L164) · C901 1
    - [`_shape_op_unpack_matches(node: Node, module: IRModule, op: str, attr: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L195) · C901 3
    - [`_shape_op_unpack(node: Node, module: IRModule, op: str, attr: str) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L206) · C901 1
    - [`layout_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/layout.py#L241) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py#L1)

    Make one MhcPre emit the collapsed layout demanded by its consumers.

    **Functions and methods**

    - [`mhc_pre_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py#L11) · C901 5

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)

    Collect final-axis Pack demands (explicit or folded into an operand) without guessing vector widths.

    **Functions and methods**

    - [`final_axis_pack_demand(module, source_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L11) · C901 7 · Select the most shared exact layout; other users retain their ABI.

    **Internal imports**

    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py#L1)

    Push final-axis layout demands into the reduction's existing output store.

    **Functions and methods**

    - [`reduce_sum_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py#L11) · C901 3

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L1)

    Conservative row-major vector propagation through static reshape.

    **Functions and methods**

    - [`_fixed_shape(value: TensorType) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L16) · C901 2
    - [`_strides(shape: tuple[int, ...]) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L22) · C901 2
    - [`_map_lane_axes(source_shape: tuple[int, ...], source_axes: tuple[int, ...], lanes: tuple[int, ...], target_shape: tuple[int, ...]) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L31) · C901 3 · Map lane factors only across identical row-major scalar strides.
    - [`_pack_contract(node: Node, rank: int) -> tuple[tuple[int, ...], tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L59) · C901 1
    - [`_unpack_contract(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L66) · C901 2
    - [`_make(node_id, op, inputs, attrs, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L77) · C901 1
    - [`_pack_reshape_plan(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L90) · C901 6
    - [`_pack_reshape_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L112) · C901 1
    - [`_pack_reshape(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L116) · C901 1
    - [`_reshape_unpack_plan(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L144) · C901 8
    - [`_reshape_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L169) · C901 1
    - [`_reshape_unpack(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L173) · C901 1
    - [`reshape_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reshape.py#L207) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L1)

    Propagate a final-axis Pack through RoPE.

    **Functions and methods**

    - [`_make(node_id: str, op: str, inputs: tuple[Node, ...], attrs: Mapping[str, object], metadata: Mapping[str, object]) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L20) · C901 1
    - [`_plan(node: Node, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L39) · C901 9
    - [`_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L70) · C901 2
    - [`_rewrite(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L77) · C901 2
    - [`rope_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rope.py#L122) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py#L1)

    Pack the cos/sin producer without cloning or moving a state read.

    **Functions and methods**

    - [`rotary_embedding_producer_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py#L11) · C901 6

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.propagation.producer_demand`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/producer_demand.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L1)

    reference aligned Slice/Pack propagation, in both boundary directions.

    **Functions and methods**

    - [`_scaled_ranges(source, attrs, axes, lanes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L18) · C901 4 · Normalize Python slice bounds before dividing the packed coordinates.
    - [`_pack_slice(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L38) · C901 4
    - [`_slice_unpack(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L72) · C901 5
    - [`slice_propagation_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/slice.py#L113) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py#L1)

    reference VectorizeSparseExpertsPropagation: absorb hidden-axis output Pack.

    **Functions and methods**

    - [`sparse_experts_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/sparse_experts.py#L14) · C901 4

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L1)

    Push Pack/Unpack through unary dataflow.

    **Functions and methods**

    - [`_pack_unary_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L18) · C901 1
    - [`_scalar_ops()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L23) · C901 1
    - [`_pack_unary(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L27) · C901 1
    - [`_unary_unpack_matches(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L60) · C901 2
    - [`_unary_unpack(node: Node, module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L67) · C901 1
    - [`unary_propagation_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/unary.py#L106) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.vectorized_unary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_unary.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L1)

    Vectorize fused Q/K normalization, RoPE, and cache updates by cache ABI.

    **Classes**

    - [`_PackingPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L21)
        - Fields `lane: int`, `tensor_axis: int`, `q_parameter_axis: int`, `k_parameter_axis: int`, `trig_axis: int`
    - [`VectorizeQKVRoPEWithCache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L29) · Port reference ``VectorizeQKVRoPEWithCache`` without model policy.
        - Fields `name = 'VectorizeQKVRoPEWithCache'`, `op_names = frozenset({'nn.qkv_rope_with_cache'})`
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L35) · C901 4
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L65) · C901 2

    **Functions and methods**

    - [`_try_plan(node: Node, module: IRModule) -> _PackingPlan | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L94) · C901 7
    - [`_build_packed_inputs(node: Node, module: IRModule, plan: _PackingPlan) -> tuple[tuple[Node, ...], tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L133) · C901 4
    - [`_pack(value: Node, lanes: tuple[int, ...], axes: tuple[int, ...], node_id: str, root_id: str) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L203) · C901 1
    - [`module_definition(node: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/qkv_rope_with_cache.py#L221) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/unary.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/unary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L1)

    Vectorize scalar unary expressions into VectorizedUnary candidates.

    **Classes**

    - [`VectorizeUnary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L20)
        - Fields `name = 'VectorizeUnary'`, `op_names = frozenset((definition.op_name for definition in VectorizedUnary.scalar_definitions.values()))`, `layout_input_indices = (0,)`
        - [`__init__(self, *, lane_bytes: int=16, max_axes: int=2) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L25) · C901 1
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L34) · C901 2
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/unary.py#L46) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.vectorized_unary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_unary.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/rules/vectorize/utility.py"

    [`src/flagmega/dialects/ftt/rules/vectorize/utility.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L1)

    Pad/pack/slice construction shared by vectorization rules.

    **Functions and methods**

    - [`generate_axis_candidates(value_type: TensorType, *, rule: str, lane_bytes: int, max_axes: int) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L20) · C901 7
    - [`padding_for(value_type: TensorType, axes: Sequence[int], lanes: Sequence[int]) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L58) · C901 4
    - [`prepare_packed_input(value: Node, *, axes: tuple[int, ...], lanes: tuple[int, ...], root_id: str, input_index: int, pad_value: float=0.0, forced_pad: tuple[int, ...] | None=None) -> tuple[tuple[Node, ...], Node]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L71) · C901 3
    - [`finish_vector_result(original: Node, compute: Node, prefix: Sequence[Node], *, axes: tuple[int, ...], pads: tuple[int, ...], candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L113) · C901 4
    - [`internal_metadata(root_id: str, role: str) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L166) · C901 1
    - [`is_generated_boundary(node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L170) · C901 1 · Whether a Pack/Unpack boundary was introduced by AutoVectorize.
    - [`propagation_helper_metadata(boundary: Node, root_id: str, role: str) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L176) · C901 2 · Mark helpers only when propagation is inside compiler-owned vector IR.
    - [`propagation_result_metadata(semantic: Node, boundary: Node, *, axes: Sequence[int], lanes: Sequence[int], rule: str, internal_role: str | None=None) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L184) · C901 3 · Describe how a propagated vector node recovers its scalar semantic op.
    - [`root_metadata(original: Node, candidate: VectorizeCandidate) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/utility.py#L222) · C901 1

    **Internal imports**

    - [`flagmega.dialects.ftt.rules.vectorize.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/base.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.pad`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pad.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/dialects/ftt/services.py"

    [`src/flagmega/dialects/ftt/services.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/services.py#L1)

    Compiler integration for the built-in FTT dialect.

    **Functions and methods**

    - [`create_ftt_rule_services() -> FttRuleServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/services.py#L37) · C901 1

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.dialects.ftt.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/__init__.py#L1)
    - [`flagmega.dialects.ftt.rules.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_add_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_add_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_norm_apply.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_gather_reduce_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_gather_reduce_qkv_rope_with_cache.py#L1)
    - [`flagmega.dialects.ftt.rules.fuse_packed_qkv_cache_front`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/fuse_packed_qkv_cache_front.py#L1)
    - [`flagmega.dialects.ftt.rules.lower_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/lower_add_norm_stats.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/block_scaled_matmul.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/embedding.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/interleaved_projection.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/kda_input_projection.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.mhc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/mhc_pre.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.reduce_sum`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/reduce_sum.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.propagation.rotary_embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/rotary_embedding.py#L1)

??? note "src/flagmega/dialects/hardware/__init__.py"

    [`src/flagmega/dialects/hardware/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/__init__.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/__init__.py"

    [`src/flagmega/dialects/hardware/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/__init__.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm120/__init__.py"

    [`src/flagmega/dialects/hardware/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm120/ops/__init__.py"

    [`src/flagmega/dialects/hardware/nvidia/sm120/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/__init__.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py"

    [`src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py#L1)

    Native GDN execution entry variants.

??? note "src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py"

    [`src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py#L1)

    Fused residual RMSNorm and Q8_1 activation preparation.

    **Functions and methods**

    - [`native_norm_entry(parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py#L15) · C901 1

??? note "src/flagmega/dialects/hardware/nvidia/sm90/__init__.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/__init__.py#L1)

    nvidia sm90 dialect.

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/__init__.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/__init__.py#L1)

    Operator registration for this dialect.

    **Internal imports**

    - [`flagmega.dialects.hardware.nvidia.sm90.ops.pdl_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1)

    Physical admission checks shared by dense projection policies.

    **Functions and methods**

    - [`_supports_local_rows(implementation, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L13) · C901 3
    - [`supports_descriptor_weight_storage(implementation, value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L23) · C901 3 · Reject a single tensor map over a weight this chip does not fully hold.
    - [`_is_chip_split(value_type: DistributedType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L52) · C901 1 · Check whether any chip placement axis splits the tensor.
    - [`_supports_reduction_order(implementation, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L74) · C901 3
    - [`_supports_packed_contiguous_descriptor_tiles(node: Node, module, *, block_k, tile_n, allow_output_tail=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L92) · C901 7 · Prove dual packed weights expose the same affine TMA tile contract.
    - [`_is_k_major_weight(value, *, n_lane: int, k_lane: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L158) · C901 3
    - [`_axis_has_contiguous_local_order(value, axis: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L176) · C901 2
    - [`_local_scalar_last_axis_extent(value) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L184) · C901 3
    - [`dense_glu_implementation_applicable(node, module, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L198) · C901 11 · Shared physical tile proof; callers provide the declared GLU input type.
    - [`supports_rms_partial_placement(partial_type, consumer_placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L268) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L1)

    Single-row BF16 projections for independently launched CTA grids.

    **Classes**

    - [`_Projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L70) · Bases `OpDefinition`
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L72) · C901 1
    - [`_RmsProjection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L79) · Bases `_Projection`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L81) · C901 2
    - [`MatMulResidual`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L91) · Bases `_Projection`
        - Fields `value = input_parameter(is_tensor() & has_rank(2))`, `weight = input_parameter(is_tensor() & has_rank(2))`, `residual = input_parameter(is_tensor() & has_rank(2))`, `prefetch_residual = attribute_parameter(default=False)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L98) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L105) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L109) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L114) · C901 1
    - [`RmsDenseMatMulGlu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L120) · Bases `_RmsProjection`
        - Fields `value = input_parameter(is_tensor() & has_rank(2))`, `norm_weight = input_parameter(is_tensor() & has_rank(1))`, `gate_weight = input_parameter(is_tensor() & has_rank(2))`, `up_weight = input_parameter(is_tensor() & has_rank(2))`, `epsilon = attribute_parameter()`, `weight_bias = attribute_parameter(default=0.0)`, `round_activation = attribute_parameter(default=True)`, `gate_clamp_max = attribute_parameter(default=None)`, `up_clamp = attribute_parameter(default=None)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L132) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L139) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L143) · C901 4
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L158) · C901 1
    - [`RmsLmHeadArgmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L165) · Bases `_RmsProjection`
        - Fields `value = input_parameter(is_tensor() & has_rank(2))`, `norm_weight = input_parameter(is_tensor() & has_rank(1))`, `weight = input_parameter(is_tensor() & has_rank(2))`, `epsilon = attribute_parameter()`, `weight_bias = attribute_parameter(default=0.0)`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L173) · C901 1
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L177) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L183) · C901 1

    **Functions and methods**

    - [`_check_projection(inputs, weight_indices, *, norm_index=None, residual_index=None, logits=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L24) · C901 11
    - [`_rms(value, weight, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_backend.py#L63) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.matmul_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul_cost.py#L1)
    - [`flagmega.ir.ops.nn.matmul.dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/matmul/dense_matmul_glu.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L1)

    Pure BF16 decode projections and paged attention with FP32 accumulation.

    **Classes**

    - [`RmsQkvProj`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L57) · Bases `OpDefinition`
        - Fields `hidden = input_parameter(is_tensor() & has_rank(2))`, `norm_weight = input_parameter(is_tensor() & has_rank(1))`, `q_weight = input_parameter(is_tensor() & has_rank(2))`, `k_weight = input_parameter(is_tensor() & has_rank(2))`, `v_weight = input_parameter(is_tensor() & has_rank(2))`, `cosine = input_parameter(is_tensor() & has_rank(3))`, `sine = input_parameter(is_tensor() & has_rank(3))`, `state = input_parameter(is_ref(), memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(8))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `epsilon = attribute_parameter(default=1e-05)`, `round_before_scale = attribute_parameter(default=True)`
        - [`split_arguments(cls, arguments, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L72) · C901 4
        - [`verify_arity(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L86) · C901 2
        - [`verify_parameter_types(cls, inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L91) · C901 2
        - [`python_call(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L97) · C901 1
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L105) · C901 1
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L109) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L117) · C901 5
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L141) · C901 2
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L154) · C901 1
    - [`RopeKvCacheGqaDecode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L160) · Bases `OpDefinition`
        - Fields `query = input_parameter(is_tensor() & has_rank(3))`, `key = input_parameter(is_tensor() & has_rank(3) | is_none())`, `value = input_parameter(is_tensor() & has_rank(3) | is_none())`, `cosine = input_parameter(is_tensor() & has_rank(3) | is_none())`, `sine = input_parameter(is_tensor() & has_rank(3) | is_none())`, `state = input_parameter(is_ref(), memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(6))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `advance_sequence = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.BOOL), parameter_kind=ParameterKind.ATTRIBUTE)`, `scale = attribute_parameter(default=None)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L174) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L181) · C901 2
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L196) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L200) · C901 1
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L214) · C901 1

    **Functions and methods**

    - [`_shape(value, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L35) · C901 2
    - [`_positive_float(value, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L43) · C901 2
    - [`_valid_rotary(cosine, sine, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/pdl_frontend.py#L49) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py#L1)

    CPU bit model of SM90 reciprocal FP8 quantization for BF16 activations.

    **Functions and methods**

    - [`sm90_bf16_quantize(grouped)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py#L61) · C901 2 · Return E4M3FN codes and FP32 scales with a trailing singleton K axis.

    **Internal imports**

    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)

??? note "src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py"

    [`src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)

    NVIDIA Shared storage contracts, separate from graph rules and SAT.

    **Functions and methods**

    - [`align_shared_workspaces(workspaces)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L19) · C901 1 · Attach the target's alignment floor while constructing its catalog.
    - [`verify_shared_workspaces(model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L25) · C901 4 · Explicit injected/edited catalogs must already satisfy their ABI.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/dialects/hardware/spacemit/__init__.py"

    [`src/flagmega/dialects/hardware/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/__init__.py#L1)

    SpacemiT hardware dialect package.

??? note "src/flagmega/dialects/hardware/spacemit/k3/__init__.py"

    [`src/flagmega/dialects/hardware/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/__init__.py#L1)

    SpacemiT K3 hardware dialect package.

??? note "src/flagmega/dialects/hardware/spacemit/k3/ops/__init__.py"

    [`src/flagmega/dialects/hardware/spacemit/k3/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/__init__.py#L1)

    SpacemiT K3 hardware dialect operators.

    **Internal imports**

    - [`flagmega.dialects.hardware.spacemit.k3.ops.pack_panel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L1)
    - [`flagmega.dialects.hardware.spacemit.k3.ops.packed_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L1)

??? note "src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py"

    [`src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L1)

    Offline SpacemiT K3 weight panel packing operator for standard rdata-index/v4.

    **Classes**

    - [`PackPanel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L483) · Bases `OpDefinition` · Repack a constant weight tensor into a SpacemiT K3 hardware panel layout.
        - Fields `const_evaluable = True`, `numpy_materializable = True`, `supports_broadcast_lifting = False`, `weight = input_parameter(is_tensor())`, `panel_kind = attribute_parameter()`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L493) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L501) · C901 3
        - [`materialize_numpy(cls, node: Node, arguments: Sequence[object], context) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L520) · C901 9

    **Functions and methods**

    - [`_align64(value: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L46) · C901 1
    - [`q8_hc_down_tail_bytes(cols: int, blocks: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L50) · C901 2
    - [`bf16_ime2_tile_width(k: int, n: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L56) · C901 3
    - [`bf16_outer_width(k: int, n: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L64) · C901 3
    - [`router_shape(k: int, n: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L72) · C901 1
    - [`dense_q8_panel_enabled(encoding: str, rows: int, width: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L76) · C901 5
    - [`select_q8_panel_kind(rows: int, stride: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L90) · C901 1
    - [`select_bf16_panel_kind(rows: int, width: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L95) · C901 5
    - [`select_f32_panel_kind(rows: int, width: int) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L109) · C901 3
    - [`bf16_ime2_bundle_layout(rows: int, width: int, *, with_q8: bool) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L117) · C901 2
    - [`_q4_panel_nbytes(shape: tuple[int, ...], dtype: DType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L143) · C901 2
    - [`_q8_panel_nbytes(shape: tuple[int, ...], dtype: DType, with_tail: bool) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L152) · C901 3
    - [`_dense_q8_panel_nbytes(shape: tuple[int, ...], dtype: DType, with_tail: bool) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L164) · C901 3
    - [`packed_panel_nbytes(shape: tuple[int, ...], dtype: DType, panel_kind: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L176) · C901 14
    - [`_ime2_input_scale(peak: float) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L210) · C901 3
    - [`_bf16_u16_to_f32(u16)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L219) · C901 1
    - [`pack_q4_v2(raw: bytes, experts: int, rows: int, blocks: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L225) · C901 5
    - [`pack_q8_v2(raw: bytes, rows: int, blocks: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L269) · C901 3
    - [`_bf16_ime2_weight_scale(u16, k: int, n: int) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L296) · C901 4
    - [`pack_bf16_ime2(u16, k: int, n: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L313) · C901 4
    - [`pack_bf16_panel_v2(u16, k: int, n: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L333) · C901 3
    - [`pack_f32_panel(f32, k: int, n: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L350) · C901 3
    - [`pack_dense_q8(values, encoding: str, rows: int, width: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L377) · C901 5
    - [`pack_bf16_ime2_bundle(u16, k: int, n: int, *, with_q8: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L427) · C901 4
    - [`pack_gdn_conv(f32, shape: tuple[int, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L469) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py"

    [`src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L1)

    SpacemiT K3 packed-weight execution operators.

    **Classes**

    - [`PackedMatMul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L68) · Bases `OpDefinition` · Matrix multiplication consuming a compile-time packed K3 dense panel.
        - Fields `a = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `b = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `transpose_a = attribute_parameter(default=False)`, `transpose_b = attribute_parameter(default=True)`, `weight_shape = attribute_parameter()`, `weight_dtype = attribute_parameter()`, `panel_kind = attribute_parameter()`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`, `supports_broadcast_lifting = False`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L83) · C901 4
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L104) · C901 2
    - [`PackedBlockScaledMatMul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L121) · Bases `OpDefinition` · Block-scaled matmul consuming a compile-time packed K3 Q4_K/Q8_0 panel.
        - Fields `value = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `weight = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `weight_encoding = attribute_parameter()`, `activation_quantization = attribute_parameter(default='ggml_q8_1')`, `weight_shape = attribute_parameter()`, `panel_kind = attribute_parameter()`, `output_lanes = attribute_parameter(default=())`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`, `supports_broadcast_lifting = False`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L136) · C901 4
        - [`ir_attrs(cls, attrs: Mapping[str, object]) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L159) · C901 1
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L163) · C901 4
    - [`PackedRoutedBankGateUp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L190) · Bases `OpDefinition` · Routed SwiGLU gate/up consuming compile-time packed K3 Q4PanelV2 banks.
        - Fields `value = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `router_expert_ids = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `gate_weight = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `up_weight = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `weight_encoding = attribute_parameter(default='Q4_K')`, `activation_quantization = attribute_parameter(default='ggml_q8_1')`, `weight_shape = attribute_parameter()`, `panel_kind = attribute_parameter(default='q4_panel_v2')`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`, `supports_broadcast_lifting = False`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L206) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L219) · C901 2
    - [`PackedRoutedBankDown`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L240) · Bases `OpDefinition` · Routed down projection consuming a compile-time packed K3 Q4PanelV2 bank.
        - Fields `value = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `router_expert_ids = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `down_weight = input_parameter(is_tensor() & has_rank(1), memory_effect=MemoryEffect.CHIP_READ)`, `router_expert_weights = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `weight_encoding = attribute_parameter(default='Q4_K')`, `activation_quantization = attribute_parameter(default='ggml_q8_1')`, `weight_shape = attribute_parameter()`, `panel_kind = attribute_parameter(default='q4_panel_v2')`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`, `supports_broadcast_lifting = False`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L256) · C901 2
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L269) · C901 2
    - [`PackedGdnConvolution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L290) · Bases `OpDefinition` · GDN depthwise convolution consuming a compile-time 8-lane packed weight.
        - Fields `functional_optional_operand = 'state_out'`, `qkv = input_parameter(is_tensor() & has_rank(2))`, `state = input_parameter(is_ref(), memory_effect=MemoryEffect.for_fields(convolution=MemoryEffect.READ_WRITE))`, `conv_weight = input_parameter(is_tensor() & (has_rank(2) | has_rank(3)))`, `state_out = variadic_input_parameter(is_ref(), memory_effect=MemoryEffect.for_fields(convolution=MemoryEffect.WRITE))`, `conv_kernel_size = attribute_parameter()`, `round_products = attribute_parameter(default=True)`, `round_before_activation = attribute_parameter(default=True)`, `accumulation_order = attribute_parameter(default='current_first')`, `panel_kind = attribute_parameter(default='gdn_conv')`, `supports_broadcast_lifting = False`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L308) · C901 3
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L324) · C901 4

    **Functions and methods**

    - [`_normalize_shape(value: object, rank: tuple[int, ...], label: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L34) · C901 3
    - [`_check_packed_tensor(packed_type: IRType, weight_shape: tuple[int, ...], weight_dtype: DType, panel_kind: str, label: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L43) · C901 2
    - [`_broadcast_distributed(result: IRType, types: Sequence[IRType]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/packed_ops.py#L54) · C901 2

    **Internal imports**

    - [`flagmega.dialects.hardware.spacemit.k3.ops.pack_panel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/models/__init__.py"

    [`src/flagmega/dialects/models/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/__init__.py#L1)

    models dialect.

??? note "src/flagmega/dialects/models/ops/__init__.py"

    [`src/flagmega/dialects/models/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/__init__.py#L1)

    Operator registration for this dialect.

    **Internal imports**

    - [`flagmega.dialects.models.ops.packed_qwen3_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L1)
    - [`flagmega.dialects.models.ops.qwen3_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L1)
    - [`flagmega.dialects.models.ops.qwen4_hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L1)

??? note "src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py"

    [`src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L1)

    Qwen3 paged attention with an offline split-K K-major QKV asset.

    **Classes**

    - [`PackedQwen3PagedAttention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L31) · Bases `OpDefinition` · The semantic attention op after AutoPacking.
        - Fields `value = input_parameter(is_tensor() & has_rank(2))`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(6))`, `packed_qkv_weight = input_parameter(is_tensor() & has_rank(4))`, `q_norm_weight = input_parameter(is_tensor() & has_rank(1))`, `k_norm_weight = input_parameter(is_tensor() & has_rank(1))`, `output_weight = input_parameter(is_tensor() & has_rank(2))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `advance_sequence = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.BOOL), parameter_kind=ParameterKind.ATTRIBUTE)`, `num_attention_heads = attribute_parameter()`, `num_key_value_heads = attribute_parameter()`, `head_dim = attribute_parameter()`, `epsilon = attribute_parameter()`, `rope_theta = attribute_parameter()`, `context_mesh_size = attribute_parameter()`, `head_mesh_size = attribute_parameter()`, `block_k = attribute_parameter()`, `n_lane = attribute_parameter()`, `k_lane = attribute_parameter()`, `packed_layout = attribute_parameter()`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L70) · C901 7
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L97) · C901 9
        - [`infer_effect(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> Effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L148) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/packed_qwen3_paged_attention.py#L152) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/models/ops/qwen3_paged_attention.py"

    [`src/flagmega/dialects/models/ops/qwen3_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L1)

    Qwen3 QK-normalized RoPE paged attention and reference semantics.

    **Classes**

    - [`Qwen3PagedAttention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L29) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor() & has_rank(2))`, `state = input_parameter(is_ref(), parameter_kind=ParameterKind.ATTRIBUTE, memory_effect=MemoryEffect.CHIP_READ_WRITE.partitioned_by_argument(8))`, `q_weight = input_parameter(is_tensor() & has_rank(2))`, `k_weight = input_parameter(is_tensor() & has_rank(2))`, `v_weight = input_parameter(is_tensor() & has_rank(2))`, `q_norm_weight = input_parameter(is_tensor() & has_rank(1))`, `k_norm_weight = input_parameter(is_tensor() & has_rank(1))`, `output_weight = input_parameter(is_tensor() & has_rank(2))`, `layer_id = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.INT32), parameter_kind=ParameterKind.ATTRIBUTE)`, `advance_sequence = input_parameter(is_tensor() & has_rank(0) & has_dtype(DType.BOOL), parameter_kind=ParameterKind.ATTRIBUTE)`, `num_attention_heads = attribute_parameter()`, `num_key_value_heads = attribute_parameter()`, `head_dim = attribute_parameter()`, `epsilon = attribute_parameter()`, `rope_theta = attribute_parameter()`
        - [`normalize_attrs(cls, attributes: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L56) · C901 5
        - [`infer_type(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L74) · C901 6
        - [`infer_effect(cls, inputs: Sequence[Node], attrs: Mapping[str, object]) -> Effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L99) · C901 1
        - [`cost(cls, node: Node) -> OpCost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L103) · C901 1

    **Functions and methods**

    - [`qwen3_paged_attention(hidden, state, q_weight, k_weight, v_weight, q_norm_weight, k_norm_weight, output_weight, *, layer_id: int, num_attention_heads: int, num_key_value_heads: int, head_dim: int, epsilon: float, rope_theta: float, advance_sequence: bool=True, torch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L107) · C901 1
    - [`_fixed_shape(value: TensorType) -> tuple[int | None, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen3_paged_attention.py#L151) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/models/ops/qwen4_hc_pre.py"

    [`src/flagmega/dialects/models/ops/qwen4_hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L1)

    Qwen4's grouped, low-rank hyper-connection before a decoder sublayer.

    **Classes**

    - [`Qwen4HcPre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L23) · Bases `OpDefinition` · Collapse normalized BF16 streams and optionally emit BF16 injection coefficients.
        - Fields `const_evaluable = True`, `streams = input_parameter(is_tensor())`, `norm_weight = input_parameter(is_tensor())`, `down_weight = input_parameter(is_tensor())`, `up_weight = input_parameter(is_tensor())`, `injection_weight = input_parameter(is_tensor() | is_none())`, `hc_count = attribute_parameter()`, `epsilon = attribute_parameter()`, `stream_scale = attribute_parameter()`, `mix_product_cast_dtype = attribute_parameter()`, `collapsed_dtype = attribute_parameter()`, `injection_scale = attribute_parameter()`
        - [`construct_functional(cls, streams, norm_weight, down_weight, up_weight, injection_weight=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L35) · C901 1
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L56) · C901 7
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L74) · C901 7
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L103) · C901 4
        - [`cost(cls, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/models/ops/qwen4_hc_pre.py#L133) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.builtin.none`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/none.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/__init__.py"

    [`src/flagmega/dialects/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/__init__.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/__init__.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/__init__.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/__init__.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/__init__.py#L1)

    IQ4_XS and Q8_1 operator registration.

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.add_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.dual_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.norm_apply_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.q8_1_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L1)
    - [`flagmega.ir.core.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/verify.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1)

    Fused residual RMSNorm and Q8_1 activation preparation.

    **Classes**

    - [`AddRMSNormQ8Prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L61) · Bases `Q8Contract`
        - Fields `supports_broadcast_lifting = False`, `source = input_parameter(is_tensor())`, `addend = input_parameter(is_tensor())`, `scale = input_parameter(is_tensor())`, `epsilon = attribute_parameter()`, `inplace_output_parameters = (addend, None)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L70) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L74) · C901 2
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L84) · C901 1

    **Functions and methods**

    - [`activation_types(rows, width=WIDTH)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L45) · C901 1
    - [`q8_type(rows, width=WIDTH)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L49) · C901 1

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.norm_q8_types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)

    Semantic contracts for IQ4 weights and Q8 activation records.

    **Classes**

    - [`Q8Contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L20) · Bases `OpDefinition`
        - Fields `graph_schema = attribute_parameter(default=SCHEMA)`, `plan_hash = attribute_parameter(default=PLAN)`, `numerical_profile = attribute_parameter(default=NUMERICAL_PROFILE)`, `numerical_profile_hash = attribute_parameter(default=NUM)`, `native_interface = attribute_parameter(default=INTERFACE)`, `q8_abi = attribute_parameter(default=ABI)`, `logical_k = attribute_parameter()`, `padded_k = attribute_parameter()`, `group_size = attribute_parameter(default=32)`, `group_count = attribute_parameter()`, `record_bytes = attribute_parameter(default=36)`, `source_dtype = attribute_parameter()`, `source_version_key = attribute_parameter()`, `const_evaluable = False`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L37) · C901 6
    - [`Q8Consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L64) · Bases `Q8Contract`
        - Fields `weight_encoding = attribute_parameter(default='IQ4_XS')`, `weight_block_n = attribute_parameter()`, `weight_block_k = attribute_parameter()`, `output_data_type = attribute_parameter()`, `output_lanes = attribute_parameter(default=())`, `logical_n = attribute_parameter()`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L73) · C901 8
        - [`infer_type(cls, inputs, a)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L97) · C901 10

    **Functions and methods**

    - [`bind_q8_attributes(cls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L139) · C901 4 · Give each concrete OpDefinition its own schema descriptors.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/iq4_xs_q8_1.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L1)

    Independently normalize the two NextN inputs and pack them in Q8_1 order.

    **Classes**

    - [`DualRMSNormQ8Prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L29) · Bases `Q8Contract`
        - Fields `supports_broadcast_lifting = False`, `left = input_parameter(is_tensor())`, `left_scale = input_parameter(is_tensor())`, `right = input_parameter(is_tensor())`, `right_scale = input_parameter(is_tensor())`, `epsilon = attribute_parameter()`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L38) · C901 1
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L42) · C901 2
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L54) · C901 1

    **Functions and methods**

    - [`dual_q8_type(rows, width=WIDTH)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L22) · C901 1

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.add_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L1)

    Batch-one packed GDN state update with a Q8_1 output.

    **Classes**

    - [`GdnGeometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L32)
        - Fields `rows: int`, `conv_channels: int`, `conv_kernel_size: int`, `num_key_heads: int`, `num_value_heads: int`, `key_dim: int`, `value_dim: int`, `hidden_k: int`, `conv_lanes: int = 8`, `state_lanes: int = 4`, `value_major_state: bool = True`
        - [`value_width(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L46) · C901 1
        - [`state_views(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L50) · C901 1
        - [`tensor_views(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L60) · C901 1
        - [`conv_weight_shapes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L75) · C901 1
        - [`q8_view(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L79) · C901 1
    - [`GdnFusedQ8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L140) · Bases `OpDefinition`
        - Fields `convolution_attributes = CONV_ATTRS`, `recurrent_attributes = RECURRENT_ATTRS`, `geometry_from_types = staticmethod(geometry_from_types)`, `functional_optional_operand = 'state_out'`, `state = input_parameter(is_ref(), memory_effect=MemoryEffect.for_fields(convolution=MemoryEffect.READ_WRITE, recurrent=MemoryEffect.READ_WRITE))`, `qkv = input_parameter(is_tensor())`, `conv_weight = input_parameter(is_tensor())`, `z = input_parameter(is_tensor())`, `projection_input = input_parameter(is_tensor())`, `b_weight = input_parameter(is_tensor())`, `a_weight = input_parameter(is_tensor())`, `a_log = input_parameter(is_tensor())`, `dt_bias = input_parameter(is_tensor())`, `norm_weight = input_parameter(is_tensor())`, `state_out = variadic_input_parameter(is_ref(), memory_effect=MemoryEffect.for_fields(convolution=MemoryEffect.WRITE, recurrent=MemoryEffect.WRITE))`, `round_products = attribute_parameter(default=True)`, `round_before_activation = attribute_parameter(default=True)`, `accumulation_order = attribute_parameter(default='current_first')`, `epsilon = attribute_parameter(default=1e-06)`, `qk_norm_mode = attribute_parameter(default='clamp')`, `qk_norm_epsilon = attribute_parameter(default=1e-12)`, `round_beta = attribute_parameter(default=True)`, `round_core = attribute_parameter(default=False)`, `output_gate = attribute_parameter(default='silu')`, `value_head_order = attribute_parameter(default='tiled')`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L172) · C901 7
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L192) · C901 6
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L213) · C901 1

    **Functions and methods**

    - [`geometry_from_shapes(qkv, z, projection, conv_state, rec_state, conv_lanes, state_lanes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L83) · C901 4
    - [`geometry_from_types(state, qkv, z, projection)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L107) · C901 5
    - [`tensor_views_for(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L123) · C901 1
    - [`q8_view_for(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L127) · C901 1
    - [`native_geometry_supported(geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L217) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py#L1)

    **Classes**

    - [`IQ4XSQ8_1Glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py#L11) · Bases `Q8Consumer`
        - Fields `activation = attribute_parameter(default='silu')`, `gate_weight_encoding = attribute_parameter(default='IQ4_XS')`, `up_weight_encoding = attribute_parameter(default='IQ4_XS')`, `q8 = input_parameter(is_tensor() & has_rank(3), memory_effect=MemoryEffect.CHIP_READ)`, `gate_weight = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `gate_weight_scale = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.NONE)`, `up_weight = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `up_weight_scale = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.NONE)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/glu.py#L16) · C901 2

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py#L1)

    **Classes**

    - [`IQ4XSQ8_1InterleavedProjection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/interleaved_projection.py#L16) · Bases `Q8Consumer`
        - Fields `q8 = input_parameter(is_tensor() & has_rank(3), memory_effect=MemoryEffect.CHIP_READ)`, `weight = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `weight_scale = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.NONE)`, `feature_shape = attribute_parameter(default=(24, 256))`, `field_count = attribute_parameter(default=2)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE, MemoryEffect.CHIP_WRITE)`

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py#L1)

    **Classes**

    - [`IQ4XSQ8_1MatMul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/matmul.py#L16) · Bases `Q8Consumer`
        - Fields `q8 = input_parameter(is_tensor() & has_rank(3), memory_effect=MemoryEffect.CHIP_READ)`, `weight = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `weight_scale = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.NONE)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L1)

    Apply RMSNorm and publish its Q8_1 representation in one operation.

    **Classes**

    - [`NormApplyQ8Prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L25) · Bases `Q8Contract`
        - Fields `supports_broadcast_lifting = False`, `value = input_parameter(is_tensor())`, `stats = input_parameter(is_tensor())`, `scale = input_parameter(is_tensor())`, `epsilon = attribute_parameter()`, `dual_output = attribute_parameter(default=False)`, `inplace_output_parameters = (value, None)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L35) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L42) · C901 2
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_apply_q8_prepare.py#L54) · C901 1

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.add_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L1)

    Fused residual RMSNorm and Q8_1 activation preparation.

    **Functions and methods**

    - [`scale_types(width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L13) · C901 1
    - [`scale_matches_width(scale_type, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L20) · C901 1
    - [`activation_types(rows, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L24) · C901 1
    - [`activation_geometry(ir_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L29) · C901 3
    - [`stats_type(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L41) · C901 1
    - [`q8_type(rows, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L45) · C901 1
    - [`normalize_rms_q8_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L49) · C901 3
    - [`complete_operands(*types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L59) · C901 1
    - [`q8_result(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L68) · C901 1
    - [`q8_effect(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L73) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py"

    [`src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L1)

    **Classes**

    - [`Q8_1Prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L15) · Bases `Q8Contract`
        - Fields `value = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`
        - [`infer_type(cls, inputs, a)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L19) · C901 2
        - [`infer_distributed_input_types(cls, output_type, input_types, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L30) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L34) · C901 1
        - [`infer_effect(cls, inputs, a)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/q8_1_prepare.py#L38) · C901 1

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/q8_prepare.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/nvfp4/__init__.py"

    [`src/flagmega/dialects/quantized/nvfp4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/__init__.py#L1)

??? note "src/flagmega/dialects/quantized/nvfp4/ops/__init__.py"

    [`src/flagmega/dialects/quantized/nvfp4/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/__init__.py#L1)

    Operator registration for this dialect.

    **Internal imports**

    - [`flagmega.dialects.quantized.nvfp4.ops.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1)

??? note "src/flagmega/dialects/quantized/nvfp4/ops/layout.py"

    [`src/flagmega/dialects/quantized/nvfp4/ops/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L1)

    Physical tile contracts for native NVFP4 projections.

    **Functions and methods**

    - [`nvfp4_tile_bucket(m, n, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L18) · C901 4

??? note "src/flagmega/dialects/quantized/nvfp4/ops/ops.py"

    [`src/flagmega/dialects/quantized/nvfp4/ops/ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1)

    Dynamic activation quantization and native block-scaled FP4 semantics.

    **Classes**

    - [`Nvfp4AmaxPartials`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L23) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor())`, `partials = attribute_parameter()`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L28) · C901 2
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L35) · C901 1
    - [`Nvfp4QuantizeActivation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L44) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor())`, `partial_amax = input_parameter(is_tensor())`, `store_multiplier = attribute_parameter(default=False)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L50) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L57) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L70) · C901 1
    - [`Nvfp4DotScaledMatmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L76) · Bases `OpDefinition`
        - Fields `activation = input_parameter(is_tensor())`, `activation_scale = input_parameter(is_tensor())`, `activation_tensor_scale = input_parameter(is_tensor())`, `weight = input_parameter(is_tensor())`, `weight_scale = input_parameter(is_tensor())`, `weight_tensor_scale = input_parameter(is_tensor())`, `swizzled = attribute_parameter(default=False)`, `activation_scale_is_multiplier = attribute_parameter(default=False)`
        - [`normalize_attrs(cls, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L87) · C901 2
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L94) · C901 2
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L110) · C901 2

    **Internal imports**

    - [`flagmega.dialects.quantized.nvfp4.ops.packing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.nvfp4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/nvfp4.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.tensor.image_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/tensor/image_primitives.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/nvfp4/ops/packing.py"

    [`src/flagmega/dialects/quantized/nvfp4/ops/packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L1)

    Static byte representations for block-scaled FP4 projections.

    **Classes**

    - [`SwapNibbles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L24) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor())`, `const_evaluable = True`, `numpy_materializable = True`, `materialize_numpy = evaluate`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L30) · C901 2
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L37) · C901 1
    - [`UnswizzleBlockScale`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L44) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor())`, `rows = attribute_parameter()`, `groups = attribute_parameter()`, `const_evaluable = True`, `numpy_materializable = True`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L52) · C901 3
        - [`evaluate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L65) · C901 1
        - [`materialize_numpy(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L69) · C901 1

    **Functions and methods**

    - [`swap_nibbles(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L12) · C901 1
    - [`unswizzle_block_scale(value, rows, groups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/packing.py#L16) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)

??? note "src/flagmega/dialects/quantized/q6_k_q8_1/__init__.py"

    [`src/flagmega/dialects/quantized/q6_k_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/__init__.py#L1)

??? note "src/flagmega/dialects/quantized/q6_k_q8_1/ops/__init__.py"

    [`src/flagmega/dialects/quantized/q6_k_q8_1/ops/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/__init__.py#L1)

    Operator registration for this dialect.

    **Internal imports**

    - [`flagmega.dialects.quantized.q6_k_q8_1.ops.prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L1)

??? note "src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py"

    [`src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L1)

    **Classes**

    - [`Q6KQ8_1Prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L17) · Bases `OpDefinition`
        - Fields `value = input_parameter(is_tensor() & has_rank(2), memory_effect=MemoryEffect.CHIP_READ)`, `k = attribute_parameter()`, `result_memory_effects = (MemoryEffect.CHIP_WRITE,)`, `const_evaluable = False`
        - [`infer_type(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L24) · C901 2
        - [`infer_distributed_input_types(cls, output_type, input_types, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L35) · C901 1
        - [`cost_factors(cls, inputs, attrs, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L39) · C901 1
        - [`infer_effect(cls, inputs, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L43) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/q8_prepare.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)
