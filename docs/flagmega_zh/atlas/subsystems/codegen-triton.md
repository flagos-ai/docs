# Triton code generation (L4)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L0"]
  n1["L1"]
  n2["L2"]
  n3["L4"]
  n4["L6"]
  n5["flagmega.codegen.triton"]
  n6["flagmega.codegen.triton.backend"]
  n7["flagmega.codegen.triton.candidates"]
  n8["flagmega.codegen.triton.catalogs"]
  n9["flagmega.codegen.triton.cost_model"]
  n10["flagmega.codegen.triton.descriptors"]
  n11["flagmega.codegen.triton.families"]
  n12["flagmega.codegen.triton.formats"]
  n13["flagmega.codegen.triton.implementation"]
  n14["flagmega.codegen.triton.kernel_call_renderers"]
  n15["flagmega.codegen.triton.kernels"]
  n16["flagmega.codegen.triton.layout"]
  n17["flagmega.codegen.triton.lowering"]
  n18["flagmega.codegen.triton.microkernels"]
  n19["flagmega.codegen.triton.programs"]
  n20["flagmega.codegen.triton.registry"]
  n21["flagmega.codegen.triton.renderer"]
  n22["flagmega.codegen.triton.renderers"]
  n23["flagmega.codegen.triton.selection"]
  n24["flagmega.codegen.triton.templates"]
  n25["flagmega.codegen.triton.tir_package"]
  n4 -->|1| n6
  n4 -->|1| n18
  n4 -->|1| n19
  n5 -->|4| n2
  n5 -->|1| n3
  n5 -->|1| n16
  n5 -->|1| n19
  n5 -->|1| n20
  n5 -->|1| n21
  n5 -->|1| n24
  n5 -->|1| n25
  n6 -->|3| n0
  n6 -->|2| n1
  n6 -->|2| n2
  n6 -->|3| n3
  n6 -->|3| n7
  n6 -->|11| n8
  n6 -->|2| n16
  n6 -->|1| n17
  n6 -->|1| n18
  n6 -->|1| n19
  n6 -->|1| n21
  n6 -->|1| n23
  n7 -->|12| n0
  n7 -->|178| n1
  n7 -->|24| n2
  n7 -->|19| n3
  n7 -->|9| n8
  n7 -->|1| n9
  n7 -->|4| n11
  n7 -->|12| n13
  n7 -->|11| n16
  n7 -->|2| n19
  n7 -->|18| n22
  n7 -->|1| n23
  n8 -->|7| n0
  n8 -->|40| n1
  n8 -->|3| n2
  n8 -->|6| n3
  n8 -->|15| n7
  n8 -->|4| n11
  n8 -->|1| n12
  n8 -->|40| n13
  n8 -->|1| n19
  n8 -->|4| n22
  n8 -->|3| n24
  n8 -->|1| n25
  n9 -->|8| n1
  n9 -->|1| n13
  n9 -->|1| n19
  n10 -->|3| n0
  n10 -->|3| n1
  n10 -->|1| n2
  n11 -->|10| n1
  n11 -->|3| n3
  n11 -->|2| n12
  n11 -->|2| n13
  n12 -->|1| n1
  n13 -->|1| n0
  n13 -->|9| n1
  n13 -->|2| n2
  n13 -->|3| n7
  n13 -->|3| n8
  n13 -->|1| n9
  n13 -->|3| n11
  n13 -->|1| n19
  n13 -->|1| n22
  n14 -->|1| n19
  n15 -->|1| n0
  n16 -->|7| n0
  n16 -->|13| n1
  n16 -->|9| n2
  n16 -->|2| n3
  n16 -->|1| n14
  n16 -->|3| n22
  n16 -->|1| n24
  n17 -->|1| n0
  n17 -->|14| n1
  n17 -->|5| n2
  n17 -->|2| n3
  n17 -->|1| n13
  n17 -->|2| n16
  n17 -->|1| n18
  n17 -->|2| n19
  n17 -->|3| n22
  n18 -->|7| n0
  n18 -->|18| n1
  n18 -->|1| n2
  n18 -->|1| n9
  n18 -->|1| n13
  n19 -->|14| n0
  n19 -->|33| n1
  n19 -->|34| n2
  n19 -->|2| n3
  n19 -->|2| n7
  n19 -->|1| n8
  n19 -->|1| n11
  n19 -->|1| n13
  n19 -->|4| n14
  n19 -->|10| n16
  n19 -->|1| n21
  n19 -->|49| n22
  n19 -->|3| n24
  n19 -->|3| n25
  n20 -->|1| n0
  n20 -->|1| n1
  n21 -->|1| n0
  n21 -->|1| n1
  n21 -->|2| n2
  n21 -->|1| n3
  n21 -->|1| n14
  n21 -->|1| n16
  n21 -->|1| n19
  n21 -->|1| n20
  n21 -->|1| n25
  n22 -->|89| n0
  n22 -->|161| n1
  n22 -->|23| n2
  n22 -->|10| n3
  n22 -->|7| n7
  n22 -->|1| n8
  n22 -->|8| n10
  n22 -->|5| n11
  n22 -->|10| n13
  n22 -->|1| n15
  n22 -->|94| n16
  n22 -->|1| n19
  n23 -->|1| n0
  n23 -->|6| n1
  n23 -->|1| n2
  n23 -->|2| n7
  n23 -->|1| n8
  n23 -->|1| n9
  n23 -->|1| n13
  n23 -->|1| n16
  n24 -->|1| n0
  n24 -->|1| n1
  n24 -->|1| n3
  n24 -->|1| n19
  n25 -->|1| n1
  n25 -->|4| n2
  n25 -->|1| n3
  n25 -->|1| n16
  n25 -->|1| n24
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_TritonCandidateProvider["TritonCandidateProvider"]
  C0_TritonCandidateProvider : +op_names
  C0_TritonCandidateProvider : +propose()
  class C1_AttentionPrimitiveSemanticTIRCandidateProvider["AttentionPrimitiveSemanticTIRCandidateProvider"]
  C1_AttentionPrimitiveSemanticTIRCandidateProvider : +op_names
  C1_AttentionPrimitiveSemanticTIRCandidateProvider : +propose()
  class C2__NamedFamilyCandidateProvider["_NamedFamilyCandidateProvider"]
  C2__NamedFamilyCandidateProvider : +op_names
  C2__NamedFamilyCandidateProvider : +family_aliases
  C2__NamedFamilyCandidateProvider : +propose()
  class C3_AddNormStatsCandidateProvider["AddNormStatsCandidateProvider"]
  C3_AddNormStatsCandidateProvider : +op_names
  C3_AddNormStatsCandidateProvider : +propose()
  class C4_NormApplyCandidateProvider["NormApplyCandidateProvider"]
  C4_NormApplyCandidateProvider : +op_names
  C4_NormApplyCandidateProvider : +propose()
  class C5_NormStatsCandidateProvider["NormStatsCandidateProvider"]
  C5_NormStatsCandidateProvider : +op_names
  C5_NormStatsCandidateProvider : +propose()
  class C6_PipelineTransferEmitter["PipelineTransferEmitter"]
  class C7_TritonCandidateContext["TritonCandidateContext"]
  C7_TritonCandidateContext : +module
  C7_TritonCandidateContext : +target
  C7_TritonCandidateContext : +projection_norm_matches
  C7_TritonCandidateContext : +projection_logits_matches
  C7_TritonCandidateContext : +norm_consumer_matches
  C7_TritonCandidateContext : +reusable_node_ids
  C7_TritonCandidateContext : +is_reusable()
  C7_TritonCandidateContext : +implementations()
  C7_TritonCandidateContext : +configure_implementation()
  C7_TritonCandidateContext : +choose_default()
  class C8_TritonCandidateProposal["TritonCandidateProposal"]
  C8_TritonCandidateProposal : +candidates
  C8_TritonCandidateProposal : +default_candidate
  C8_TritonCandidateProposal : +selection_kind
  class C9_DsaGqaSplitKvGeometry["DsaGqaSplitKvGeometry"]
  C9_DsaGqaSplitKvGeometry : +q_group_size
  C9_DsaGqaSplitKvGeometry : +q_groups
  C9_DsaGqaSplitKvGeometry : +head_blocks
  C9_DsaGqaSplitKvGeometry : +num_splits
  C9_DsaGqaSplitKvGeometry : +tokens_per_split
  C9_DsaGqaSplitKvGeometry : +combine_d_chunks
  class C10_Geometry["Geometry"]
  C10_Geometry : +tile_n
  C10_Geometry : +block_k
  C10_Geometry : +num_warps
  C10_Geometry : +maxnreg
  C10_Geometry : +collaborative
  C10_Geometry : +register_norm
  class C11_CostContext["CostContext"]
  C11_CostContext : +module
  C11_CostContext : +target
  C11_CostContext : +node
  C11_CostContext : +candidates
  class C12_Workload["Workload"]
  C12_Workload : +read_bytes
  C12_Workload : +write_bytes
  C12_Workload : +macs
  C12_Workload : +rows
  C12_Workload : +width
  C12_Workload : +reduction
  class C13_GDNRecurrencePlan["GDNRecurrencePlan"]
  C13_GDNRecurrencePlan : +value_slices
  C13_GDNRecurrencePlan : +ctas
  C13_GDNRecurrencePlan : +num_warps
  C13_GDNRecurrencePlan : +phased_value_slices
  C13_GDNRecurrencePlan : +phased_ctas()
  class C14_BlockQuantMatmulFamily["BlockQuantMatmulFamily"]
  C14_BlockQuantMatmulFamily : +format_trait
  C14_BlockQuantMatmulFamily : +arity
  C14_BlockQuantMatmulFamily : +q8_source
  C14_BlockQuantMatmulFamily : +transport
  C14_BlockQuantMatmulFamily : +epilogue
  C14_BlockQuantMatmulFamily : +tile_n
  C14_BlockQuantMatmulFamily : +build()
  class C15_RoutedExpertBankFamily["RoutedExpertBankFamily"]
  C15_RoutedExpertBankFamily : +num_layers
  C15_RoutedExpertBankFamily : +num_experts
  C15_RoutedExpertBankFamily : +top_k
  C15_RoutedExpertBankFamily : +hidden_dim
  C15_RoutedExpertBankFamily : +intermediate_dim
  C15_RoutedExpertBankFamily : +gate_weight_encoding
  C15_RoutedExpertBankFamily : +expert_bytes()
  C15_RoutedExpertBankFamily : +stage_bytes()
  class C16_TaskProgramCut["TaskProgramCut"]
  C16_TaskProgramCut : +task_count
  C16_TaskProgramCut : +num_warps
  C16_TaskProgramCut : +symbol_kind
  C16_TaskProgramCut : +default_maxnreg
  C16_TaskProgramCut : +requires_grid_wide_sync
  class C17_TritonImplementation["TritonImplementation"]
  C17_TritonImplementation : +id
  C17_TritonImplementation : +family
  C17_TritonImplementation : +variant
  C17_TritonImplementation : +parameters
  C17_TritonImplementation : +contract
  C17_TritonImplementation : +requires
  C17_TritonImplementation : +supports_projection_dtypes()
  C17_TritonImplementation : +prefill_task_work()
  C17_TritonImplementation : +matches_whole_head_domain()
  C17_TritonImplementation : +plan_task_launch()
  class C18_TritonImplementationModel["TritonImplementationModel"]
  C18_TritonImplementationModel : +backend_name
  C18_TritonImplementationModel : +implementations
  C18_TritonImplementationModel : +preferences
  C18_TritonImplementationModel : +name
  C18_TritonImplementationModel : +use_cost_model
  C18_TritonImplementationModel : +_cost_model_preferences
  C18_TritonImplementationModel : +variants()
  C18_TritonImplementationModel : +implementation()
  C18_TritonImplementationModel : +parameters()
  C18_TritonImplementationModel : +find()
  C18_TritonImplementationModel : +snapshot()
  C18_TritonImplementationModel : +choose_default()
  class C19__TaskLaunchRequest["_TaskLaunchRequest"]
  C19__TaskLaunchRequest : +semantic_attrs
  C19__TaskLaunchRequest : +resolved_parameters
  C19__TaskLaunchRequest : +result_type
  C19__TaskLaunchRequest : +input_types
  C19__TaskLaunchRequest : +capability
  C19__TaskLaunchRequest : +topology
  class C20__IndexDomain["_IndexDomain"]
  C20__IndexDomain : +bounds
  C20__IndexDomain : +truncating
  class C21_OwnerMajorWeightView["OwnerMajorWeightView"]
  C21_OwnerMajorWeightView : +buffer
  C21_OwnerMajorWeightView : +artifact_abi_sha256
  C21_OwnerMajorWeightView : +local_shape
  C21_OwnerMajorWeightView : +scalar_lanes
  C21_OwnerMajorWeightView : +owners
  C21_OwnerMajorWeightView : +roots
  C21_OwnerMajorWeightView : +component_elements()
  C21_OwnerMajorWeightView : +resolve()
  C21_OwnerMajorWeightView : +to_data()
  class C22_ReadonlyDevicePlan["ReadonlyDevicePlan"]
  C22_ReadonlyDevicePlan : +views
  C22_ReadonlyDevicePlan : +data
  class C23__Context["_Context"]
  C23__Context : +function_name
  C23__Context : +actual_by_formal
  C23__Context : +storage_roots
  C23__Context : +shared_by_name
  C23__Context : +call_path
  class C24_PackageRendererSpec["PackageRendererSpec"]
  C24_PackageRendererSpec : +name
  C24_PackageRendererSpec : +kind
  C24_PackageRendererSpec : +matches
  C24_PackageRendererSpec : +describe
  C24_PackageRendererSpec : +render
  C24_PackageRendererSpec : +prepare
  class C25_PreparedSourceRenderer["PreparedSourceRenderer"]
  C25_PreparedSourceRenderer : +render
  C25_PreparedSourceRenderer : +prepare
  class C26_CooperativeGateGeometry["CooperativeGateGeometry"]
  C26_CooperativeGateGeometry : +tokens
  C26_CooperativeGateGeometry : +local_routes
  C26_CooperativeGateGeometry : +local_rows
  C26_CooperativeGateGeometry : +reduction
  C26_CooperativeGateGeometry : +hierarchy
  C26_CooperativeGateGeometry : +levels
  C26_CooperativeGateGeometry : +chip_routes()
  C26_CooperativeGateGeometry : +chip_rows()
  C26_CooperativeGateGeometry : +row_tiles()
  C26_CooperativeGateGeometry : +k_blocks()
  C26_CooperativeGateGeometry : +partial_shape()
  C26_CooperativeGateGeometry : +scale_shape()
  class C27_CooperativeBlockGeometry["CooperativeBlockGeometry"]
  C27_CooperativeBlockGeometry : +local_rows
  C27_CooperativeBlockGeometry : +reduction
  C27_CooperativeBlockGeometry : +hierarchy
  C27_CooperativeBlockGeometry : +levels
  C27_CooperativeBlockGeometry : +row_axes
  C27_CooperativeBlockGeometry : +chip_rows()
  C27_CooperativeBlockGeometry : +k_blocks()
  C27_CooperativeBlockGeometry : +row_tiles()
  C27_CooperativeBlockGeometry : +partial_shape()
  C27_CooperativeBlockGeometry : +scale_shape()
  class C28_ContinuousIq4StreamConfig["ContinuousIq4StreamConfig"]
  C28_ContinuousIq4StreamConfig : +down_pair_pack
  C28_ContinuousIq4StreamConfig : +q8_aligned
  C28_ContinuousIq4StreamConfig : +q8_work_queue
  C28_ContinuousIq4StreamConfig : +q8_boundary_trace
  C28_ContinuousIq4StreamConfig : +q8_prepare_stage
  C28_ContinuousIq4StreamConfig : +q8_group_order
  C28_ContinuousIq4StreamConfig : +from_env_or_defaults()
  class C29_MultirowConfig["MultirowConfig"]
  C29_MultirowConfig : +family
  C29_MultirowConfig : +warps
  C29_MultirowConfig : +rows_per_warp
  C29_MultirowConfig : +cache_mode
  C29_MultirowConfig : +grid
  C29_MultirowConfig : +stream_store
  C29_MultirowConfig : +jit_entry()
  C29_MultirowConfig : +tile()
  C29_MultirowConfig : +shared_bytes()
  C29_MultirowConfig : +constexprs()
  C29_MultirowConfig : +options()
  class C30_Iq4TransportConfig["Iq4TransportConfig"]
  C30_Iq4TransportConfig : +no_shared
  C30_Iq4TransportConfig : +bounded_prefetch
  C30_Iq4TransportConfig : +prefetch_window
  C30_Iq4TransportConfig : +padding_prefetch
  C30_Iq4TransportConfig : +down
  C30_Iq4TransportConfig : +producer_pipeline
  C30_Iq4TransportConfig : +from_env_or_defaults()
  C30_Iq4TransportConfig : +from_data()
  C30_Iq4TransportConfig : +n()
  C30_Iq4TransportConfig : +k()
  C30_Iq4TransportConfig : +family()
  C30_Iq4TransportConfig : +row_bytes()
  C30_Iq4TransportConfig : +row_vectors()
  C30_Iq4TransportConfig : +carrier_vectors()
  C30_Iq4TransportConfig : +variant()
  C30_Iq4TransportConfig : +schema()
  C30_Iq4TransportConfig : +recipe()
  C30_Iq4TransportConfig : +abi()
  C30_Iq4TransportConfig : +segments()
  class C31_KernelTemplateSpec["KernelTemplateSpec"]
  C31_KernelTemplateSpec : +kernel
  C31_KernelTemplateSpec : +variant
  C31_KernelTemplateSpec : +platform
  C31_KernelTemplateSpec : +architecture
  class C32_RenderedKernelTemplate["RenderedKernelTemplate"]
  C32_RenderedKernelTemplate : +spec
  C32_RenderedKernelTemplate : +template
  C32_RenderedKernelTemplate : +source
  class C33_Sm120NormApplyCandidateProvider["Sm120NormApplyCandidateProvider"]
  C33_Sm120NormApplyCandidateProvider : +propose()
  class C34_Sm120NormQ8CandidateProvider["Sm120NormQ8CandidateProvider"]
  C34_Sm120NormQ8CandidateProvider : +op_names
  C34_Sm120NormQ8CandidateProvider : +propose()
  class C35_Sm120NormStatsCandidateProvider["Sm120NormStatsCandidateProvider"]
  C35_Sm120NormStatsCandidateProvider : +propose()
  C4_NormApplyCandidateProvider <|-- C33_Sm120NormApplyCandidateProvider
  C3_AddNormStatsCandidateProvider <|-- C34_Sm120NormQ8CandidateProvider
  C5_NormStatsCandidateProvider <|-- C35_Sm120NormStatsCandidateProvider
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/codegen/triton/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/__init__.py#L1) | `flagmega.codegen.triton` | 80 | 0 | 0 | 0 | 11 | 0 |
| [`src/flagmega/codegen/triton/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L1) | `flagmega.codegen.triton.backend` | 173 | 1 | 12 | 1 | 31 | 4 |
| [`src/flagmega/codegen/triton/candidates/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 194 | 0 | 1 | 2 | 49 | 2 |
| [`src/flagmega/codegen/triton/candidates/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/attention/attention_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L1) | `flagmega.codegen.triton.candidates` | 323 | 1 | 8 | 3 | 9 | 16 |
| [`src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L1) | `flagmega.codegen.triton.candidates` | 64 | 1 | 1 | 2 | 6 | 4 |
| [`src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L1) | `flagmega.codegen.triton.candidates` | 50 | 2 | 2 | 1 | 3 | 3 |
| [`src/flagmega/codegen/triton/candidates/attention/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L1) | `flagmega.codegen.triton.candidates` | 94 | 2 | 4 | 3 | 4 | 2 |
| [`src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py#L1) | `flagmega.codegen.triton.candidates` | 31 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1) | `flagmega.codegen.triton.candidates` | 263 | 5 | 15 | 56 | 10 | 6 |
| [`src/flagmega/codegen/triton/candidates/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L1) | `flagmega.codegen.triton.candidates` | 240 | 1 | 7 | 1 | 3 | 13 |
| [`src/flagmega/codegen/triton/candidates/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/elementwise/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L1) | `flagmega.codegen.triton.candidates` | 121 | 1 | 3 | 1 | 9 | 4 |
| [`src/flagmega/codegen/triton/candidates/elementwise/reduction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L1) | `flagmega.codegen.triton.candidates` | 74 | 1 | 2 | 2 | 8 | 7 |
| [`src/flagmega/codegen/triton/candidates/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/embedding/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/embedding.py#L1) | `flagmega.codegen.triton.candidates` | 24 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1) | `flagmega.codegen.triton.candidates` | 1280 | 2 | 22 | 2 | 22 | 18 |
| [`src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L1) | `flagmega.codegen.triton.candidates` | 133 | 1 | 1 | 3 | 9 | 9 |
| [`src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py#L1) | `flagmega.codegen.triton.candidates` | 23 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py#L1) | `flagmega.codegen.triton.candidates` | 40 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py#L1) | `flagmega.codegen.triton.candidates` | 63 | 1 | 1 | 1 | 6 | 6 |
| [`src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py#L1) | `flagmega.codegen.triton.candidates` | 55 | 1 | 1 | 1 | 5 | 5 |
| [`src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py#L1) | `flagmega.codegen.triton.candidates` | 28 | 1 | 1 | 1 | 2 | 3 |
| [`src/flagmega/codegen/triton/candidates/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L1) | `flagmega.codegen.triton.candidates` | 105 | 1 | 1 | 3 | 10 | 10 |
| [`src/flagmega/codegen/triton/candidates/moe/group_routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/group_routes.py#L1) | `flagmega.codegen.triton.candidates` | 16 | 1 | 1 | 1 | 2 | 1 |
| [`src/flagmega/codegen/triton/candidates/moe/quantized_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/quantized_decode.py#L1) | `flagmega.codegen.triton.candidates` | 31 | 1 | 1 | 1 | 2 | 3 |
| [`src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L1) | `flagmega.codegen.triton.candidates` | 71 | 1 | 2 | 1 | 5 | 6 |
| [`src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L1) | `flagmega.codegen.triton.candidates` | 220 | 1 | 9 | 3 | 8 | 8 |
| [`src/flagmega/codegen/triton/candidates/moe/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_experts.py#L1) | `flagmega.codegen.triton.candidates` | 23 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/moe/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L1) | `flagmega.codegen.triton.candidates` | 197 | 1 | 5 | 1 | 18 | 16 |
| [`src/flagmega/codegen/triton/candidates/moe/staged_routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/staged_routing.py#L1) | `flagmega.codegen.triton.candidates` | 114 | 1 | 1 | 1 | 9 | 16 |
| [`src/flagmega/codegen/triton/candidates/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L1) | `flagmega.codegen.triton.candidates` | 160 | 1 | 1 | 2 | 4 | 12 |
| [`src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py#L1) | `flagmega.codegen.triton.candidates` | 99 | 1 | 1 | 1 | 4 | 7 |
| [`src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py#L1) | `flagmega.codegen.triton.candidates` | 28 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/norm/normalization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L1) | `flagmega.codegen.triton.candidates` | 231 | 3 | 6 | 2 | 8 | 4 |
| [`src/flagmega/codegen/triton/candidates/norm/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L1) | `flagmega.codegen.triton.candidates` | 194 | 3 | 9 | 3 | 11 | 6 |
| [`src/flagmega/codegen/triton/candidates/norm/rms_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L1) | `flagmega.codegen.triton.candidates` | 40 | 1 | 2 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py#L1) | `flagmega.codegen.triton.candidates` | 80 | 1 | 1 | 1 | 8 | 7 |
| [`src/flagmega/codegen/triton/candidates/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py#L1) | `flagmega.codegen.triton.candidates` | 44 | 0 | 2 | 1 | 7 | 3 |
| [`src/flagmega/codegen/triton/candidates/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/quantized/block_scaled.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L1) | `flagmega.codegen.triton.candidates` | 464 | 3 | 19 | 2 | 21 | 10 |
| [`src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L1) | `flagmega.codegen.triton.candidates` | 121 | 0 | 3 | 3 | 9 | 4 |
| [`src/flagmega/codegen/triton/candidates/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L1) | `flagmega.codegen.triton.candidates` | 73 | 1 | 3 | 2 | 9 | 11 |
| [`src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py#L1) | `flagmega.codegen.triton.candidates` | 59 | 1 | 1 | 1 | 5 | 9 |
| [`src/flagmega/codegen/triton/candidates/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py#L1) | `flagmega.codegen.triton.candidates` | 19 | 1 | 1 | 1 | 1 | 2 |
| [`src/flagmega/codegen/triton/candidates/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L1) | `flagmega.codegen.triton.candidates` | 416 | 1 | 15 | 2 | 16 | 17 |
| [`src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1) | `flagmega.codegen.triton.candidates` | 106 | 1 | 6 | 4 | 4 | 5 |
| [`src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1) | `flagmega.codegen.triton.candidates` | 98 | 0 | 5 | 4 | 3 | 4 |
| [`src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L1) | `flagmega.codegen.triton.candidates` | 92 | 0 | 3 | 1 | 4 | 11 |
| [`src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py#L1) | `flagmega.codegen.triton.candidates` | 26 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/recurrent/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/kda.py#L1) | `flagmega.codegen.triton.candidates` | 22 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/recurrent/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1) | `flagmega.codegen.triton.candidates` | 74 | 0 | 3 | 4 | 3 | 6 |
| [`src/flagmega/codegen/triton/candidates/recurrent/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L1) | `flagmega.codegen.triton.candidates` | 61 | 1 | 2 | 3 | 7 | 6 |
| [`src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py#L1) | `flagmega.codegen.triton.candidates` | 26 | 1 | 1 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/candidates/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py#L1) | `flagmega.codegen.triton.candidates` | 45 | 1 | 1 | 1 | 5 | 7 |
| [`src/flagmega/codegen/triton/candidates/residual/hyper_connections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L1) | `flagmega.codegen.triton.candidates` | 235 | 2 | 4 | 1 | 10 | 18 |
| [`src/flagmega/codegen/triton/candidates/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/mhc.py#L1) | `flagmega.codegen.triton.candidates` | 34 | 1 | 1 | 1 | 2 | 5 |
| [`src/flagmega/codegen/triton/candidates/residual/token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/token_rows.py#L1) | `flagmega.codegen.triton.candidates` | 27 | 1 | 1 | 1 | 4 | 2 |
| [`src/flagmega/codegen/triton/candidates/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py#L1) | `flagmega.codegen.triton.candidates` | 47 | 1 | 1 | 1 | 5 | 6 |
| [`src/flagmega/codegen/triton/candidates/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/__init__.py#L1) | `flagmega.codegen.triton.candidates` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/candidates/tensor/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/static_tensor.py#L1) | `flagmega.codegen.triton.candidates` | 77 | 1 | 1 | 1 | 5 | 17 |
| [`src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L1) | `flagmega.codegen.triton.candidates` | 141 | 1 | 2 | 1 | 8 | 15 |
| [`src/flagmega/codegen/triton/candidates/workspaces.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L1) | `flagmega.codegen.triton.candidates` | 469 | 0 | 7 | 1 | 21 | 18 |
| [`src/flagmega/codegen/triton/catalogs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 8 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/codegen/triton/catalogs/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L1) | `flagmega.codegen.triton.catalogs` | 100 | 1 | 4 | 3 | 3 | 5 |
| [`src/flagmega/codegen/triton/catalogs/attention/mla.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L1) | `flagmega.codegen.triton.catalogs` | 43 | 1 | 2 | 2 | 5 | 4 |
| [`src/flagmega/codegen/triton/catalogs/attention/mma_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mma_tile.py#L1) | `flagmega.codegen.triton.catalogs` | 79 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/attention/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 239 | 0 | 2 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1) | `flagmega.codegen.triton.catalogs` | 366 | 0 | 1 | 9 | 37 | 1 |
| [`src/flagmega/codegen/triton/catalogs/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/distributed/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 33 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/elementwise/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 42 | 0 | 2 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/elementwise/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 84 | 0 | 1 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/embedding/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 18 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py#L1) | `flagmega.codegen.triton.catalogs` | 317 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py#L1) | `flagmega.codegen.triton.catalogs` | 22 | 0 | 1 | 1 | 0 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py#L1) | `flagmega.codegen.triton.catalogs` | 248 | 0 | 1 | 2 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L1) | `flagmega.codegen.triton.catalogs` | 139 | 0 | 5 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py#L1) | `flagmega.codegen.triton.catalogs` | 331 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py#L1) | `flagmega.codegen.triton.catalogs` | 265 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L1) | `flagmega.codegen.triton.catalogs` | 285 | 0 | 3 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L1) | `flagmega.codegen.triton.catalogs` | 98 | 0 | 3 | 2 | 3 | 4 |
| [`src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L1) | `flagmega.codegen.triton.catalogs` | 76 | 1 | 2 | 2 | 7 | 4 |
| [`src/flagmega/codegen/triton/catalogs/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1) | `flagmega.codegen.triton.catalogs` | 250 | 2 | 9 | 4 | 3 | 10 |
| [`src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py#L1) | `flagmega.codegen.triton.catalogs` | 266 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py#L1) | `flagmega.codegen.triton.catalogs` | 50 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py#L1) | `flagmega.codegen.triton.catalogs` | 23 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L1) | `flagmega.codegen.triton.catalogs` | 61 | 0 | 4 | 2 | 1 | 2 |
| [`src/flagmega/codegen/triton/catalogs/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/moe/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 59 | 0 | 3 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py#L1) | `flagmega.codegen.triton.catalogs` | 86 | 0 | 2 | 1 | 1 | 4 |
| [`src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L1) | `flagmega.codegen.triton.catalogs` | 72 | 0 | 4 | 1 | 3 | 3 |
| [`src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py#L1) | `flagmega.codegen.triton.catalogs` | 17 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/norm/cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/cooperative.py#L1) | `flagmega.codegen.triton.catalogs` | 54 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/norm/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 84 | 0 | 2 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/norm/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 51 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py#L1) | `flagmega.codegen.triton.catalogs` | 285 | 0 | 1 | 2 | 2 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L1) | `flagmega.codegen.triton.catalogs` | 267 | 0 | 5 | 1 | 2 | 4 |
| [`src/flagmega/codegen/triton/catalogs/platforms/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L1) | `flagmega.codegen.triton.catalogs` | 148 | 0 | 3 | 1 | 4 | 11 |
| [`src/flagmega/codegen/triton/catalogs/platforms/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py#L1) | `flagmega.codegen.triton.catalogs` | 23 | 0 | 1 | 1 | 4 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/hexagon/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py#L1) | `flagmega.codegen.triton.catalogs` | 98 | 0 | 2 | 1 | 3 | 6 |
| [`src/flagmega/codegen/triton/catalogs/platforms/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py#L1) | `flagmega.codegen.triton.catalogs` | 186 | 0 | 1 | 1 | 7 | 10 |
| [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L1) | `flagmega.codegen.triton.catalogs` | 44 | 0 | 2 | 2 | 3 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py#L1) | `flagmega.codegen.triton.catalogs` | 118 | 0 | 1 | 1 | 16 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py#L1) | `flagmega.codegen.triton.catalogs` | 222 | 0 | 1 | 1 | 18 | 1 |
| [`src/flagmega/codegen/triton/catalogs/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L1) | `flagmega.codegen.triton.catalogs` | 69 | 1 | 3 | 1 | 3 | 4 |
| [`src/flagmega/codegen/triton/catalogs/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 63 | 0 | 0 | 1 | 7 | 0 |
| [`src/flagmega/codegen/triton/catalogs/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L1) | `flagmega.codegen.triton.catalogs` | 253 | 0 | 4 | 3 | 5 | 9 |
| [`src/flagmega/codegen/triton/catalogs/quantized/gated_block.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/gated_block.py#L1) | `flagmega.codegen.triton.catalogs` | 14 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py#L1) | `flagmega.codegen.triton.catalogs` | 19 | 0 | 1 | 0 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L1) | `flagmega.codegen.triton.catalogs` | 66 | 1 | 2 | 2 | 6 | 4 |
| [`src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py#L1) | `flagmega.codegen.triton.catalogs` | 20 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/triton/catalogs/quantized/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 59 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py#L1) | `flagmega.codegen.triton.catalogs` | 17 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1) | `flagmega.codegen.triton.catalogs` | 230 | 0 | 11 | 7 | 3 | 9 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L1) | `flagmega.codegen.triton.catalogs` | 72 | 1 | 2 | 3 | 9 | 3 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 32 | 0 | 2 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/recurrent/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 26 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py#L1) | `flagmega.codegen.triton.catalogs` | 23 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/triton/catalogs/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L1) | `flagmega.codegen.triton.catalogs` | 35 | 0 | 3 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/residual/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 37 | 0 | 2 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/residual/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 28 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/sampling/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/tile.py#L1) | `flagmega.codegen.triton.catalogs` | 20 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/catalogs/specification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1) | `flagmega.codegen.triton.catalogs` | 107 | 0 | 2 | 19 | 5 | 6 |
| [`src/flagmega/codegen/triton/catalogs/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/__init__.py#L1) | `flagmega.codegen.triton.catalogs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/catalogs/tensor/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L1) | `flagmega.codegen.triton.catalogs` | 95 | 0 | 5 | 2 | 1 | 1 |
| [`src/flagmega/codegen/triton/cost_model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1) | `flagmega.codegen.triton.cost_model` | 657 | 2 | 15 | 4 | 10 | 18 |
| [`src/flagmega/codegen/triton/descriptors/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/__init__.py#L1) | `flagmega.codegen.triton.descriptors` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/descriptors/descriptor_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L1) | `flagmega.codegen.triton.descriptors` | 66 | 0 | 1 | 3 | 2 | 7 |
| [`src/flagmega/codegen/triton/descriptors/descriptors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptors.py#L1) | `flagmega.codegen.triton.descriptors` | 97 | 0 | 1 | 0 | 1 | 11 |
| [`src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1) | `flagmega.codegen.triton.descriptors` | 406 | 0 | 7 | 6 | 5 | 14 |
| [`src/flagmega/codegen/triton/families/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/__init__.py#L1) | `flagmega.codegen.triton.families` | 1 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py#L1) | `flagmega.codegen.triton.families` | 26 | 1 | 2 | 0 | 0 | 2 |
| [`src/flagmega/codegen/triton/families/block_quant_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L1) | `flagmega.codegen.triton.families` | 43 | 1 | 2 | 1 | 1 | 2 |
| [`src/flagmega/codegen/triton/families/fixed_tensor_tiles.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1) | `flagmega.codegen.triton.families` | 41 | 0 | 3 | 5 | 5 | 4 |
| [`src/flagmega/codegen/triton/families/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/__init__.py#L1) | `flagmega.codegen.triton.families` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/families/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.families` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/families/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.families` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1) | `flagmega.codegen.triton.families` | 75 | 0 | 6 | 4 | 5 | 6 |
| [`src/flagmega/codegen/triton/families/routed_expert_bank.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L1) | `flagmega.codegen.triton.families` | 50 | 1 | 4 | 0 | 2 | 2 |
| [`src/flagmega/codegen/triton/families/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1) | `flagmega.codegen.triton.families` | 119 | 0 | 10 | 8 | 5 | 12 |
| [`src/flagmega/codegen/triton/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/__init__.py#L1) | `flagmega.codegen.triton.formats` | 5 | 0 | 0 | 3 | 1 | 0 |
| [`src/flagmega/codegen/triton/formats/traits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/traits.py#L1) | `flagmega.codegen.triton.formats` | 17 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/triton/implementation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1) | `flagmega.codegen.triton.implementation` | 1111 | 4 | 38 | 69 | 24 | 11 |
| [`src/flagmega/codegen/triton/kernel_call_renderers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1) | `flagmega.codegen.triton.kernel_call_renderers` | 148 | 0 | 0 | 6 | 1 | 0 |
| [`src/flagmega/codegen/triton/kernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/__init__.py#L1) | `flagmega.codegen.triton.kernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/kernels/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/__init__.py#L1) | `flagmega.codegen.triton.kernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/__init__.py#L1) | `flagmega.codegen.triton.kernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py#L1) | `flagmega.codegen.triton.kernels` | 42 | 0 | 1 | 1 | 1 | 4 |
| [`src/flagmega/codegen/triton/kernels/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/recurrent/__init__.py#L1) | `flagmega.codegen.triton.kernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/kernels/recurrent/gdn_recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/recurrent/gdn_recurrent/__init__.py#L1) | `flagmega.codegen.triton.kernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/__init__.py#L1) | `flagmega.codegen.triton.layout` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/cooperative_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1) | `flagmega.codegen.triton.layout` | 112 | 0 | 6 | 7 | 4 | 6 |
| [`src/flagmega/codegen/triton/layout/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1) | `flagmega.codegen.triton.layout` | 136 | 0 | 8 | 12 | 10 | 9 |
| [`src/flagmega/codegen/triton/layout/grouped_coordinates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/grouped_coordinates.py#L1) | `flagmega.codegen.triton.layout` | 54 | 0 | 1 | 1 | 1 | 12 |
| [`src/flagmega/codegen/triton/layout/physical_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1) | `flagmega.codegen.triton.layout` | 619 | 1 | 22 | 71 | 2 | 14 |
| [`src/flagmega/codegen/triton/layout/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/__init__.py#L1) | `flagmega.codegen.triton.layout` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/__init__.py#L1) | `flagmega.codegen.triton.layout` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L1) | `flagmega.codegen.triton.layout` | 328 | 0 | 10 | 1 | 2 | 16 |
| [`src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L1) | `flagmega.codegen.triton.layout` | 67 | 0 | 4 | 2 | 0 | 7 |
| [`src/flagmega/codegen/triton/layout/platforms/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/__init__.py#L1) | `flagmega.codegen.triton.layout` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py#L1) | `flagmega.codegen.triton.layout` | 70 | 0 | 1 | 1 | 4 | 16 |
| [`src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L1) | `flagmega.codegen.triton.layout` | 336 | 0 | 10 | 1 | 2 | 18 |
| [`src/flagmega/codegen/triton/layout/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.layout` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1) | `flagmega.codegen.triton.layout` | 195 | 2 | 10 | 4 | 5 | 12 |
| [`src/flagmega/codegen/triton/layout/reduction_domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1) | `flagmega.codegen.triton.layout` | 52 | 0 | 1 | 5 | 3 | 6 |
| [`src/flagmega/codegen/triton/layout/row_transfer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L1) | `flagmega.codegen.triton.layout` | 105 | 0 | 3 | 3 | 2 | 13 |
| [`src/flagmega/codegen/triton/layout/single_owner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1) | `flagmega.codegen.triton.layout` | 278 | 0 | 10 | 19 | 5 | 8 |
| [`src/flagmega/codegen/triton/lowering.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L1) | `flagmega.codegen.triton.lowering` | 862 | 1 | 11 | 1 | 31 | 18 |
| [`src/flagmega/codegen/triton/microkernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 41 | 0 | 1 | 1 | 7 | 1 |
| [`src/flagmega/codegen/triton/microkernels/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L1) | `flagmega.codegen.triton.microkernels` | 201 | 1 | 6 | 1 | 4 | 12 |
| [`src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L1) | `flagmega.codegen.triton.microkernels` | 255 | 1 | 9 | 1 | 4 | 16 |
| [`src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L1) | `flagmega.codegen.triton.microkernels` | 101 | 1 | 3 | 1 | 2 | 6 |
| [`src/flagmega/codegen/triton/microkernels/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1) | `flagmega.codegen.triton.microkernels` | 17 | 0 | 0 | 7 | 1 | 0 |
| [`src/flagmega/codegen/triton/microkernels/materialization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L1) | `flagmega.codegen.triton.microkernels` | 67 | 0 | 3 | 2 | 6 | 3 |
| [`src/flagmega/codegen/triton/microkernels/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L1) | `flagmega.codegen.triton.microkernels` | 272 | 1 | 8 | 1 | 4 | 14 |
| [`src/flagmega/codegen/triton/microkernels/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py#L1) | `flagmega.codegen.triton.microkernels` | 56 | 0 | 2 | 0 | 0 | 3 |
| [`src/flagmega/codegen/triton/microkernels/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/moe/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py#L1) | `flagmega.codegen.triton.microkernels` | 58 | 0 | 2 | 0 | 1 | 7 |
| [`src/flagmega/codegen/triton/microkernels/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py#L1) | `flagmega.codegen.triton.microkernels` | 68 | 1 | 1 | 1 | 3 | 6 |
| [`src/flagmega/codegen/triton/microkernels/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 0 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L1) | `flagmega.codegen.triton.microkernels` | 411 | 0 | 12 | 1 | 0 | 15 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py#L1) | `flagmega.codegen.triton.microkernels` | 19 | 0 | 1 | 0 | 0 | 2 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py#L1) | `flagmega.codegen.triton.microkernels` | 78 | 0 | 1 | 0 | 0 | 7 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py#L1) | `flagmega.codegen.triton.microkernels` | 54 | 0 | 1 | 0 | 0 | 2 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py#L1) | `flagmega.codegen.triton.microkernels` | 72 | 0 | 2 | 0 | 0 | 6 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L1) | `flagmega.codegen.triton.microkernels` | 27 | 0 | 3 | 3 | 0 | 1 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L1) | `flagmega.codegen.triton.microkernels` | 460 | 0 | 18 | 1 | 0 | 18 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L1) | `flagmega.codegen.triton.microkernels` | 242 | 0 | 9 | 0 | 0 | 10 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1) | `flagmega.codegen.triton.microkernels` | 1247 | 1 | 55 | 1 | 2 | 18 |
| [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L1) | `flagmega.codegen.triton.microkernels` | 487 | 0 | 15 | 0 | 3 | 15 |
| [`src/flagmega/codegen/triton/microkernels/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/recurrent/__init__.py#L1) | `flagmega.codegen.triton.microkernels` | 0 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py#L1) | `flagmega.codegen.triton.microkernels` | 65 | 0 | 1 | 0 | 0 | 5 |
| [`src/flagmega/codegen/triton/microkernels/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L1) | `flagmega.codegen.triton.microkernels` | 198 | 1 | 4 | 1 | 10 | 11 |
| [`src/flagmega/codegen/triton/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/__init__.py#L1) | `flagmega.codegen.triton.programs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/programs/call_render_registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L1) | `flagmega.codegen.triton.programs` | 455 | 0 | 2 | 1 | 42 | 14 |
| [`src/flagmega/codegen/triton/programs/function_call.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L1) | `flagmega.codegen.triton.programs` | 116 | 0 | 1 | 3 | 6 | 17 |
| [`src/flagmega/codegen/triton/programs/function_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L1) | `flagmega.codegen.triton.programs` | 312 | 0 | 6 | 1 | 7 | 18 |
| [`src/flagmega/codegen/triton/programs/kernel_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1) | `flagmega.codegen.triton.programs` | 2382 | 0 | 59 | 10 | 37 | 18 |
| [`src/flagmega/codegen/triton/programs/loop_carry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/loop_carry.py#L1) | `flagmega.codegen.triton.programs` | 35 | 0 | 1 | 2 | 3 | 3 |
| [`src/flagmega/codegen/triton/programs/owner_task_partition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L1) | `flagmega.codegen.triton.programs` | 237 | 0 | 3 | 1 | 2 | 15 |
| [`src/flagmega/codegen/triton/programs/pipeline_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_geometry.py#L1) | `flagmega.codegen.triton.programs` | 16 | 0 | 1 | 1 | 1 | 2 |
| [`src/flagmega/codegen/triton/programs/pipeline_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_programs.py#L1) | `flagmega.codegen.triton.programs` | 104 | 0 | 2 | 1 | 3 | 17 |
| [`src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1) | `flagmega.codegen.triton.programs` | 1190 | 1 | 14 | 2 | 9 | 13 |
| [`src/flagmega/codegen/triton/programs/pipeline_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source.py#L1) | `flagmega.codegen.triton.programs` | 102 | 0 | 0 | 1 | 3 | 0 |
| [`src/flagmega/codegen/triton/programs/pipeline_source_emit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source_emit.py#L1) | `flagmega.codegen.triton.programs` | 266 | 0 | 2 | 1 | 8 | 15 |
| [`src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1) | `flagmega.codegen.triton.programs` | 1045 | 2 | 32 | 3 | 5 | 15 |
| [`src/flagmega/codegen/triton/programs/program_sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/program_sources.py#L1) | `flagmega.codegen.triton.programs` | 48 | 0 | 1 | 1 | 2 | 6 |
| [`src/flagmega/codegen/triton/programs/q8_epilogue.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L1) | `flagmega.codegen.triton.programs` | 168 | 0 | 9 | 2 | 3 | 16 |
| [`src/flagmega/codegen/triton/programs/source_services.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/source_services.py#L1) | `flagmega.codegen.triton.programs` | 50 | 0 | 2 | 1 | 12 | 1 |
| [`src/flagmega/codegen/triton/programs/structured_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1) | `flagmega.codegen.triton.programs` | 1199 | 1 | 29 | 1 | 17 | 17 |
| [`src/flagmega/codegen/triton/programs/synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L1) | `flagmega.codegen.triton.programs` | 51 | 0 | 3 | 2 | 1 | 5 |
| [`src/flagmega/codegen/triton/programs/trace_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L1) | `flagmega.codegen.triton.programs` | 708 | 3 | 19 | 2 | 8 | 17 |
| [`src/flagmega/codegen/triton/programs/verify_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L1) | `flagmega.codegen.triton.programs` | 528 | 1 | 20 | 1 | 12 | 15 |
| [`src/flagmega/codegen/triton/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L1) | `flagmega.codegen.triton.registry` | 93 | 3 | 7 | 2 | 2 | 5 |
| [`src/flagmega/codegen/triton/renderer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L1) | `flagmega.codegen.triton.renderer` | 158 | 0 | 1 | 3 | 10 | 11 |
| [`src/flagmega/codegen/triton/renderers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 41 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/attention.py#L1) | `flagmega.codegen.triton.renderers` | 100 | 0 | 0 | 2 | 9 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/cache_update.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L1) | `flagmega.codegen.triton.renderers` | 144 | 0 | 1 | 1 | 4 | 9 |
| [`src/flagmega/codegen/triton/renderers/attention/dsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L1) | `flagmega.codegen.triton.renderers` | 662 | 0 | 10 | 3 | 11 | 15 |
| [`src/flagmega/codegen/triton/renderers/attention/indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/indexer.py#L1) | `flagmega.codegen.triton.renderers` | 233 | 0 | 2 | 1 | 6 | 12 |
| [`src/flagmega/codegen/triton/renderers/attention/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L1) | `flagmega.codegen.triton.renderers` | 424 | 0 | 12 | 3 | 4 | 8 |
| [`src/flagmega/codegen/triton/renderers/attention/mla.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/mla.py#L1) | `flagmega.codegen.triton.renderers` | 129 | 0 | 1 | 2 | 8 | 12 |
| [`src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L1) | `flagmega.codegen.triton.renderers` | 191 | 0 | 6 | 1 | 4 | 8 |
| [`src/flagmega/codegen/triton/renderers/attention/paged_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_combine.py#L1) | `flagmega.codegen.triton.renderers` | 154 | 0 | 2 | 1 | 6 | 8 |
| [`src/flagmega/codegen/triton/renderers/attention/paged_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_decode.py#L1) | `flagmega.codegen.triton.renderers` | 134 | 0 | 2 | 1 | 5 | 6 |
| [`src/flagmega/codegen/triton/renderers/attention/paged_partial.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L1) | `flagmega.codegen.triton.renderers` | 350 | 0 | 3 | 2 | 6 | 10 |
| [`src/flagmega/codegen/triton/renderers/attention/phased_qsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/phased_qsa.py#L1) | `flagmega.codegen.triton.renderers` | 171 | 0 | 2 | 1 | 3 | 11 |
| [`src/flagmega/codegen/triton/renderers/attention/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L1) | `flagmega.codegen.triton.renderers` | 221 | 0 | 6 | 1 | 4 | 13 |
| [`src/flagmega/codegen/triton/renderers/attention/qkv_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L1) | `flagmega.codegen.triton.renderers` | 380 | 0 | 4 | 1 | 7 | 11 |
| [`src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L1) | `flagmega.codegen.triton.renderers` | 94 | 0 | 3 | 1 | 6 | 5 |
| [`src/flagmega/codegen/triton/renderers/attention/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L1) | `flagmega.codegen.triton.renderers` | 110 | 0 | 10 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/renderers/attention/rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L1) | `flagmega.codegen.triton.renderers` | 265 | 0 | 3 | 1 | 5 | 10 |
| [`src/flagmega/codegen/triton/renderers/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1) | `flagmega.codegen.triton.renderers` | 1415 | 0 | 52 | 76 | 11 | 17 |
| [`src/flagmega/codegen/triton/renderers/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 30 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/codegen/triton/renderers/distributed/boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1) | `flagmega.codegen.triton.renderers` | 1743 | 0 | 44 | 50 | 8 | 18 |
| [`src/flagmega/codegen/triton/renderers/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 16 | 0 | 0 | 0 | 4 | 0 |
| [`src/flagmega/codegen/triton/renderers/elementwise/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L1) | `flagmega.codegen.triton.renderers` | 495 | 0 | 10 | 3 | 12 | 13 |
| [`src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L1) | `flagmega.codegen.triton.renderers` | 181 | 0 | 2 | 3 | 15 | 11 |
| [`src/flagmega/codegen/triton/renderers/elementwise/softmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/softmax.py#L1) | `flagmega.codegen.triton.renderers` | 36 | 0 | 1 | 2 | 9 | 2 |
| [`src/flagmega/codegen/triton/renderers/elementwise/top_k.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/top_k.py#L1) | `flagmega.codegen.triton.renderers` | 54 | 0 | 1 | 2 | 8 | 3 |
| [`src/flagmega/codegen/triton/renderers/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 8 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/triton/renderers/embedding/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/embedding.py#L1) | `flagmega.codegen.triton.renderers` | 177 | 0 | 1 | 1 | 7 | 17 |
| [`src/flagmega/codegen/triton/renderers/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 25 | 0 | 0 | 0 | 4 | 0 |
| [`src/flagmega/codegen/triton/renderers/matmul/dense.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L1) | `flagmega.codegen.triton.renderers` | 908 | 0 | 11 | 3 | 13 | 17 |
| [`src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py#L1) | `flagmega.codegen.triton.renderers` | 37 | 0 | 1 | 1 | 1 | 7 |
| [`src/flagmega/codegen/triton/renderers/matmul/gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L1) | `flagmega.codegen.triton.renderers` | 437 | 0 | 10 | 3 | 7 | 11 |
| [`src/flagmega/codegen/triton/renderers/matmul/glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L1) | `flagmega.codegen.triton.renderers` | 668 | 0 | 6 | 1 | 8 | 14 |
| [`src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L1) | `flagmega.codegen.triton.renderers` | 187 | 0 | 4 | 2 | 8 | 15 |
| [`src/flagmega/codegen/triton/renderers/matmul/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/matmul.py#L1) | `flagmega.codegen.triton.renderers` | 49 | 0 | 0 | 2 | 6 | 0 |
| [`src/flagmega/codegen/triton/renderers/matmul/norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/norm_stats.py#L1) | `flagmega.codegen.triton.renderers` | 222 | 0 | 2 | 1 | 5 | 14 |
| [`src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L1) | `flagmega.codegen.triton.renderers` | 118 | 0 | 2 | 2 | 8 | 13 |
| [`src/flagmega/codegen/triton/renderers/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1) | `flagmega.codegen.triton.renderers` | 209 | 0 | 4 | 2 | 2 | 18 |
| [`src/flagmega/codegen/triton/renderers/matmul/qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L1) | `flagmega.codegen.triton.renderers` | 486 | 0 | 4 | 1 | 6 | 16 |
| [`src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L1) | `flagmega.codegen.triton.renderers` | 48 | 0 | 4 | 2 | 3 | 2 |
| [`src/flagmega/codegen/triton/renderers/matmul/weight_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1) | `flagmega.codegen.triton.renderers` | 235 | 0 | 3 | 4 | 4 | 14 |
| [`src/flagmega/codegen/triton/renderers/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 23 | 0 | 0 | 1 | 7 | 0 |
| [`src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py#L1) | `flagmega.codegen.triton.renderers` | 68 | 0 | 1 | 1 | 8 | 6 |
| [`src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L1) | `flagmega.codegen.triton.renderers` | 148 | 0 | 7 | 2 | 7 | 5 |
| [`src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1) | `flagmega.codegen.triton.renderers` | 140 | 1 | 7 | 4 | 2 | 17 |
| [`src/flagmega/codegen/triton/renderers/moe/down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/down.py#L1) | `flagmega.codegen.triton.renderers` | 72 | 0 | 1 | 1 | 9 | 4 |
| [`src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L1) | `flagmega.codegen.triton.renderers` | 140 | 0 | 3 | 1 | 7 | 8 |
| [`src/flagmega/codegen/triton/renderers/moe/gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/gate_up.py#L1) | `flagmega.codegen.triton.renderers` | 38 | 0 | 1 | 1 | 7 | 3 |
| [`src/flagmega/codegen/triton/renderers/moe/group_routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/group_routes.py#L1) | `flagmega.codegen.triton.renderers` | 25 | 0 | 1 | 1 | 3 | 4 |
| [`src/flagmega/codegen/triton/renderers/moe/mma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/mma.py#L1) | `flagmega.codegen.triton.renderers` | 30 | 0 | 1 | 2 | 1 | 7 |
| [`src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py#L1) | `flagmega.codegen.triton.renderers` | 51 | 0 | 1 | 1 | 3 | 5 |
| [`src/flagmega/codegen/triton/renderers/moe/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/pipeline.py#L1) | `flagmega.codegen.triton.renderers` | 49 | 0 | 1 | 2 | 3 | 6 |
| [`src/flagmega/codegen/triton/renderers/moe/quantized_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L1) | `flagmega.codegen.triton.renderers` | 245 | 0 | 4 | 1 | 5 | 14 |
| [`src/flagmega/codegen/triton/renderers/moe/routed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1) | `flagmega.codegen.triton.renderers` | 232 | 0 | 7 | 4 | 8 | 14 |
| [`src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py#L1) | `flagmega.codegen.triton.renderers` | 58 | 0 | 1 | 1 | 5 | 4 |
| [`src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L1) | `flagmega.codegen.triton.renderers` | 148 | 0 | 3 | 2 | 5 | 6 |
| [`src/flagmega/codegen/triton/renderers/moe/routed_grouped.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L1) | `flagmega.codegen.triton.renderers` | 299 | 0 | 7 | 2 | 6 | 16 |
| [`src/flagmega/codegen/triton/renderers/moe/routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routes.py#L1) | `flagmega.codegen.triton.renderers` | 103 | 0 | 2 | 1 | 12 | 5 |
| [`src/flagmega/codegen/triton/renderers/moe/routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routing.py#L1) | `flagmega.codegen.triton.renderers` | 177 | 0 | 2 | 1 | 11 | 8 |
| [`src/flagmega/codegen/triton/renderers/moe/sparse_common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1) | `flagmega.codegen.triton.renderers` | 285 | 0 | 6 | 5 | 10 | 17 |
| [`src/flagmega/codegen/triton/renderers/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 33 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/codegen/triton/renderers/norm/l2_normalization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/l2_normalization.py#L1) | `flagmega.codegen.triton.renderers` | 41 | 0 | 1 | 2 | 9 | 2 |
| [`src/flagmega/codegen/triton/renderers/norm/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1) | `flagmega.codegen.triton.renderers` | 1882 | 0 | 15 | 2 | 9 | 18 |
| [`src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py#L1) | `flagmega.codegen.triton.renderers` | 82 | 0 | 1 | 2 | 5 | 8 |
| [`src/flagmega/codegen/triton/renderers/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 28 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py#L1) | `flagmega.codegen.triton.renderers` | 101 | 0 | 1 | 2 | 7 | 6 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1) | `flagmega.codegen.triton.renderers` | 106 | 1 | 6 | 4 | 2 | 7 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1) | `flagmega.codegen.triton.renderers` | 1524 | 0 | 24 | 6 | 16 | 18 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py#L1) | `flagmega.codegen.triton.renderers` | 46 | 0 | 1 | 1 | 4 | 2 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L1) | `flagmega.codegen.triton.renderers` | 25 | 0 | 1 | 3 | 2 | 2 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py#L1) | `flagmega.codegen.triton.renderers` | 98 | 0 | 1 | 2 | 5 | 14 |
| [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py#L1) | `flagmega.codegen.triton.renderers` | 79 | 0 | 1 | 2 | 3 | 9 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L1) | `flagmega.codegen.triton.renderers` | 373 | 1 | 4 | 1 | 1 | 18 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L1) | `flagmega.codegen.triton.renderers` | 408 | 0 | 7 | 2 | 14 | 12 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L1) | `flagmega.codegen.triton.renderers` | 171 | 0 | 8 | 1 | 5 | 7 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L1) | `flagmega.codegen.triton.renderers` | 168 | 1 | 8 | 2 | 7 | 10 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L1) | `flagmega.codegen.triton.renderers` | 217 | 1 | 18 | 3 | 3 | 7 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L1) | `flagmega.codegen.triton.renderers` | 241 | 0 | 14 | 2 | 4 | 7 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L1) | `flagmega.codegen.triton.renderers` | 297 | 0 | 9 | 1 | 8 | 14 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L1) | `flagmega.codegen.triton.renderers` | 131 | 0 | 7 | 2 | 7 | 8 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1) | `flagmega.codegen.triton.renderers` | 120 | 0 | 5 | 4 | 5 | 5 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1) | `flagmega.codegen.triton.renderers` | 384 | 0 | 19 | 11 | 3 | 11 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L1) | `flagmega.codegen.triton.renderers` | 93 | 0 | 6 | 2 | 3 | 12 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L1) | `flagmega.codegen.triton.renderers` | 469 | 1 | 21 | 1 | 7 | 12 |
| [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1) | `flagmega.codegen.triton.renderers` | 160 | 0 | 4 | 4 | 5 | 8 |
| [`src/flagmega/codegen/triton/renderers/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py#L1) | `flagmega.codegen.triton.renderers` | 60 | 0 | 2 | 1 | 6 | 5 |
| [`src/flagmega/codegen/triton/renderers/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 49 | 0 | 0 | 1 | 9 | 0 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py#L1) | `flagmega.codegen.triton.renderers` | 64 | 0 | 1 | 1 | 7 | 4 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L1) | `flagmega.codegen.triton.renderers` | 201 | 0 | 3 | 2 | 8 | 7 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py#L1) | `flagmega.codegen.triton.renderers` | 94 | 0 | 2 | 1 | 8 | 3 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py#L1) | `flagmega.codegen.triton.renderers` | 42 | 0 | 1 | 1 | 7 | 3 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py#L1) | `flagmega.codegen.triton.renderers` | 35 | 0 | 1 | 1 | 7 | 4 |
| [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py#L1) | `flagmega.codegen.triton.renderers` | 62 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/codegen/triton/renderers/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L1) | `flagmega.codegen.triton.renderers` | 906 | 0 | 18 | 1 | 18 | 17 |
| [`src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py#L1) | `flagmega.codegen.triton.renderers` | 61 | 0 | 1 | 1 | 4 | 4 |
| [`src/flagmega/codegen/triton/renderers/recurrent/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L1) | `flagmega.codegen.triton.renderers` | 198 | 0 | 6 | 1 | 4 | 5 |
| [`src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py#L1) | `flagmega.codegen.triton.renderers` | 113 | 0 | 2 | 1 | 4 | 14 |
| [`src/flagmega/codegen/triton/renderers/recurrent/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L1) | `flagmega.codegen.triton.renderers` | 199 | 0 | 7 | 1 | 4 | 9 |
| [`src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py#L1) | `flagmega.codegen.triton.renderers` | 61 | 0 | 1 | 1 | 4 | 2 |
| [`src/flagmega/codegen/triton/renderers/recurrent/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L1) | `flagmega.codegen.triton.renderers` | 87 | 0 | 8 | 1 | 2 | 2 |
| [`src/flagmega/codegen/triton/renderers/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 24 | 0 | 0 | 1 | 5 | 0 |
| [`src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py#L1) | `flagmega.codegen.triton.renderers` | 179 | 0 | 2 | 1 | 3 | 14 |
| [`src/flagmega/codegen/triton/renderers/residual/hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L1) | `flagmega.codegen.triton.renderers` | 520 | 0 | 16 | 2 | 8 | 15 |
| [`src/flagmega/codegen/triton/renderers/residual/hyper_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L1) | `flagmega.codegen.triton.renderers` | 105 | 0 | 4 | 3 | 5 | 3 |
| [`src/flagmega/codegen/triton/renderers/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L1) | `flagmega.codegen.triton.renderers` | 367 | 0 | 9 | 1 | 4 | 12 |
| [`src/flagmega/codegen/triton/renderers/residual/token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/token_rows.py#L1) | `flagmega.codegen.triton.renderers` | 60 | 0 | 2 | 1 | 2 | 4 |
| [`src/flagmega/codegen/triton/renderers/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 8 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py#L1) | `flagmega.codegen.triton.renderers` | 108 | 0 | 1 | 1 | 4 | 8 |
| [`src/flagmega/codegen/triton/renderers/sampling/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py#L1) | `flagmega.codegen.triton.renderers` | 25 | 0 | 1 | 2 | 3 | 2 |
| [`src/flagmega/codegen/triton/renderers/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/__init__.py#L1) | `flagmega.codegen.triton.renderers` | 18 | 0 | 0 | 1 | 3 | 0 |
| [`src/flagmega/codegen/triton/renderers/tensor/broadcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/broadcast.py#L1) | `flagmega.codegen.triton.renderers` | 84 | 0 | 1 | 1 | 10 | 5 |
| [`src/flagmega/codegen/triton/renderers/tensor/concat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/concat.py#L1) | `flagmega.codegen.triton.renderers` | 65 | 0 | 1 | 1 | 9 | 4 |
| [`src/flagmega/codegen/triton/renderers/tensor/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L1) | `flagmega.codegen.triton.renderers` | 241 | 0 | 5 | 2 | 5 | 17 |
| [`src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1) | `flagmega.codegen.triton.renderers` | 301 | 0 | 6 | 21 | 11 | 12 |
| [`src/flagmega/codegen/triton/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L1) | `flagmega.codegen.triton.selection` | 203 | 1 | 6 | 2 | 14 | 10 |
| [`src/flagmega/codegen/triton/templates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1) | `flagmega.codegen.triton.templates` | 209 | 3 | 12 | 9 | 4 | 6 |
| [`src/flagmega/codegen/triton/tir_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1) | `flagmega.codegen.triton.tir_package` | 181 | 0 | 3 | 6 | 8 | 7 |

## Module inventory

??? note "src/flagmega/codegen/triton/__init__.py"

    [`src/flagmega/codegen/triton/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/__init__.py#L1)

    Triton package renderer.

    **Internal imports**

    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.distributed_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)
    - [`flagmega.codegen.package_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.programs.function_call`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L1)
    - [`flagmega.codegen.triton.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L1)
    - [`flagmega.codegen.triton.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)

??? note "src/flagmega/codegen/triton/backend.py"

    [`src/flagmega/codegen/triton/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L1)

    Triton implementation of the artifact code generation contract.

    **Classes**

    - [`TritonCodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L23)
        - Fields `name = 'triton'`, `package_kind = 'tir_call_graph/v1'`, `source_section_kind = 'codegen.triton-python/v1'`
        - [`validate_options(self, backend_options, *, target, emit_executable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L28) · C901 1
        - [`supports_expert_bank(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L33) · C901 1
        - [`plan_package(self, module, target, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L36) · C901 1
        - [`describe_package_abi(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L39) · C901 1
        - [`render_artifact(self, request: CodegenRenderRequest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L44) · C901 3
        - [`required_sections(self, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L63) · C901 1
        - [`verify_manifest_codegen(self, artifact, manifest, sections_by_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L68) · C901 1
        - [`verify_artifact_module(self, artifact, manifest, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L73) · C901 2
        - [`validate_refresh(self, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L82) · C901 3
        - [`refresh_artifact(self, artifact, manifest, module, *, dumper=None, kernel_rewrite=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L90) · C901 4
        - [`dump_schedules(self, module, dumper)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L114) · C901 1

    **Functions and methods**

    - [`builtin_tir_backend_services()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L119) · C901 1 · Compose the TIR policies used by the built-in target families.

    **Internal imports**

    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.codegen.artifact_sections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/artifact_sections.py#L1)
    - [`flagmega.codegen.backend_options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/backend_options.py#L1)
    - [`flagmega.codegen.package_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)
    - [`flagmega.codegen.triton.candidates.platforms.nvidia.decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.iq4_xs_q8_1_warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L1)
    - [`flagmega.codegen.triton.candidates.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L1)
    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.amd.gfx1151`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.ascend.c220`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.enflame.gcu400`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.espressif.esp32p4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.hexagon.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.iluvatar.bi_v150`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.nvidia.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.nvidia.sm120`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.nvidia.sm90`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.spacemit.k3`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.nvidia.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.lowering`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L1)
    - [`flagmega.codegen.triton.microkernels`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/__init__.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L1)
    - [`flagmega.codegen.triton.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/codegen/triton/candidates/__init__.py"

    [`src/flagmega/codegen/triton/candidates/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L1)

    Reviewed Triton candidate-family providers.

    **Functions and methods**

    - [`default_triton_candidate_registry(*, add_norm_stats_provider: TritonCandidateProvider | None=None, norm_stats_provider: TritonCandidateProvider | None=None, norm_apply_provider: TritonCandidateProvider | None=None) -> TritonCandidateProviderRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L83) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.attention.attention_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.paged_attention_split`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.distributed.distributed_boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L1)
    - [`flagmega.codegen.triton.candidates.elementwise.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L1)
    - [`flagmega.codegen.triton.candidates.elementwise.reduction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L1)
    - [`flagmega.codegen.triton.candidates.embedding.embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/embedding.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.dense_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.partial_rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/group_routes.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.quantized_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/quantized_decode.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_experts.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.staged_routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/staged_routing.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.gather_reduce_add_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.normalization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.rms_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.vectorized_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.swiglu_block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.delta_rule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.hc_gate_scale`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/kda.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.ple_convolution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py#L1)
    - [`flagmega.codegen.triton.candidates.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py#L1)
    - [`flagmega.codegen.triton.candidates.residual.hyper_connections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L1)
    - [`flagmega.codegen.triton.candidates.residual.mhc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/mhc.py#L1)
    - [`flagmega.codegen.triton.candidates.residual.token_rows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/token_rows.py#L1)
    - [`flagmega.codegen.triton.candidates.sampling.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py#L1)
    - [`flagmega.codegen.triton.candidates.tensor.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/static_tensor.py#L1)
    - [`flagmega.codegen.triton.candidates.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L1)
    - [`flagmega.codegen.triton.catalogs.attention.mla`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.partitioned_block_scaled_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/__init__.py"

    [`src/flagmega/codegen/triton/candidates/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/attention_primitives.py"

    [`src/flagmega/codegen/triton/candidates/attention/attention_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L1)

    Target-independent semantic TIR proposals for decomposed attention ops.

    **Classes**

    - [`AttentionPrimitiveSemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L29) · Keep attention decomposition semantic until microkernel selection.
        - Fields `op_names = frozenset({'nn.rotary_embedding', 'nn.paged_attention', 'nn.rope', 'nn.update_paged_attention_kv_cache', 'nn.update_paged_attention_kv_cache_pair', 'nn.qsa_indexer', 'nn.ple_gate', 'nn.ple_short_conv', 'nn.ple_grouped_gate', 'nn.ple_gated_norm', 'nn.dsa_indexer', 'nn.dsa_paged_attention', 'nn.dsa_paged_attention_gated', 'nn.rms_norm_rope', 'ftt.vectorized_rope'})`
        - [`_propose_dynamic_attention(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L55) · C901 13
        - [`propose(self, node: Node, context: TritonCandidateContext | None) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L127) · C901 16

    **Functions and methods**

    - [`_propose_sm120_prefill(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L201) · C901 8
    - [`_corex_dsa_decode_work(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L229) · C901 3
    - [`_dsa_paged_attention_work(node, module, inputs, shape, tokens, config, attrs, *, corex)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L241) · C901 5
    - [`_qsa_indexer_work(shape, tokens, config, attrs, *, corex)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L263) · C901 4
    - [`attention_prefill_work(node, module, *, corex=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L280) · C901 11
    - [`ple_task_recipe(family, first_input_type, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L316) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py"

    [`src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L1)

    Catalog entries and launch geometry for SM120 GQA decode.

    **Classes**

    - [`GqaDecodeCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L37)
        - Fields `op_names = frozenset({'nn.gqa_decode_attn'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L40) · C901 4

    **Internal imports**

    - [`flagmega.abi.platforms.nvidia.gqa_decode_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir.ops.nn.attention.gqa_decode_attn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/gqa_decode_attn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py"

    [`src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L1)

    Target-neutral semantic TIR for explicit split paged attention.

    **Classes**

    - [`PagedAttentionSplitSemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L12) · Preserve partial/combine semantics until target implementation choice.
        - Fields `op_names = frozenset({'ftt.paged_attention_partial', 'ftt.paged_attention_combine', 'ftt.paged_attention_gated_combine'})`
        - [`propose(self, node: Node, context: TritonCandidateContext | None) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L20) · C901 2
    - [`OrdinaryPagedAttentionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L33)
        - Fields `op_names = frozenset({'ftt.paged_attention_split'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/paged_attention_split.py#L36) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/platforms/__init__.py"

    [`src/flagmega/codegen/triton/candidates/attention/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/__init__.py"

    [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py"

    [`src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)

    SM90 PDL front-end candidates and implementation specifications.

    **Classes**

    - [`RmsQkvProjCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L73)
        - Fields `op_names = frozenset({'nn.rms_qkv_proj'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L76) · C901 1
    - [`RopeKvCacheGqaDecodeCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L82)
        - Fields `op_names = frozenset({'nn.rope_kv_cache_gqa_decode'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L85) · C901 1

    **Functions and methods**

    - [`_implementation(family, **parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L10) · C901 1
    - [`_proposal(context, spec, **parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L63) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py"

    [`src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py#L1)

    Target-neutral semantic TIR proposal for fused Q/K norm, RoPE, and cache IO.

    **Classes**

    - [`QKVRoPEWithCacheSemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py#L11) · Preserve the fused operator until target microkernel selection.
        - Fields `op_names = frozenset({'nn.qkv_rope_with_cache', 'ftt.gather_reduce_qkv_rope_with_cache', 'ftt.packed_qkv_cache_front'})`
        - [`propose(self, node: Node, context: TritonCandidateContext | None) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/qkv_rope_with_cache.py#L17) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/core.py"

    [`src/flagmega/codegen/triton/candidates/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)

    Explicit provider registry for semantic-op to Triton TIR candidates.

    **Classes**

    - [`TritonCandidateProposal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L24)
        - Fields `candidates: tuple[Candidate, ...]`, `default_candidate: str`, `selection_kind: str = 'tir'`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L29) · C901 5
    - [`TritonCandidateContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L49)
        - Fields `module: IRModule`, `target: object`, `projection_norm_matches: Mapping[str, ProjectionResidualNormMatch]`, `projection_logits_matches: Mapping[str, ProjectionLogitsArgmaxMatch]`, `norm_consumer_matches: Mapping[str, NormConsumerMatch]`, `reusable_node_ids: frozenset[str]`, `cooperative_grid: bool`, `implementation_model: TritonImplementationModel`, `codegen_backend: str | None = None`
        - [`is_reusable(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L60) · C901 1
        - [`implementations(self, family: str, *, node: Node | None=None, **contract: object) -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L63) · C901 2
        - [`configure_implementation(self, implementation: TritonImplementation, *, semantic_parameters: Mapping[str, object] | None=None, facts: Mapping[str, object] | None=None) -> Candidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L76) · C901 6
        - [`choose_default(self, family: str, candidates: tuple[Candidate, ...], *, node: Node | None=None, portable_fallback: str | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L135) · C901 1
    - [`TritonCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L158) · Bases `Protocol`
        - Fields `op_names: frozenset[str]`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L161) · C901 1
    - [`TritonCandidateProviderRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L168) · One reviewed provider per semantic op, with deterministic registration.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L171) · C901 1
        - [`op_names(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L176) · C901 1
        - [`providers(self) -> tuple[TritonCandidateProvider, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L180) · C901 1
        - [`add(self, provider: TritonCandidateProvider) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L183) · C901 4
        - [`provider_for(self, op: str) -> TritonCandidateProvider | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L202) · C901 1
    - [`_NamedFamilyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L244) · Offer every owner-local implementation of the family named by the op.
        - Fields `op_names = frozenset()`, `family_aliases: ClassVar[dict[str, str]] = {}`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L255) · C901 2

    **Functions and methods**

    - [`_proposal(candidates: tuple[Candidate, ...], default: str | None=None) -> TritonCandidateProposal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L214) · C901 1
    - [`propose_ragged(node, context, family, work, *, tile=1, implementations=None, semantic_parameters=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L222) · C901 3
    - [`_default_proposal(context, node, family, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L237) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.cost_model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/norm_consumer.py#L1)
    - [`flagmega.ir.fusion.projection_logits_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_logits_argmax.py#L1)
    - [`flagmega.ir.fusion.projection_residual_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_residual_norm.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_validation.py#L1)

??? note "src/flagmega/codegen/triton/candidates/distributed/__init__.py"

    [`src/flagmega/codegen/triton/candidates/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py"

    [`src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L1)

    TIR candidates for executable distributed layout transitions.

    **Classes**

    - [`DistributedBoxingCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L23) · Map boxing leaves to three explicit FTT transfer forms.
        - Fields `op_names = frozenset({'distributed.boxing', 'distributed.force_boxing'})`
        - [`propose(self, node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L33) · C901 13

    **Functions and methods**

    - [`_reads_peer_chips(source, target) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L103) · C901 4 · Whether any leaf of this boxing reads a peer chip's source instance.
    - [`_reads_peer_blocks(source, target) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L117) · C901 4
    - [`_peer_gather(source, target, tile) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L133) · C901 7 · Whether all changed leaves admit one chip-shared copy split among CTAs.
    - [`_peer_partial_reduce(source, target, tile) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L156) · C901 8 · Chip partials may retain their sum tree while CTAs split output tiles.
    - [`_cooperative_output_tiles(mesh, result, tile) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L181) · C901 7
    - [`_leaf_transitions(source, target) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/distributed/distributed_boxing.py#L204) · C901 9 · Classify a structurally identical tensor/tuple boxing recursively.

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/elementwise/__init__.py"

    [`src/flagmega/codegen/triton/candidates/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/elementwise/elementwise.py"

    [`src/flagmega/codegen/triton/candidates/elementwise/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L1)

    **Classes**

    - [`ElementwiseCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L23)
        - Fields `op_names = ELEMENTWISE_OP_NAMES | NATIVE_ELEMENTWISE_OP_NAMES`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L26) · C901 2

    **Functions and methods**

    - [`_elementwise_semantic_op(node: Node) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L96) · C901 4
    - [`_elementwise_vector_schedule(contract, parameters, *, tile=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/elementwise.py#L106) · C901 3

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.families.fixed_tensor_tiles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/elementwise/reduction.py"

    [`src/flagmega/codegen/triton/candidates/elementwise/reduction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L1)

    Owner-local reductions with explicit semantic axes and tiled storage access.

    **Classes**

    - [`ReductionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L12)
        - Fields `op_names = frozenset({'nn.softmax', 'math.reduce_sum', 'tensors.top_k', 'nn.l2_normalization'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L15) · C901 7

    **Functions and methods**

    - [`verify_row_task_mapping(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L62) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.reduce_sum`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/embedding/__init__.py"

    [`src/flagmega/codegen/triton/candidates/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/embedding/embedding.py"

    [`src/flagmega/codegen/triton/candidates/embedding/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/embedding.py#L1)

    **Classes**

    - [`EmbeddingCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/embedding.py#L10)
        - Fields `op_names = frozenset({'nn.embedding'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/embedding/embedding.py#L13) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/__init__.py"

    [`src/flagmega/codegen/triton/candidates/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py"

    [`src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1)

    Dense MatMul candidates selected from a target-owned implementation catalog.

    **Classes**

    - [`DenseMatmulCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L64)
        - Fields `op_names = frozenset({'math.matmul', 'math.packed_dense_matmul', 'math.vectorized_matmul', 'ftt.packed_matmul'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L69) · C901 15
        - [`_propose_packed(self, node: Node, context: TritonCandidateContext, vector_contract, distribution_contract) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L140) · C901 12
        - [`_propose_logical(self, node: Node, context: TritonCandidateContext, vector_contract, distribution_contract) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L342) · C901 18
    - [`MatMulNormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L911) · Select a direct multi-result projection/residual/statistics kernel.
        - Fields `op_names = frozenset({'ftt.matmul_norm_stats'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L916) · C901 9

    **Functions and methods**

    - [`_projection_norm_match(context, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L55) · C901 2
    - [`_corex_hc_down_decode_default(node: Node, context: TritonCandidateContext, variants: tuple[Candidate, ...], *, has_fused: bool, input_type: TensorType, weight_type: object, output_type: TensorType, packed_layout: str, reduction_extent: int | None, output_extent: int | None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L573) · C901 13
    - [`_local_leading_rows(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L656) · C901 2 · Product of the non-reduction leading extents (the GEMM M), or None.
    - [`_supports_contiguous_descriptor_tiles(node: Node, module, *, block_k, tile_n) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L674) · C901 5 · Check the local affine rectangles required by one descriptor load.
    - [`_supports_packed_argmax(node, context, match)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L732) · C901 2
    - [`_closed_projection_norm(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L763) · C901 10 · Find a normalization whose value is used exclusively as this GEMV row.
    - [`_complete_norm_rows(module, norm, raw, *affine)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L803) · C901 3
    - [`_supports_packed_descriptor_tiles(node: Node, module, *, block_k, tile_n, affine_rhs: bool=False, allow_output_tail: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L819) · C901 6 · Prove that each packed descriptor issue names one affine rectangle.
    - [`_axis_has_affine_local_order(value, axis: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L883) · C901 2
    - [`_axis_has_contiguous_local_order(value, axis: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L892) · C901 2
    - [`_local_scalar_last_axis_extent(value) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L901) · C901 3
    - [`_dense_statistics_predicate(node, lhs, context, owner_partial_fast_path, reduction_extent, output_extent, input_kind, synthetic)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1088) · C901 15
    - [`_supports_lhs_staging(implementation, value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1159) · C901 6 · Check a bounded Shared LHS resource against scalar local capacity.
    - [`_output_partition_owner_count(value_type) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1187) · C901 4
    - [`_local_norm_stats_partition_axes(value_type, stats_type) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1199) · C901 7 · Validate the local-shard statistics contract of a direct GEMV.
    - [`_configure_dense_implementation(context, implementation, vector_contract, distribution_contract, *, semantic_parameters=None, facts=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1235) · C901 2
    - [`_scalar_dtype(value: TensorType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1265) · C901 1
    - [`_last_axis_lane_count(value: TensorType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1269) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L1)
    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.layout.row_transfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L1)
    - [`flagmega.dialects.ftt.ops.matmul_promotion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/matmul_promotion.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_matmul.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.dense_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.split_product`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/split_product.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.fusion.projection_logits_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_logits_argmax.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py"

    [`src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L1)

    Dense MatMul+GLU candidates from a target-owned implementation catalog.

    **Classes**

    - [`DenseMatmulGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L44)
        - Fields `op_names = frozenset({'nn.dense_matmul_glu', 'nn.packed_dense_matmul_glu'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L47) · C901 9

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.dense_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py"

    [`src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py#L1)

    Native row projection with two producer-owned result fields.

    **Classes**

    - [`InterleavedProjectionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py#L9)
        - Fields `op_names = frozenset({'nn.interleaved_projection'})`
        - [`propose(self, node, context: TritonCandidateContext)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/interleaved_projection.py#L12) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py"

    [`src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py#L1)

    Semantic TIR proposal for portable Packed-QKV dataflow.

    **Classes**

    - [`PackedQKVSemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py#L11) · Select semantic Packed-QKV TIR without consulting target implementations.
        - Fields `op_names = frozenset({'ftt.packed_qkv_parallel_linear', 'ftt.rms_packed_qkv_parallel_linear'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/packed_qkv.py#L16) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py"

    [`src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py#L1)

    Candidates for the explicit six-input RMS/BF16/GLU contract.

    **Classes**

    - [`PartialRmsPackedDenseMatmulGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py#L18)
        - Fields `op_names = frozenset({'ftt.partial_rms_packed_dense_matmul_glu'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/partial_rms_packed_dense_matmul_glu.py#L21) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L1)
    - [`flagmega.dialects.ftt.ops.rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.dense_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1)
    - [`flagmega.ir.fusion.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/norm_consumer.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py"

    [`src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py#L1)

    Candidates for the explicit five-input RMS/BF16/GLU contract.

    **Classes**

    - [`RmsPackedDenseMatmulGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py#L15)
        - Fields `op_names = frozenset({'ftt.rms_packed_dense_matmul_glu'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/rms_packed_dense_matmul_glu.py#L18) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul_glu.py#L1)
    - [`flagmega.dialects.ftt.ops.rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.ir.fusion.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/norm_consumer.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py"

    [`src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py#L1)

    Scoped SM90 candidates for explicit two-program GU semantics.

    **Classes**

    - [`SplitKDenseGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py#L8)
        - Fields `op_names = frozenset((SplitKDenseGluProjection.op_name, SplitKDenseGluEpilogue.op_name))`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/split_k_dense_glu.py#L11) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.dialects.ftt.ops.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/split_k_dense_glu.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/__init__.py"

    [`src/flagmega/codegen/triton/candidates/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py"

    [`src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L1)

    SM120 candidates for ordered decode and batched router projections.

    **Classes**

    - [`Fp32RouterLogitsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L43)
        - Fields `op_names = frozenset({Fp32RouterLogits.op_name})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L46) · C901 10

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/fp32_router_logits.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/group_routes.py"

    [`src/flagmega/codegen/triton/candidates/moe/group_routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/group_routes.py#L1)

    One CTA groups a prefill chunk's routes by expert.

    **Classes**

    - [`GroupRoutesCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/group_routes.py#L9)
        - Fields `op_names = frozenset({'nn.group_routes'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/group_routes.py#L12) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/quantized_decode.py"

    [`src/flagmega/codegen/triton/candidates/moe/quantized_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/quantized_decode.py#L1)

    **Classes**

    - [`QuantizedMoeDecodeCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/quantized_decode.py#L14)
        - Fields `op_names = frozenset({'nn.quantized_moe_decode', 'nn.quantized_moe_shared_decode', 'nn.quantized_moe_packed_shared_decode'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/quantized_decode.py#L18) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py"

    [`src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L1)

    Direct-bank down-projection task coverage.

    **Classes**

    - [`RoutedBankDownCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L21)
        - Fields `op_names = frozenset({'nn.routed_bank_down'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L24) · C901 6

    **Functions and methods**

    - [`supports_routed_bank_down(implementation, encoding, routes, width, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_down.py#L13) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_down.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py"

    [`src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L1)

    Direct-bank gate/up task coverage.

    **Classes**

    - [`RoutedBankGateUpCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L177)
        - Fields `op_names = frozenset({'nn.routed_bank_gate_up'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L180) · C901 6

    **Functions and methods**

    - [`_implementation(tile, warps, pair_unroll, prefetch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L19) · C901 4
    - [`_v3_implementation(tile, warps)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L42) · C901 1
    - [`_v4_implementation(tile, warps, fp32_simt, cache='.cs', no_smem=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L57) · C901 3
    - [`supports_routed_bank_gate_up(implementation, encoding, routes, width, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L102) · C901 1
    - [`routed_bank_task_mapping(target, implementation, rows, *, groups=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L109) · C901 2
    - [`routed_bank_parameters(target, implementation, rows, width, routes, *, gate_up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L118) · C901 8
    - [`supports_routed_bank_layout(implementation, node, module, weight_indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L151) · C901 1
    - [`_q4_wmma_proposal(family, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L157) · C901 2 · Prefill routes on one ordinary owner: the FP16 matrix-core tiles are the only form.

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.routed_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/routed_experts.py"

    [`src/flagmega/codegen/triton/candidates/moe/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_experts.py#L1)

    Candidates of nn.routed_experts: router, top-k, experts and shared gate as one kernel over native GGUF stacks.

    **Classes**

    - [`RoutedExpertsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_experts.py#L11)
        - Fields `op_names = frozenset({'nn.routed_experts'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_experts.py#L14) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/sparse_experts.py"

    [`src/flagmega/codegen/triton/candidates/moe/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L1)

    Explicit local expert stages with preserved per-route numerical boundaries.

    **Classes**

    - [`SparseExpertsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L37)
        - Fields `op_names = frozenset({'nn.sparse_experts_gate_up', 'nn.sparse_experts_down', 'nn.partitioned_sparse_experts_down', 'nn.sparse_experts_dispatch', 'nn.sparse_experts_weighted_sum', 'ftt.dispatched_experts_gate_up', 'ftt.sparse_experts_down_combine'}) | frozenset(ROUTED_STAGES)`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L50) · C901 16

    **Functions and methods**

    - [`_corex_expert_parameters(implementation, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L127) · C901 4
    - [`_supports_bf16(implementation, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L144) · C901 2
    - [`_supports_local_n(implementation, result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L156) · C901 3
    - [`_supports_weight_tiles(implementation, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/sparse_experts.py#L168) · C901 10

    **Internal imports**

    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.matmul.dense_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.mma`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/mma.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.sparse_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_common.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/moe/staged_routing.py"

    [`src/flagmega/codegen/triton/candidates/moe/staged_routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/staged_routing.py#L1)

    **Classes**

    - [`StagedRoutingCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/staged_routing.py#L15)
        - Fields `op_names = frozenset({'nn.staged_routing', 'nn.router_staged_topk'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/staged_routing.py#L18) · C901 16

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/__init__.py"

    [`src/flagmega/codegen/triton/candidates/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py"

    [`src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L1)

    Target-neutral candidates for partial materialization plus NormStats.

    **Classes**

    - [`AddNormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L19) · Lower the nncase-shaped combine to a catalog-provided collective.
        - Fields `op_names = frozenset({'ftt.add_norm_stats'})`
        - [`propose(self, node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L28) · C901 12

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.dialects.ftt.ops.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py"

    [`src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py#L1)

    Triton candidates for fused partial residual normalization.

    **Classes**

    - [`GatherReduceAddNormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py#L16) · Bind a target-neutral fused collective to reviewed implementations.
        - Fields `op_names = frozenset({'ftt.gather_reduce_add_norm_apply'})`
        - [`propose(self, node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_add_norm_apply.py#L21) · C901 7

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.dialects.ftt.ops.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py"

    [`src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py#L1)

    Semantic TIR proposal for partial-statistics normalization apply.

    **Classes**

    - [`GatherReduceNormApplySemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py#L11)
        - Fields `op_names = frozenset({'ftt.gather_reduce_norm_apply'})`
        - [`propose(self, node: Node, context: TritonCandidateContext | None) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/gather_reduce_norm_apply.py#L14) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/normalization.py"

    [`src/flagmega/codegen/triton/candidates/norm/normalization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L1)

    Triton candidates for explicit additive normalization dataflow.

    **Classes**

    - [`NormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L35)
        - Fields `op_names = frozenset({'nn.norm_stats'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L38) · C901 2
    - [`NormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L97)
        - Fields `op_names = frozenset({'nn.norm_apply'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L100) · C901 4
    - [`GatedNormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L169)
        - Fields `op_names = frozenset({'nn.gated_norm_apply'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L172) · C901 2

    **Functions and methods**

    - [`_row_task_mapping(node, context, dims, *, lanes=1, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L24) · C901 3 · A dynamic (prefill) norm walks independent rows (stats) or scalars (apply) as linear tiles.
    - [`_vector_schedule(contract: Mapping[str, object], parameters: Mapping[str, object])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L215) · C901 1
    - [`_normalize_axis(axis: int, rank: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L223) · C901 1

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.elementwise.reduction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/elementwise/reduction.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/platforms/__init__.py"

    [`src/flagmega/codegen/triton/candidates/norm/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py"

    [`src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L1)

    Implementation contracts and selection for the SM120 decode norm kernels.

    **Classes**

    - [`Sm120NormQ8CandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L91) · Bases `AddNormStatsCandidateProvider`
        - Fields `op_names = AddNormStatsCandidateProvider.op_names | FUSED_OPS.keys()`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L94) · C901 6
    - [`Sm120NormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L151) · Bases `NormStatsCandidateProvider`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L152) · C901 6
    - [`Sm120NormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L176) · Bases `NormApplyCandidateProvider`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L177) · C901 3

    **Functions and methods**

    - [`_activation_geometry(ir_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L25) · C901 2
    - [`_implementation(family, variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L32) · C901 1
    - [`norm_geometry(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L81) · C901 2
    - [`_native_proposal(context, implementation, rows, *, contract=None, **semantic)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L114) · C901 6
    - [`_rms_suffix(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L136) · C901 1
    - [`_fast_stats_supported(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L141) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/add_norm_stats.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.normalization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/normalization.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm120.ops.norm_q8_symbols`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.norm_q8_types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/rms_norm.py"

    [`src/flagmega/codegen/triton/candidates/norm/rms_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L1)

    **Classes**

    - [`RmsNormCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L11)
        - Fields `op_names = frozenset({'nn.rms_norm'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L14) · C901 1

    **Functions and methods**

    - [`_rms_vector_schedule(contract, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/rms_norm.py#L35) · C901 1

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py"

    [`src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py#L1)

    Explicit candidates for vectorized residual/local16 statistics.

    **Classes**

    - [`VectorizedAddNormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py#L21)
        - Fields `op_names = frozenset({VectorizedAddNormStats.op_name})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/vectorized_add_norm_stats.py#L24) · C901 7

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_add_norm_stats.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/candidates/platforms/__init__.py"

    [`src/flagmega/codegen/triton/candidates/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/candidates/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py"

    [`src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py#L1)

    Native NVIDIA decode candidate registries.

    **Functions and methods**

    - [`sm90_pdl_selection_policy(workspace_annotator)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py#L5) · C901 1
    - [`sm120_selection_policy(workspace_annotator, *, ordinary, has_fused_norm, has_gqa, has_gdn_fused)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/platforms/nvidia/decode.py#L19) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.gqa_decode_attn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.platforms.nvidia.sm90.pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.platforms.nvidia.sm120.norm_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.platforms.nvidia.sm120.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1)
    - [`flagmega.codegen.triton.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/__init__.py"

    [`src/flagmega/codegen/triton/candidates/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/block_scaled.py"

    [`src/flagmega/codegen/triton/candidates/quantized/block_scaled.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L1)

    **Classes**

    - [`BlockFp8CandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L59)
        - Fields `op_names = frozenset({'math.block_scaled_matmul', 'math.packed_block_scaled_matmul'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L65) · C901 10
    - [`GatedBlockFp8CandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L221)
        - Fields `op_names = frozenset({'nn.gated_block_scaled_matmul'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L224) · C901 1
    - [`MatmulGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L429)
        - Fields `op_names = frozenset({'nn.matmul_glu', 'nn.packed_matmul_glu'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L432) · C901 3

    **Functions and methods**

    - [`_is_gguf_block_scaled(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L33) · C901 1
    - [`_matches_block_scaled_storage(implementation, gguf, target, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L39) · C901 6
    - [`_batched_q6_k_candidate(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L193) · C901 4
    - [`_supports_ascend_vocab_gemv(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L232) · C901 4
    - [`_supports_iq4_xs_dp4a(node, context, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L246) · C901 8
    - [`_supports_amd_wmma(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L281) · C901 4 · FP16-operand Q4_0X8 rows of a prefill chunk, one ordinary CTA per 128x128 output tile.
    - [`_wmma_task_mapping(node, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L297) · C901 2 · One ordinary task per tile of the &#91;M, N&#93; result.
    - [`_supports_amd_dp4a(node, context, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L308) · C901 6
    - [`_supports_q6_k_dp4a(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L338) · C901 4
    - [`_supports_prepared_q6_k(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L359) · C901 2
    - [`_supports_q5_k_dp4a(node, context, tile, *, allow_packed=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L373) · C901 5
    - [`_supports_q5_k_dp4a_v2(node, context, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L400) · C901 1
    - [`_supports_q5_k_dp4a_v3(node, context, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L405) · C901 1
    - [`_supports_q5_k_dp4a_v4(node, context, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L410) · C901 1
    - [`_supports_chip_projection_blocks(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L420) · C901 1
    - [`_supports_chip_glu_blocks(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/block_scaled.py#L457) · C901 1

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.planar_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L1)
    - [`flagmega.abi.platforms.ascend.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1)
    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.block_scaled_precision`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/block_scaled_precision.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul_glu_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py"

    [`src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L1)

    The SM120 warp-row schedule, launch geometry and candidate contract.

    **Functions and methods**

    - [`propose(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L74) · C901 4 · Select a direct implementation for the opt-in shared-preparation path.
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L96) · C901 1
    - [`launch_geometries(candidate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L105) · C901 2

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.abi.formats.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/platforms/__init__.py"

    [`src/flagmega/codegen/triton/candidates/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py"

    [`src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L1)

    Shape dispatch for the ordinary SM120 IQ4 decode kernels.

    **Classes**

    - [`Sm120Iq4Q8CandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L50)
        - Fields `op_names = frozenset(OPS)`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L53) · C901 6

    **Functions and methods**

    - [`variant(family, k, n=None, dtype=None, *, rows=1, head_dim=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L16) · C901 11
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L41) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.glu_wpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.lm_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.mlp_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py"

    [`src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py#L1)

    **Classes**

    - [`SwigluBlockScaledMatMulCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py#L13)
        - Fields `op_names = frozenset({'nn.swiglu_block_scaled_matmul'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/swiglu_block_scaled_matmul.py#L16) · C901 9

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/__init__.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py#L1)

    **Classes**

    - [`DeltaRuleCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py#L7)
        - Fields `op_names = frozenset({'nn.delta_rule_coefficients', 'nn.delta_rule_log_prefix', 'nn.delta_rule_block_update', 'nn.delta_rule_gates', 'nn.delta_rule_chunk_transfer', 'nn.delta_rule_chunk_fixup', 'nn.delta_rule_chunked_block_update'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/delta_rule.py#L12) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/gdn.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L1)

    **Classes**

    - [`GdnCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L24)
        - Fields `op_names = frozenset({'nn.gdn_convolution', 'nn.gdn_recurrent_core'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L30) · C901 9
        - [`_persistent_candidates(node, context, family, ragged)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L70) · C901 12

    **Functions and methods**

    - [`_verify_prefill_candidates(node, context, family, prefill)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L106) · C901 3
    - [`_supports_fp32_scan(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L117) · C901 2
    - [`_propose_sm120_prefill(node, context, family, implementations, work)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L123) · C901 5
    - [`gdn_prefill_work(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L153) · C901 5
    - [`_gdn_q4_gates_applicable(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L182) · C901 1
    - [`_gdn_split_v_parameters(node, context, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L191) · C901 2
    - [`_configure_gdn(implementation, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L203) · C901 3
    - [`_gdn_sequence_rows(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L219) · C901 2
    - [`_configure_gdn_q4_gates(node, context, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L227) · C901 4
    - [`_configure_amd_gdn_prefill(implementation, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L238) · C901 2
    - [`_amd_gdn_prefill_applicable(node, context, implementation) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L251) · C901 6
    - [`_gdn_applicable(node, context, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L296) · C901 17
    - [`_contiguous_gdn_applicable(node, context, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L387) · C901 10

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_head_cta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_head_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.platforms.nvidia.sm120.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1)

    Catalog entry for the two-launch SM120 GDN and Q8_1 region.

    **Classes**

    - [`GdnFusedQ8CandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L84)
        - Fields `op_names = frozenset({'nn.gdn_fused_q8'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L87) · C901 5

    **Functions and methods**

    - [`workspaces_for(rows, conv_channels=10240, num_value_heads=48, value_dim=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L16) · C901 1
    - [`geometry_for_node(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L31) · C901 1
    - [`conv_heads_per_cta(geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L35) · C901 1
    - [`convolution_tasks(geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L41) · C901 1
    - [`_generalized(implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L68) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1)

    Opt-in SM120 decode-one recurrence with one CTA per value head.

    **Functions and methods**

    - [`views_for(attrs, projection_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L24) · C901 1
    - [`matches_arithmetic(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L43) · C901 3
    - [`_matches_tensor(value, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L61) · C901 1
    - [`matches_task_domain(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L72) · C901 4
    - [`applicable(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L91) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L1)

    Admission for a nondefault scalar-ordered, per-invocation CTA gate cache.

    **Functions and methods**

    - [`_broadcast(value, placement, shape, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L22) · C901 1
    - [`_ref_derived(value, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L29) · C901 3
    - [`applicable(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_gates.py#L39) · C901 11 · First certified dense SM120 map; the normal candidate remains available.

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.codegen.gdn_head_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py#L1)

    **Classes**

    - [`HcGateScaleCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py#L14)
        - Fields `op_names = frozenset({'nn.hc_gate_scale'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/hc_gate_scale.py#L19) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/kda.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/kda.py#L1)

    **Classes**

    - [`KdaCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/kda.py#L10) · Bases `_NamedFamilyCandidateProvider`
        - Fields `family_aliases: ClassVar[dict[str, str]] = {'nn.kda_gated_step': 'kda_gated_recurrent_core'}`, `op_names = frozenset({'nn.kda_convolution', 'nn.kda_recurrent_core', 'nn.kda_gated_recurrent_core', 'nn.kda_gated_step'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/kda.py#L15) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/platforms/__init__.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1)

    Shape, ownership and arithmetic contracts for the SM120 GDN templates.

    **Functions and methods**

    - [`_matches(value, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L29) · C901 3
    - [`applicable(node, context, variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L42) · C901 6
    - [`matches_recurrent_attrs(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L66) · C901 1

    **Internal imports**

    - [`flagmega.dialects.hardware.nvidia.sm120.ops.gdn_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/ple.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L1)

    Independent prefill tasks for PLE convolution and gates.

    **Classes**

    - [`PlePrefillCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L35) · Bases `AttentionPrimitiveSemanticTIRCandidateProvider`
        - Fields `op_names = frozenset((f'nn.{impl.family}' for impl in SM120_PLE_PREFILL)) | {'nn.ple_gated_short_conv'}`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L38) · C901 6

    **Functions and methods**

    - [`ple_prefill_implementations(architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L16) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.attention.attention_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py"

    [`src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py#L1)

    **Classes**

    - [`PleCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py#L14)
        - Fields `op_names = frozenset({'nn.ple_convolution'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple_convolution.py#L19) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/residual/__init__.py"

    [`src/flagmega/codegen/triton/candidates/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py"

    [`src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py#L1)

    **Classes**

    - [`GatedResidualInjectCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py#L11)
        - Fields `op_names = frozenset({'nn.gated_residual_inject'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/gated_residual_inject.py#L14) · C901 7

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/residual/hyper_connections.py"

    [`src/flagmega/codegen/triton/candidates/residual/hyper_connections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L1)

    **Classes**

    - [`HcPreCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L16)
        - Fields `_cofused = {'nn.hc_norm_down_gate': ('hc_pre_norm', 'norm_down_gate'), 'nn.hc_up_collapse': ('hc_pre_collapse', 'up_collapse')}`, `op_names = frozenset({'nn.hc_pre_norm', 'nn.hc_pre_down_gate', 'nn.hc_pre_collapse', 'nn.hc8_up_collapse', 'nn.hc_up_collapse_rows', 'nn.hc_inject_norm_rows', 'nn.hc8_pre_mix', *_cofused})`
        - [`_propose_hc8_up_collapse(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L27) · C901 7
        - [`_propose_special_hc(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L74) · C901 8
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L117) · C901 18
    - [`HyperInjectCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L180)
        - Fields `op_names = frozenset({'nn.hyper_inject', 'nn.hc_inject_routed_rows'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L183) · C901 11

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/residual/mhc.py"

    [`src/flagmega/codegen/triton/candidates/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/mhc.py#L1)

    **Classes**

    - [`MhcCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/mhc.py#L8) · Bases `_NamedFamilyCandidateProvider` · The hyper-connection stages: one replicated kernel family each.
        - Fields `op_names = frozenset({'nn.mhc_pre', 'nn.mhc_post'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/mhc.py#L13) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/candidates/residual/token_rows.py"

    [`src/flagmega/codegen/triton/candidates/residual/token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/token_rows.py#L1)

    Candidates of the joined per-token steps of a prefill chunk.

    **Classes**

    - [`TokenRowsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/token_rows.py#L11)
        - Fields `_implementations = {'nn.query_norm_rope_rows': ('rms_norm_rope', 'query_norm_rope'), 'nn.gated_attention_rows': ('paged_attention_gated_combine', 'gated_attention'), 'nn.gate_dot_rows': ('hyper_inject', 'gate_dot')}`, `op_names = frozenset(_implementations)`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/token_rows.py#L19) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/sampling/__init__.py"

    [`src/flagmega/codegen/triton/candidates/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py"

    [`src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py#L1)

    **Classes**

    - [`GreedySampleCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py#L11)
        - Fields `op_names = frozenset({'nn.greedy_sample'})`
        - [`propose(self, node: Node, context: TritonCandidateContext) -> TritonCandidateProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/sampling/greedy_sample.py#L14) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.renderers.sampling.platforms.nvidia.sm120.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/tensor/__init__.py"

    [`src/flagmega/codegen/triton/candidates/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/__init__.py#L1)

??? note "src/flagmega/codegen/triton/candidates/tensor/static_tensor.py"

    [`src/flagmega/codegen/triton/candidates/tensor/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/static_tensor.py#L1)

    Triton candidates for static tensor tasks.

    **Classes**

    - [`StaticTensorCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/static_tensor.py#L12)
        - Fields `op_names = frozenset(('nn.' + name for name in (*FAMILIES, *NVFP4_FAMILIES)))`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/static_tensor.py#L15) · C901 17

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.families.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py"

    [`src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L1)

    Owner-local tensor indexing operations, independent of vector scheduling.

    **Classes**

    - [`TensorTransformCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L26)
        - Fields `op_names = frozenset({'tensors.pad', 'tensors.slice', 'tensors.slice_to_shape', 'tensors.pack', 'tensors.unpack', 'tensors.concat', 'tensors.broadcast_to', 'tensors.gather'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L32) · C901 15

    **Functions and methods**

    - [`_corex_tensor_work(family, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/tensor/tensor_transform.py#L119) · C901 7

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.families.fixed_tensor_tiles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/candidates/workspaces.py"

    [`src/flagmega/codegen/triton/candidates/workspaces.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L1)

    SM90 selected-kernel workspace ABI policy.

    **Functions and methods**

    - [`attach_workspace_requirements(node: Node, candidates: tuple[Candidate, ...], module: IRModule, *, mesh_hierarchy: tuple[int, ...], topology=None) -> tuple[Candidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L39) · C901 2 · Make internal scratch explicit before candidate selection is frozen.
    - [`_requirements(node, candidate, module, mesh_hierarchy, topology)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L62) · C901 18
    - [`_reserve_attention_workspaces(family, variant, module, node, topology, candidate, workspace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L223) · C901 7
    - [`_reserve_wgmma_workspaces(family, variant, module, node, workspace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L287) · C901 9
    - [`_grouped_shapes(module, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L342) · C901 3
    - [`_reserve_block_scaled_workspaces(family, variant, node, module, workspace, candidate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L359) · C901 10
    - [`_reserve_recurrent_workspaces(family, node, module, workspace, variant, candidate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L412) · C901 10

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.platforms.nvidia.sm120.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1)
    - [`flagmega.codegen.triton.catalogs.attention.dsa_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul_glu_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.sampling.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/sampling/greedy_sample.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/__init__.py#L1)

    Triton implementation catalogs, organized by operator category.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/attention/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py"

    [`src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L1)

    Topology-derived geometry for GQA sparse decode attention.

    **Classes**

    - [`DsaGqaSplitKvGeometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L13)
        - Fields `q_group_size: int`, `q_groups: int`, `head_blocks: int`, `num_splits: int`, `tokens_per_split: int`, `combine_d_chunks: int`, `partial_grid: int`, `combine_grid: int`

    **Functions and methods**

    - [`dsa_gqa_split_kv_geometry(*, num_query_heads, num_kv_heads, head_dim, topk_width, sm_count, split_tile=32, q_group_max=8, d_chunk=64, shared_memory_bytes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L24) · C901 4
    - [`_cdiv(extent, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L51) · C901 1
    - [`dsa_decode_extents(attrs, input_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L71) · C901 5
    - [`dsa_decode_geometry(attrs, input_types, parameters, topology)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L91) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.rms_norm_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rms_norm_rope.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/attention/mla.py"

    [`src/flagmega/codegen/triton/catalogs/attention/mla.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L1)

    BF16 per-head latent-attention projection implementations.

    **Classes**

    - [`NvidiaMlaProjectionSemanticTIRCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L21) · Expose the implemented shape/target contract without a fallback.
        - Fields `op_names = frozenset({'nn.mla_projection'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L26) · C901 4

    **Functions and methods**

    - [`mla_projection_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/attention/mma_tile.py"

    [`src/flagmega/codegen/triton/catalogs/attention/mma_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mma_tile.py#L1)

    Attention implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`mma_tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mma_tile.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/attention/portable.py"

    [`src/flagmega/codegen/triton/catalogs/attention/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/portable.py#L1)

    Portable attention implementations and preferences.

    **Functions and methods**

    - [`portable_attention_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/portable.py#L12) · C901 1 · Return decode implementations for the decomposed attention primitives.
    - [`portable_attention_preferences() -> Mapping[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/portable.py#L201) · C901 1 · Return deterministic fallbacks for the portable attention families.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/core.py"

    [`src/flagmega/codegen/triton/catalogs/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)

    Assemble the portable Triton catalog and its default preferences.

    **Functions and methods**

    - [`portable_triton_implementation_model() -> TritonImplementationModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L78) · C901 1 · Describe implemented SM90 variants without putting machine knobs in rules.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.attention.mla`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mla.py#L1)
    - [`flagmega.codegen.triton.catalogs.attention.mma_tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/mma_tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.distributed.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.elementwise.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.elementwise.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.embedding.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_lhs_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_logical`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_packed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.glu_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.glu_tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.qkv_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.qkv_tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.moe.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.moe.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L1)
    - [`flagmega.codegen.triton.catalogs.norm.cooperative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/cooperative.py#L1)
    - [`flagmega.codegen.triton.catalogs.norm.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.gated_block`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/gated_block.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.partitioned_block_scaled_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.residual.mhc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L1)
    - [`flagmega.codegen.triton.catalogs.residual.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.residual.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.sampling.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_variants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/distributed/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/distributed/tile.py"

    [`src/flagmega/codegen/triton/catalogs/distributed/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/tile.py#L1)

    Distributed implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/distributed/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/elementwise/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/elementwise/portable.py"

    [`src/flagmega/codegen/triton/catalogs/elementwise/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L1)

    Portable elementwise implementations and preferences.

    **Functions and methods**

    - [`portable_router_elementwise_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L10) · C901 1 · Owner-local division/sigmoid, including typed-vector sigmoid schedules.
    - [`portable_ple_gate_arm_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L33) · C901 1 · ARM PLE elementwise gate; the typed lane is derived in core.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/elementwise/tile.py"

    [`src/flagmega/codegen/triton/catalogs/elementwise/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/tile.py#L1)

    Elementwise implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/embedding/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/embedding/tile.py"

    [`src/flagmega/codegen/triton/catalogs/embedding/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/tile.py#L1)

    Embedding implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/embedding/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py#L1)

    Packed dense implementations with descriptor-backed transfer pipelines.

    **Functions and methods**

    - [`dense_descriptor_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_descriptor.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py#L1)

    Explicit consumer-owned LHS transport for the ordinary BF16 GEMV.

    **Functions and methods**

    - [`dense_lhs_staging_implementations(plain_gemv, lhs_workspace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_lhs_staging.py#L8) · C901 1 · Reuse the ordinary arithmetic and the existing typed row workspace.

??? note "src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py#L1)

    Logical dense GEMV, MMA and split-K implementations.

    **Functions and methods**

    - [`dense_logical_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py#L15) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L1)

    Optional ordered BF16 MMA schedules with CTA-private Shared staging.

    **Functions and methods**

    - [`packed_mma_accumulator_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L8) · C901 1 · Expose the FP32 accumulator without an intermediate BF16 store.
    - [`packed_mma_prefetch_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L39) · C901 1 · Keep K32 MMA accumulation while batching global operand fetches.
    - [`packed_mma_norm_stats_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L66) · C901 1 · Preserve ordered projection stores inside a multirow RMS epilogue.
    - [`ordered_mma_glu_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L84) · C901 1 · Fuse two ordered projections while retaining their BF16 stores.
    - [`packed_projection_argmax_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L94) · C901 1 · SM90 descriptor pipelines with a full staged activation row.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py#L1)

    Packed dense GEMV, MMA and FMA implementations.

    **Functions and methods**

    - [`dense_packed_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_packed.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py#L1)

    Dense GLU implementations with staged tensor descriptors.

    **Functions and methods**

    - [`glu_descriptor_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_descriptor.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L1)

    Matmul implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`_rms_glu_pipeline(fusion, block_k, capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L10) · C901 1
    - [`rms_glu_pipelines()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L70) · C901 1
    - [`glu_tile_implementations(rms_glu)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/glu_tile.py#L78) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L1)

    Tiled-output variants of the owner-local PackedQKV transfer contract.

    **Functions and methods**

    - [`packed_qkv_n_tiled_implementations(partial_mma)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L11) · C901 4
    - [`packed_qkv_hopper_tma_implementations(base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L49) · C901 1 · Use a four-slot ring of 16 KiB weight tiles.
    - [`packed_qkv_ordered_implementations(partial_mma)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L79) · C901 1 · Keep the fused transfer pipeline and one accumulator across all K.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L1)

    BF16 partitioned row projections with chip-owned output tiles.

    **Classes**

    - [`PartitionedLinearCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L27)
        - Fields `op_names = frozenset({'nn.partitioned_linear'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L30) · C901 4

    **Functions and methods**

    - [`partitioned_linear_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/partitioned_linear.py#L11) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/platforms/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)

    SM90 ordinary PDL projection candidates and launch geometry.

    **Classes**

    - [`Geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L17)
        - Fields `tile_n: int`, `block_k: int`, `num_warps: int = 4`, `maxnreg: int | None = None`, `collaborative: bool = False`, `register_norm: bool = False`, `prefetch_k: int = 1`, `unroll: int = 1`, `ctas_per_sm: int = 8`, `warp_norm: bool = False`, `persistent: bool = False`, `release_early: bool = False`, `cache_mode: str = 'evict_first'`, `norm_mode: str = 'smem_4bar'`, `release_mode: str = 'late'`, `final_release_mode: str | None = None`, `work_queue: bool = False`, `sharded_ctas_per_sm: int | None = None`, `sharded_maxnreg: int | None = None`, `prefetch_residual: bool = False`, `split_mid_k: bool = True`, `balance_grid: bool = False`, `inline_merge: bool = False`, `work_queue_reserve: int = 1`, `single_round_norm: bool = False`, `round_activation: bool = True`
    - [`Sm90PdlGemvCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L170)
        - Fields `op_names = frozenset((f'nn.{variant}' for variant in VARIANTS))`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L173) · C901 10

    **Functions and methods**

    - [`_local(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L104) · C901 1
    - [`_ceil_div(value, divisor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L108) · C901 1
    - [`rms_lm_head_argmax_grid(n, tile_n, sm_count, ctas_per_sm, *, balance=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L112) · C901 2
    - [`rms_lm_head_argmax_workspaces(n, parameters, topology)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L120) · C901 3
    - [`sm90_pdl_gemv_workspaces(variant, n, parameters, topology)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L139) · C901 3
    - [`_implementation_parameters(geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L148) · C901 1
    - [`sm90_pdl_gemv_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L156) · C901 1
    - [`plan_sm90_pdl_gemv_task_launch(implementation, *, semantic_attrs, resolved_parameters, result_type, input_types, capability, topology, requested_warps=None, q8_vectorized=False, workspaces=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L223) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py#L1)

    Matmul implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`qkv_descriptor_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_descriptor.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py#L1)

    Matmul implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`qkv_tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/qkv_tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py#L1)

    Optional normal SM90 two-program GU implementation catalog.

    **Functions and methods**

    - [`split_k_dense_glu_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py#L7) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py"

    [`src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L1)

    Independent Hopper FP32 projection and single-warp routing tiles.

    **Functions and methods**

    - [`split_n_fp32_gemv_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L10) · C901 1
    - [`split_n_lowp_gemv_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L14) · C901 1
    - [`_split_n_gemv_implementations(dtype, tiles, *, transpose_b=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L20) · C901 2
    - [`staged_routing_warp_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L51) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/moe/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/moe/portable.py"

    [`src/flagmega/codegen/triton/catalogs/moe/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L1)

    Portable moe implementations and preferences.

    **Functions and methods**

    - [`portable_sparse_experts_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L10) · C901 1 · SIMT selected-expert projections without moving route rounding across K.
    - [`portable_quantized_moe_decode_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L33) · C901 1 · ARM int8 quantized MoE decode gemv over compact decode buffers.
    - [`portable_staged_routing_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L49) · C901 1 · Single-tile staged routing; the tile must cover the whole router extent.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py"

    [`src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py#L1)

    Native MoE down-projection schedules for SM90.

    **Functions and methods**

    - [`_implementation(variant, encoding, tile, *, exact_div, cache=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py#L12) · C901 1
    - [`_implementation_v4(variant, encoding, tile, warps, *, pre_load, exact_div, cache)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py#L41) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py"

    [`src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L1)

    Indexed expert-bank transfer implementations for SM90.

    **Functions and methods**

    - [`sparse_experts_pipeline_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L10) · C901 3
    - [`sparse_experts_wgmma_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L38) · C901 1
    - [`sparse_experts_cooperative_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L47) · C901 1 · Optional ordered scale-block cooperation; targets opt in after measurement.
    - [`sparse_experts_complete_k_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts.py#L61) · C901 1 · Optional full-K tasks publish disjoint rows without global K scratch.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py"

    [`src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py#L1)

    Selected BF16 experts retain an FP32 MMA fragment across all K tiles.

    **Functions and methods**

    - [`ordered_sparse_experts_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/norm/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/norm/cooperative.py"

    [`src/flagmega/codegen/triton/catalogs/norm/cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/cooperative.py#L1)

    Norm implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`cooperative_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/cooperative.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/norm/portable.py"

    [`src/flagmega/codegen/triton/catalogs/norm/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/portable.py#L1)

    Portable norm implementations and preferences.

    **Functions and methods**

    - [`portable_normalization_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/portable.py#L12) · C901 1 · Return cross-owner statistics consumers using ordinary Triton loads.
    - [`portable_normalization_preferences() -> Mapping[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/portable.py#L73) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/norm/tile.py"

    [`src/flagmega/codegen/triton/catalogs/norm/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/tile.py#L1)

    Norm implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/amd/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/__init__.py#L1)

    AMD RDNA TIR implementation catalogs.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.platforms.amd.gfx1151`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py#L1)

    AMD gfx1151 (RDNA 3.5 / Strix Halo) TIR implementation catalog.

    **Functions and methods**

    - [`gfx1151_catalog()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/amd/gfx1151.py#L11) · C901 1 · Return the portable catalog extended with gfx1151 Q4_0X8 decode and prefill kernels.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/ascend/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L1)

    Ascend Triton implementation catalog.

    **Functions and methods**

    - [`_ascend_split_n_fp32_gemv_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L12) · C901 1
    - [`_ascend_rounded_gemv_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L37) · C901 1
    - [`_routed_bank_implementation(family, tile_n, blk_blocks, *, hoist_x=False, num_stages=1, planar=False, buffered=False, weighted_routes=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L48) · C901 2
    - [`_scheduled_routed_bank(implementation, tile_n, blk_blocks, stages, schedule, *, fp16=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L68) · C901 1
    - [`ascend_triton_implementation_model(capability, *, weighted_route_cores)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/ascend/c220.py#L80) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/enflame/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L1)

    Enflame GCU400 Triton implementation catalog.

    **Functions and methods**

    - [`_cap_enflame_warps(implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L18) · C901 3 · Return ``implementation`` within the GCU400 warp budget, or ``None``.
    - [`_gcu_dense_mma_implementation()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L39) · C901 1 · Logical bf16/f16 tl.dot GEMM for the GCU400 SIMD 2D matrix unit.
    - [`enflame_triton_implementation_model(capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/enflame/gcu400.py#L87) · C901 11 · Return the portable catalog restricted to GCU400 templates and warps.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/espressif/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py#L1)

    Selected TIR families with scalar ESP32-P4 C++ implementations.

    **Functions and methods**

    - [`scalar_catalog()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/espressif/esp32p4.py#L11) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.elementwise.tile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/tile.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_logical`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_logical.py#L1)
    - [`flagmega.codegen.triton.catalogs.tensor.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/hexagon/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/hexagon/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py#L1)

    Selected TIR catalog restricted to templates rendered by the Hexagon C++ FTT backend.

    **Functions and methods**

    - [`_cpp_template_available(family: str, variant: str, arch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py#L43) · C901 2
    - [`hexagon_implementation_model(capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/hexagon/common.py#L54) · C901 6 · The portable catalog restricted to what the C++ (FTT) backend renders for Hexagon.

    **Internal imports**

    - [`flagmega.codegen.categories`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1)
    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/iluvatar/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py#L1)

    COREX Triton implementation catalog.

    **Functions and methods**

    - [`iluvatar_triton_implementation_model(capability, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/iluvatar/bi_v150.py#L10) · C901 10 · Return the SM90 catalog restricted to templates available on COREX.

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.recurrent.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L1)
    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L1)

    Shared NVIDIA Triton decode catalog.

    **Functions and methods**

    - [`_ordinary_decode_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L11) · C901 1
    - [`_ordinary_portable_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L41) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.split_n_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py#L1)

    SM120 Triton implementations and native decode preferences.

    **Functions and methods**

    - [`sm120_catalog(base, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm120.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.shared_pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_pipeline.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.gqa_decode_attn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/gqa_decode_attn.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.platforms.nvidia.sm120.norm_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.platforms.nvidia.sm120.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/platforms/nvidia/sm120/iq4_xs_q8_1.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_head_cta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/ple.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.block_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.families.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.codegen.triton.renderers.sampling.platforms.nvidia.sm120.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py#L1)

    NVIDIA SM90 Triton catalog.

    **Functions and methods**

    - [`_sm90_implementation_model(*, hopper_decode=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/sm90.py#L13) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.attention.platforms.nvidia.sm90.pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)
    - [`flagmega.codegen.triton.candidates.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.codegen.triton.catalogs.attention.dsa_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.dense_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/dense_matmul.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/packed_qkv.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_k_dense_glu.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.split_n_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/split_n_gemv.py#L1)
    - [`flagmega.codegen.triton.catalogs.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/routed_bank_down.py#L1)
    - [`flagmega.codegen.triton.catalogs.moe.sparse_experts_ordered`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/sparse_experts_ordered.py#L1)
    - [`flagmega.codegen.triton.catalogs.platforms.nvidia.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/nvidia/common.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.block_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.swiglu_block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.delta_rule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.catalogs.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/spacemit/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py"

    [`src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L1)

    Typed call contracts for native K3 CPU calls and buffer planning.

    **Classes**

    - [`K3BufferPlanningSelection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L44) · Select only explicitly cataloged typed ABI contracts.
        - [`propose(self, module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L47) · C901 4

    **Functions and methods**

    - [`_implementation_id(op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L32) · C901 1
    - [`bootstrap_catalog()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/platforms/spacemit/k3.py#L36) · C901 1

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/portable.py"

    [`src/flagmega/codegen/triton/catalogs/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/portable.py#L1)

    Portable implementations shared by the target catalogs.

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.attention.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.elementwise.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/elementwise/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.moe.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/moe/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.norm.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/norm/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.residual.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L1)
    - [`flagmega.codegen.triton.catalogs.tensor.portable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L1)

    Optional SM90 ordered FP8 scale-block cooperation.

    **Functions and methods**

    - [`_block_implementation(*args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L13) · C901 2
    - [`iq4_xs_dp4a_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L150) · C901 1
    - [`iq4_xs_row_task_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L210) · C901 9
    - [`block_fp8_cooperative_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L242) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.families.block_quant_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L1)
    - [`flagmega.codegen.triton.formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/__init__.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/gated_block.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/gated_block.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/gated_block.py#L1)

    Quantized implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`gated_block_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/gated_block.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py#L1)

    Optional SM90 ordered gate/up scale-block cooperation.

    **Functions and methods**

    - [`matmul_glu_cooperative_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/matmul_glu.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L1)

    Complete chip-owned FP8 K partitions without intermediate projection scratch.

    **Classes**

    - [`PartitionedBlockScaledLinearCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L18)
        - Fields `op_names = frozenset({'nn.partitioned_block_scaled_linear'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L21) · C901 4

    **Functions and methods**

    - [`partitioned_block_scaled_linear_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/partitioned_block_scaled_linear.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/swiglu_block_scaled_matmul.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/quantized/tile.py"

    [`src/flagmega/codegen/triton/catalogs/quantized/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/tile.py#L1)

    Quantized implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py#L1)

    Hopper block updates reuse resident BF16 state and Q/K descriptors.

    **Functions and methods**

    - [`resident_delta_rule_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/delta_rule.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/gdn.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)

    Masked owner-row state prefetch profiles for recurrent GDN.

    **Functions and methods**

    - [`sm90_direct_views_for(*, key_heads, value_heads, key_dim, value_dim, k, partials=4, lanes=4, weight_encoding='IQ4_XS', preprojected=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L54) · C901 1
    - [`sm90_phased_scratch_for(*, key_heads, value_heads, key_dim, value_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L77) · C901 1
    - [`sm90_head_geometry(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L90) · C901 1
    - [`sm90_value_tile(implementation, value_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L95) · C901 2
    - [`matches_sm90_direct_arithmetic(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L103) · C901 3
    - [`matches_sm90_direct(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L123) · C901 9
    - [`matches_sm90_direct_kernel(node, module, implementation=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L151) · C901 5
    - [`gdn_state_pipeline_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L168) · C901 3
    - [`gdn_large_key_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L186) · C901 2
    - [`gdn_scalar_head_gate_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L195) · C901 1 · Optional CPP scalar-ordered gate publication; never an ordinary default.
    - [`gdn_sm120_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L211) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L1)

    Complete-chip six-projection kernels; no weight concatenation or quantization.

    **Classes**

    - [`KdaInputProjectionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L51)
        - Fields `op_names = frozenset({'nn.kda_input_projection'})`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L54) · C901 3

    **Functions and methods**

    - [`kda_input_projection_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/kda_input_projection.py#L15) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.memory.shared_workspace_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/memory/shared_workspace_descriptor.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_channel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_channel.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_contract.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/portable.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L1)

    Portable recurrent implementations and preferences.

    **Functions and methods**

    - [`portable_kda_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L10) · C901 1 · GLM KDA decode operators over compact scalar decode buffers.
    - [`portable_ple_convolution_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/portable.py#L25) · C901 1 · ARM PLE short convolution over a cooperative grid.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/recurrent/tile.py"

    [`src/flagmega/codegen/triton/catalogs/recurrent/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/tile.py#L1)

    Recurrent implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/residual/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py"

    [`src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/gated_residual_inject.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/residual/mhc.py"

    [`src/flagmega/codegen/triton/catalogs/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L1)

    SM90-specific ordered hyper-connection projections.

    **Functions and methods**

    - [`mhc_contiguous_tf32_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L7) · C901 1
    - [`mhc_cooperative_stream_fma_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L16) · C901 1 · Optional chip-cooperative schedules; targets opt in after measurement.
    - [`mhc_cooperative_contiguous_tf32_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/mhc.py#L27) · C901 1 · Parallelize existing TF32 splits, retaining the ordered split merge.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/residual/portable.py"

    [`src/flagmega/codegen/triton/catalogs/residual/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L1)

    Portable residual implementations and preferences.

    **Functions and methods**

    - [`portable_mhc_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L10) · C901 1 · GLM-5 hyper-connection stages over replicated decode buffers.
    - [`portable_hc_gate_scale_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/portable.py#L30) · C901 1 · ARM hyper-connection gate scale over local decode buffers.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/residual/tile.py"

    [`src/flagmega/codegen/triton/catalogs/residual/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/tile.py#L1)

    Residual implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/residual/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/sampling/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/sampling/tile.py"

    [`src/flagmega/codegen/triton/catalogs/sampling/tile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/tile.py#L1)

    Sampling implementation descriptors for the portable catalog.

    **Functions and methods**

    - [`tile_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/sampling/tile.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.catalogs.specification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/specification.py"

    [`src/flagmega/codegen/triton/catalogs/specification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L1)

    Common construction rules for portable catalog entries.

    **Functions and methods**

    - [`_implementation(candidate_id: str, family: str, variant: str, parameters=None, *, contract=None, requires=(), facts=None, shared_workspaces=(), transfer_pipeline=None) -> TritonImplementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L9) · C901 3
    - [`without_untemplated_fp8_mma(model: TritonImplementationModel, platform: str, architecture: str, registry=None) -> TritonImplementationModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/specification.py#L63) · C901 6 · Drop the FP8 MMA variants no Triton template renders on this platform.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/tensor/__init__.py"

    [`src/flagmega/codegen/triton/catalogs/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/__init__.py#L1)

??? note "src/flagmega/codegen/triton/catalogs/tensor/portable.py"

    [`src/flagmega/codegen/triton/catalogs/tensor/portable.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L1)

    Portable tensor implementations and preferences.

    **Functions and methods**

    - [`portable_tensor_transform_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L12) · C901 1
    - [`portable_axis_reduction_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L34) · C901 1 · Tiled axis reductions, without a fixed maximum reduction extent.
    - [`portable_gather_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L47) · C901 1 · Owner-local runtime-index gathers over scalar (unpacked) elements.
    - [`portable_local_reduction_implementations() -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L59) · C901 1 · Return owner-local value/statistics implementations.
    - [`portable_local_reduction_preferences() -> Mapping[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/tensor/portable.py#L91) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/cost_model.py"

    [`src/flagmega/codegen/triton/cost_model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1)

    Deterministic roofline estimates for applicable Triton implementations.

    **Classes**

    - [`CostContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L30)
        - Fields `module: IRModule`, `target: object`, `node: Node`, `candidates: tuple[Candidate, ...]`
    - [`Workload`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L38)
        - Fields `read_bytes: int`, `write_bytes: int`, `macs: int`, `rows: int = 1`, `width: int = 1`, `reduction: int = 1`, `routes: int = 1`, `activation_bytes: int = 0`, `weight_bytes: int = 0`

    **Functions and methods**

    - [`_shape(value, default_rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L50) · C901 2
    - [`_bytes(value, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L59) · C901 3
    - [`_workload(context, family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L69) · C901 9
    - [`static_shared_memory_bytes(implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L126) · C901 1
    - [`shared_memory_legal_candidates(target, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L130) · C901 1 · Keep oversize choices only when needed for the existing diagnostics.
    - [`_fidelity_tier(implementation, candidate, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L140) · C901 7
    - [`_grid(context, impl, params, work, topology, geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L161) · C901 18
    - [`_fusion_credit(context, params, work, l2_bandwidth, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L219) · C901 9
    - [`_topology(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L248) · C901 1
    - [`score_implementation(context, implementation, *, candidate=None, geometry=None, workload=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L253) · C901 11 · Estimate cycles for one implementation and optional launch geometry.
    - [`_estimate_memory_cycles(topology, work, tc, grid, params, implementation, requires, pipelined, q6_prepared, coverage, occupancy, wave_efficiency, spill, sm_count, warps, waves, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L380) · C901 10
    - [`_estimate_compute_cycles(topology, tc, amd, capability, implementation, hopper, work, dp4a, params, grid, sm_count, context, active, wave_efficiency, spill)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L465) · C901 6
    - [`_adjust_family_cycles(params, mem, warps, compute, implementation, facts, topology, dp4a, tile, streaming, registers, floor, work)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L501) · C901 17
    - [`choose_best_implementation(model, family, available, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L559) · C901 17
    - [`choose_best_launch_geometry(module, node, target, base_candidate, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L630) · C901 8 · Change the implementation launch only for a material modeled gain.

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.contracts.requirements`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/requirements.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_dispatch.py#L1)
    - [`flagmega.ir.tir.kernels.microkernel_registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/microkernel_registry.py#L1)

??? note "src/flagmega/codegen/triton/descriptors/__init__.py"

    [`src/flagmega/codegen/triton/descriptors/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/__init__.py#L1)

??? note "src/flagmega/codegen/triton/descriptors/descriptor_abi.py"

    [`src/flagmega/codegen/triton/descriptors/descriptor_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L1)

    Device tensor-map storage ABI, independent of descriptor coordinates.

    **Functions and methods**

    - [`device_descriptor_request(request, workspaces)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L12) · C901 7 · Keep the source view intact; encode a map matching the typed Shared tile.

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/descriptors/descriptors.py"

    [`src/flagmega/codegen/triton/descriptors/descriptors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptors.py#L1)

    Physical tensor-descriptor planning shared by Triton kernel renderers.

    **Functions and methods**

    - [`coalesce_dense_weight_groups(groups: Mapping[str, Mapping[str, object]], roles: Sequence[str], *, argument: str, block_shape: Sequence[int]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptors.py#L12) · C901 11 · Coalesce adjacent ``&#91;count, N, K&#93;`` rdata groups into one 2-D view.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py"

    [`src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)

    Host tensor-map plans derived from the distributed buffer ABI.

    **Functions and methods**

    - [`packed_distributed_tensor_map_table_request(abi: Mapping[str, object], *, parameter: str, source: str, offset_bytes: int, descriptor_shape: Sequence[int], descriptor_strides: Sequence[int], block_shape: Sequence[int]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L17) · C901 14 · Build one tensor map per resident owner of a packed tensor.
    - [`_compact_owner_tensor_map_table_request(abi: Mapping[str, object], *, parameter: str, source: str, offset_bytes: int, descriptor_shape: Sequence[int], descriptor_strides: Sequence[int], block_shape: Sequence[int]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L167) · C901 7 · Build one tensor map per owner component of compact-owner storage.
    - [`packed_affine_tensor_map_table_request(*, parameter: str, dtype: str, views: Sequence[tuple[str, int, Sequence[int], Sequence[int], Sequence[int]]]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L253) · C901 4 · Build one table for affine views with independent sources and copy boxes.
    - [`packed_owner_prefix_tensor_map_table_request(abi: Mapping[str, object], *, parameter: str, source: str, offset_bytes: int, owner_count: int, descriptor_shape: Sequence[int], descriptor_strides: Sequence[int], block_shape: Sequence[int]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L284) · C901 6 · Build one tensor map per dense leading owner dimension.
    - [`_unflatten_owner(linear_owner: int, hierarchy: tuple[int, ...]) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L368) · C901 2
    - [`_positive_int_tuple(value: object, name: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L379) · C901 2
    - [`_tma_swizzle_mode(block_shape: tuple[int, ...], item_size: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L395) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.descriptor_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)

??? note "src/flagmega/codegen/triton/families/__init__.py"

    [`src/flagmega/codegen/triton/families/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/__init__.py#L1)

    Parametric Triton implementation families.

??? note "src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py"

    [`src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py#L1)

    Topology-driven recurrence task geometry.

    **Classes**

    - [`GDNRecurrencePlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py#L7)
        - Fields `value_slices: int`, `ctas: int`, `num_warps: int = 4`, `phased_value_slices: int | None = None`
        - [`phased_ctas(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py#L14) · C901 2

    **Functions and methods**

    - [`adaptive_gdn_recurrent_family(topology, num_value_heads: int, value_head_dim: int) -> GDNRecurrencePlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/adaptive_gdn_recurrent.py#L20) · C901 2

??? note "src/flagmega/codegen/triton/families/block_quant_matmul.py"

    [`src/flagmega/codegen/triton/families/block_quant_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L1)

    Orthogonal block-quantized matrix multiplication parameters.

    **Classes**

    - [`BlockQuantMatmulFamily`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L10)
        - Fields `format_trait: BlockFormatTrait`, `arity: int`, `q8_source: Literal['inline', 'smem_coop', 'hoisted_global']`, `transport: Literal['direct', 'cp_async', 'tma']`, `epilogue: Literal['identity', 'silu_mul', 'quadrant_gate']`, `tile_n: int`, `num_warps: int`, `default_maxnreg: int | None`
        - [`build(self, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L20) · C901 2 · Attach family metadata while retaining its selected kernel ABI.

    **Functions and methods**

    - [`block_quant_matmul_family(format_trait: BlockFormatTrait, arity: int, q8_source: Literal['inline', 'smem_coop', 'hoisted_global'], transport: Literal['direct', 'cp_async', 'tma'], epilogue: Literal['identity', 'silu_mul', 'quadrant_gate'], tile_n: int, num_warps: int, default_maxnreg: int | None=None) -> BlockQuantMatmulFamily`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/block_quant_matmul.py#L34) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/__init__.py#L1)

??? note "src/flagmega/codegen/triton/families/fixed_tensor_tiles.py"

    [`src/flagmega/codegen/triton/families/fixed_tensor_tiles.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)

    Independent scalar tiles within a fixed, one-owner tensor program.

    **Functions and methods**

    - [`uses_fixed_tensor_tiles(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L14) · C901 2
    - [`fixed_tensor_tile_count(value, tile, schedule=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L25) · C901 4
    - [`fixed_tensor_partition(capacity, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L38) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/families/platforms/__init__.py"

    [`src/flagmega/codegen/triton/families/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/families/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/families/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/families/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/families/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py"

    [`src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1)

    Implementation catalog and task geometry for SM120 tensor-core projections.

    **Functions and methods**

    - [`mma_warps(bm, bn, warps)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L13) · C901 2 · Match FlagTree MMA v2's warp tiling for independent two-dimensional dots.
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L24) · C901 1
    - [`_shape(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L33) · C901 1
    - [`candidate_parameters(family, node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L37) · C901 6
    - [`_quantize_geometry(groups, params)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L59) · C901 1
    - [`task_geometry(family, params, input_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L66) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.quantized.nvfp4.ops.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L1)
    - [`flagmega.dialects.quantized.nvfp4.ops.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/families/routed_expert_bank.py"

    [`src/flagmega/codegen/triton/families/routed_expert_bank.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L1)

    Packed routed-expert geometry derived from tensor extents and formats.

    **Classes**

    - [`RoutedExpertBankFamily`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L12)
        - Fields `num_layers: int`, `num_experts: int`, `top_k: int`, `hidden_dim: int`, `intermediate_dim: int`, `gate_weight_encoding: str`, `up_weight_encoding: str`, `down_weight_encoding: str`
        - [`expert_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L23) · C901 2
        - [`_nvfp4(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L34) · C901 1
        - [`stage_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L39) · C901 2

    **Functions and methods**

    - [`routed_expert_bank_family(*, num_layers, num_experts, top_k, hidden_dim, intermediate_dim, gate_weight_encoding, up_weight_encoding, down_weight_encoding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/routed_expert_bank.py#L45) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)

??? note "src/flagmega/codegen/triton/families/static_tensor.py"

    [`src/flagmega/codegen/triton/families/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)

    Implementation catalog and geometry for static tensor tasks.

    **Functions and methods**

    - [`_ceil(n, d)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L21) · C901 1
    - [`_pow2(n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L25) · C901 1
    - [`_head_tile(heads)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L29) · C901 1
    - [`_column_tile(family, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L33) · C901 1
    - [`conv_tile(c, n, kh, kw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L37) · C901 1
    - [`task_count(family, shape, *extra_shapes, params=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L44) · C901 12
    - [`_result_shapes(result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L80) · C901 1
    - [`plan_task_geometry(family, result_type, default_warps, *, parameters=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L85) · C901 4
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L97) · C901 1
    - [`sm120_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L106) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.dialects.quantized.nvfp4.ops.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.tensor.image_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/tensor/image_primitives.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/formats/__init__.py"

    [`src/flagmega/codegen/triton/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/__init__.py#L1)

    Block-format traits shared across compiler stages.

    **Internal imports**

    - [`flagmega.codegen.triton.formats.traits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/traits.py#L1)

??? note "src/flagmega/codegen/triton/formats/traits.py"

    [`src/flagmega/codegen/triton/formats/traits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/formats/traits.py#L1)

    Block format traits for Triton kernels.

    **Internal imports**

    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)

??? note "src/flagmega/codegen/triton/implementation.py"

    [`src/flagmega/codegen/triton/implementation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

    Target-injected implementation catalog for generic Triton candidates.

    **Classes**

    - [`TaskProgramCut`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L46)
        - Fields `task_count: int`, `num_warps: int`, `symbol_kind: str`, `default_maxnreg: int | None`, `requires_grid_wide_sync: bool`
    - [`TritonImplementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L55) · One target-owned implementation of a semantic TIR kernel family.
        - Fields `id: str`, `family: str`, `variant: str`, `parameters: Mapping[str, object] = field(default_factory=dict)`, `contract: Mapping[str, object] = field(default_factory=dict)`, `requires: Sequence[str] = field(default_factory=tuple)`, `facts: Mapping[str, object] = field(default_factory=dict)`, `shared_workspaces: Sequence[TIRSharedWorkspaceDescriptor] = field(default_factory=tuple)`, `transfer_pipeline: TIRTransferPipelineContract | None = None`
        - [`supports_projection_dtypes(self, source, weights, outputs) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L75) · C901 5
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L88) · C901 8
        - [`prefill_task_work(self, node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L132) · C901 4 · Return independent work for a supported single-sequence prefill ABI.
        - [`matches_whole_head_domain(self, node, module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L152) · C901 6
        - [`plan_task_launch(self, *, semantic_attrs, resolved_parameters, result_type, input_types, capability, topology, requested_warps=None, q8_vectorized=False, workspaces=()) -> TaskProgramCut | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L177) · C901 9 · Resolve a selected implementation's independent program geometry.
    - [`_TaskLaunchRequest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L242)
        - Fields `semantic_attrs: Mapping`, `resolved_parameters: Mapping`, `result_type: object`, `input_types: tuple`, `capability: object`, `topology: object`, `requested_warps: int | None`, `q8_vectorized: bool`, `workspaces: tuple`, `params: Mapping`
    - [`TritonImplementationModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L938) · Concrete implementations separated from semantic candidate providers.
        - Fields `backend_name = 'triton'`, `implementations: Sequence[TritonImplementation] = field(default_factory=tuple)`, `preferences: Mapping[str, Sequence[str]] = field(default_factory=dict)`, `name: str = 'unspecified'`, `use_cost_model: bool = False`, `_cost_model_preferences: Mapping[str, Sequence[str]] | None = field(default=None, repr=False, compare=False)`, `iq4_q8_variant: Callable | None = field(default=None, repr=False, compare=False)`, `iq4_q8_projection_shapes: Callable | None = field(default=None, repr=False, compare=False)`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L956) · C901 11
        - [`variants(self) -> Mapping[str, Mapping[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1000) · C901 1 · Physical parameter view retained for verifier and inspection APIs.
        - [`implementation(self, candidate_id: str) -> TritonImplementation | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1007) · C901 1
        - [`parameters(self, candidate_id: str) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1010) · C901 1 · Return physical parameters, or ``None`` when target has no implementation.
        - [`find(self, family: str, **contract: object) -> tuple[TritonImplementation, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1016) · C901 1 · Enumerate implementations whose target-owned contract matches exactly.
        - [`snapshot(self) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1030) · C901 1 · Return a stable identity for editable selected-TIR checkpoints.
        - [`choose_default(self, family: str, candidate_ids: Sequence[str], *, portable_fallback: str | None=None, cost_context=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1062) · C901 8

    **Functions and methods**

    - [`_plan_sm120_projection(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L255) · C901 2
    - [`_plan_compact_tensor(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L269) · C901 2
    - [`_plan_fixed_tensor(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L282) · C901 2
    - [`_plan_amd_block_fp8_wmma(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L295) · C901 3
    - [`_plan_amd_routed_wmma(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L310) · C901 1
    - [`_plan_dsa_prefill_rows(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L325) · C901 1
    - [`_plan_amd_split_wmma(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L342) · C901 1
    - [`_plan_hc_inject_norm_rows(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L352) · C901 1
    - [`_plan_hyper_inject_routed_rows(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L360) · C901 1
    - [`_plan_token_rows(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L368) · C901 1
    - [`_plan_gdn_prefill_tiles(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L376) · C901 1
    - [`_plan_gdn_whole_head(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L387) · C901 3
    - [`_plan_dense_warp_gemv(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L401) · C901 3
    - [`_plan_greedy_sample(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L417) · C901 8
    - [`_plan_rms_norm_rope(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L468) · C901 2
    - [`_plan_dsa_split_kv(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L482) · C901 2
    - [`_plan_fp32_router_logits(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L497) · C901 2
    - [`_plan_weight_only_gemv(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L517) · C901 4
    - [`_plan_ascend_hyper_inject(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L556) · C901 2
    - [`_plan_ascend_tensor(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L570) · C901 5
    - [`_plan_ascend_quantized(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L605) · C901 8
    - [`_plan_ascend_gdn_convolution(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L638) · C901 4
    - [`_plan_ascend_recurrent_or_embedding(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L661) · C901 8
    - [`_plan_native_quantized_gemv(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L707) · C901 10
    - [`implementation_catalog_for(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1092) · C901 2 · Resolve the selected Triton catalog while accepting legacy target objects.
    - [`_plain(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1101) · C901 4

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.abi.platforms.ascend.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1)
    - [`flagmega.codegen.triton.candidates.attention.attention_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_head_cta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1)
    - [`flagmega.codegen.triton.catalogs.attention.dsa_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/attention/dsa_paged_attention.py#L1)
    - [`flagmega.codegen.triton.catalogs.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.cost_model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1)
    - [`flagmega.codegen.triton.families.fixed_tensor_tiles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)
    - [`flagmega.codegen.triton.families.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.rms_norm_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rms_norm_rope.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir.kernels.microkernel_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/microkernel_selection.py#L1)
    - [`flagmega.ir.tir.memory.shared_workspace_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/memory/shared_workspace_descriptor.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_contract.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/kernel_call_renderers.py"

    [`src/flagmega/codegen/triton/kernel_call_renderers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)

    Stable import surface for bufferized Triton call renderers.

    **Internal imports**

    - [`flagmega.codegen.triton.programs.call_render_registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L1)

??? note "src/flagmega/codegen/triton/kernels/__init__.py"

    [`src/flagmega/codegen/triton/kernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/__init__.py#L1)

??? note "src/flagmega/codegen/triton/kernels/distributed/__init__.py"

    [`src/flagmega/codegen/triton/kernels/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/__init__.py#L1)

??? note "src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/__init__.py"

    [`src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/__init__.py#L1)

??? note "src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py"

    [`src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py#L1)

    Typed neutral elements and associative operations for owner reductions.

    **Functions and methods**

    - [`partial_reduction_context(reduce_op: str, dtype: str) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py#L10) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/kernels/recurrent/__init__.py"

    [`src/flagmega/codegen/triton/kernels/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/recurrent/__init__.py#L1)

??? note "src/flagmega/codegen/triton/kernels/recurrent/gdn_recurrent/__init__.py"

    [`src/flagmega/codegen/triton/kernels/recurrent/gdn_recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/recurrent/gdn_recurrent/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/__init__.py"

    [`src/flagmega/codegen/triton/layout/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/cooperative_access.py"

    [`src/flagmega/codegen/triton/layout/cooperative_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)

    Shared physical ABI proofs for kernels that read chip-peer components.

    **Functions and methods**

    - [`chip_peer_pointer(binding, coordinates, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L12) · C901 6
    - [`require_chip_shared(binding, name, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L39) · C901 2
    - [`require_chip_workspace(binding, shape, name, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L53) · C901 2
    - [`require_owner_output(binding, name, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L67) · C901 2 · An owner-local merge may publish into one private owner component.
    - [`require_owner_input(binding, name, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L82) · C901 3 · Read an identical complete activation from the current CTA's replica.
    - [`_require_complete_owner_component(binding, name, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L99) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/fusion.py"

    [`src/flagmega/codegen/triton/layout/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)

    Common register-expression emitter and explicit kernel fusion contracts.

    **Functions and methods**

    - [`fusion_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L27) · C901 1
    - [`triton_type(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L38) · C901 1
    - [`expression(node, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L43) · C901 9
    - [`emit_body(body, source, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L70) · C901 3
    - [`raw_semantics(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L82) · C901 3
    - [`producer_post_program(raw, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L102) · C901 2
    - [`elementwise_program(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L112) · C901 2
    - [`softmax_program(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L128) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/contracts.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.rules.neutral.algebraic.commute_cast_view`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L1)
    - [`flagmega.rules.neutral.algebraic.commute_post_ops_view`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L1)
    - [`flagmega.rules.neutral.algebraic.fuse_pre_post_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L1)

??? note "src/flagmega/codegen/triton/layout/grouped_coordinates.py"

    [`src/flagmega/codegen/triton/layout/grouped_coordinates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/grouped_coordinates.py#L1)

    Prove group uniformity from logical shard maps, independent of storage.

    **Functions and methods**

    - [`tiles_stay_within_groups(value_type, axis: int, tile: int, group_size: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/grouped_coordinates.py#L18) · C901 12 · Every active tile lies in one contiguous logical group on ``axis``.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/physical_access.py"

    [`src/flagmega/codegen/triton/layout/physical_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)

    Emit structured local-shard accesses for Triton package renderers.

    **Classes**

    - [`_IndexDomain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L31)
        - Fields `bounds: Mapping[str, int]`, `truncating: bool`

    **Functions and methods**

    - [`_integer(node: ast.expr) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L36) · C901 2
    - [`_scaled(node: ast.expr, coefficient: int) -> ast.expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L42) · C901 4
    - [`_affine_terms(node: ast.expr, coefficient: int=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L52) · C901 7 · Yield integer multiples of atoms without going inside opaque nodes.
    - [`_sum_terms(terms) -> ast.expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L73) · C901 4
    - [`_recompose(terms, domain: _IndexDomain) -> ast.expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L86) · C901 9
    - [`_interval(node: ast.expr, domain: _IndexDomain) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L119) · C901 14
    - [`_simplify_division(node: ast.expr, op: ast.operator, divisor: int, domain: _IndexDomain) -> ast.expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L154) · C901 13
    - [`_simplify_index(node: ast.expr, domain: _IndexDomain) -> ast.expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L198) · C901 7
    - [`simplify_affine_index(expression: str, *, bounded_vars: Mapping[str, int] | None=None, _truncating: bool=False) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L222) · C901 1 · Simplify an integer index on the domain 0 &lt;= variable &lt; bound.
    - [`simplify_active_predicate(predicate: str, *, bounded_vars: Mapping[str, int] | None=None, _truncating: bool=False) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L230) · C901 7 · Drop proven comparisons from a conjunction of Triton masks.
    - [`_emit_offset(terms: list[str], bounds: Mapping[str, int] | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L256) · C901 2
    - [`emit_buffer_pointer(abi: Mapping[str, object], argument: str, *, owner_index: str='shard_index') -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L263) · C901 1 · Return a typed scalar pointer for one local-buffer ABI binding.
    - [`emit_storage_pointer(abi: Mapping[str, object], argument: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L275) · C901 14 · Return the allocation/component-table base before owner selection.
    - [`emit_remote_storage_pointer(abi: Mapping[str, object], *, peer: str, device_context: str='device_dptr', window_byte_offset: str | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L334) · C901 6 · Return a peer chip's base pointer for one pooled buffer ABI.
    - [`emit_scalar_immediate(abi: Mapping[str, object], value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L390) · C901 3 · Materialize a scalar constant as a runtime rank-zero SSA value.
    - [`emit_owner_base(abi: Mapping[str, object], argument: str, *, owner_index: str='shard_index') -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L413) · C901 3 · Return the scalar-pointer base for the current owner's component.
    - [`emit_local_scalar_offset(abi: Mapping[str, object], local_coordinates: Sequence[str], *, lane_coordinate: str | None=None, shard_coordinates: Sequence[str] | None=None, bounded_vars: Mapping[str, int] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L437) · C901 6 · Map dense local coordinates to a scalar-element storage offset.
    - [`emit_logical_coordinate(abi: Mapping[str, object], axis: int, local_coordinates: Sequence[str], *, shard_coordinates: Sequence[str] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L489) · C901 3 · Map one dense local tensor coordinate to its logical coordinate.
    - [`emit_global_scalar_offset(abi: Mapping[str, object], logical_coordinates: Sequence[str], *, lane_coordinate: str | None=None, bounded_vars: Mapping[str, int] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L517) · C901 4 · Address canonical storage from already-global logical coordinates.
    - [`emit_active_extent(abi: Mapping[str, object], axis: int, *, shard_coordinates: Sequence[str] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L544) · C901 2
    - [`_shard_coordinates(abi: Mapping[str, object], explicit: Sequence[str] | None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L561) · C901 6
    - [`_bind_coordinate_expression(expression: str, local_coordinates: Sequence[str], shard_coordinates: Sequence[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L584) · C901 4

    **Internal imports**

    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/__init__.py"

    [`src/flagmega/codegen/triton/layout/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/amd/__init__.py"

    [`src/flagmega/codegen/triton/layout/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py"

    [`src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L1)

    gfx1201 `s_prefetch_data` weight prefetch.

    **Functions and methods**

    - [`add_next_invocation_qkv_prefetch(device_functions: Sequence[MutableMapping], encoded_calls: Mapping[str, Sequence[Mapping]], *, platform: str, architecture: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L37) · C901 4 · Insert prefetch events into eligible functions; return whether any was added.
    - [`_prefetch_event(definition: Mapping, calls: Sequence[Mapping]) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L59) · C901 12
    - [`add_split_k_weight_tile_prefetch(calls: Sequence[MutableMapping], mesh: Mapping, *, platform: str, architecture: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L116) · C901 6 · Attach ``weight_tile_prefetch`` to eligible split-K GEMV calls; return whether any was.
    - [`_split_k_tile_prefetch(call: Mapping, mesh: Mapping) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L141) · C901 16 · Derive the cooperative prefetch addressing by evaluating the call's own
    - [`_make_prefetch_owner_maps(hierarchy, levels, call, k_capacity, n_capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L234) · C901 7
    - [`_verify_affine_prefetch_offsets(starts, base, n_stride, k_stride, row_strides, row_axes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L267) · C901 3
    - [`_enumerate_prefetch_footprints(row_of, owners, k_of, k_tiles, block_k, n_tiles, n_of, tile_n, weight_offsets, starts, run_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L276) · C901 7
    - [`_input_buffer(call: Mapping, formal: str) -> Mapping | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L306) · C901 4
    - [`_last_collective_index(events: Sequence[Mapping]) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L315) · C901 1
    - [`_previous_kernel_family(events: Sequence[Mapping], index: int) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L320) · C901 3

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.package.safe_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py"

    [`src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L1)

    gfx1100: pin device-function pointer parameters to SGPRs.

    **Functions and methods**

    - [`amd_uniform_parameters(platform: str | None, architecture: str | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L24) · C901 1
    - [`_is_noinline_jit(decorator: ast.expr) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L28) · C901 1
    - [`skipped_symbols(render_calls) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L35) · C901 1
    - [`add_uniform_parameter_prologue(source: str, skip: frozenset[str]=frozenset()) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L39) · C901 7 · Prefix every ``@triton.jit(noinline=True)`` function body with one

??? note "src/flagmega/codegen/triton/layout/platforms/iluvatar/__init__.py"

    [`src/flagmega/codegen/triton/layout/platforms/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py"

    [`src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py#L1)

    Owner-contiguous readonly K walks for proven BI-V150 packed weights.

    **Functions and methods**

    - [`select_readonly_layouts(module, calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py#L17) · C901 16 · Prove all readers before changing any byte range or call address.

    **Internal imports**

    - [`flagmega.codegen.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py"

    [`src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L1)

    Prove packed-row ABIs for warp-owned COREX SME transport.

    **Functions and methods**

    - [`attach_flat_sme_calls(encoded_calls, source_schedule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L17) · C901 18 · Specialize only complete contiguous BF16 rows with proven origins.
    - [`_attach_qkv(call, alignments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L97) · C901 8 · A fused RHS stores complete owner/K16/N rows in natural order.
    - [`_attach_gemv(call, alignments, *, split_k=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L155) · C901 14
    - [`_attach_down(call, alignments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L208) · C901 12
    - [`_aligned_linear_offset(abi, alignment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L249) · C901 3
    - [`_packed_weight(item, n, k, alignments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L259) · C901 2
    - [`_full_contiguous(abi, *, allow_sum_partial=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L277) · C901 6
    - [`_matching_partial_axes(source, weight, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L297) · C901 2 · A local projection publishes one sum partial per K owner.
    - [`_owner_pointer(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L314) · C901 1
    - [`_matching_origins(source, weight, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L324) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/layout/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py"

    [`src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1)

    Closed readonly owner layouts for NVIDIA descriptor consumers.

    **Classes**

    - [`OwnerMajorWeightView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L42)
        - Fields `buffer: str`, `artifact_abi_sha256: str`, `local_shape: tuple[int, ...]`, `scalar_lanes: int`, `owners: int`, `roots: tuple[str, ...]`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L50) · C901 2
        - [`component_elements(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L58) · C901 1
        - [`resolve(self, artifact_abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L61) · C901 2 · Derive a real runtime component ABI; never mutate the artifact ABI.
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L75) · C901 1
    - [`ReadonlyDevicePlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L86)
        - Fields `views: Mapping`, `data: Mapping`

    **Functions and methods**

    - [`_dense_strides(shape, scalar_lanes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L32) · C901 2
    - [`plan_readonly_layout(module, calls, policy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L91) · C901 6 · Validate the complete root/reader closure before selecting either weight.
    - [`_collect_readonly_device_views(calls, policy, plan, views, selected, records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L121) · C901 12
    - [`_verify_readonly_device_view_uses(calls, plan, intersects, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L159) · C901 8
    - [`finish_layout_data(plan, descriptor_specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L175) · C901 1
    - [`write_layout_manifest(destination, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L183) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)
    - [`flagmega.codegen.readonly_layout_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/reduction_domain.py"

    [`src/flagmega/codegen/triton/layout/reduction_domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)

    Dense local row/reduction domains mapped by the physical buffer ABI.

    **Functions and methods**

    - [`local_reduction_domain(abi, axes, maximum_tile, *, row_index='_fm_row', reduction_index='_fm_offsets', lane_wise=False, dynamic_rows=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L11) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/layout/row_transfer.py"

    [`src/flagmega/codegen/triton/layout/row_transfer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L1)

    Proof obligations for an unmasked owner-local asynchronous row copy.

    **Functions and methods**

    - [`has_full_static_rows(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L12) · C901 5 · Every owner must have one complete row, including boundary owners.
    - [`validate_async_row_copy(abi, copy_tile: int, *, owned_pool_origin=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L29) · C901 13 · Prove full tiles, contiguous physical elements, and aligned owner bases.
    - [`_verify_async_pool_alignment(abi, owned_pool_origin, reject, itemsize)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L80) · C901 7

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/layout/single_owner.py"

    [`src/flagmega/codegen/triton/layout/single_owner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)

    Shape and placement contracts for the single-owner G32 diagnostic.

    **Functions and methods**

    - [`corex_g32_diagnostic(context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L38) · C901 1
    - [`corex_complete_view(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L46) · C901 1
    - [`corex_token_rows(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L51) · C901 1
    - [`corex_dsa_decode_recipe(query, topk, result, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L58) · C901 2
    - [`corex_gdn_recipe(family, result, state, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L70) · C901 6
    - [`corex_elementwise_recipe(semantic_op, result_type, input_types, contract, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L103) · C901 5
    - [`corex_slice_recipe(op, source_type, result_type, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L139) · C901 5
    - [`corex_norm_stats_recipe(source_type, result_type, axis)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L171) · C901 4
    - [`corex_norm_apply_recipe(input_type, stats_type, scale_type, bias_type, result_type, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L200) · C901 5
    - [`corex_staged_routing_recipe(source_type, bias_type, result_type, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L234) · C901 8

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/lowering.py"

    [`src/flagmega/codegen/triton/lowering.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L1)

    Selected high-level IR to Triton-oriented first-class TIR realization.

    **Classes**

    - [`TritonTirLoweringPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L107)
        - [`lower(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L108) · C901 18

    **Functions and methods**

    - [`_apply_corex_task_launch(module, node, target, placement_data, parameters, launch_metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L61) · C901 3
    - [`_fuse_sm120_projections(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L362) · C901 2
    - [`_lower_structural_node(node, nodes, inputs, module, distribution_adapters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L379) · C901 17
    - [`_lower_projection_argmax_boundaries(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L514) · C901 12 · Bind both graph results to the selected projection dispatch.
    - [`_materialize_direct_implementation_resources(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L595) · C901 5 · Attach catalog-owned resources to legacy direct implementation choices.
    - [`_is_zero_copy_unpack(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L671) · C901 6 · Prove that Unpack is a dense trailing-lane reinterpretation.
    - [`_is_zero_copy_pack(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L703) · C901 6 · Prove that Pack only groups dense lanes on the trailing axis.
    - [`_is_zero_copy_reshape(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L729) · C901 1
    - [`_apply_launch_geometry(module, node, point, selections, candidate_id, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L737) · C901 14 · Apply one selected launch variant after data ownership is frozen.
    - [`_apply_task_mapping_contract(geometry, module, node, parameters, record)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L816) · C901 8

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.abi.package.distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L1)
    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.abi.programs.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1)
    - [`flagmega.abi.programs.kernel_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.microkernels.materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L1)
    - [`flagmega.codegen.triton.programs.q8_epilogue`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L1)
    - [`flagmega.codegen.triton.programs.verify_projections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.sparse_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.lm_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.dialects.ftt.ops.packed_projection_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/packed_projection_argmax.py#L1)
    - [`flagmega.dialects.quantized.q6_k_q8_1.ops.prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/reshape.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.schemas.entry_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/entry_abi.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_geometry.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/__init__.py#L1)

    Target-neutral semantic-TIR to target-microkernel selection.

    **Functions and methods**

    - [`default_triton_microkernel_registry() -> TIRMicroKernelProviderRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/__init__.py#L19) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.attention.attention_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L1)
    - [`flagmega.codegen.triton.microkernels.attention.paged_attention_split`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L1)
    - [`flagmega.codegen.triton.microkernels.attention.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L1)
    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.codegen.triton.microkernels.matmul.packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L1)
    - [`flagmega.codegen.triton.microkernels.norm.gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py#L1)
    - [`flagmega.codegen.triton.microkernels.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/attention/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py"

    [`src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L1)

    Portable microkernel contracts for decomposed attention primitives.

    **Classes**

    - [`AttentionPrimitiveMicroKernelProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L49) · Resolve attention semantics through an injected implementation model.
        - Fields `op_names = frozenset(_FAMILY_BY_OP)`
        - [`propose(self, context: TIRMicroKernelContext) -> TIRMicroKernelProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L54) · C901 7

    **Functions and methods**

    - [`_validate_arity(operation: str, arguments: tuple[str, ...], outputs: tuple[str, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L103) · C901 5
    - [`_validate_semantic_contract(operation: str, attrs: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L123) · C901 12
    - [`_attention_layout(attrs: Mapping[str, object], operation: str) -> tuple[str, str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L165) · C901 3
    - [`_positive_int(attrs: Mapping[str, object], name: str, operation: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L179) · C901 2
    - [`_positive_real(attrs: Mapping[str, object], name: str, operation: str) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/attention_primitives.py#L190) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py"

    [`src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L1)

    Portable implementation lookup for split paged-attention semantic TIR.

    **Classes**

    - [`PagedAttentionSplitMicroKernelProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L35) · Map target-neutral split semantics through an injected target catalog.
        - Fields `op_names = frozenset(_FAMILY_BY_OP)`
        - [`propose(self, context: TIRMicroKernelContext) -> TIRMicroKernelProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L40) · C901 7

    **Functions and methods**

    - [`_applicable(context, contract, parameters, facts=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L90) · C901 16 · Match optional machine profiles to the semantic owner-local ABI.
    - [`_fixed_shape(value: TensorType) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L181) · C901 2
    - [`_fixed_local_shape(value) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L187) · C901 3
    - [`_scalar_dtype(value) -> DType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L197) · C901 1
    - [`_lanes(value) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L201) · C901 1
    - [`_lane_count(value) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L205) · C901 2
    - [`_validate_contract(operation: str, attrs: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L212) · C901 7
    - [`_positive_int(attrs: Mapping[str, object], name: str, operation: str, *, minimum: int=1) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/paged_attention_split.py#L240) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py"

    [`src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L1)

    Portable implementation lookup for fused Q/K norm, RoPE, and cache IO.

    **Classes**

    - [`QKVRoPEWithCacheMicroKernelProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L14) · Map target-neutral fused semantics through an injected target catalog.
        - Fields `op_names = frozenset({'nn.qkv_rope_with_cache', 'ftt.gather_reduce_qkv_rope_with_cache', 'ftt.packed_qkv_cache_front'})`, `family = 'qkv_rope_with_cache'`
        - [`propose(self, context: TIRMicroKernelContext) -> TIRMicroKernelProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L21) · C901 5

    **Functions and methods**

    - [`_validate_contract(attrs: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L61) · C901 6
    - [`_layout(attrs: Mapping[str, object], name: str) -> tuple[str, str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/attention/qkv_rope_with_cache.py#L89) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/core.py"

    [`src/flagmega/codegen/triton/microkernels/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)

    Target-neutral registry for selecting implementations of semantic TIR ops.

    **Internal imports**

    - [`flagmega.ir.tir.kernels.microkernel_registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/microkernel_registry.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/materialization.py"

    [`src/flagmega/codegen/triton/microkernels/materialization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L1)

    Validate and materialize typed target-private microkernel resources.

    **Functions and methods**

    - [`validate_transfer_pipeline(function: PrimFunction, dispatch: KernelDispatch, selection: TIRMicroKernelSelection, *, stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L15) · C901 1
    - [`materialize_shared_workspace_buffers(function: PrimFunction, selection: TIRMicroKernelSelection) -> tuple[Buffer, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L25) · C901 3
    - [`_dense_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L55) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.microkernel_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/microkernel_selection.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_validation.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L1)

    Portable selector contract for canonical fused-RHS Packed-QKV TIR.

    **Classes**

    - [`PackedQKVMicroKernelProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L22) · Map canonical Packed-QKV semantics to an injected implementation family.
        - Fields `op_names = frozenset({'ftt.packed_qkv_parallel_linear_fused_rhs', 'ftt.rms_packed_qkv_parallel_linear_fused_rhs'})`, `family = 'qkv_parallel_linear'`
        - [`propose(self, context: TIRMicroKernelContext) -> TIRMicroKernelProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L32) · C901 6

    **Functions and methods**

    - [`_applicable(context: TIRMicroKernelContext, contract, *, dynamic_rows=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L87) · C901 14 · Match optional target-owned profile constraints to semantic local ABI.
    - [`_matches_uniform_qkv_reduction(contract, source_type, source, source_shape, parameters, dispatch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L186) · C901 6
    - [`_matches_packed_qkv_outputs(contract, outputs, output_lanes, output_types, weight_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L212) · C901 5
    - [`_local_shape(value, *, dynamic_rows=False) -> tuple[int | None, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L246) · C901 3
    - [`_scalar_dtype(value) -> DType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L257) · C901 1
    - [`_lanes(value) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L261) · C901 1
    - [`_lane_count(value) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/packed_qkv.py#L265) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/platforms/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py"

    [`src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py#L1)

    **Functions and methods**

    - [`dense_projection_sm120(X, W, OUTPUT, M: tl.constexpr, N: tl.constexpr, K: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, WM: tl.constexpr, WN: tl.constexpr, APPLY_SILU: tl.constexpr=False, TASK=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py#L10) · C901 3
    - [`dense_gemv_sm120(X, W, OUTPUT, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, APPLY_SILU: tl.constexpr=False, TASK=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/matmul/platforms/nvidia/sm120/dense_projection.py#L39) · C901 3

??? note "src/flagmega/codegen/triton/microkernels/moe/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/moe/platforms/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/moe/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py"

    [`src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py#L1)

    Warp-row FP32 projections over a bounded group of active tokens.

    **Functions and methods**

    - [`_warp_dot(x, weights, out, first_token, tokens, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, BK: tl.constexpr, VEC: tl.constexpr, COUNT: tl.constexpr, split_outputs, SPLITS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py#L13) · C901 7
    - [`router_warp_fma(x, weights, out, tokens, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, BK: tl.constexpr, VEC: tl.constexpr, TOKEN_TILE: tl.constexpr, PDL: tl.constexpr, split_outputs=(), SPLITS: tl.constexpr=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/moe/platforms/nvidia/sm120/router_warp_fma.py#L44) · C901 5 · Keep each token's FP32 accumulation and reduction order independent of the window.

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.pdl`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/norm/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py"

    [`src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py#L1)

    Microkernel selection for partial-statistics normalization apply.

    **Classes**

    - [`GatherReduceNormApplyMicroKernelProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py#L12)
        - Fields `op_names = frozenset({'ftt.gather_reduce_norm_apply'})`, `family = 'gather_reduce_norm_apply'`
        - [`propose(self, context: TIRMicroKernelContext) -> TIRMicroKernelProposal | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/norm/gather_reduce_norm_apply.py#L16) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L1)

    SM120 INT8 head with conservative bounds and exact greedy refinement.

    **Functions and methods**

    - [`_dp4a(a, b, c)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L13) · C901 1
    - [`project(x, codes, middle, low, scales, logits, upper, lower_max, threshold, candidates, count, N: tl.constexpr, K: tl.constexpr, TILE: tl.constexpr, MODE: tl.constexpr, REFINE_CTAS: tl.constexpr=0, SCALE_BLOCK_K: tl.constexpr=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L21) · C901 10
    - [`_project_rows(x, codes, middle, low, scales, logits, upper, row, N: tl.constexpr, K: tl.constexpr, TILE: tl.constexpr, MODE: tl.constexpr, SCALE_BLOCK_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L60) · C901 15
    - [`compact(upper, threshold, out, count, N: tl.constexpr, BLOCK: tl.constexpr, indices=None, total=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L148) · C901 2
    - [`select_seeds(logits, indices, N: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L163) · C901 1
    - [`max_blocks(values, out, count, N: tl.constexpr, BLOCK: tl.constexpr, RESET: tl.constexpr=False, KEEP_EXISTING: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L171) · C901 3
    - [`prep_x_q8(x_ptr, scratch_ptr, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L183) · C901 1 · Quantize K=2048 fp32 activation into 64 Q8_1 blocks + conservative error weights.
    - [`screen3_dp4a(scratch_ptr, hi2_ptr, b5_ptr, scales_ptr, logits, upper, N: tl.constexpr, TILE_N: tl.constexpr, NUM_WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L213) · C901 2 · 1-warp-per-row DP4A lossless 3-bit screen for K=2048 (64 blocks of 32).
    - [`tighten6_dp4a(scratch_ptr, b4_ptr, mid2_ptr, scales_ptr, logits, upper, lower_max, candidates, count, N: tl.constexpr, TILE_N: tl.constexpr, NUM_WARPS: tl.constexpr, CTAS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L265) · C901 3 · Tighten 3-bit candidates to conservative 6-bit bounds using b4 + mid2 DP4A.
    - [`exact_rows_dp4a_planes(x_ptr, hi2_ptr, b5_ptr, b4_ptr, mid2_ptr, lo2_ptr, scales_ptr, logits, lower_max, candidates, count, N: tl.constexpr, TILE_N: tl.constexpr, NUM_WARPS: tl.constexpr, MODE: tl.constexpr, CTAS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L325) · C901 8 · Exact FP32 dot product over all 5 DP4A planes (for seed and final refine).
    - [`_argmax_pair(a_value, a_index, b_value, b_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L389) · C901 1
    - [`screened_argmax(logits, candidates, count, result, N: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L398) · C901 2

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py#L1)

    **Functions and methods**

    - [`nvfp4_amax_partials(X, A, SIZE: tl.constexpr, P: tl.constexpr, TILE: tl.constexpr, TASK=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_amax_partials.py#L9) · C901 2

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py#L1)

    **Functions and methods**

    - [`nvfp4_dot_scaled_matmul(A, AS, AG, B, BS, BG, OUTPUT, M: tl.constexpr, N: tl.constexpr, K: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, WM: tl.constexpr, WN: tl.constexpr, STAGES: tl.constexpr, GROUP_M: tl.constexpr, SWIZZLED: tl.constexpr, EVEN_M: tl.constexpr, EVEN_N: tl.constexpr, ACTIVATION_SCALE_IS_MULTIPLIER: tl.constexpr=False, TASK=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_dot_scaled_matmul.py#L10) · C901 7

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py#L1)

    SM120 weight-only E2M1 GEMV with row-major E4M3FN scales.

    **Functions and methods**

    - [`nvfp4_gemv_tile(x, weights, scales, y, weight_rows, scale_rows, out_rows, active, K: tl.constexpr, TN: tl.constexpr, TK: tl.constexpr, WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, VEC: tl.constexpr, X_STRIDE: tl.constexpr, GLOBAL_SCALE: tl.constexpr, UNROLL: tl.constexpr=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_gemv.py#L11) · C901 2

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py#L1)

    **Functions and methods**

    - [`_quantize_tile(X, Q, S, tensor_scale, tile_idx, GROUPS: tl.constexpr, BG: tl.constexpr, WARPS: tl.constexpr, STORE_MULTIPLIER: tl.constexpr, EVEN_GROUPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py#L10) · C901 3
    - [`nvfp4_quantize_activation(X, A, Q, S, G, GROUPS: tl.constexpr, P: tl.constexpr, BG: tl.constexpr, WARPS: tl.constexpr, STORE_MULTIPLIER: tl.constexpr=False, NUM_CTAS: tl.constexpr=0, TASK=None, CONTIGUOUS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/nvfp4_quantize_activation.py#L49) · C901 6

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L1)

    Programmatic launch boundaries for the SM120 verify microkernels.

    **Functions and methods**

    - [`prefetch_immutable(pointer, active=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L10) · C901 1
    - [`wait()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L19) · C901 1
    - [`launch_dependents()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L25) · C901 1

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L1)

    SM120 grouped NVFP4 kernels over the ModelOpt expert-bank ABI.

    **Functions and methods**

    - [`count_routes(Ids, Counts, T, TOP_K: tl.constexpr, EXPERTS: tl.constexpr, EXPERT_TILE: tl.constexpr, BLOCK: tl.constexpr, BLOCKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L12) · C901 1
    - [`prefix_routes(Counts, Offsets, BlockOffsets, T, TOP_K: tl.constexpr, EXPERTS: tl.constexpr, EXPERT_TILE: tl.constexpr, BLOCK: tl.constexpr, BLOCKS: tl.constexpr, SCAN_BLOCKS: tl.constexpr, Snapshot=None, ExpertOffsets=None, Layer=0, FLAT_GATE: tl.constexpr=0, FLAT_STRIPE: tl.constexpr=32768, FLAT_STRIPES: tl.constexpr=4)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L24) · C901 6
    - [`_route_max(left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L80) · C901 1
    - [`scatter_routes(Ids, BlockOffsets, SortedTokens, SortedRoutes, T, TOP_K: tl.constexpr, BLOCK: tl.constexpr, BLOCKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L85) · C901 2
    - [`quantize_rows(X, Codes, Scales, Globals, ZeroOut=None, WIDTH: tl.constexpr=0, PLANES: tl.constexpr=1, STRIPE_START: tl.constexpr=0, STRIPE_ROWS: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L106) · C901 2 · Encode the activation and its residuals as additive NVFP4 planes.
    - [`_quantize_rows(X, Codes, Scales, Globals, row, end, WIDTH: tl.constexpr, PLANES: tl.constexpr, ROWS: tl.constexpr, ROW_BASE: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L117) · C901 1
    - [`_quantize_activation(x, Codes, Scales, Globals, row, active, WIDTH: tl.constexpr, PLANES: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L126) · C901 3
    - [`_activation_stripe(start, end, STRIPE_START: tl.constexpr, STRIPE_ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L158) · C901 2
    - [`_staged_activation_rows(Offsets, ColdStageSlots, MODE: tl.constexpr, EXPERTS: tl.constexpr, STRIPE_START: tl.constexpr, STRIPE_ROWS: tl.constexpr, EXPERT_RANGE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L166) · C901 6
    - [`quantize_expert_rows(X, Codes, Scales, Globals, Offsets, ExpertOffsets, Layer, ColdStageSlots, WIDTH: tl.constexpr, PLANES: tl.constexpr, EXPERTS: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=1, STRIPE_START: tl.constexpr=0, STRIPE_ROWS: tl.constexpr=0, EXPERT_RANGE: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L207) · C901 4
    - [`_weight_tile(Bank, n, kk, gg, valid_n, N: tl.constexpr, K: tl.constexpr, EVICTION: tl.constexpr=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L223) · C901 1
    - [`_store_grouped_down(result, amax, wscale, token, route, n, live, valid_n, Output, Scores, TOP_K: tl.constexpr, N: tl.constexpr, WARPS_M: tl.constexpr, WARPS_N: tl.constexpr, FIXED_POINT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L231) · C901 2
    - [`_grouped_down_k512(weight, wscale, n, valid_n, first_begin, end, SortedTokens, SortedRoutes, Codes, Scales, Globals, Output, Scores, TOP_K: tl.constexpr, N: tl.constexpr, K: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, SPLIT_M: tl.constexpr, WARPS_M: tl.constexpr, WARPS_N: tl.constexpr, FIXED_POINT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L254) · C901 2
    - [`_grouped_gate_pair(weight, up, Codes, Scales, source, live, N: tl.constexpr, K: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, STAGES: tl.constexpr, EVICT_LAST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L284) · C901 2
    - [`_expert_for_block(offsets, block, EXPERTS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L303) · C901 2
    - [`_resident_gate_rows(Offsets, BlockTasks, block, EXPERTS: tl.constexpr, STRIPE_START: tl.constexpr, STRIPE_ROWS: tl.constexpr, TASK_ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L315) · C901 2
    - [`grouped_project(Resident, Cold, Layers, ExpertOffsets, Offsets, SortedTokens, SortedRoutes, Codes, Scales, Globals, Output, Layer, Scores=None, EXPERTS: tl.constexpr=0, TOP_K: tl.constexpr=0, N: tl.constexpr=0, K: tl.constexpr=0, GATE_UP: tl.constexpr=False, BM: tl.constexpr=32, BN: tl.constexpr=128, BK: tl.constexpr=128, PLANES: tl.constexpr=1, STAGES: tl.constexpr=2, WARPS_M: tl.constexpr=1, WARPS_N: tl.constexpr=4, SPLIT_M: tl.constexpr=1, MODE: tl.constexpr=0, ColdStaging=None, ColdStageSlots=None, SLOT_BYTES: tl.constexpr=0, PAIRED_GATE: tl.constexpr=False, FUSED_ACTIVATION: tl.constexpr=False, RouteScales=None, RouteGlobals=None, STRIPE_START: tl.constexpr=0, STRIPE_ROWS: tl.constexpr=0, FIXED_POINT_SCALE: tl.constexpr=0, EXPERT_RANGE: tl.constexpr=False, BlockTasks=None, TASK_ROWS: tl.constexpr=0, EVICT_LAST: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L331) · C901 18
    - [`combine_routes(Parts, Scores, Output, TOP_K: tl.constexpr, WIDTH: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L453) · C901 2

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L1)

    Unpack native Q6_K for BF16 and symmetric per-row INT8 Tensor Core projections.

    **Functions and methods**

    - [`_q6_k_decode_tile(weight, row, active, block, K: tl.constexpr, N: tl.constexpr, BK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L10) · C901 1
    - [`_row_int8_buffers(scratch, rows, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L41) · C901 1
    - [`_load_int8_source(value, source, active, block, K: tl.constexpr, ROWS: tl.constexpr, BK: tl.constexpr, PACKED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L50) · C901 2
    - [`_quantize_row_tile(tile, amax)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L60) · C901 1
    - [`_store_row_int8(value, scratch, row, source, active, rows, K: tl.constexpr, ROWS: tl.constexpr, PACKED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L69) · C901 4
    - [`q6_k_unpack(value, weight, dense_value, dense_weight, tokens, N: tl.constexpr, K: tl.constexpr, PAIRED: tl.constexpr, ROWS: tl.constexpr=8, CAST_BLOCK: tl.constexpr=1024, AFFINE: tl.constexpr=False, MAX_TOKENS: tl.constexpr=1, DIRECT_BF16: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L95) · C901 7
    - [`_multiply_row_int8(value, weight, m, n, tokens, N: tl.constexpr, K: tl.constexpr, MAX_TOKENS: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L136) · C901 2
    - [`_store_projection(output, m, n, values, tokens, N: tl.constexpr, column_start, TILE_N: tl.constexpr, SPLIT_OUTPUTS, SPLIT_RANGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L153) · C901 4
    - [`q6_k_mma(value, weight, output, tokens, task, N: tl.constexpr, K: tl.constexpr, PAIRED: tl.constexpr, BLOCK_M: tl.constexpr, BLOCK_N: tl.constexpr, BLOCK_K: tl.constexpr, STAGES: tl.constexpr, GROUP_M: tl.constexpr, AFFINE: tl.constexpr=False, MAX_TOKENS: tl.constexpr=1, SPLIT_OUTPUTS=None, SPLIT_RANGES: tl.constexpr=None, BF16_SOURCE=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/q6_k_mma.py#L167) · C901 10

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1)

    Standalone eight-token verify kernels for NVIDIA SM120.

    **Classes**

    - [`HeadM8Workspace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1127) · Bases `NamedTuple`
        - Fields `codes: 'torch.Tensor'`, `stats: 'torch.Tensor'`, `threshold: 'torch.Tensor'`, `screened_rows: 'torch.Tensor'`, `screened_count: 'torch.Tensor'`, `upper: 'torch.Tensor'`, `final_count: 'torch.Tensor'`, `result: 'torch.Tensor'`, `screened_upper: 'torch.Tensor'`, `block_best_row: 'torch.Tensor'`, `seed_best_value: 'torch.Tensor'`, `seed_best_row: 'torch.Tensor'`, `partial_value: 'torch.Tensor'`, `partial_row: 'torch.Tensor'`, `partial_count: 'torch.Tensor'`

    **Functions and methods**

    - [`_word_codes(codes, GROUPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L21) · C901 1
    - [`_load4_i32(ptr, PURE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L28) · C901 1
    - [`_load4_f32(ptr, PURE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L36) · C901 1
    - [`_load_quad_codes(codes, chunk, lane, quad=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L44) · C901 2
    - [`_scale_half(word, HALF: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L53) · C901 1
    - [`_load_quad_scales(scales, group, quad=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L58) · C901 3
    - [`q6_k_q8_1_prepare_m8(x, codes, scales, K: tl.constexpr, tokens=8, GROUPS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L72) · C901 2 · Round GGML activations and interleave their words by token quad.
    - [`_store_q8_1_m8(c0, c1, c2, c3, codes, scales, token, chunk, WORDS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L95) · C901 1
    - [`_store_q8_1_rows_m8(values, words, scales, tokens, columns, live, ROWS: tl.constexpr, WIDTH: tl.constexpr, PACKED_WIDTH: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L112) · C901 4 · Publish complete 32-column groups from contiguous FP32 tiles.
    - [`_shuffle(word, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L135) · C901 1
    - [`_q6_second_word(left, right, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L143) · C901 1
    - [`_q6_half_words(low_words, header_words, lane, HALF: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L153) · C901 1
    - [`_q6_block_m8(w0, w1, lanes, lane, codes, scales, chunk, acc, quad)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L166) · C901 2
    - [`_q6_load_pair(weight, offset, active, last, EVICTION: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L183) · C901 1
    - [`_q6_dot_m8(codes, scales, weight, row, lane, active, K: tl.constexpr, TILE_N: tl.constexpr, LAYOUT: tl.constexpr, quad, UNROLL: tl.constexpr, EVICTION: tl.constexpr, CACHE: tl.constexpr, PRELOAD: tl.constexpr, VECTOR: tl.constexpr, WAIT: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L195) · C901 10
    - [`_store_column_slices(value, token, col, outputs, SPLITS: tl.constexpr, live=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L240) · C901 2
    - [`q6_k_dp4a_m8(codes, scales, packed, out, K: tl.constexpr, N: tl.constexpr, PAIRED_SWIGLU: tl.constexpr, TILE_N: tl.constexpr, SPLIT_OUTPUTS=(), SPLITS: tl.constexpr=(), Q8_WORDS=None, Q8_SCALES=None, WARPS: tl.constexpr=4, TOKEN_QUADS: tl.constexpr=False, tokens=8, GROUPS: tl.constexpr=1, UNROLL: tl.constexpr=None, EVICTION: tl.constexpr=None, CACHE: tl.constexpr=None, PRELOAD: tl.constexpr=False, VECTOR: tl.constexpr=False, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L248) · C901 9 · Share each aligned Q6_K tile across eight activation rows.
    - [`_q6_project_quad(codes, scales, weight, out, row, lane, active, tile, base, tokens, quad, K: tl.constexpr, N: tl.constexpr, PAIRED_SWIGLU: tl.constexpr, TILE_N: tl.constexpr, SPLIT_OUTPUTS, SPLITS: tl.constexpr, Q8_WORDS, Q8_SCALES, layout: tl.constexpr, unroll: tl.constexpr, eviction: tl.constexpr, cache: tl.constexpr, PRELOAD: tl.constexpr, VECTOR: tl.constexpr, PDL: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L308) · C901 7
    - [`launch_q6_k_m8(x, packed, codes, scales, out, paired_swiglu=False, *, check_spills=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L334) · C901 2 · Project a tile with graph-capture-safe, caller-owned scratch.
    - [`_hc8_quantize(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L350) · C901 1
    - [`hc8_inject_norm_q8_m8(streams, residual, injection, affine, updated, norm, codes, scales, EPSILON: tl.constexpr=1e-06, WEIGHT_BIAS: tl.constexpr=0.0, ROUND_RESIDUAL_PRODUCT: tl.constexpr=False, tokens=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L357) · C901 4 · Inject the residual and publish normalized, interleaved activation blocks.
    - [`_hc8_dp4a_chunk(w0, w1, weight_scales, row, lane, chunk, x0, x1, s0, s1, acc, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L389) · C901 2
    - [`hc8_down_inject_m8(codes, scales, weight, weight_scales, partials, DIRECT_LOADS: tl.constexpr=False, GROUPS: tl.constexpr=1, tokens=8, ROW_TILES: tl.constexpr=0, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L402) · C901 6 · Share the down weights across the token quads and store four split-K partials.
    - [`_hc8_down_quads(codes, scales, weight, weight_scales, partials, DIRECT_LOADS: tl.constexpr, split, row, lane, pairs, layout: tl.constexpr, unroll: tl.constexpr, QUAD_ONLY: tl.constexpr, PDL: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L440) · C901 7
    - [`_hc8_sum_partials(partials, token, col)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L479) · C901 1
    - [`_split4(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L489) · C901 1
    - [`_split8(value, LAYOUT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L497) · C901 2
    - [`_hc8_up_vectors(value, LANE_LAYOUT: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L508) · C901 5
    - [`_hc8_reduce_exact(dot, COLS: tl.constexpr, LANES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L533) · C901 2
    - [`_hc8_up_dot(w, weight_scales, norm, col, lane, token_start, x0, x1, s0, s1, TILE_N: tl.constexpr, ROWS: tl.constexpr, LAYOUT: tl.constexpr, LANES: tl.constexpr, tokens=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L545) · C901 4
    - [`hc8_up_collapse_m8(partials, weight, weight_scales, norm, head, injection, mixed, taps, tap_idx, NUM_TAPS: tl.constexpr=5, STREAM_SCALE: tl.constexpr=0.5, TILE_N: tl.constexpr=32, q8_codes=None, q8_scales=None, ROWS: tl.constexpr=8, HALF_WARP: tl.constexpr=False, tokens=8, GROUPS: tl.constexpr=1, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L569) · C901 18 · Collapse four streams, optionally producing the head from split-K partials.
    - [`hc8_up_tc_m8(partials, weight, weight_scales, norm, head, injection, mixed, taps, tap_idx, NUM_TAPS: tl.constexpr=5, STREAM_SCALE: tl.constexpr=0.5, TILE_N: tl.constexpr=32, q8_codes=None, q8_scales=None, tokens=8, GROUPS: tl.constexpr=1, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L662) · C901 14 · Collapse four streams with INT8 tensor cores and the usual output epilogues.
    - [`head_plane_views(packed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L730) · C901 2 · View the existing dp4a_3_3_2 byte stream as its five word planes.
    - [`_head_stat_index(block, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L741) · C901 1
    - [`_head_code_index(block, group, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L746) · C901 1
    - [`prep_x_q8_m8(x, codes, stats, screened_count, K: tl.constexpr, tokens=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L751) · C901 2 · Quantize all eight tokens and compute the four-bit and six-bit bound statistics.
    - [`_head_word4(h2lo, h2hi, b5, b4, G: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L783) · C901 1
    - [`_head_word6(h2lo, h2hi, b5, b4, m2lo, m2hi, G: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L790) · C901 1
    - [`_head_screen_block(codes, stats, scale, words, blk, acc, radius, K: tl.constexpr, TOKEN)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L797) · C901 2
    - [`_screen4_half(codes, stats, lo, hi, b5, b4, sc, block, dot, rad, K: tl.constexpr, HALF: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L813) · C901 11
    - [`_prefetch_head_plane(ptr, active, BYTES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L857) · C901 1
    - [`screen4_dp4a_m8(codes, stats, hi2, b5, b4, weight_scales, screened_upper, block_best_row, N: tl.constexpr, K: tl.constexpr, CTAS: tl.constexpr, TILE_N: tl.constexpr, PREFETCH: tl.constexpr, WARPS: tl.constexpr=8, QUAD_ONLY: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L865) · C901 9 · Publish conservative upper bounds and seed rows from the four-bit centers.
    - [`compact_screen4_m8(screened_upper, threshold, candidates, count, N: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L931) · C901 2
    - [`_head_load6(hi2, b5, b4, mid2, off, valid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L945) · C901 2
    - [`tighten6_from4_dp4a_m8(codes, stats, hi2, b5, b4, mid2, weight_scales, candidates, count, upper, threshold, N: tl.constexpr, K: tl.constexpr, CTAS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L959) · C901 3 · Compute 6-bit bounds on the compact list and publish the maximum lower bound.
    - [`_exact_head_dot(x, hi2, b5, b4, mid2, lo2, weight_scales, row, valid, K: tl.constexpr, LAYOUT: tl.constexpr, X_ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L992) · C901 6
    - [`preseed_exact_m8(x, hi2, b5, b4, mid2, lo2, weight_scales, block_best_row, seeds, partial_value, partial_row, N: tl.constexpr, K: tl.constexpr, BLOCKS: tl.constexpr, SEEDS: tl.constexpr, CTAS: tl.constexpr, STRIDE: tl.constexpr, X_ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1021) · C901 4 · Evaluate the coarse block winners and any in-range caller seeds.
    - [`reduce_head_seed_m8(partial_value, partial_row, threshold, seed_best_value, seed_best_row, CTAS: tl.constexpr, STRIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1053) · C901 1
    - [`exact_refine_argmax_m8(x, hi2, b5, b4, mid2, lo2, weight_scales, candidates, count, upper, threshold, partial_value, partial_row, partial_count, N: tl.constexpr, K: tl.constexpr, CTAS: tl.constexpr, STRIDE: tl.constexpr, X_ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1064) · C901 3 · Filter and score the surviving rows, sharing large lists across CTAs.
    - [`reduce_head_result_m8(partial_value, partial_row, partial_count, seed_best_value, seed_best_row, final_count, result, CTAS: tl.constexpr, STRIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1107) · C901 1
    - [`head_m8_workspace(x, n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1145) · C901 1 · Allocate graph-capture-safe scratch, with room for every candidate on ties.
    - [`launch_screened_head_m8(x, planes, weight_scales, seeds, scratch, *, result_out=None, check_spills=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1169) · C901 4 · Run the lossless head with nonnegative packed scales and FP32 activations.
    - [`_materialize_head_logits(x, hi2, b5, b4, mid2, lo2, scales, out, N: tl.constexpr, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1229) · C901 1
    - [`materialize_verify_logits(x, planes, scales, out)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1237) · C901 1 · Evaluate one row with the same exact dot product used by the screened head.
    - [`require_spill_free(*kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1243) · C901 3 · Check the resources of the loaded CUDA functions.

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.int8_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/int8_head.py#L1)
    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.pdl`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py"

    [`src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L1)

    Compact eight-token NVFP4 expert verification for SM120.

    **Functions and methods**

    - [`route_compact_plan_m8(Ids, Layers, ExpertOffsets, Stage, Offsets, Tokens, Routes, Experts, Groups, Counts, ColdRows, ColdDest, Layer, ColdMapped, active_tokens=8, NUM_LAYERS: tl.constexpr=0, SLOT_BYTES: tl.constexpr=0, STAGE_SLOTS: tl.constexpr=0, PROJECT_TILES: tl.constexpr=False, ROUTE_CAP: tl.constexpr=64, HISTOGRAM_VICTIMS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L35) · C901 9 · Sort all route pairs and plan CLOCK admissions in the same CTA.
    - [`_copy_compact_tile(src, dst, tile, word, SLOT_BYTES: tl.constexpr, TILE_BYTES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L155) · C901 2
    - [`gather_cold_compact_m8(ColdMapped, Layers, ExpertOffsets, Experts, Counts, ColdDest, Layer, SLOT_BYTES: tl.constexpr, COPY_TILE_BYTES: tl.constexpr=8192, COPY_WARPS: tl.constexpr=4, ROUTE_CAP: tl.constexpr=64, FLAT_COPY: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L167) · C901 6 · Copy cold banks from mapped host memory into their planned slots.
    - [`quantize_activated_m8(Activation, Codes, Scales, Globals, ColdRows, Counts, active_tokens=8, COLD: tl.constexpr=False, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L198) · C901 4
    - [`_compact_dot_chunk(Weight, Codes, Scales, source, live, n, k, acc, N: tl.constexpr, K: tl.constexpr, BK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L213) · C901 1
    - [`_compact_load_activation(Codes, Scales, source, live, k, K: tl.constexpr, BK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L220) · C901 1
    - [`_compact_dot_weight(Weight, a, sa, n, kk, gg, acc, N: tl.constexpr, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L229) · C901 1
    - [`_compact_dot(Weight, Codes, Scales, source, live, n, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L241) · C901 3
    - [`_compact_gate_up(Gate, Up, Codes, Scales, source, live, n, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L253) · C901 2
    - [`_compact_global_scale(Weight, N: tl.constexpr, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L265) · C901 1
    - [`_compact_swiglu(gate, up, amax, wscale, uscale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L272) · C901 1
    - [`grouped_project_compact_m8(Resident, Layers, ExpertOffsets, Offsets, Tokens, Routes, Experts, Groups, Counts, ColdDest, Codes, Scales, Globals, Output, Scores, Layer, COLD: tl.constexpr, GATE_UP: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, WARPS_N: tl.constexpr, STAGES: tl.constexpr=1, FUSED_GATE: tl.constexpr=False, PAIRED_GATE: tl.constexpr=False, ROUTE_CAP: tl.constexpr=64, OUTER_STAGES: tl.constexpr=None, PDL: tl.constexpr=False, EARLY_DOWN: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L280) · C901 15 · Project compact route tiles and combine weighted down outputs.
    - [`combine_compact_m8(Parts, Output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L389) · C901 2
    - [`make_workspace(device, slot_bytes, tokens=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L399) · C901 1 · Allocate reusable graph inputs and scratch before capture.
    - [`launch_compact_m8(hidden, ids, scores, roots, layer, num_layers, slot_bytes, workspace, gather_stream, *, shared_expert=None, config=DEFAULT_CONFIG, audit=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_nvfp4_moe_m8.py#L417) · C901 8 · Enqueue one step using device counts and a preallocated workspace.

    **Internal imports**

    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.pdl`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/pdl.py#L1)
    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.prefill_nvfp4_moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/prefill_nvfp4_moe.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/recurrent/__init__.py"

    [`src/flagmega/codegen/triton/microkernels/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/recurrent/__init__.py#L1)

??? note "src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py"

    [`src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py#L1)

    SM120 BF16 frame convolution with contiguous HWIO weights.

    **Functions and methods**

    - [`implicit_gemm_conv(X, W, B, R, OUTPUT, task, writer, H: tl.constexpr, WIDTH: tl.constexpr, C: tl.constexpr, N: tl.constexpr, KH: tl.constexpr, KW: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, STAGES: tl.constexpr, GROUP_M: tl.constexpr, WM: tl.constexpr, WN: tl.constexpr, RESIDUAL: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/recurrent/implicit_gemm_conv.py#L11) · C901 5

??? note "src/flagmega/codegen/triton/microkernels/selection.py"

    [`src/flagmega/codegen/triton/microkernels/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L1)

    Agent-editable target microkernel selection over first-class semantic TIR.

    **Classes**

    - [`TritonMicroKernelSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L28) · Propose and materialize physical implementations after TIR canonicalization.
        - [`__init__(self, registry: TIRMicroKernelProviderRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L31) · C901 1
        - [`propose(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L34) · C901 11
        - [`apply(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L92) · C901 9
        - [`point_id(function_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/selection.py#L194) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.cost_model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.microkernels.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/core.py#L1)
    - [`flagmega.codegen.triton.microkernels.materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/materialization.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.storage_alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/storage_alignment.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.tir.kernels.implementation_alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/implementation_alignment.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)

??? note "src/flagmega/codegen/triton/programs/__init__.py"

    [`src/flagmega/codegen/triton/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/__init__.py#L1)

??? note "src/flagmega/codegen/triton/programs/call_render_registry.py"

    [`src/flagmega/codegen/triton/programs/call_render_registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L1)

    Register builtin encoders and lower bufferized Triton call operands.

    **Functions and methods**

    - [`_with_token_rows(renderer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L258) · C901 1 · The family's renderer, except for its joined prefill rows.
    - [`prepare_kernel_calls(raw_calls, *, function_name: str, readonly_device_views=None, owned_pool_origins=None, platform=None, runtime_dimensions=None) -> list[dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L371) · C901 14 · Lower bufferized PrimFunction calls to structured template operands.

    **Internal imports**

    - [`flagmega.abi.package.call_encoding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/attention.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.mla`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/mla.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.platforms.nvidia.sm90.pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.reduce_sum`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.softmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/softmax.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.top_k`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/top_k.py#L1)
    - [`flagmega.codegen.triton.renderers.embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L1)
    - [`flagmega.codegen.triton.renderers.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/group_routes.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.native_routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.quantized_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1)
    - [`flagmega.codegen.triton.renderers.norm.l2_normalization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/l2_normalization.py#L1)
    - [`flagmega.codegen.triton.renderers.norm.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1)
    - [`flagmega.codegen.triton.renderers.norm.vectorized_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.swiglu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.streaming`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.hc_gate_scale`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.ple_convolution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L1)
    - [`flagmega.codegen.triton.renderers.residual`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/__init__.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/programs/function_call.py"

    [`src/flagmega/codegen/triton/programs/function_call.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L1)

    Lower nested FunctionBufferPlan edges to Triton call expressions.

    **Functions and methods**

    - [`emit_function_call_arguments(module: IRModule, caller_binding: Mapping[str, object], call_event: Mapping[str, object], *, callee_binding: Mapping[str, object] | None=None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L20) · C901 17 · Emit actuals in the callee's verified flattened signature order.

    **Internal imports**

    - [`flagmega.abi.memory.pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/programs/function_programs.py"

    [`src/flagmega/codegen/triton/programs/function_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L1)

    Project root call bindings independently of reusable GPU entry definitions.

    **Functions and methods**

    - [`pipeline_entry_identity(pipeline)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L22) · C901 5 · Include every emitted resource/control property in entry reuse.
    - [`_canonical_pipeline(program, definition, call, names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L44) · C901 18 · Rename a complete invocation's resources without changing its spans.
    - [`_match_pipeline_stages(formal, bindings, actual, rename)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L99) · C901 12
    - [`project_function_programs(module, descriptor, programs, launches)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L140) · C901 12 · Keep invocation IDs/DAGs; canonicalize code only by its complete ABI.
    - [`_bind_function_program_signature(names, descriptor, indices, actuals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L270) · C901 9
    - [`_actual_bindings(module, root, definition, call, signature, callee, physical)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L305) · C901 1

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/programs/kernel_programs.py"

    [`src/flagmega/codegen/triton/programs/kernel_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)

    Explicit execution programs over a verified physical TIR schedule.

    **Functions and methods**

    - [`_q8_program_options(calls, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L64) · C901 1
    - [`_events(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L87) · C901 3
    - [`_incoming_completion(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L94) · C901 3
    - [`_entry_item_id(event, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L103) · C901 1
    - [`_amd_native_gemv_geometry(encoding, rows, width, amd_tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L109) · C901 2
    - [`native_gemv_task_geometry(encoding, rows, width, serial_tile, *, q8_k=None, q5_tile=None, q5_warps=None, prepared_warps=None, iq4_tile=None, iq4_warps=None, iq4_gated=False, iq4_scheduled=False, amd_tile=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L122) · C901 18 · Return the CTA count and warps for a complete native GEMV partition.
    - [`iq4_v2_geometry_supported(tile, warps, *, gated)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L200) · C901 1
    - [`greedy_sample_chunk(vocab_size, vocab_tile, owner_ctas)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L205) · C901 1
    - [`greedy_sample_strided_workers(vocab_size, vocab_tile, core_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L210) · C901 1
    - [`greedy_sample_phase_geometry(vocab_size, vocab_tile, workspace_slots, sm_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L214) · C901 4
    - [`_verify_native_routed_partition(request, selected, native, tasks, grid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L227) · C901 2
    - [`_task_owner_partition(request, descriptor, selected, *, events=(), target_capability=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L241) · C901 18 · Validate interleaved CTA tasks against each callee's write partition.
    - [`_ascend_task_owner_partition(request, descriptor, selected, logical, tasks, target_capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L357) · C901 15
    - [`_ascend_task_extents(call, descriptor, tasks, target_capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L416) · C901 14
    - [`_ascend_projection_task_extents(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L476) · C901 7
    - [`_ascend_sibling_partition(module, request, descriptor, selected, events, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L501) · C901 6
    - [`_verify_q8_k256_views(call, descriptor, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L551) · C901 1
    - [`_hc_single_call(program)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L555) · C901 5
    - [`_hc_static_view(binding, buffers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L583) · C901 2
    - [`_hc_buffers(call, side)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L599) · C901 1
    - [`_hc_same_value(left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L603) · C901 1
    - [`_hc_overlaps(left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L611) · C901 1
    - [`_hc_available_earlier(view, start, elided, allocations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L620) · C901 2 · Prove an earlier write against allocator reuse within the function pool.
    - [`_hc_arguments(program, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L637) · C901 1
    - [`_hc_epilogue_program(program, call, consumer, epilogue, **metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L647) · C901 5
    - [`_fuse_structured_hc_epilogues(module, projected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L672) · C901 16 · Fold stream-ordered HC pairs after assigning the program identities.
    - [`_fuse_hc_collapse(match, int8, programs, buffers, readers, allocations, previous_gate, owner_partition, _buffer, _pointer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L762) · C901 14
    - [`_finalize_hc_epilogue_rewrites(removed, projected, programs, launches)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L836) · C901 3
    - [`_count_hc_storage_uses(counter_type, programs, name, buffers, frame)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L850) · C901 10
    - [`_match_hc_epilogue(first, second, removed, programs, indices, definitions, name, launches, _buffer, buffers, readers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L873) · C901 9
    - [`_project_inline_f16_arguments(projected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L961) · C901 10 · Bind only the typed buffer views that each Split-K phase accesses.
    - [`describe_kernel_programs(module, plan, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1012) · C901 14 · Bind complete entries or project cuts without changing buffer ownership.
    - [`_overlap_nvfp4_gather(module, projected, runtime_binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1052) · C901 9 · Fork between route selection and the first routed projection.
    - [`_fuse_expert_plans(projected, programs, starts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1122) · C901 3 · Pass the selected IDs directly from the routing warp to the cache planner.
    - [`_describe_program_partition(module, raw, descriptor, *, function_name=None, complete_scope=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1154) · C901 17 · Project an already verified partition in its actual function scope.
    - [`_verify_program_stream_channels(streams, program_ancestors, raw, device_channels, seen_vectorized, vectorized)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1354) · C901 5
    - [`_slice_program_events(request, events, cursor, control_events, programs, raw, streams, elide_completed_device_barriers, symbol, accesses, device_completion, grid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1366) · C901 6
    - [`_project_program_calls(calls, definitions, segment, vectorized_set, descriptor, buffer_plan, seen_vectorized, module, complete_entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1412) · C901 7
    - [`_resolve_task_owner_geometry(request, descriptor, pipeline, visited_events, module, selected, segment, function_name, corex_local)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1447) · C901 8
    - [`_build_program_launch(streams, device_completion, symbol, segment, device_channels, visited_events, warps, selected, request, task_owner, descriptor, grid, external_writes, module, contiguous_gdn, corex_local, corex_single_cta)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1516) · C901 13
    - [`_emit_program_definition(selected, used_functions, attention_head_mesh, descriptor, module, task_owner, contiguous_gdn, mesh_context, programs, symbol, warps, segment, request, pipeline, completion_elisions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1623) · C901 9
    - [`_expand_phased_programs(programs, streams, module, launches, architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1715) · C901 14
    - [`_tile_prefill_slice(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1822) · C901 3
    - [`_expand_sm120_wy(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1838) · C901 5
    - [`_reuse_screened_candidates(programs, launches)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1864) · C901 5
    - [`_tile_decode_elementwise(program, launch, *, tile_gdn_convolution)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1899) · C901 7
    - [`_is_phased_greedy_sample(program)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1937) · C901 1
    - [`_expand_int8_head_phases(program, launch, cascade=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1947) · C901 6
    - [`_expand_routed_bank_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1991) · C901 4
    - [`_expand_swiglu_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2023) · C901 5
    - [`_expand_ascend_vocab_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2053) · C901 6
    - [`_expand_greedy_sample_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2092) · C901 6
    - [`_expand_prefill_cache_update(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2152) · C901 4
    - [`_expand_qsa_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2181) · C901 7
    - [`_expand_whole_head_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2214) · C901 7
    - [`_expand_gdn_recurrent_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2258) · C901 6
    - [`verify_q8_schedule_export(manifest, module, records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2302) · C901 7 · Re-derive the schedule and exact Q8 sources from the final typed IR.
    - [`_same_program_contract(actual, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2348) · C901 3
    - [`verified_option_programs(codegen, kernels, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L2364) · C901 2 · Reload options by rebuilding the authoritative typed package, losslessly.

    **Internal imports**

    - [`flagmega.abi.formats.q8_0.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.abi.programs.composition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.abi.programs.dependencies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1)
    - [`flagmega.abi.programs.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L1)
    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.abi.programs.shared_expert`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_expert.py#L1)
    - [`flagmega.codegen.triton.catalogs.quantized.block_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/quantized/block_fp8.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.programs.function_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_programs.py#L1)
    - [`flagmega.codegen.triton.programs.owner_task_partition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_programs.py#L1)
    - [`flagmega.codegen.triton.programs.structured_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1)
    - [`flagmega.codegen.triton.programs.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L1)
    - [`flagmega.codegen.triton.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.dsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.paged_attention_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.phased_qsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/phased_qsa.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.platforms.nvidia.sm90.pdl_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed_grouped`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.continuous_stream`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.launch_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_geometry.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/programs/loop_carry.py"

    [`src/flagmega/codegen/triton/programs/loop_carry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/loop_carry.py#L1)

    Lower declared loop value transfers through ordinary scalar-buffer ABIs.

    **Functions and methods**

    - [`loop_copy(source, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/loop_carry.py#L13) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/programs/owner_task_partition.py"

    [`src/flagmega/codegen/triton/programs/owner_task_partition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L1)

    Owner-local task write partition verification for kernel programs.

    **Functions and methods**

    - [`verify_whole_head_partition(request, selected, tasks, grid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L9) · C901 3
    - [`_verify_greedy_and_warp_gemv(request, logical, selected, tasks, greedy_sample_chunk)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L35) · C901 6
    - [`verify_owner_local_task_writes(request, logical, selected, tasks, vectorized, *, greedy_sample_chunk, native_gemv_task_geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/owner_task_partition.py#L88) · C901 15

    **Internal imports**

    - [`flagmega.abi.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_geometry.py"

    [`src/flagmega/codegen/triton/programs/pipeline_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_geometry.py#L1)

    Shared-memory transport phase and progress-slot contracts.

    **Functions and methods**

    - [`phase_alignment(row_stride_bytes: int) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_geometry.py#L11) · C901 2

    **Internal imports**

    - [`flagmega.abi.programs.prefetch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefetch.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_programs.py"

    [`src/flagmega/codegen/triton/programs/pipeline_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_programs.py#L1)

    Give complete transfer stages their program's shared lifetime.

    **Functions and methods**

    - [`_project_function_handoffs(schedule, calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_programs.py#L8) · C901 6 · Keep a one-shot callee handoff with its complete two-role invocation.
    - [`project_pipeline_schedule(module, schedule, segment, *, complete_entry=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_programs.py#L32) · C901 17 · Preserve complete lifetimes or project isolated transfer stages.

    **Internal imports**

    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py"

    [`src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1)

    Schedule typed pipeline stages and nested producer and consumer events.

    **Classes**

    - [`_PipelineSourceBuilder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L92) · Bases `PipelineTransferEmitter`
        - [`__init__(self, module: IRModule, bindings: Mapping[str, Mapping[str, object]], encoded_calls: Mapping[str, list[dict[str, object]]], kernel_event_factory: KernelEventFactory, function_builder: Callable, descriptor_instantiator: Callable, pool_abis: Mapping[str, Mapping] | None=None, has_offset_tables: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L93) · C901 1
        - [`build(self, region: ProducerConsumerRegion | Sequential, context: _Context) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L135) · C901 9
        - [`_visit_body(self, body: Sequential, role: str, context: _Context, region_path: tuple[str, ...], output: list[dict[str, object]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L315) · C901 11
        - [`_visit_loop(self, context, statement, role, region_path, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L433) · C901 11
        - [`_visit_pipeline_stage(self, role, statement, output, context, region_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L544) · C901 7
        - [`_visit_stage(self, stage: PipelineStage, role: str, context: _Context, region_path: tuple[str, ...], output: list[dict[str, object]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L598) · C901 4
        - [`_static_bound(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L622) · C901 1
        - [`_visit_call(self, call: PrimFunctionCall, role: str, context: _Context, output: list[dict[str, object]], *, staged: bool, source_readiness=None, incoming_reader=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L625) · C901 11
        - [`_visit_primitive_call(self, primitive, call, role, staged, source_readiness, output, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L735) · C901 12
        - [`_function_event(call, definition, instance, role)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L836) · C901 1
        - [`_kernel_event(self, context: _Context, call: PrimFunctionCall) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L872) · C901 5
        - [`_leaf_stage(self, context: _Context, call: PrimFunctionCall, event: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L915) · C901 11
        - [`_nested_context(self, context: _Context, call: PrimFunctionCall, callee: str) -> _Context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1050) · C901 3

    **Functions and methods**

    - [`_materialize_leaf_channels(channels, workspaces, owned_indices, capacity, call, stem, prepared_channels, channel_plans)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1103) · C901 13

    **Internal imports**

    - [`flagmega.abi.memory.descriptor_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)
    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.programs.pipeline_function_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/pipeline_function_abi.py#L1)
    - [`flagmega.codegen.triton.programs.function_call`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L1)
    - [`flagmega.codegen.triton.programs.loop_carry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/loop_carry.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_transfer_emit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1)
    - [`flagmega.codegen.triton.programs.trace_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_source.py"

    [`src/flagmega/codegen/triton/programs/pipeline_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.codegen.triton.programs.pipeline_schedule_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_source_emit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source_emit.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_transfer_emit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_source_emit.py"

    [`src/flagmega/codegen/triton/programs/pipeline_source_emit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source_emit.py#L1)

    Assemble entry and device-function source schedules.

    **Functions and methods**

    - [`build_pipeline_source_schedule(module: IRModule, bindings: Mapping[str, Mapping[str, object]], encoded_calls: Mapping[str, list[dict[str, object]]], kernel_event_factory: KernelEventFactory, descriptor_instantiator: Callable, *, pool_function_arguments: bool=True, reuse_cta_pipes: bool=False) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source_emit.py#L53) · C901 14 · Project the entry's explicit TIR region into producer/consumer source.
    - [`_compact_duplicate_function_actuals(root_schedule, definitions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source_emit.py#L185) · C901 15 · Share formals whose direct SSA actual is equal at every role call.

    **Internal imports**

    - [`flagmega.abi.memory.descriptor_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)
    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_schedule_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_schedule_builder.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_transfer_emit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_regions.py#L1)

??? note "src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py"

    [`src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1)

    Emit transfer events and reuse pipeline handoffs and resources.

    **Classes**

    - [`_Context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L37)
        - Fields `function_name: str`, `actual_by_formal: Mapping[str, str]`, `storage_roots: Mapping[str, tuple[str, int]]`, `shared_by_name: Mapping[str, Buffer]`, `call_path: tuple[str, ...]`
    - [`PipelineTransferEmitter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L493)
        - [`_auxiliary_consumer_plan(self, key: tuple[str, ...], encoded: Mapping[str, object], channels: list[dict[str, object]], workspaces: list[dict[str, object]], consumer_indices: set[int]) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L494) · C901 9
        - [`_append_auxiliary_event(self, key: tuple[str, ...], event: Mapping[str, object], stage: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L582) · C901 4
        - [`_handoff(self, key: tuple[str, ...], *, wrap_around: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L610) · C901 2
        - [`_resolve_drains(self, events: list[dict[str, object]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L636) · C901 10

    **Functions and methods**

    - [`_workspace_geometry(workspace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L45) · C901 1
    - [`_reuse_straight_line_resources(schedule, definitions, encoded_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L52) · C901 14 · Reuse CTA streams across matched, unconditional role invocations.
    - [`_reuse_pipeline_stage_rings(cell, producer_stages, selected, definition, root_events, instances, channels, bindings, consumer_stages, replacements, roles, body, closes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L152) · C901 15
    - [`_rewrite_reused_pipeline_resources(schedule, canonical_views, workspaces, replacements, roles, root_events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L242) · C901 8
    - [`_reuse_entry_handoffs(root_events, calls, definitions, handoffs, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L267) · C901 13 · Reuse the producer's incoming readiness ring in entry execution order.
    - [`_issue_historical_attention_tiles(root, callers, definitions, encoded_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L326) · C901 15 · Move only immutable KV transfers before the append handoff.
    - [`_same_bf16_ring(channels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L410) · C901 2
    - [`_bind_reused_ring(channels, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L422) · C901 3
    - [`_fixed_context_across_calls(call, selected, definition, root, instances)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L430) · C901 7 · Check that every trip of the attention stream sees the same KV length.
    - [`_elide_redundant_source_barriers(consumer_events, producer_events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L472) · C901 3 · A matched consumer grid barrier publishes through the CTA handoff.
    - [`function_call_storage_roots(caller_binding: Mapping[str, object], callee_binding: Mapping[str, object], event: Mapping[str, object], caller_roots: Mapping[str, tuple[str, int]]) -> dict[str, tuple[str, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L687) · C901 8 · Propagate verified physical storage roots through one function call.
    - [`_top_level_region(body: Sequential, function_name: str) -> ProducerConsumerRegion | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L757) · C901 3
    - [`_execution_shared_buffers(function) -> tuple[Buffer, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L773) · C901 4
    - [`_substitute(expression: str, values: Mapping[str, str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L784) · C901 3
    - [`_identifier(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L797) · C901 3
    - [`_triton_dtype(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L806) · C901 2
    - [`_join_arguments(first: list[str], rest: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L825) · C901 2
    - [`_append_deferred_releases(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L832) · C901 7 · Move each wrap-around wait's release to the end of the body.
    - [`_wrap_around_priming(handoffs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L866) · C901 3 · Build the pre-loop commit each wrap-around handoff needs.
    - [`_handoff_index(loop_variable, *, ahead=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L891) · C901 3 · Render a handoff's slot index, optionally one trip ahead.
    - [`_split_drains(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L909) · C901 5 · Separate a loop body's events from the drains that must follow it.
    - [`_collect_trip_closes(events, trips: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L934) · C901 6 · Gather trip-scoped closes from a loop body, scaled to the trip count.
    - [`source_signature_probe(signature, pool_abi, has_tables: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L960) · C901 1 · Return the callee signature, to test whether it carries a row index.
    - [`_trip_count(start: int, stop: int, step: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L966) · C901 2 · Return how many times a counted loop executes its body.
    - [`_post_loop_closes(events, trips: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L974) · C901 7 · Build one close event per trip-scoped writer reached inside the loop.
    - [`_stage_commits_per_trip(event) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1002) · C901 1 · Return how many pipe iterations one invocation of a stage consumes.
    - [`_static_bound(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1016) · C901 4 · Return a structured loop bound as a plain integer.
    - [`_induction_formal(module, function_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_transfer_emit.py#L1027) · C901 5 · Return an in-scope value that advances with the enclosing loop.

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.memory.pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)

??? note "src/flagmega/codegen/triton/programs/program_sources.py"

    [`src/flagmega/codegen/triton/programs/program_sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/program_sources.py#L1)

    Render independently compiled program namespaces into separate files.

    **Functions and methods**

    - [`render_program_source_files(descriptor, renderer_version, render, destination, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/program_sources.py#L14) · C901 6

    **Internal imports**

    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/programs/q8_epilogue.py"

    [`src/flagmega/codegen/triton/programs/q8_epilogue.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L1)

    Attach split-plane Q8_1 preparation to compatible decode producers.

    **Functions and methods**

    - [`_kernel(node, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L13) · C901 1
    - [`_complete_row(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L17) · C901 2
    - [`_pack_result(node, result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L25) · C901 2
    - [`_params(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L34) · C901 1
    - [`_collapse_result(source, packed_type, by_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L38) · C901 3
    - [`_call_field(source, by_id, functions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L51) · C901 3
    - [`fuse_q8_epilogues(nodes, functions, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L59) · C901 16
    - [`_export_packed_collapse(crossing, collapse, source, prep, callers, users, packed_outputs, replacements, by_id, fused_collapse)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L120) · C901 6
    - [`_rewrite_prepared_collapse(crossing, collapse, source, prep, callers, users, packed_outputs, replacements, by_id, fused_collapse, prepares)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L149) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/codegen/triton/programs/source_services.py"

    [`src/flagmega/codegen/triton/programs/source_services.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/source_services.py#L1)

    Register legacy source encoders shared by executable package renderers.

    **Functions and methods**

    - [`_counter_contract(platform, architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/source_services.py#L27) · C901 1
    - [`builtin_source_services()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/source_services.py#L34) · C901 1

    **Internal imports**

    - [`flagmega.codegen.source_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1)
    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.amd.prefetch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/prefetch.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.amd.uniform_parameters`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.iluvatar.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.iluvatar.sme_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.nvidia.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.programs.function_call`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/function_call.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_source.py#L1)
    - [`flagmega.codegen.triton.programs.trace_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)

??? note "src/flagmega/codegen/triton/programs/structured_programs.py"

    [`src/flagmega/codegen/triton/programs/structured_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1)

    Lower typed structured control to shared code and physical invocations.

    **Classes**

    - [`_StructuredPrograms`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L125)
        - [`__init__(self, module, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L126) · C901 1
        - [`fresh_symbol(self, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L146) · C901 2
        - [`function_descriptor(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L154) · C901 3
        - [`prepare_definitions(self, requests)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L192) · C901 15
        - [`edge_value(self, edge, environment, induction)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L285) · C901 5
        - [`call_environment(self, caller, call, environment, induction)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L305) · C901 14
        - [`invoke(self, name, program, launch, environment, *, kind='program', transfer=None, path=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L357) · C901 6
        - [`copy(self, name, carry, source_field, result_field, environment, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L419) · C901 8
        - [`device_completion(self, environment, path, event)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L478) · C901 2 · A true peer rendezvous cannot be replaced by one chip's stream.
        - [`control(self, events, environment, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L501) · C901 5
        - [`invoke_program(self, name, program, launch, environment, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L512) · C901 5
        - [`_invoke_native_norm(self, program, name, call, launch, environment, path, norm_entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L555) · C901 7
        - [`_launch_native_phases(self, phases, call, architecture, environment, program, template, launch, name, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L585) · C901 11
        - [`route_norm_sum_sq(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L628) · C901 17 · Reuse two shard slots only for a complete, ordered residual/norm chain.
        - [`_bind_routed_norm_phases(self, specs, entries, bound_roles, workspace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L721) · C901 13
        - [`fuse_sm90_pdl_start(self, entries, feeds)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L774) · C901 14 · Publish the initial hidden row and RoPE table from the first projection.
        - [`specialize_sm90_pdl_final_residual(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L862) · C901 9 · Specialize residual launches that immediately precede a PDL vocabulary head.
        - [`fuse_sm90_pdl_attn_output(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L901) · C901 16 · Coalesce a PDL QKV, attention and residual projection chain.
        - [`_apply_sm90_attention_output_fusions(self, matches, entries, fused, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L997) · C901 4
        - [`execute(self, name, environment, path=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1029) · C901 11

    **Functions and methods**

    - [`_split_call_args(text: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L51) · C901 6
    - [`_bind_cold_stage_layer(program)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L68) · C901 3
    - [`_walk(statement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L80) · C901 2
    - [`_pointer(base, dtype, offset=0, stride=0, *, linear_source=None, linear_stride=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L86) · C901 5
    - [`_compose(binding, environment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L105) · C901 7
    - [`_native_phase_geometry(architecture, call, warps, maxnreg, environment, launch, tile, convolution_variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1073) · C901 12
    - [`_bind_corex_recurrent_scan(program, environment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1125) · C901 4 · Give both CoreX buckets a plain, unspecialized token-count parameter.
    - [`enable_bounded_pdl(projected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1150) · C901 8 · Enable PDL after all stream routing and program rewrites are known.
    - [`describe_structured_programs(module, plan, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/structured_programs.py#L1181) · C901 4

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.codegen.triton.candidates.norm.platforms.nvidia.sm120.norm_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/norm/platforms/nvidia/sm120/norm_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.platforms.nvidia.sm120.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.programs.loop_carry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/loop_carry.py#L1)
    - [`flagmega.codegen.triton.programs.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.program_execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_execution.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.serde_verify.visitor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/serde_verify/visitor.py#L1)

??? note "src/flagmega/codegen/triton/programs/synchronization.py"

    [`src/flagmega/codegen/triton/programs/synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L1)

    Barrier projection for ordinary Triton launches.

    **Functions and methods**

    - [`single_cta_barriers(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L8) · C901 5 · Render chip-local hazards as CTA barriers when the launch has one CTA.
    - [`corex_single_owner(placement, platform)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L25) · C901 1
    - [`verify_corex_local_barriers(calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/synchronization.py#L35) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/programs/trace_config.py"

    [`src/flagmega/codegen/triton/programs/trace_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L1)

    Explicit diagnostic context on the ordinary typed source schedule.

    **Classes**

    - [`_ExecutionDomains`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L24) · Prove nonuniform pure norm ownership from the normal typed call inputs.
        - [`__init__(self, module, bindings, calls, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L31) · C901 1
        - [`_invocation_context(self, function, role, descriptor, coordinates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L35) · C901 8
        - [`_collect_invocation_bindings(self, execution_calls_of, body, function, parent, context, arguments, signature, _constant, specification, descriptor, emit_scalar_immediate, role)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L81) · C901 14
        - [`_read_trace_call_immediates(self, arguments, edges, signature, _constant, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L140) · C901 6
        - [`prove(self, function, role, event, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L157) · C901 16
        - [`add(self, proof, event, site_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L251) · C901 2
        - [`attach(self, dictionary)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L262) · C901 2
    - [`TracePlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L301)
        - [`__new__(cls, module, bindings, encoded_calls, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L302) · C901 2
        - [`__init__(self, module, bindings, encoded_calls, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L308) · C901 16
        - [`site(self, function, role, call, kind, **facts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L371) · C901 3
        - [`finish(self, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L385) · C901 17
    - [`CensusPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L464) · Bind finite fixed-slot observations to existing, uniform schedule events.
        - [`__init__(self, module, bindings, encoded_calls, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L474) · C901 11
        - [`_prove_invocations(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L518) · C901 11
        - [`_expression(self, function, base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L547) · C901 2
        - [`finish(self, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L553) · C901 17
        - [`_validate_census_occurrences(self, schedules, rows, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L662) · C901 8

    **Functions and methods**

    - [`digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L18) · C901 1
    - [`_verify_trace_owner_mapping(ast, projected, event, raw, descriptor, _mesh_context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L268) · C901 9
    - [`_annotate_function_trace_events(definitions, walk)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/trace_config.py#L456) · C901 3

    **Internal imports**

    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.execution.execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/execution/execution.py#L1)

??? note "src/flagmega/codegen/triton/programs/verify_projections.py"

    [`src/flagmega/codegen/triton/programs/verify_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L1)

    Fuse projection column copies and eight-row activation preparation.

    **Classes**

    - [`_PrepareFusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L118)
        - [`__init__(self, nodes, users, functions, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L119) · C901 3
        - [`pack_source(self, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L133) · C901 10
        - [`pack_formal(self, source, fn)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L173) · C901 5
        - [`rewrite_functions(self, functions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L191) · C901 6

    **Functions and methods**

    - [`_semantic(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L20) · C901 1
    - [`_parameters(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L28) · C901 1
    - [`_configure(node, **updates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L32) · C901 2
    - [`_rows(value_type, *, verify=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L40) · C901 3
    - [`_is_q6_verify(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L55) · C901 1
    - [`_q8_producer(source, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L60) · C901 6
    - [`_pack_producer(producer, source, nodes, users, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L83) · C901 6
    - [`_fuse_prepares(nodes, users, functions, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L211) · C901 7
    - [`_column_slices(node, users, total_width, *, verify)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L238) · C901 11
    - [`_split_projections(nodes, users, replacements, *, verify=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L277) · C901 7
    - [`_hc8_packed_output(producer, source, nodes, users, replacements, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L306) · C901 7
    - [`_use_hc8_inverse_rms(producer, source, projection, nodes, users, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L336) · C901 7 · Keep the dense normalized rows in registers once the projection reads packed codes.
    - [`_fuse_hc8_prepares(nodes, users, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L391) · C901 15
    - [`_schedule_verify_routing(nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L447) · C901 12 · Place the pure router and top-k ahead of the shared expert.
    - [`fuse_projections(nodes, functions, entry, *, verify, hc8_tensor_cores=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L492) · C901 12
    - [`fuse_verify_projections(nodes, functions, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/verify_projections.py#L527) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.programs.q8_epilogue`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/q8_epilogue.py#L1)
    - [`flagmega.dialects.quantized.q6_k_q8_1.ops.prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/q6_k_q8_1/ops/prepare.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/codegen/triton/registry.py"

    [`src/flagmega/codegen/triton/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L1)

    Explicit entry-package renderer registry.

    **Classes**

    - [`PreparedSourceRenderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L20) · Keep namespace preparation attached to its source renderer.
        - Fields `render: SourceRenderer`, `prepare: DescriptorPreparer`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L26) · C901 2
        - [`__call__(self, descriptor: dict[str, object], renderer_version: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L30) · C901 1
    - [`PackageRendererSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L35)
        - Fields `name: str`, `kind: str`, `matches: PackageMatcher`, `describe: DescriptorBuilder`, `render: SourceRenderer`, `prepare: DescriptorPreparer | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L43) · C901 5
    - [`PackageRendererRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L54)
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L55) · C901 1
        - [`register(self, spec: PackageRendererSpec) -> PackageRendererSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L58) · C901 3
        - [`resolve(self, module: IRModule) -> PackageRendererSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L66) · C901 3
        - [`specs(self) -> tuple[PackageRendererSpec, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L82) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderer.py"

    [`src/flagmega/codegen/triton/renderer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L1)

    Reader-only renderer for selected and bufferized Triton IR.

    **Functions and methods**

    - [`render_triton_package(module: IRModule, output_dir: str | Path, *, dumper: Dumper | None=None, triton_trace=None, readonly_layout_policy=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderer.py#L53) · C901 11

    **Internal imports**

    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.codegen.package_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)
    - [`flagmega.codegen.triton.kernel_call_renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernel_call_renderers.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.nvidia.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.programs.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/program_sources.py#L1)
    - [`flagmega.codegen.triton.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/registry.py#L1)
    - [`flagmega.codegen.triton.tir_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/__init__.py"

    [`src/flagmega/codegen/triton/renderers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/__init__.py#L1)

    Domain renderers for bufferized Triton calls.

??? note "src/flagmega/codegen/triton/renderers/attention/__init__.py"

    [`src/flagmega/codegen/triton/renderers/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.attention.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/attention.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.mla`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/mla.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/attention.py"

    [`src/flagmega/codegen/triton/renderers/attention/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/attention.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.attention.cache_update`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.dsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/indexer.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.paged_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_combine.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.paged_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_decode.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.paged_partial`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.qkv_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/cache_update.py"

    [`src/flagmega/codegen/triton/renderers/attention/cache_update.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L1)

    Cache update.

    **Functions and methods**

    - [`_cache_update_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L25) · C901 9

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/dsa.py"

    [`src/flagmega/codegen/triton/renderers/attention/dsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L1)

    Dsa.

    **Functions and methods**

    - [`_head_window_pointer(binding, window)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L37) · C901 3
    - [`_row_pointer(raw, head_sharded, kv_quant, schedule, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L49) · C901 4
    - [`_corex_decode_launch(raw, query, topk, result, state, schedule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L63) · C901 3
    - [`_dsa_head_sharded_fields(raw, query, result, state, cache_shape, query_type, result_type, attrs, head_sharded)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L81) · C901 8
    - [`_dsa_paged_attention_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L109) · C901 9
    - [`_gqa_split_kv_fields(raw, query, topk, state, result, attrs, query_type, query_dim, head_sharded) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L228) · C901 5
    - [`_sm120_paged_flash_call(raw, query, topk, state, layer_id, result, attrs, kv_quant, block_size, scales_offset)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L319) · C901 14
    - [`_verify_dsa_bf16_mma_buffers(attrs, query, state, result, query_shape, cache_shape, query_dim, topk, head_sharded)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L406) · C901 7
    - [`_corex_decode_phased_call(raw, query, topk, state, layer_id, result, attrs, schedule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L436) · C901 15
    - [`expand_corex_dsa_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L614) · C901 7

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.dsa_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/dsa_paged_attention.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/indexer.py"

    [`src/flagmega/codegen/triton/renderers/attention/indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/indexer.py#L1)

    Indexer.

    **Functions and methods**

    - [`_dsa_indexer_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/indexer.py#L30) · C901 3
    - [`_qsa_indexer_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/indexer.py#L101) · C901 12

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/layout.py"

    [`src/flagmega/codegen/triton/renderers/attention/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L1)

    Layout.

    **Functions and methods**

    - [`_attention_layout(attrs, name: str) -> tuple[str, str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L31) · C901 3
    - [`_normalized_axis(attrs, name: str, rank: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L43) · C901 3
    - [`_qkv_norm_rope_context(source, stats, scale, bias, cosine, sine, result, *, input_layout, output_layout, axis, epsilon, use_mean, prefix, tile, round_before_scale=False, rotary_dim=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L55) · C901 6
    - [`_attention_scalar_domain(abi, layout, flat_coordinate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L216) · C901 1
    - [`_attention_scalar_shape(abi, layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L223) · C901 3
    - [`_attention_scalar_coordinates(abi, layout, scalar_coordinates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L237) · C901 1
    - [`_attention_scalar_coordinates_from_kinds(abi, layout, local_by_kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L245) · C901 6
    - [`_owner_local_attention_offset(abi, layout, global_by_kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L287) · C901 2
    - [`_aligned_parameter_offset(abi, source_domain, source_layout, *, start_axis, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L298) · C901 8
    - [`_attention_result_access(abi, layout, source_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L342) · C901 5
    - [`_paged_cache_scalar_offset(abi, source_domain, *, cache_index, layer, physical_block, block_offset)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L382) · C901 1
    - [`_owner_slices(abi, capacity, requested)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L407) · C901 3 · Use replica CTAs for disjoint slices of a shared destination.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/mla.py"

    [`src/flagmega/codegen/triton/renderers/attention/mla.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/mla.py#L1)

    Address a head's K/V projection rows directly through the verified ABI.

    **Functions and methods**

    - [`mla_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/mla.py#L17) · C901 12

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.nn.attention.mla_head_distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/mla_head_distribution.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py"

    [`src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L1)

    Execution and binding contract for two-shard SM120 decode attention.

    **Functions and methods**

    - [`_require(condition, detail)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L16) · C901 2
    - [`_binding(call, side, formal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L21) · C901 1
    - [`_workspace_view(binding, dtype, lanes, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L27) · C901 1
    - [`_expression(text, *, predicate=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L42) · C901 4 · Evaluate the renderer's integer address and predicate expressions.
    - [`_address(text, binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L60) · C901 1
    - [`verify_attention_head_mesh(request, descriptor, calls, events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_attention_mesh.py#L69) · C901 8 · Prove the 32 partial and two combine writers over the bound views.

    **Internal imports**

    - [`flagmega.abi.package.safe_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)
    - [`flagmega.abi.programs.attention_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/attention_mesh.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/paged_combine.py"

    [`src/flagmega/codegen/triton/renderers/attention/paged_combine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_combine.py#L1)

    Paged combine.

    **Functions and methods**

    - [`_paged_attention_combine_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_combine.py#L37) · C901 8
    - [`_paged_attention_gated_combine_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_combine.py#L146) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.paged_partial`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/paged_decode.py"

    [`src/flagmega/codegen/triton/renderers/attention/paged_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_decode.py#L1)

    Paged decode.

    **Functions and methods**

    - [`_gqa_decode_attn_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_decode.py#L23) · C901 6
    - [`_ordinary_paged_attention_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_decode.py#L75) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.gqa_decode_attn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/gqa_decode_attn.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/paged_partial.py"

    [`src/flagmega/codegen/triton/renderers/attention/paged_partial.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L1)

    Paged partial.

    **Functions and methods**

    - [`_compact_context_shards(split_count: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L30) · C901 2
    - [`_paged_attention_partial_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L36) · C901 10
    - [`_verify_paged_attention_mma_head_rows(q_head_group_size: int, local_query_heads: int, head_axis: int, query_head_dim: int, partial_state: Mapping[str, Mapping[str, object]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/paged_partial.py#L290) · C901 6 · Prove the MMA tile's owned head rows stay inside the owner's own span.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/phased_qsa.py"

    [`src/flagmega/codegen/triton/renderers/attention/phased_qsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/phased_qsa.py#L1)

    Phase expansions for SM120 pooled QSA indexing and sparse union flash attention.

    **Functions and methods**

    - [`expand_sm120_paged_flash(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/phased_qsa.py#L16) · C901 11
    - [`expand_pooled_qsa_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/phased_qsa.py#L88) · C901 10

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/platforms/__init__.py"

    [`src/flagmega/codegen/triton/renderers/attention/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/__init__.py"

    [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py"

    [`src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)

    Native SM90 PDL front-end selection and physical buffer bindings.

    **Functions and methods**

    - [`_shape(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L29) · C901 1
    - [`_cache_view(raw, views)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L33) · C901 2
    - [`rms_qkv_proj_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L45) · C901 7
    - [`rope_kv_cache_gqa_decode_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L89) · C901 9
    - [`_pdl_projection_options(parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L150) · C901 6
    - [`_pdl_attention_tiles(parameters, block_size, small_cache, width, requested, q_heads_per_cta)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/platforms/nvidia/sm90/pdl_frontend.py#L169) · C901 13

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.attention.platforms.nvidia.sm90.pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/platforms/nvidia/sm90/pdl_frontend.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/qkv_cache.py"

    [`src/flagmega/codegen/triton/renderers/attention/qkv_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L1)

    Qkv cache.

    **Functions and methods**

    - [`_gather_reduce_qkv_statistics_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L56) · C901 4
    - [`_qkv_rope_with_cache_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L79) · C901 1 · Encode fused Q/K normalization, RoPE, and paged-cache writes.
    - [`_encode_qkv_rope_with_cache(raw, q, k, v, *, partial_sources=None, inline_stats=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L94) · C901 11 · Build the apply-only context for materialized QKV and statistics.
    - [`packed_qkv_cache_front_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_cache.py#L285) · C901 11

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.attention.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/layout.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.qkv_statistics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py"

    [`src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L1)

    Physical compact-owner reads for a proven post-distribution QKV region.

    **Functions and methods**

    - [`_dense_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L14) · C901 1
    - [`_logical_view_abi(source, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L18) · C901 3
    - [`partial_qkv_access(source, domain, layout, member, *, materialized_dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/qkv_statistics.py#L47) · C901 5

    **Internal imports**

    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/ragged.py"

    [`src/flagmega/codegen/triton/renderers/attention/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L1)

    Bind one-owner ragged kernels to bufferized scalar storage.

    **Functions and methods**

    - [`_input(raw, name, index=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L16) · C901 1
    - [`_output(raw, name='result')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L20) · C901 1
    - [`_shape(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L24) · C901 1
    - [`_dtype(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L28) · C901 1
    - [`_axis(buffer, axis=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L32) · C901 1
    - [`_attention_offset(raw, buffer, token, head, dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L36) · C901 2
    - [`rotary_positions_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L46) · C901 1
    - [`_paged_bindings(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L65) · C901 1
    - [`ragged_kv_update_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L78) · C901 1
    - [`ragged_paged_attention_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/ragged.py#L93) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)

??? note "src/flagmega/codegen/triton/renderers/attention/rope.py"

    [`src/flagmega/codegen/triton/renderers/attention/rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L1)

    Rope.

    **Functions and methods**

    - [`_rotary_embedding_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L38) · C901 3
    - [`_rope_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L108) · C901 10
    - [`_rms_norm_rope_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/rope.py#L213) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.attention.dsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/common.py"

    [`src/flagmega/codegen/triton/renderers/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)

    Common call rendering for bufferized Triton.

    **Functions and methods**

    - [`_bind_explicit_task_recipe(call, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L47) · C901 3 · Carry the selected independent work domain into the callee launch ABI.
    - [`_kernel_output_type(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L65) · C901 3 · Recover the semantic result from the compiler-owned physical formals.
    - [`_bind_host_tensor_descriptor_parameters(call: dict[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L85) · C901 12 · Add descriptor formals to one reusable kernel wrapper ABI.
    - [`_static_pipe_commits(call) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L156) · C901 6 · Return commits per invocation when the stage's tile grid is static.
    - [`_bind_transfer_pipeline_parameters(call: dict[str, object], raw: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L194) · C901 17 · Describe role-local formals from the typed transfer contract.
    - [`_pipeline_workspace_lookup(workspaces)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L313) · C901 5
    - [`_bind_pipeline_auxiliary(pipeline, encoded_channels, encoded_consumer_workspaces, workspace, consumer_parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L329) · C901 7
    - [`_require_pipeline_identifier(value: str, owner: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L377) · C901 2
    - [`_parameter(raw, group: str, formal: str) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L386) · C901 3
    - [`_buffer(raw, group: str, formal: str, index: int=0) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L402) · C901 5
    - [`_buffer_from_formals(raw, group: str, formals: tuple[str, ...], index: int=0) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L425) · C901 3 · Resolve the one family ABI formal present at a call site.
    - [`_buffers(raw, group: str, formal: str) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L457) · C901 3
    - [`_flattened_buffers(raw, group: str) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L473) · C901 7
    - [`_pointer(binding: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L501) · C901 1
    - [`_logical_dimensions(abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L508) · C901 2
    - [`bind_active_shape(abi, names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L515) · C901 3 · Project typed active extents into the device wrapper's scalar namespace.
    - [`_active_prefix_size(abi, end, *, scale=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L528) · C901 2 · Loop over the active prefix while retaining compile-time inner strides.
    - [`_static_shape(abi: Mapping[str, object], key: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L539) · C901 2
    - [`_next_power_of_two(value: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L547) · C901 1
    - [`_unflattened_coordinates(shape: tuple[int, ...], flat: str) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L551) · C901 3
    - [`_flatten_leading_logical_row(global_shape: tuple[int, ...], logical_coordinates: tuple[str, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L562) · C901 3 · Flatten the leading (non-last) logical coordinates into a single global
    - [`_contiguous_vector_strides(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L578) · C901 2
    - [`_semantic_weight_block_shape(raw: Mapping[str, object], *, scales: tuple[Mapping[str, object], ...], global_n: int, global_k: int, owner: str) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L587) · C901 6 · Read block-scale geometry from the semantic weight-format contract.
    - [`_scalar_logical_axis_extent(abi: Mapping[str, object], axis: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L621) · C901 2
    - [`_scalar_last_axis_domain(abi: Mapping[str, object], scalar_coordinate: str, *, owner: str, row_coordinate: str | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L630) · C901 4 · Describe one scalarized row of a possibly-vector physical tensor.
    - [`_bounded_vector_tile(value: object, capacity: int, *, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L717) · C901 5 · Fit a power-of-two Triton vector to a statically bounded local domain.
    - [`_scalar_expression(binding: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L740) · C901 3
    - [`_triton_dtype(dtype: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L751) · C901 2
    - [`_local_domain(abi: Mapping[str, object], flat_coordinate: str) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L772) · C901 1 · Build one dense owner-local iteration domain from a buffer ABI.
    - [`_scalar_local_domain(abi: Mapping[str, object], flat_coordinate: str, *, row_coordinate: str | None=None, reduction_axis: int | None=None, bounded: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L800) · C901 3 · Build an owner-local domain whose induction variable counts scalars.
    - [`_same_local_mapping(lhs: Mapping[str, object], rhs: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L880) · C901 1
    - [`_same_suffix_local_mapping(operand: Mapping[str, object], result: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L891) · C901 2 · Return whether a broadcast suffix operand shares the result mapping.
    - [`_same_axis_mapping(lhs: Mapping[str, object], rhs: Mapping[str, object], lhs_axes, rhs_axes) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L912) · C901 1
    - [`_contiguous_local_offset_in_domain(operand_abi: Mapping[str, object], domain: Mapping[str, object], *, lane_coordinate: str | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L931) · C901 5 · Address a compact operand using another layout's logical coordinates.
    - [`_access_in_result_domain(operand_abi: Mapping[str, object], result_abi: Mapping[str, object], domain: Mapping[str, object], *, lane_coordinate: str | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L984) · C901 4 · Address an elementwise operand from the result's local coordinates.
    - [`supports_vectorized_q8(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1027) · C901 1 · The native vectorized Q8_0 template is qualified on this architecture.
    - [`_mesh_coordinates(rank: int) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1032) · C901 3
    - [`_native_view_bounds(shape, abi, dim_bounds, *, label, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1040) · C901 5
    - [`_native_view_linear_offset(abi, *, label, name, alignment, has_view)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1072) · C901 4
    - [`_native_view_layer_slice(abi, binding, *, label, name, alignment, layer_slices, nbytes, size_symbol)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1095) · C901 3
    - [`_native_views_overlap(lhs, rhs, dim_bounds)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1121) · C901 5
    - [`_checked_native_views(raw, specs, *, writable, label, alignment, layer_slices=(), exact_aliases=(), state_aliases=True, state_alias_input='state')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1142) · C901 10 · Prove the complete, single-owner physical views used by the native grids.
    - [`_norm_apply_stats_offsets(stats_abi, result_abi, axis, local_coordinates, logical_coordinates, use_mean) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1211) · C901 4
    - [`_ascend_encoder_arguments(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1263) · C901 3
    - [`_bind_rendered_operands(call, raw, family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1279) · C901 4
    - [`_checked_encoder(family, encoder, schema, validate_raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1301) · C901 5
    - [`_tensor_type(abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1321) · C901 3
    - [`dense_token_abi(abi, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1331) · C901 2 · Bind a bounded leading token axis and tightly packed scalar features.
    - [`dense_row_abi(abi, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1345) · C901 2
    - [`verify_q8_planes(binding, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1354) · C901 2 · Interleaved int32 words followed by interleaved FP16 scales.
    - [`verify_split_outputs(raw, width, *, row_axis=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1372) · C901 3 · Bind direct writes to dense scalar or vector column slices.
    - [`register_family_encoder(family, encoder, *, schema, validate_raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1395) · C901 4 · Register a local typed operand encoder before package description.

    **Internal imports**

    - [`flagmega.abi.package.call_encoding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L1)
    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.codegen.triton.descriptors.descriptor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/distributed/__init__.py"

    [`src/flagmega/codegen/triton/renderers/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)

??? note "src/flagmega/codegen/triton/renderers/distributed/boxing.py"

    [`src/flagmega/codegen/triton/renderers/distributed/boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)

    Distributed call rendering for bufferized Triton.

    **Functions and methods**

    - [`_boxing_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L41) · C901 7
    - [`_boxing_leaf(source, result, transition: str, raw, *, target_type=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L81) · C901 12
    - [`_boxing_iteration_domain(crossing, result_space, result_abi, source_space, transition, source_abi, target_type, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L225) · C901 8
    - [`_boxing_is_local_narrowing(source_abi, result_abi, *, target_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L284) · C901 4 · Prove containment before inverting a compact source's owner map.
    - [`_boxing_leaf_crossing_chip_axes(source_abi, result_abi, *, target_type=None) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L300) · C901 2 · Chip axes whose peer instances one leaf must read, from its ABIs.
    - [`_placement_abi(abi: Mapping[str, object]) -> tuple[tuple[int, ...], str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L323) · C901 3
    - [`_group_member_coordinates(hierarchy: tuple[int, ...], axes: tuple[int, ...], member: str) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L337) · C901 3 · Decompose a dense group ordinal into per-axis placement coordinates.
    - [`_replicated_owner_coordinates(hierarchy: tuple[int, ...], levels: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L355) · C901 1 · Owner coordinates for axes that do not distinguish source components.
    - [`_source_owner_coordinates(abi, logical_coordinates, *, group_coordinates: Mapping[int, str] | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L373) · C901 8 · Invert a value's owner map into local and owner-coordinate expressions.
    - [`_device_rank_expression(hierarchy: tuple[int, ...], levels: str, owner_coordinates) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L419) · C901 2 · Linearize chip coordinates into one owner's FlagCX device rank.
    - [`_cross_chip_remote_source(source_abi: Mapping[str, object], crossing: tuple[int, ...], *, peer_expression: str, peer_count: int, window_byte_offset: str='boxing_source_byte_offset') -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L445) · C901 3 · Describe the peer-instance read one crossing leaf has to perform.
    - [`_split_hierarchy_axes(distributed: Mapping[str, object]) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L479) · C901 1 · Placement axes whose owners hold different elements of a value.
    - [`_split_stage_map(distributed: Mapping[str, object]) -> dict[int, tuple[int, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L491) · C901 6 · Map each split placement axis to its tensor axis and distribution.
    - [`_relayouts_destination_owners(source_abi: Mapping[str, object], result_abi: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L514) · C901 4 · Whether the destination's split owner map differs from the source's.
    - [`_partial_group_axis_split(hierarchy: tuple[int, ...], levels: str, axes: tuple[int, ...]) -> tuple[tuple[int, ...], tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L556) · C901 1 · Separate a reduction group into peer-chip axes and same-chip axes.
    - [`_element_selected_chip_axes(source_abi: Mapping[str, object], crossing: tuple[int, ...], *, axes: tuple[int, ...]) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L569) · C901 2 · Crossing chip axes the reduction group does not contain.
    - [`_element_selected_partial_source(source_abi: Mapping[str, object], crossing: tuple[int, ...], *, axes: tuple[int, ...], routed: bool, logical_coordinates, peer_variable: str=_REMOTE_PEER_VARIABLE, window_byte_offset: str='boxing_source_byte_offset') -> tuple[dict[str, object], tuple[int, ...], None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L593) · C901 3 · Remote descriptor of a partial leaf whose peers hold distinct elements.
    - [`_cross_chip_partial_source(source_abi: Mapping[str, object], crossing: tuple[int, ...], *, axes: tuple[int, ...], routed: bool, logical_coordinates, member_variable: str, peer_variable: str=_REMOTE_PEER_VARIABLE, window_byte_offset: str='boxing_source_byte_offset') -> tuple[dict[str, object], tuple[int, ...], tuple[str, str] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L652) · C901 8 · Remote descriptor, same-chip group axes, and (base, member) owner offsets.
    - [`_cross_chip_boxing_source(source_abi: Mapping[str, object], crossing: tuple[int, ...], *, mode: str, logical_coordinates, lane_coordinate: str | None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L763) · C901 6 · Remote-read descriptor and source offset for a non-reduction leaf.
    - [`_partial_boxing_leaf(source, result, transition: str, raw, *, lane_count: int) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L830) · C901 17
    - [`_has_partial(abi: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1059) · C901 1
    - [`_chip_local_owner_group(abi: Mapping[str, object], owner_count: int) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1064) · C901 4 · Dense CTA ordinal in one device's allocation, not the logical mesh.
    - [`_invert_split_policy(coordinate: str, parent_extent: str, policy, hierarchy: tuple[int, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1085) · C901 1
    - [`_invert_split_axis(coordinate, parent_extent, policy, hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1094) · C901 16 · Invert staged splits into a local coordinate and mesh coordinates.
    - [`_compact_source_coordinates(abi, logical_coordinates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1167) · C901 1
    - [`_physical_component_owner(abi, coordinates, hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1174) · C901 2 · Project logical owners onto the components actually in this pool image.
    - [`_serialized_fixed_dimension(value) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1184) · C901 4
    - [`_single_partial_hierarchy_axis(abi: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1198) · C901 4
    - [`_mesh_rank(abi: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1213) · C901 4
    - [`_mesh_coordinate(axis: int, rank: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1226) · C901 2
    - [`_exclusive_participation_active(raw: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1233) · C901 18 · Return the owners required by a call's physical memory accesses.
    - [`_partial_group_owner_expression(abi: Mapping[str, object], member: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1303) · C901 6
    - [`_partial_group_owner_expression_for_axes(abi: Mapping[str, object], axes: tuple[int, ...], member: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1326) · C901 6
    - [`_group_owner_expression_for_axes(abi: Mapping[str, object], axes: tuple[int, ...], member: str, *, preserved_coordinates: tuple[str, ...] | None=None, allow_empty: bool=False) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1361) · C901 12 · Map a dense group member to a placement owner, preserving other axes.
    - [`_mesh_group_member_expression_for_axes(abi: Mapping[str, object], axes: tuple[int, ...]) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1428) · C901 5 · Return this CTA's dense ordinal within selected placement axes.
    - [`_linear_owner_expression(coordinates: list[str], hierarchy: tuple[int, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1458) · C901 4
    - [`_tensor_output_writer_active(abi: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1471) · C901 2 · Publish a pure tensor output once per physical allocation/shard.
    - [`_canonical_writer_active(abi: Mapping[str, object], *, iteration_abi=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1485) · C901 3
    - [`_reduced_destination_writer_active(source_abi: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1496) · C901 2 · Elect writers for a destination this leaf has already reduced.
    - [`_chip_local_unique_writer_active(abi: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1531) · C901 2 · Elect writers per allocation, preserving distinct logical shards.
    - [`_distributed_unique_writer_active(abi: Mapping[str, object], *, writer_ordinal: int=0, allow_redundant_axes: tuple[int, ...]=()) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1553) · C901 17 · Elect one writer among the axes that hold redundant copies of a value.
    - [`_distributed_split_ordinal(hierarchy: tuple[int, ...], split_axes: Sequence[int]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1648) · C901 2 · Render the row-major ordinal of a value's own split coordinates.
    - [`_distributed_unique_writer_index(abi: Mapping[str, object], *, allow_redundant_axes: tuple[int, ...]=()) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1665) · C901 15 · Return the compact ordinal and count of unique distributed writers.
    - [`_owner_local_operand_offset(abi, coordinates, lane=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1730) · C901 3 · Address a proven owner-local global coordinate in either storage ABI.

    **Internal imports**

    - [`flagmega.codegen.triton.kernels.distributed.distributed_boxing.reduction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/kernels/distributed/distributed_boxing/reduction.py#L1)
    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)

??? note "src/flagmega/codegen/triton/renderers/elementwise/__init__.py"

    [`src/flagmega/codegen/triton/renderers/elementwise/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.elementwise.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.reduce_sum`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.softmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/softmax.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.top_k`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/top_k.py#L1)

??? note "src/flagmega/codegen/triton/renderers/elementwise/elementwise.py"

    [`src/flagmega/codegen/triton/renderers/elementwise/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L1)

    Elementwise call rendering for bufferized Triton.

    **Functions and methods**

    - [`_elementwise_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L34) · C901 4
    - [`_validate_corex_elementwise_tiles(raw, variant, lhs, rhs, result_abi, schedule, tile, fixed_tile, recipe)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L144) · C901 2
    - [`_elementwise_domain(abi: Mapping[str, object], schedule: object, flat_coordinate: str) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L171) · C901 13
    - [`_elementwise_operand_access(operand_abi: Mapping[str, object], result_abi: Mapping[str, object], domain: Mapping[str, object], raw: Mapping[str, object], *, operand: str='value') -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L247) · C901 5 · Map one scalar element of the result domain to an operand layout.
    - [`_result_lane_operand_access(operand_abi, result_abi, domain, packing, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L293) · C901 6 · Invert the arithmetic result's lane expansion for this input read.
    - [`_packed_operand_access(operand_abi, result_abi, domain, packing)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L339) · C901 6 · Read a packed arithmetic operand directly from its declared storage.
    - [`_vectorized_cast_operand_access(operand_abi: Mapping[str, object], result_abi: Mapping[str, object], domain: Mapping[str, object], axes: tuple[int, ...]) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L382) · C901 5 · Repack a scalar coordinate between two VectorType element layouts.
    - [`_repack_vector_coordinates(base_coordinates: tuple[str, ...], axes: tuple[int, ...], input_lanes: tuple[int, ...], output_lanes: tuple[int, ...], output_components: tuple[str, ...]) -> tuple[tuple[str, ...], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L448) · C901 4
    - [`_lane_components(flat: str, lanes: tuple[int, ...]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L476) · C901 2
    - [`_flatten_lane_components(components: list[str], lanes: tuple[int, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L488) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.codegen.triton.families.fixed_tensor_tiles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.dialects.ftt.ops.vectorized_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/vectorized_cast.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.math.vectorized_binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_binary.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)

??? note "src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py"

    [`src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L1)

    FP32 sum over local axes, retaining distributed partial components.

    **Functions and methods**

    - [`corex_hc_recipe(source, result, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L23) · C901 9
    - [`reduce_sum_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/reduce_sum.py#L76) · C901 11

    **Internal imports**

    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.reduction_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.math.reduce_sum`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/reduce_sum.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/elementwise/softmax.py"

    [`src/flagmega/codegen/triton/renderers/elementwise/softmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/softmax.py#L1)

    Stable FP32 softmax over a materialized local axis.

    **Functions and methods**

    - [`softmax_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/softmax.py#L14) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.reduction_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.elementwise.softmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/elementwise/softmax.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)

??? note "src/flagmega/codegen/triton/renderers/elementwise/top_k.py"

    [`src/flagmega/codegen/triton/renderers/elementwise/top_k.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/top_k.py#L1)

    Streaming stable TopK without integer-to-float casts or sentinel deletion.

    **Functions and methods**

    - [`top_k_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/top_k.py#L14) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.reduction_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.top_k`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/top_k.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)

??? note "src/flagmega/codegen/triton/renderers/embedding/__init__.py"

    [`src/flagmega/codegen/triton/renderers/embedding/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.embedding.embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/embedding.py#L1)

??? note "src/flagmega/codegen/triton/renderers/embedding/embedding.py"

    [`src/flagmega/codegen/triton/renderers/embedding/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/embedding.py#L1)

    **Functions and methods**

    - [`_embedding_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/embedding/embedding.py#L29) · C901 17

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/__init__.py"

    [`src/flagmega/codegen/triton/renderers/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.matmul.interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.split_k_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/dense.py"

    [`src/flagmega/codegen/triton/renderers/matmul/dense.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L1)

    Dense.

    **Functions and methods**

    - [`_corex_prefill_gemv_bm(k, n, rows, tile_n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L72) · C901 3
    - [`corex_router_recipe(source, weight, result, attrs, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L88) · C901 4 · Compute the independent GEMV tasks for a complete router.
    - [`corex_packed_projection_tiles(source, weight, result, tile_n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L111) · C901 5 · Compute the launch domain of a complete packed projection.
    - [`_dense_matmul_core(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L150) · C901 17
    - [`_configure_corex_router_launch(raw, call, source, weight, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L353) · C901 5
    - [`_configure_corex_packed_launch(raw, call, source, weight, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L385) · C901 7
    - [`_configure_dense_variant(raw, variant, result, descriptor_requests, weight_abi, block_k, tile_n, global_k, local_m, source_abi, result_abi, source_domain, row_coordinate, descriptor_geometry, packed_layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L467) · C901 13
    - [`_configure_dense_shared_pipeline(raw, variant, result, source_abi, weight_abi, block_k, tile_n, packed_layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L580) · C901 13
    - [`_dense_weight_descriptors(raw, variant, weight, weight_abi, weight_pointer, block_k, tile_n, global_k, global_n, packed_layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L697) · C901 15
    - [`_validate_dense_weight_layout(raw, packed_layout, weight_abi, global_k, global_n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L806) · C901 9
    - [`_configure_projection_argmax(raw, call, source_abi, logits_abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L846) · C901 8

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.dense_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.weight_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py"

    [`src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py#L1)

    Bounded private-Shared geometry for ordered packed BF16 MMA.

    **Functions and methods**

    - [`mma_prefetch_context(parameters, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense_matmul.py#L10) · C901 7 · Retain the logical address expressions with distinct bulk tensor names.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/gemv.py"

    [`src/flagmega/codegen/triton/renderers/matmul/gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L1)

    Gemv.

    **Functions and methods**

    - [`_gcu_dsm_tile_upper(value, *, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L58) · C901 4
    - [`_gcu_dsm_positive_int(value, *, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L70) · C901 4
    - [`_gcu_dsm_ladder(atom: int, upper: int, cap: int, *, floor: int) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L82) · C901 5
    - [`_select_gcu_dsm_tiles(local_m: int, local_n: int, local_k: int, *, parameters, scalar_dtype: str, scalar_itemsize: int | None) -> tuple[int, int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L97) · C901 9 · Choose GCU400 bf16/f16 GEMM tiles from 9.13 atoms under a DSM budget.
    - [`_dense_matmul_mma_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L154) · C901 7 · Render a bf16 WMMA GEMM (M&gt;1) dense_matmul: M is a tile, not a row loop,
    - [`_split_n_gemv_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L254) · C901 4
    - [`_warp_gemv_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L322) · C901 4
    - [`_split_wmma_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L341) · C901 3 · Whole dense &#91;rows, columns&#93; operands; one ordinary CTA per 64 x 32 result tile.
    - [`_configure_dense_lhs_staging(raw, result) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L359) · C901 11 · Validate the shared consumer row independently of the dense epilogue.
    - [`_bf16_row_vector_width(row_extent: int, threads: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L432) · C901 2 · Choose a power-of-two contiguous width up to a 128-bit BF16 vector.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.row_transfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.weight_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/glu.py"

    [`src/flagmega/codegen/triton/renderers/matmul/glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L1)

    Glu.

    **Functions and methods**

    - [`_dense_matmul_glu_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L44) · C901 14
    - [`_glu_weight_descriptor_geometry(packed_layout, block_k, tile_n, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L239) · C901 3
    - [`_bind_glu_weight_descriptors(gate_weight, up_weight, raw, result, descriptor_kind, descriptor_shape, descriptor_strides, descriptor_requests, descriptor_block_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L259) · C901 10
    - [`_configure_glu_pipeline(raw, block_k, tile_n, result, descriptor_requests, descriptor_k_offset, descriptor_n_offset, descriptor_block_shape, descriptor_kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L371) · C901 6
    - [`_configure_glu_staged_workspaces(result, pipeline, descriptor_block_shape, lhs_stage_extent, workspaces, source_domain, consumer_warps, worker_width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L469) · C901 10
    - [`_explicit_rms_glu_stage(raw, source, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L562) · C901 8 · Serialize explicit normalization from actual planned buffer views.

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.nvidia.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/nvidia/readonly_layout.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.weight_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py"

    [`src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L1)

    Map original native rows directly into two independently allocated fields.

    **Functions and methods**

    - [`interleaved(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L18) · C901 1
    - [`interleaved_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L24) · C901 15
    - [`_interleaved_feature_layout(encoding, attrs, *, platform=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L149) · C901 5
    - [`_verify_interleaved_local_ownership(types, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/interleaved_projection.py#L168) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.streaming`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/matmul.py"

    [`src/flagmega/codegen/triton/renderers/matmul/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/matmul.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.matmul.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/gemv.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/glu.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/norm_stats.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.weight_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/norm_stats.py"

    [`src/flagmega/codegen/triton/renderers/matmul/norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/norm_stats.py#L1)

    Norm stats.

    **Functions and methods**

    - [`_dense_matmul_norm_stats_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/norm_stats.py#L31) · C901 14 · Encode the packed projection epilogue as an explicit two-result ABI.
    - [`_dense_matmul_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/norm_stats.py#L219) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.matmul.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/dense.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py"

    [`src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L1)

    Physical dense matrix proof for complete and chip-partitioned K domains.

    **Functions and methods**

    - [`partitioned_linear_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L13) · C901 13
    - [`_validate_partitioned_shared_tile(raw, x, w, physical_shapes, block_k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/partitioned_linear.py#L86) · C901 8

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.descriptor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L1)
    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/platforms/__init__.py"

    [`src/flagmega/codegen/triton/renderers/matmul/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/__init__.py"

    [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py"

    [`src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L1)

    Contiguous one-owner BF16 call ABI and two-phase vocabulary reduction.

    **Functions and methods**

    - [`_shape(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L19) · C901 2
    - [`sm90_pdl_gemv_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L29) · C901 18
    - [`expand_rms_lm_head_argmax_phases(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L117) · C901 7
    - [`render_kernel(variant, phase='body', *, round_activation=True, gate_clamp_max=None, up_clamp=None, warp_norm=False, persistent=False, release_early=False, cache_mode='evict_first', norm_mode='smem_4bar', release_mode='late', work_queue=False, sharded_sum_input=False, sharded_sum_output=False, clear_shards=True, split_mid_k=True, inline_merge=False, work_queue_reserve=1, single_round_norm=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/platforms/nvidia/sm90/pdl_gemv.py#L150) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/qkv.py"

    [`src/flagmega/codegen/triton/renderers/matmul/qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L1)

    Qkv.

    **Functions and methods**

    - [`_qkv_parallel_linear_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L25) · C901 16
    - [`_resolve_qkv_pipeline_tiles(raw, output_domains, source_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L293) · C901 5
    - [`_plan_qkv_weight_descriptor(lane_shape, outputs, source_domain, local_n, weight_shape, weight_strides, weight_abi, block_n, block_k, parameters, num_stages, direct_lhs, workspaces)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L358) · C901 7
    - [`_configure_qkv_staged_rms(raw, source_abi, result, variant, direct_lhs, source_domain, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/qkv.py#L448) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.row_transfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/row_transfer.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py"

    [`src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L1)

    Physical global-buffer and descriptor bindings for the normal GU island.

    **Functions and methods**

    - [`_canonical(raw, section, name, dtype, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L10) · C901 2
    - [`split_k_dense_glu_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L23) · C901 2
    - [`split_k_dense_glu_epilogue_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L40) · C901 1
    - [`split_k_dense_glu_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/split_k_dense_glu.py#L46) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/matmul/weight_access.py"

    [`src/flagmega/codegen/triton/renderers/matmul/weight_access.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L1)

    Weight access.

    **Functions and methods**

    - [`_dense_weight_access(binding: Mapping[str, object], *, packed_layout: str | None, transpose_b: bool, local_n: str, local_k: str, global_n: str, global_k: str) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L24) · C901 13 · Address a dense RHS in the coordinate space declared by its ABI.
    - [`_k_major_n8_k16_k_contiguity(weight_abi: Mapping[str, object], source_abi: Mapping[str, object], *, local_k_capacity: int, block_k: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L150) · C901 14 · Return 16 when every 16-aligned K run of a k_major_n8_k16 weight tile is
    - [`_verify_k_major_n8_k16_weight(abi: Mapping[str, object], global_n: int, global_k: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/matmul/weight_access.py#L213) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.safe_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/__init__.py"

    [`src/flagmega/codegen/triton/renderers/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/__init__.py#L1)

    Sparse experts call rendering for bufferized Triton.

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.moe.down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/down.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/gate_up.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routes.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routing.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py"

    [`src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py#L1)

    Ordered full-K projections with disjoint chip-shared output tasks.

    **Functions and methods**

    - [`complete_k_gate_up_context(raw, context, operands, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py#L18) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py"

    [`src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L1)

    Physical chip-peer access and scratch ABI for ordered FP8 gate/up blocks.

    **Functions and methods**

    - [`_linear(geometry, axes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L23) · C901 2
    - [`_peer_coordinates(geometry, *, route='0', row='0')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L30) · C901 3
    - [`_peer_pointer(binding, coordinates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L39) · C901 1
    - [`_shared(binding, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L43) · C901 1
    - [`_workspace(binding, shape, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L47) · C901 1
    - [`cooperative_gate_up_context(raw, context, operands, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L51) · C901 5
    - [`gate_up_peer_context(geometry, context, operands)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L85) · C901 2 · Address complete chip route/row domains using the physical owner maps.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py"

    [`src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L1)

    Typed owner domain for independent FP8 scale-block projections on a chip.

    **Classes**

    - [`CooperativeGateGeometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L20)
        - Fields `tokens: int`, `local_routes: int`, `local_rows: int`, `reduction: int`, `hierarchy: tuple[int, ...]`, `levels: str`, `route_axes: tuple[int, ...]`, `row_axes: tuple[int, ...]`
        - [`chip_routes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L31) · C901 1
        - [`chip_rows(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L35) · C901 1
        - [`row_tiles(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L39) · C901 1
        - [`k_blocks(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L43) · C901 1
        - [`partial_shape(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L47) · C901 1
        - [`scale_shape(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L51) · C901 1

    **Functions and methods**

    - [`cooperative_gate_geometry(types, result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_geometry.py#L55) · C901 17 · Return a complete fixed owner domain, or reject an unproved mapping.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/down.py"

    [`src/flagmega/codegen/triton/renderers/moe/down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/down.py#L1)

    Local down projections with explicit router-ordered accumulation.

    **Functions and methods**

    - [`sparse_experts_down_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/down.py#L15) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.sparse_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)
    - [`flagmega.dialects.ftt.ops.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.partitioned_sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/partitioned_sparse_experts_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_down.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py"

    [`src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L1)

    Physical binding for SM120 decode and batched router projections.

    **Functions and methods**

    - [`_bind_group(values, specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L10) · C901 5
    - [`_fp32_router_mma_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L37) · C901 4
    - [`fp32_router_logits_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/fp32_router_logits.py#L86) · C901 8

    **Internal imports**

    - [`flagmega.codegen.triton.candidates.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/moe/fp32_router_logits.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/fp32_router_logits.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/gate_up.py"

    [`src/flagmega/codegen/triton/renderers/moe/gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/gate_up.py#L1)

    Gate/up projection and SwiGLU over an owner's intermediate features.

    **Functions and methods**

    - [`sparse_experts_gate_up_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/gate_up.py#L12) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.complete_k_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/complete_k_gate_up.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.cooperative_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/cooperative_gate_up.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.sparse_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)
    - [`flagmega.dialects.ftt.ops.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/sparse_experts.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_gate_up.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/group_routes.py"

    [`src/flagmega/codegen/triton/renderers/moe/group_routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/group_routes.py#L1)

    Dense buffers of the route grouping kernel.

    **Functions and methods**

    - [`group_routes_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/group_routes.py#L10) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/mma.py"

    [`src/flagmega/codegen/triton/renderers/moe/mma.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/mma.py#L1)

    Shared candidate and resumed-TIR checks for block-scaled FP8 WGMMA.

    **Functions and methods**

    - [`supports_block_fp8_wgmma(op, types, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/mma.py#L8) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py"

    [`src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py#L1)

    Call rendering of nn.routed_experts: the whole routed MoE block as one kernel.

    **Functions and methods**

    - [`routed_experts_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/native_routed_experts.py#L12) · C901 5 · Pointers, row offsets and the static geometry of nn.routed_experts (dense local buffers only).

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/pipeline.py"

    [`src/flagmega/codegen/triton/renderers/moe/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/pipeline.py#L1)

    Owner-local tensor maps for indexed expert weight streams.

    **Functions and methods**

    - [`pipeline_context(raw, context, operands, fields)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/pipeline.py#L10) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/quantized_decode.py"

    [`src/flagmega/codegen/triton/renderers/moe/quantized_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L1)

    **Functions and methods**

    - [`_quantized_moe_decode_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L15) · C901 14
    - [`_quantized_moe_packed_decode_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L107) · C901 11 · QuantizedMoePackedSharedDecode: one &#91;experts, expert_bytes&#93; packed bank.
    - [`_moe_shared_expert_context(raw, attrs, hidden: int) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L180) · C901 9 · The shared expert rides the routed kernel's phases as one extra slot.
    - [`_moe_contiguous_strides(abi: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/quantized_decode.py#L234) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.moe.quantized_moe_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/quantized_moe_decode.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routed.py"

    [`src/flagmega/codegen/triton/renderers/moe/routed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L1)

    Candidate and physical call contracts for staged routed expert programs.

    **Functions and methods**

    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L44) · C901 7
    - [`_validate(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L71) · C901 6
    - [`_validate_group(bindings, specs, *, symbolic=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L106) · C901 6
    - [`_shape(arg)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L136) · C901 1
    - [`_encode(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L144) · C901 3
    - [`expert_cache_phases(program, launch, layout, full_k_down, overlap_gather=False, overlap_hits=False, dynamic_slots=None, ranked_victims=False, decode_tuning=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L166) · C901 14
    - [`register()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed.py#L227) · C901 2

    **Internal imports**

    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed_grouped`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py"

    [`src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py#L1)

    Bind contiguous one-owner buffers to the routed down kernel.

    **Functions and methods**

    - [`routed_bank_down_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_down.py#L13) · C901 4

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.routed_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py"

    [`src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L1)

    Check the direct-bank kernel's contiguous CHIP buffer contract.

    **Functions and methods**

    - [`routed_bank_schedule(raw, rows, width, routes, buffers, *, gate_up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L16) · C901 6
    - [`_q4_wmma_call(raw, names, *, gate_up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L56) · C901 5 · Prefill routes: dense one-owner rows, an &#91;experts, rows, bytes&#93; bank, one result row per route.
    - [`routed_bank_gate_up_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_bank_gate_up.py#L96) · C901 4

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.routed_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routed_grouped.py"

    [`src/flagmega/codegen/triton/renderers/moe/routed_grouped.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L1)

    Render the stream-ordered phases of the SM120 grouped NVFP4 program.

    **Functions and methods**

    - [`_tensor(binding, dtype, alignment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L35) · C901 2
    - [`_next_power_of_two(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L51) · C901 1
    - [`validate_grouped(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L55) · C901 2
    - [`encode_grouped(raw, schema)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L63) · C901 11
    - [`compact_grouped_phases(layer, layers, slot_bytes, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L149) · C901 2 · Plan, fork the DMA, run resident projections, then join for cold rows.
    - [`grouped_phases(tokens, top_k, experts, hidden, intermediate, layer, *, fixed_point=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L194) · C901 5 · Shared capacity grids and operand order for emitted and standalone launches.
    - [`expand_grouped(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routed_grouped.py#L254) · C901 16

    **Internal imports**

    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routes.py"

    [`src/flagmega/codegen/triton/renderers/moe/routes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routes.py#L1)

    Standalone owner-local dispatch and route reduction.

    **Functions and methods**

    - [`_corex_route_launch(raw, inputs, operands, output, result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routes.py#L22) · C901 5
    - [`sparse_experts_routes_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routes.py#L46) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.sparse_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/routing.py"

    [`src/flagmega/codegen/triton/renderers/moe/routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routing.py#L1)

    Single-tile staged routing over one complete local reduction axis.

    **Functions and methods**

    - [`routing_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routing.py#L18) · C901 8
    - [`_validate_corex_staged_routing_tiles(raw, source, bias, values, indices, result_type, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/routing.py#L126) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.reduction_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.router_staged_topk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/router_staged_topk.py#L1)
    - [`flagmega.ir.ops.nn.moe.staged_routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/staged_routing.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/moe/sparse_common.py"

    [`src/flagmega/codegen/triton/renderers/moe/sparse_common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L1)

    Named expert operands and scalar/vector local coordinate domains.

    **Functions and methods**

    - [`corex_expert_task_recipe(op, attrs, parameters, activation, ids, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L33) · C901 5 · Recognize the complete, unfused W4A16 route slot.
    - [`corex_route_task_recipe(op, attrs, source, routing, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L59) · C901 8 · Recognize full route transport and count output scalar lanes.
    - [`last_axis_offset(abi, prefix, scalar)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L89) · C901 1
    - [`_axis_capacity_is_active(value_type, axis, capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L96) · C901 2
    - [`_corex_expert_launch(raw, activation_type, routes, activation, output, operands, full_routes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L105) · C901 4
    - [`stage_context(raw, definition, weight_parameter, *, partitioned=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/sparse_common.py#L126) · C901 17

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.moe.mma`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/mma.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/norm/__init__.py"

    [`src/flagmega/codegen/triton/renderers/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.norm.l2_normalization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/l2_normalization.py#L1)
    - [`flagmega.codegen.triton.renderers.norm.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1)
    - [`flagmega.codegen.triton.renderers.norm.vectorized_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py#L1)

??? note "src/flagmega/codegen/triton/renderers/norm/l2_normalization.py"

    [`src/flagmega/codegen/triton/renderers/norm/l2_normalization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/l2_normalization.py#L1)

    **Functions and methods**

    - [`l2_normalization_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/l2_normalization.py#L13) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.reduction_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/reduction_domain.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.l2_normalization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/l2_normalization.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)

??? note "src/flagmega/codegen/triton/renderers/norm/norm.py"

    [`src/flagmega/codegen/triton/renderers/norm/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1)

    Norm call rendering for bufferized Triton.

    **Functions and methods**

    - [`_rms_norm_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L51) · C901 7
    - [`_add_norm_stats_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L168) · C901 18
    - [`_gather_reduce_add_norm_stats_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L388) · C901 11
    - [`_gather_reduce_add_norm_apply_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L622) · C901 15
    - [`_norm_apply_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L941) · C901 2
    - [`_gated_norm_apply_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L947) · C901 2 · Reuse the norm_apply access plan and add the gate in the result domain.
    - [`_norm_apply_context(raw, *, stats_formal: str, gate_formal: str | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L961) · C901 10
    - [`_validate_corex_norm_apply_tiles(raw, gate_formal, source, stats, scale, bias, result, source_offset, result_offset, tile) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1131) · C901 4
    - [`_gather_reduce_norm_apply_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1196) · C901 14
    - [`_norm_apply_parameter_offset(parameter_abi, result_abi, axis, local_coordinates, logical_coordinates, lane_coordinate, name) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1432) · C901 7
    - [`_canonical_norm_stats_execution_active(raw, call) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1498) · C901 9 · Elect computation only when the existing writer sees a complete replica.
    - [`_complete_norm_stats_placement(abi, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1538) · C901 13
    - [`_norm_stats_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1588) · C901 14
    - [`_validate_corex_norm_stats_tiles(raw, source_abi, result_abi, axis, reduction_algorithm, reduction_layout) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1727) · C901 4
    - [`_sm120_norm_q8_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1776) · C901 18

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.add_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/add_rms_norm_q8_prepare.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.dual_rms_norm_q8_prepare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/dual_rms_norm_q8_prepare.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py"

    [`src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py#L1)

    Register composition of a vectorized residual and an owner-local statistic.

    **Functions and methods**

    - [`vectorized_add_norm_stats_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/vectorized_add_norm_stats.py#L11) · C901 8

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.elementwise.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/elementwise/elementwise.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.partitioned_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.swiglu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py#L1)

    Chip-peer FP8 projection addresses and explicit ordered-merge workspaces.

    **Functions and methods**

    - [`cooperative_block_context(raw, context, operands, result, *, partial_name='projection_partials', owner='Cooperative FP8 projections')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py#L24) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1)

    Prove the fixed chip-local row domain of an ordered FP8 projection.

    **Classes**

    - [`CooperativeBlockGeometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L21)
        - Fields `local_rows: int`, `reduction: int`, `hierarchy: tuple[int, ...]`, `levels: str`, `row_axes: tuple[int, ...]`
        - [`chip_rows(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L29) · C901 1
        - [`k_blocks(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L33) · C901 1
        - [`row_tiles(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L37) · C901 1
        - [`partial_shape(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L41) · C901 1
        - [`scale_shape(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L45) · C901 1

    **Functions and methods**

    - [`cooperative_block_geometry(types, result_type, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L49) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)

    Quantized call rendering for bufferized Triton.

    **Functions and methods**

    - [`_require_native_activation(precision, value_abis, owner: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L70) · C901 3 · True for an activation quantization that native GGUF weights define (Hexagon); its activations are scalar.
    - [`_native_gguf_row_start(weight_abi: Mapping[str, object], local_n: str, owner: str, *, bounded_vars=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L80) · C901 3 · Element offset of K = 0 of a native GGUF weight row.
    - [`_require_complete_active_k_rows(weight_abi: Mapping[str, object], owner: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L103) · C901 5 · Reject a local native GGUF weight unless every executing owner holds whole K rows.
    - [`_q6_k_q8_1_prepare_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L128) · C901 4
    - [`_batched_q6_k_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L161) · C901 15
    - [`_hc8_mma_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L262) · C901 14
    - [`_block_fp8_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L346) · C901 15
    - [`_configure_weight_only_gemv(raw, context, encoding, int8_weight_only, weight, scale, value_abi, scale_abi, block_n, block_k, global_k_size, global_n_size, weight_n_size, local_m, output_domain, paired_swiglu, value_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L548) · C901 7
    - [`_configure_amd_q4_0x8_wmma(raw, context, weight, value_abi, result_abi, result, encoding, global_k_size, global_n_size, local_m, lanes, value_domain, output_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L604) · C901 2
    - [`_configure_native_block_fp8(raw, context, weight, value_abi, result_abi, value, scale, result, encoding, global_k_size, global_n_size, local_m, row_bytes, lanes, value_domain, output_domain, prequantized)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L628) · C901 18
    - [`_configure_ascend_block_fp8(raw, parameters, context, weight_abi, weight, value_abi, result_abi, result, value, value_domain, output_domain, global_n_size, global_k_size, local_m, encoding, row_bytes, result_local)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L779) · C901 13
    - [`_configure_planar_vocab(raw, parameters, context, global_n_size, result_abi, output_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L921) · C901 10
    - [`_validate_block_fp8_operands(raw, encoding, value_abi, scale_abi, weight, scale, value_shape, value_domain, result_abi, lanes, global_k_size, weight_n_size, output_dtype, prequantized, *, paired_swiglu, local_m, global_n_size, output_domain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L983) · C901 17
    - [`_iq4_dp4a_context(raw, context, value_abi, weight_abi, n, k, rows, *, gated=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1068) · C901 8
    - [`_gated_block_fp8_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1118) · C901 4
    - [`_iq4_row_task_context(raw, context, weight_abi, n, k, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1161) · C901 2
    - [`_iq4_schedule_context(parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1178) · C901 1
    - [`_iq4_projection_alignment(value_abi, weight_abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1188) · C901 2
    - [`_scaled_accumulation_mode(raw, activation_quantization, block_k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1200) · C901 3 · Validate a selected promotion schedule independently of FP8 storage.
    - [`_grid_addressable(abi: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1255) · C901 1 · Whether every block of the grid can address any element of the buffer.
    - [`_native_glu_global_rows(gate_abi, up_abi, result_abi, row: str, global_n_size: int) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1269) · C901 3 · Global-row addressing of a native GGUF MatMulGlu, when every block may use it.
    - [`_scoped_local_names(raw, names: Sequence[str]) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1289) · C901 3 · Map each kernel-local name to one that no bound argument of ``raw`` uses.
    - [`_matmul_glu_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1309) · C901 16
    - [`expand_sm120_prefill_projection(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1463) · C901 12

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.cooperative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul_glu_cooperative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.quantized.pack_nvfp4_weight`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/pack_nvfp4_weight.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py#L1)

    Reuse the physical projection proofs for both actual GLU operands.

    **Functions and methods**

    - [`cooperative_glu_context(raw, context, operands, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_cooperative.py#L11) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.cooperative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/cooperative.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul_glu_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L1)

    The two GLU projections must share one complete chip-local row domain.

    **Functions and methods**

    - [`cooperative_glu_geometry(types, result_type, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul_glu_geometry.py#L9) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/geometry.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py#L1)

    Physical local partitions with globally indexed broadcast quantization scales.

    **Functions and methods**

    - [`partitioned_block_scaled_linear_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/partitioned_linear.py#L10) · C901 14

    **Internal imports**

    - [`flagmega.codegen.triton.layout.cooperative_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/cooperative_access.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py"

    [`src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py#L1)

    Bind the separate projection operands with the native dense row ABI.

    **Functions and methods**

    - [`swiglu_block_scaled_matmul_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/swiglu.py#L11) · C901 9

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L1)

    Native, versioned GLU/Q8/down source scheduling on a single cyclic pipe.

    **Classes**

    - [`ContinuousIq4StreamConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L17) · Options shared by all chains fused into one continuous stream.
        - Fields `down_pair_pack: bool = False`, `q8_aligned: bool = False`, `q8_work_queue: bool = False`, `q8_boundary_trace: bool = False`, `q8_prepare_stage: str = 'incremental'`, `q8_group_order: str = 'contiguous'`, `cross_layers: int = 1`, `cross_layerwise: bool = False`, `cross_trace_diagnostics: bool = False`, `cross_lookahead_rows: int = 0`, `cross_prefetch_registers: int = 24`, `cross_trace: bool = False`, `cross_prefetch_rows: int = 4`
        - [`from_env_or_defaults(cls, env: Mapping[str, str] | None=None) -> ContinuousIq4StreamConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L35) · C901 1

    **Functions and methods**

    - [`fuse_single(module, result, *, config: ContinuousIq4StreamConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L54) · C901 18
    - [`fuse_programs(module, result, *, config: ContinuousIq4StreamConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L198) · C901 18
    - [`_cross_layer_table_arguments(layers, re, table_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/continuous_stream.py#L359) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L1)

    Dispatch IQ4 Q8 encoders and validate their launch options.

    **Functions and methods**

    - [`register()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L27) · C901 2 · Called by graph's normal bootstrap; identical registration is harmless.
    - [`_dispatch_validate(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L33) · C901 10
    - [`_dispatch(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L73) · C901 10
    - [`q8_program_options(selected, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L119) · C901 12 · Propagate validated family options into the normal runtime spec.
    - [`_verify_warp_row_program_options(options, launch, calls, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L158) · C901 11
    - [`_verify_native_row_program_options(calls, launch, expected_keys, call, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L277) · C901 8
    - [`_validate_q8_program_options(selected, launch, calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/dispatch.py#L338) · C901 10

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.four_rows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.glu_wpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.lm_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.mlp_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.occupancy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.persistent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.transport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L1)

    Four-row native consumer, embedded in ordinary compiler-owned Triton entries.

    **Functions and methods**

    - [`qualify(family, n, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L40) · C901 1
    - [`parameters(family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L44) · C901 1
    - [`v2_parameters(family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L49) · C901 1
    - [`implementation(qualification, *, variant=VARIANT)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L53) · C901 2
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L66) · C901 7
    - [`_validate_v2(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L86) · C901 6
    - [`inline_ptx(n, k, mode, f32, columns=2, *, virtual_cta=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L109) · C901 7
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/four_rows.py#L148) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L1)

    Versioned ordinary launch contracts for SM120 warp-per-row Q8 GLU.

    **Classes**

    - [`WarpPerRowCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L93)
        - Fields `op_names = frozenset((op for op, family in OPS.items() if family in VARIANTS))`
        - [`propose(self, node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L96) · C901 2

    **Functions and methods**

    - [`parameters(family, variant=None, *, rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L61) · C901 1
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L68) · C901 1
    - [`token_rows(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L75) · C901 1
    - [`_qualified(family, attrs, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L82) · C901 5
    - [`_accepted_view(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L111) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L118) · C901 10
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/glu_wpr.py#L147) · C901 3

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.warp_per_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L1)
    - [`flagmega.codegen.triton.candidates.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/core.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L1)

    Native launch contract for the SM120 warp-local vocabulary projection.

    **Classes**

    - [`MultirowConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L30)
        - Fields `family: str = 'dp4a'`, `warps: int = 4`, `rows_per_warp: int = 1`, `cache_mode: int = 0`, `grid: int = 0`, `stream_store: bool = False`, `registers: int | None = 80`, `min_ctas: int = 1`, `k_split: int = 1`, `load_mode: int = 1`, `factor_dw: bool = False`
        - [`jit_entry(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L44) · C901 1
        - [`tile(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L49) · C901 1
        - [`shared_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L54) · C901 1
        - [`constexprs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L57) · C901 1
        - [`options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L63) · C901 1

    **Functions and methods**

    - [`variant_for(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L72) · C901 1
    - [`compile_options(warps, registers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L76) · C901 1
    - [`_parameters(variant=VARIANT)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L81) · C901 2
    - [`implementation(base, variant=VARIANT)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L91) · C901 2
    - [`implementations(base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L103) · C901 1
    - [`_launch_geometry(variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L107) · C901 1
    - [`task_mapping(n, warps=None, *, variant=VARIANT)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L111) · C901 2
    - [`_geometry(parameters, variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L124) · C901 5
    - [`apply_launch(n, parameters, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L138) · C901 2 · Resolve approved launch overrides separately from catalog parameters.
    - [`_accepted_view(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L152) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L157) · C901 7
    - [`applicable_shape(n, k, dtype, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L183) · C901 1
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/lm_head.py#L189) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L1)

    Checked SM120 down-projection and Q8 preparation variants.

    **Functions and methods**

    - [`variant_for(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L50) · C901 1
    - [`prepare_geometry(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L56) · C901 1
    - [`projection_geometry(rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L60) · C901 2
    - [`_geometry(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L66) · C901 3
    - [`supports_shape(family, rows=1, *, k=K, n=N)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L78) · C901 3
    - [`recipe(family, rows=1, *, k=K, n=N)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L89) · C901 1
    - [`parameters(family, rows=1, *, k=K, n=N)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L97) · C901 4
    - [`static_shared_bytes(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L115) · C901 4
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L127) · C901 7
    - [`_old_view(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L150) · C901 1
    - [`token_rows(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L155) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L161) · C901 3
    - [`kernel_entry(family, rows, *, k=K, n=N)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L182) · C901 6
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/mlp_down.py#L214) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L1)

    Explicit occupancy sweep for GLU byte staging.

    **Functions and methods**

    - [`checked_config(config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L33) · C901 4 · Accept the legacy sweep, an explicit warp split, or a split with producer_transport.
    - [`_recipe(rows, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L48) · C901 2
    - [`recipe(rows=2, qualification='glu', config=DEFAULT_CONFIG)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L61) · C901 2
    - [`parameters(family, rows=2, config=DEFAULT_CONFIG)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L67) · C901 5
    - [`implementations(rows=2, config=DEFAULT_CONFIG)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L93) · C901 1
    - [`split_context(launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L128) · C901 6 · Describe the compiler partitions that make up the logical consumer cohort.
    - [`fixed_column_tensor_map(gate_source, up_source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L176) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L186) · C901 14
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/occupancy.py#L224) · C901 3

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.codegen.triton.descriptors.tensor_descriptor_planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/tensor_descriptor_planner.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L1)

    Static persistent GLU with the original single-row schedule preserved.

    **Functions and methods**

    - [`recipe(rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L25) · C901 1
    - [`token_rows(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L30) · C901 1
    - [`parameters(family, rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L35) · C901 3
    - [`implementations(rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L47) · C901 2
    - [`old_view(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L61) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L65) · C901 8
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L87) · C901 3

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1)

    Versioned IQ4 byte transport; accepted numerical helper is unchanged.

    **Functions and methods**

    - [`parameters(family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L15) · C901 1
    - [`implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L20) · C901 2
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L54) · C901 5
    - [`validate_transfer_contract(raw, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L72) · C901 3
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L99) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)

    Checked r003 Q8 ABI and calls into the unchanged accepted JIT source.

    **Functions and methods**

    - [`implementation_parameters(family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L33) · C901 2 · Fresh JSON values for the catalog and graph's parameter verifier.
    - [`_require(ok, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L53) · C901 2
    - [`_canonical(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L58) · C901 3
    - [`_integer(value, name, *, minimum=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L68) · C901 1
    - [`_shape(abi, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L73) · C901 1
    - [`_bindings(raw, side, formal, count=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L80) · C901 2
    - [`_results(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L96) · C901 2
    - [`_placeholder(raw, formal, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L105) · C901 3
    - [`_abi(binding, *, dtype, shape, lanes=(), strides=None, alignment=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L129) · C901 5
    - [`_disjoint(bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L177) · C901 3 · Prove physical byte intervals; actual/formal names are not allocations.
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L191) · C901 2
    - [`_validate_abi(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L199) · C901 11 · Reject missing semantic/physical/compile metadata before encoding.
    - [`_pointer(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L288) · C901 1
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L298) · C901 1 · Graph-facing, JSON-safe native lowering description of a checked call.
    - [`_materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L304) · C901 3
    - [`prepare(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L346) · C901 1
    - [`projection(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L351) · C901 1
    - [`glu(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L356) · C901 1
    - [`interleaved(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L361) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L1)

    Default typed encoders for the frozen E32 IQ4 streaming ABI.

    **Functions and methods**

    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L14) · C901 4
    - [`_validate_abi(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L25) · C901 12
    - [`projection(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L57) · C901 1
    - [`glu(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L62) · C901 1
    - [`register(interleaved_encoder)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L67) · C901 2
    - [`encode_default(raw, *, interleaved_call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/streaming.py#L73) · C901 3 · Describe exported R4 packages without a caller's local registration.

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L1)

    Typed configuration and descriptors for the IQ4/Q8 transport variants.

    **Classes**

    - [`Iq4TransportConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L28) · Transport geometry, staging options and diagnostics for one render.
        - Fields `no_shared: bool = False`, `bounded_prefetch: int = 0`, `prefetch_window: int = 4`, `padding_prefetch: int = 0`, `down: bool = False`, `producer_pipeline: str = 'serial'`, `reserve_depth: int = 0`, `cp_group_per_stage: int = 0`, `payload_observe: int = 0`, `issue_credits: int = 0`, `single_epoch: int = 0`, `cp_commit_group: int = 1`, `cp_merged_tail: int = 0`, `cp_aligned_carrier: int = 0`, `cp_cache: str = '.cg'`, `cp_phase_align: int = 0`, `producer_registers: int = 32`, `prefetch_depth: int = 0`, `reg_budget: int = 104`, `stage: int = 1`, `grid: int = 36`, `capacity: int | None = None`, `batch_g: int = 1`, `single: int = 0`, `packet_mode: str = 'original'`, `consumer_mode: str = 'normal'`, `no_output: int = 0`, `producer_warps: int = 1`, `rows_per_tx: int = 1`, `transport_kind: str = 'tma'`, `g4_recycle: int = 0`, `occupancy_ptx_options: str = '--minnctapersm=1'`, `no_shared_trace: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L65) · C901 6
        - [`from_env_or_defaults(cls, env: Mapping[str, str] | None=None) -> Iq4TransportConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L108) · C901 4
        - [`from_data(cls, data: Mapping[str, object]) -> Iq4TransportConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L157) · C901 4
        - [`n(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L167) · C901 1
        - [`k(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L171) · C901 1
        - [`family(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L175) · C901 1
        - [`row_bytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L179) · C901 1
        - [`row_vectors(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L183) · C901 1
        - [`carrier_vectors(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L187) · C901 1
        - [`variant(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L191) · C901 1
        - [`schema(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L195) · C901 1
        - [`recipe(self) -> TransportRowLaunchRecipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L199) · C901 1
        - [`abi(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L206) · C901 6
        - [`segments(self) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L220) · C901 2

    **Functions and methods**

    - [`_pipeline_parameters(config: Iq4TransportConfig) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L226) · C901 1
    - [`parameters(family, *, config: Iq4TransportConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L245) · C901 9
    - [`implementations(*, config: Iq4TransportConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L288) · C901 8
    - [`_config_for_raw(raw, config: Iq4TransportConfig | None) -> Iq4TransportConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L337) · C901 3
    - [`validate_raw(raw, *, config: Iq4TransportConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L347) · C901 1
    - [`_validate_raw(raw, active: Iq4TransportConfig)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L351) · C901 12
    - [`materialize(raw, *, config: Iq4TransportConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/transport.py#L399) · C901 4

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.persistent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/persistent.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/pipeline.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py"

    [`src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L1)

    The SM120 warp-row schedule, selected independently of the Q8_1 byte ABI.

    **Functions and methods**

    - [`token_rows(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L85) · C901 1
    - [`_accepted_view(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L92) · C901 1
    - [`validate_raw(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L98) · C901 8
    - [`materialize(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/warp_row.py#L124) · C901 5

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.iq4_xs_q8_1_warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L1)
    - [`flagmega.codegen.triton.renderers.quantized.iq4_xs_q8_1.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/iq4_xs_q8_1/projection.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/platforms/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py"

    [`src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py#L1)

    Compact operand encoding for SM120 tensor-core projections.

    **Functions and methods**

    - [`sm120_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py#L13) · C901 5
    - [`dense_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/platforms/nvidia/sm120/projection.py#L57) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.families.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L1)
    - [`flagmega.dialects.quantized.nvfp4.ops.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/ops.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/__init__.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_block`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_chunk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_decay`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py#L1)

    Local head shards with independent operand physical-address mappings.

    **Functions and methods**

    - [`delta_rule_coefficients_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule.py#L12) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_coefficients`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_coefficients.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L1)

    Block updates on local heads and value tiles, with named state storage.

    **Functions and methods**

    - [`delta_rule_block_update_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L23) · C901 7
    - [`state_matrix_access(raw, attrs, heads_type, *, head, row, column)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L137) · C901 3 · Resolve an explicitly ordered/packed reference state matrix.
    - [`_replicated_result_pointers(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L168) · C901 4 · An elected state owner publishes each required physical output replica.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_block_update`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_block_update.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py#L1)

    Physical addressing for explicit CP transfer and fixup stages.

    **Functions and methods**

    - [`delta_rule_chunk_transfer_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py#L20) · C901 3
    - [`delta_rule_chunk_fixup_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_chunk.py#L62) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.recurrent.delta_rule_block`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_block.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_chunk_transfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_chunk_transfer.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py#L1)

    Block log-decay scan on local heads, with per-buffer storage mapping.

    **Functions and methods**

    - [`delta_rule_log_prefix_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_decay.py#L12) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_log_prefix`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_log_prefix.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py#L1)

    **Functions and methods**

    - [`delta_rule_gates_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_gates.py#L11) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_gates.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py#L1)

    Matrix implementations with explicit feature requirements, not graph policy.

    **Functions and methods**

    - [`delta_rule_implementations()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/delta_rule_variants.py#L8) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/gdn.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L1)

    Gdn call rendering for bufferized Triton.

    **Functions and methods**

    - [`_gdn_state_pointer(raw, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L35) · C901 2
    - [`_gdn_sm120_views(raw, specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L45) · C901 1
    - [`_has_corex_gdn_tiles(raw, family)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L51) · C901 1
    - [`_corex_gdn_tiles(raw, family, result, operand_views, writable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L58) · C901 2
    - [`_token_state_pointers(raw, field: int) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L76) · C901 3 · Pointers to one field of the refs that receive the state after each token but the last.
    - [`_gdn_updates(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L88) · C901 2 · The per-token updates a verify step applies first and then replaces with its own.
    - [`_gdn_convolution_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L97) · C901 12
    - [`_gdn_recurrent_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L214) · C901 2
    - [`_gdn_prefill_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L220) · C901 6
    - [`_gdn_sequence_call(raw, **views) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L262) · C901 5 · A prefill chunk on one owner: every &#91;token, channel&#93; view is dense and row-major.
    - [`_gdn_sm120_split_call(raw, state, result) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L305) · C901 3
    - [`_gdn_recurrent_decode_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L334) · C901 17
    - [`_corex_recurrent_tiles(raw, result, scratch, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L543) · C901 3
    - [`_bind_contiguous_gdn_state(raw, result_abi, local_shape, result_context, b_encoding, a_encoding, local_m)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L566) · C901 7
    - [`_gdn_view_alignment(name, itemsize, direct_v3, phased, core_v5, phased_scratch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L613) · C901 5
    - [`_bind_gdn_whole_head_sm90(raw, views, implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L626) · C901 15
    - [`_bind_gdn_head_cta(raw, context, views)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L757) · C901 7
    - [`_gdn_fused_q8_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/gdn.py#L832) · C901 6

    **Internal imports**

    - [`flagmega.codegen.gdn_head_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_fused_q8.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.gdn_head_cta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/gdn_head_cta.py#L1)
    - [`flagmega.codegen.triton.candidates.recurrent.platforms.nvidia.sm120.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/recurrent/platforms/nvidia/sm120/gdn.py#L1)
    - [`flagmega.codegen.triton.catalogs.recurrent.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/recurrent/gdn.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.grouped_coordinates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/grouped_coordinates.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.gdn_fused_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/gdn_fused_q8.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py#L1)

    **Functions and methods**

    - [`_hc_gate_scale_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/hc_gate_scale.py#L17) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/kda.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L1)

    Renderers for the KDA decode operators (GLM-5.3-Flash).

    **Functions and methods**

    - [`_abi_strides(abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L15) · C901 1
    - [`_head_offset(abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L19) · C901 1 · Map the local head through each buffer's ownership and storage ABI.
    - [`_verify_recurrent_output(raw, out, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L25) · C901 2
    - [`kda_convolution_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L39) · C901 1 · Render the part-separate, head-major depthwise convolution.
    - [`kda_recurrent_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L96) · C901 1
    - [`kda_gated_recurrent_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda.py#L140) · C901 5 · Like ``kda_recurrent_call``, plus the raw gate/beta operands.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py#L1)

    Prove dense chip views and bind six independent raw-weight tensor maps.

    **Functions and methods**

    - [`kda_input_projection_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py#L12) · C901 14
    - [`_bind_kda_wgmma_workspace(raw, requests)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/kda_input_projection.py#L87) · C901 6

    **Internal imports**

    - [`flagmega.codegen.triton.descriptors.descriptor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/descriptors/descriptor_abi.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/ple.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L1)

    **Functions and methods**

    - [`_ple_short_conv_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L22) · C901 9
    - [`_ple_short_conv_prefill(raw, value, history, weight, result, updated, residuals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L68) · C901 2
    - [`_ple_gated_short_conv_prefill(raw, value, history, weight, result, updated)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L92) · C901 1
    - [`_ple_group_call(raw, inputs, outputs, group_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L117) · C901 4
    - [`_ple_grouped_gate_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L144) · C901 4
    - [`_ple_gated_norm_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L161) · C901 3
    - [`_ple_gate_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple.py#L177) · C901 7

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py#L1)

    **Functions and methods**

    - [`_ple_convolution_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ple_convolution.py#L16) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/recurrent/ragged.py"

    [`src/flagmega/codegen/triton/renderers/recurrent/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L1)

    Bind one-owner ragged kernels to bufferized scalar storage.

    **Functions and methods**

    - [`_input(raw, name, index=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L11) · C901 1
    - [`_output(raw, name='result')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L15) · C901 1
    - [`_pointers(raw, names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L19) · C901 1
    - [`_shape(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L23) · C901 1
    - [`_dtype(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L27) · C901 1
    - [`_gdn_state(raw, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L31) · C901 1
    - [`ragged_gdn_convolution_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L42) · C901 1
    - [`ragged_gdn_recurrent_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/recurrent/ragged.py#L57) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/__init__.py"

    [`src/flagmega/codegen/triton/renderers/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.mhc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L1)
    - [`flagmega.codegen.triton.renderers.residual.token_rows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/token_rows.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py"

    [`src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py#L1)

    Bind one replicated gate dot and disjoint stream output tiles.

    **Functions and methods**

    - [`gated_residual_inject_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py#L11) · C901 10
    - [`_precomputed_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/gated_residual_inject.py#L103) · C901 14

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/hc_pre.py"

    [`src/flagmega/codegen/triton/renderers/residual/hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L1)

    Dense one-owner ABI bindings for grouped stream mixing.

    **Functions and methods**

    - [`_is_dynamic_task(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L27) · C901 1
    - [`_task_loop(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L32) · C901 1
    - [`_is_chip_shared(*bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L36) · C901 1
    - [`_norm_weight_stride(weight, tokens, packed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L44) · C901 3
    - [`hc_pre_norm_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L60) · C901 14
    - [`hc_pre_down_gate_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L135) · C901 6
    - [`hc_pre_collapse_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L165) · C901 9
    - [`_dense_affine(abi, packed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L204) · C901 1 · One packed row of normalization weights, in any shape that keeps it contiguous.
    - [`_hc_inject_norm_rows_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L212) · C901 2 · Whole dense rows of a prefill chunk; one ordinary CTA per (token, stream).
    - [`_hc_up_collapse_rows_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L234) · C901 2 · Whole dense rows of a prefill chunk; one ordinary CTA per 64 x 64 result tile.
    - [`_hc_pre_norm_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L255) · C901 7
    - [`_norm_routed_arguments(raw, routed, tokens, width, injection_formals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L289) · C901 6
    - [`_hc_pre_collapse_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L312) · C901 3
    - [`_sm120_hc8_up_collapse_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L331) · C901 15
    - [`_sm120_hc8_pre_mix_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L421) · C901 9
    - [`expand_hc8_pre_mix(program, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hc_pre.py#L483) · C901 8

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/hyper_inject.py"

    [`src/flagmega/codegen/triton/renderers/residual/hyper_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L1)

    Physical buffer bindings for stream injection.

    **Functions and methods**

    - [`_ascend_hyper_inject_tile(tokens, gates, width, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L9) · C901 2
    - [`ascend_hyper_inject_tiles(operands, tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L18) · C901 3
    - [`_routed_rows_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L33) · C901 3 · Whole dense rows of a prefill chunk; one ordinary CTA per token.
    - [`hyper_inject_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/hyper_inject.py#L56) · C901 3

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/mhc.py"

    [`src/flagmega/codegen/triton/renderers/residual/mhc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L1)

    Renderers for the GLM-5 hyper-connection (mHC) stages.

    **Functions and methods**

    - [`_lanes(extent: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L37) · C901 1 · Smallest power-of-two ``tl.arange`` width that covers ``extent``.
    - [`_tile(requested: int, rows: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L43) · C901 1 · Largest power-of-two tile keeping ``rows * tile`` inside the budget.
    - [`_replicated_abi(binding: Mapping[str, object], name: str, *, scalar: bool=True) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L55) · C901 5 · Return the buffer ABI, refusing an operand this kernel cannot reduce.
    - [`_capacity(abi: Mapping[str, object], name: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L76) · C901 2
    - [`_bind(raw, groups: Mapping[str, Sequence[str]]) -> dict[str, Mapping[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L83) · C901 1
    - [`_rounding_dtype(attrs, name, default=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L90) · C901 3
    - [`mhc_pre_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L99) · C901 12 · Render coefficient generation, Sinkhorn normalization and the collapse.
    - [`_cooperative_pre_workspace(raw, bindings, tokens, hc, coefficients, splits, *, independent_pre=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L244) · C901 6 · Validate physical sharing before assigning independent tasks to CTAs.
    - [`mhc_post_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/mhc.py#L300) · C901 6 · Render ``out&#91;t, j&#93; = sum_i comb&#91;t, i, j&#93; * residual&#91;t, i&#93; + post&#91;t, j&#93; * value&#91;t&#93;``.

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/residual/token_rows.py"

    [`src/flagmega/codegen/triton/renderers/residual/token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/token_rows.py#L1)

    Dense chunk rows of the joined per-token prefill steps.

    **Functions and methods**

    - [`_dense_elements(abi, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/token_rows.py#L18) · C901 2
    - [`token_rows_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/residual/token_rows.py#L27) · C901 4 · Whole dense rows of a prefill chunk; a CTA owns tokens_per_cta tokens.

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/__init__.py"

    [`src/flagmega/codegen/triton/renderers/sampling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.sampling.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py"

    [`src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py#L1)

    **Functions and methods**

    - [`_greedy_sample_call(raw) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/greedy_sample.py#L23) · C901 8

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/platforms/__init__.py"

    [`src/flagmega/codegen/triton/renderers/sampling/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/__init__.py"

    [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py"

    [`src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py#L1)

    Two ordinary launches for complete logits for up to six tokens.

    **Functions and methods**

    - [`applicable(node, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/sampling/platforms/nvidia/sm120/greedy_sample.py#L17) · C901 2

    **Internal imports**

    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/tensor/__init__.py"

    [`src/flagmega/codegen/triton/renderers/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/__init__.py#L1)

    **Internal imports**

    - [`flagmega.codegen.triton.renderers.tensor.broadcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/broadcast.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.concat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/concat.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)

??? note "src/flagmega/codegen/triton/renderers/tensor/broadcast.py"

    [`src/flagmega/codegen/triton/renderers/tensor/broadcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/broadcast.py#L1)

    Explicit owner-local broadcasting, preserving outer/vector units.

    **Functions and methods**

    - [`broadcast_to_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/broadcast.py#L18) · C901 5

    **Internal imports**

    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.broadcast_to`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/broadcast_to.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/tensor/concat.py"

    [`src/flagmega/codegen/triton/renderers/tensor/concat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/concat.py#L1)

    Variadic local-shard Concat, with explicit offsets for each input.

    **Functions and methods**

    - [`concat_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/concat.py#L16) · C901 4

    **Internal imports**

    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.codegen.triton.renderers.tensor.tensor_transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.concat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/concat.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/renderers/tensor/static_tensor.py"

    [`src/flagmega/codegen/triton/renderers/tensor/static_tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L1)

    Compact operand encoding for static tensor tasks.

    **Functions and methods**

    - [`compact_tensor(binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L19) · C901 2
    - [`_active_tensor_task_fields(family, inputs, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L33) · C901 7
    - [`static_tensor_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L57) · C901 17
    - [`_partition(fields, tile_elements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L172) · C901 1
    - [`fused_tensor_fields(family, input_shapes, pointers, output_shapes, results, writers, attrs, *, pair_aligned=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/static_tensor.py#L180) · C901 8 · Render fields shared by artifact codegen and standalone kernel verification.

    **Internal imports**

    - [`flagmega.codegen.triton.families.static_tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/static_tensor.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py"

    [`src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L1)

    Pad/Slice address transforms over local tensor shards, including vector lanes.

    **Functions and methods**

    - [`tensor_transform_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L24) · C901 12
    - [`_validate_corex_slice_tiles(raw, source_type, result_type, input_abi, output_abi, tile, fixed_tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L109) · C901 4
    - [`_transform_fill(abi, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L146) · C901 1
    - [`vector_relayout_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L153) · C901 7 · Realize non-byte-preserving Pack/Unpack as explicit lane permutation.
    - [`gather_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L223) · C901 4 · Realize a runtime-index gather over owner-local scalar elements.
    - [`gather_rows_call(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/tensor/tensor_transform.py#L289) · C901 1

    **Internal imports**

    - [`flagmega.codegen.triton.families.fixed_tensor_tiles`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/families/fixed_tensor_tiles.py#L1)
    - [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1)
    - [`flagmega.codegen.triton.layout.single_owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/single_owner.py#L1)
    - [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1)
    - [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/codegen/triton/selection.py"

    [`src/flagmega/codegen/triton/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L1)

    Registry-driven Triton TIR candidate selection.

    **Classes**

    - [`TritonTirSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L48) · Orchestrate independent candidate-family providers.
        - [`__init__(self, workspace_annotator: WorkspaceAnnotator, registry: TritonCandidateProviderRegistry | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L56) · C901 1
        - [`op_names(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L65) · C901 1
        - [`propose(self, module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L68) · C901 10
        - [`_launch_geometry_point(self, target, module: IRModule, node, candidates, default_candidate: str) -> SelectionPoint | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L151) · C901 7

    **Functions and methods**

    - [`_admitted_implementation_model(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L29) · C901 2 · The target's implementation model, admitted against the live template resolver.
    - [`rebind_selection_policy(policy, previous_annotator, workspace_annotator)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/selection.py#L200) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L1)
    - [`flagmega.codegen.triton.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L1)
    - [`flagmega.codegen.triton.candidates.quantized.iq4_xs_q8_1_warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/quantized/iq4_xs_q8_1_warp_row.py#L1)
    - [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1)
    - [`flagmega.codegen.triton.cost_model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L1)
    - [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1)
    - [`flagmega.codegen.triton.layout.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/fusion.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/norm_consumer.py#L1)
    - [`flagmega.ir.fusion.projection_logits_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_logits_argmax.py#L1)
    - [`flagmega.ir.fusion.projection_residual_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_residual_norm.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)

??? note "src/flagmega/codegen/triton/templates.py"

    [`src/flagmega/codegen/triton/templates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)

    Deterministic Jinja template lookup for selected semantic TIR kernels.

    **Classes**

    - [`KernelTemplateSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L46) · Template identity derived from a selected TIR candidate.
        - Fields `kernel: str`, `variant: str`, `platform: str | None = None`, `architecture: str | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L54) · C901 4
    - [`RenderedKernelTemplate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L66)
        - Fields `spec: KernelTemplateSpec`, `template: str`, `source: str`
    - [`TritonTemplateRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L75) · Resolve per-kernel implementations with deterministic specialization fallback.
        - [`__init__(self, root: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L78) · C901 1
        - [`counter_slots(self, platform: str, architecture: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L96) · C901 1 · int64 device counters each call of ``counter_families`` may use.
        - [`counter_families(self, platform: str, architecture: str) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L111) · C901 1 · Kernel families whose calls receive the ``counter_slots`` counters.
        - [`candidates(self, spec: KernelTemplateSpec) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L115) · C901 6
        - [`resolve(self, spec: KernelTemplateSpec) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L151) · C901 3
        - [`render_kernel(self, spec: KernelTemplateSpec, context: Mapping[str, object]) -> RenderedKernelTemplate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L161) · C901 1
        - [`prepare(self, template_name: str, context: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L173) · C901 1 · Compose context and loader changes before evaluating the template.
        - [`render(self, template_name: str, context: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L176) · C901 2

    **Functions and methods**

    - [`_require_codegen(condition: bool, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L22) · C901 2
    - [`_arch_template_stems(variant: str, platform: str | None, architecture: str | None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L27) · C901 6 · Return ordered template stems for the architecture directory.
    - [`module_template_target(module: IRModule) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L186) · C901 2 · Read the concrete target-owned template namespace from selected TIR.

    **Internal imports**

    - [`flagmega.codegen.categories`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1)
    - [`flagmega.codegen.triton.programs.pipeline_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/pipeline_geometry.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/triton/tir_package.py"

    [`src/flagmega/codegen/triton/tir_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L1)

    Render a bufferized TIR function graph as Triton source.

    **Functions and methods**

    - [`describe_tir_package(module: IRModule, *, pool_function_arguments: bool=True, specialize_readonly_layout: bool=False, triton_trace=None, readonly_layout_policy=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L76) · C901 4 · Derive source-generation facts from executable TIR contracts.
    - [`prepare_tir_package(descriptor: dict[str, object], renderer_version: str) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L112) · C901 5 · Render each namespace once for both the complete and split sources.
    - [`render_tir_package(descriptor: dict[str, object], renderer_version: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/tir_package.py#L149) · C901 7

    **Internal imports**

    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.sequence_launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)
    - [`flagmega.codegen.source_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1)
    - [`flagmega.codegen.triton.layout.platforms.amd.uniform_parameters`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/amd/uniform_parameters.py#L1)
    - [`flagmega.codegen.triton.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/templates.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
