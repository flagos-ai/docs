# ABI (L2)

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
  n5["L5"]
  n6["L6"]
  n7["flagmega.abi"]
  n8["flagmega.abi.diagnostics"]
  n9["flagmega.abi.formats"]
  n10["flagmega.abi.memory"]
  n11["flagmega.abi.native"]
  n12["flagmega.abi.package"]
  n13["flagmega.abi.platforms"]
  n14["flagmega.abi.programs"]
  n15["flagmega.abi.states"]
  n2 -->|1| n12
  n2 -->|9| n15
  n3 -->|2| n9
  n3 -->|1| n12
  n3 -->|1| n14
  n4 -->|4| n8
  n4 -->|16| n9
  n4 -->|21| n10
  n4 -->|16| n11
  n4 -->|68| n12
  n4 -->|7| n13
  n4 -->|52| n14
  n5 -->|2| n8
  n5 -->|3| n9
  n5 -->|6| n10
  n5 -->|5| n11
  n5 -->|7| n12
  n5 -->|2| n13
  n5 -->|12| n14
  n5 -->|5| n15
  n6 -->|3| n9
  n6 -->|4| n11
  n6 -->|1| n12
  n6 -->|3| n14
  n6 -->|3| n15
  n7 -->|1| n10
  n7 -->|1| n11
  n7 -->|3| n12
  n7 -->|1| n14
  n8 -->|2| n0
  n9 -->|5| n0
  n9 -->|11| n1
  n10 -->|6| n0
  n10 -->|4| n1
  n10 -->|1| n8
  n10 -->|1| n9
  n10 -->|1| n12
  n11 -->|3| n0
  n11 -->|6| n1
  n11 -->|1| n8
  n11 -->|4| n12
  n11 -->|1| n14
  n12 -->|10| n0
  n12 -->|29| n1
  n12 -->|4| n10
  n12 -->|1| n11
  n12 -->|4| n14
  n13 -->|1| n0
  n14 -->|12| n0
  n14 -->|50| n1
  n14 -->|1| n9
  n14 -->|2| n10
  n14 -->|2| n11
  n14 -->|9| n12
  n15 -->|7| n0
  n15 -->|7| n1
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_BoundDiagnosticEntry["BoundDiagnosticEntry"]
  C0_BoundDiagnosticEntry : +_entry
  C0_BoundDiagnosticEntry : +_pins
  C0_BoundDiagnosticEntry : +_payload
  C0_BoundDiagnosticEntry : +_seal
  C0_BoundDiagnosticEntry : +require_bound()
  C0_BoundDiagnosticEntry : +verify_identity()
  C0_BoundDiagnosticEntry : +verify()
  C0_BoundDiagnosticEntry : +policy_report()
  class C1_OccupancyStagingRowLaunchRecipe["OccupancyStagingRowLaunchRecipe"]
  C1_OccupancyStagingRowLaunchRecipe : +capacity
  C1_OccupancyStagingRowLaunchRecipe : +transport_kind
  C1_OccupancyStagingRowLaunchRecipe : +register_budget
  C1_OccupancyStagingRowLaunchRecipe : +token_rows
  C1_OccupancyStagingRowLaunchRecipe : +cta_warps
  C1_OccupancyStagingRowLaunchRecipe : +consumer_warps
  C1_OccupancyStagingRowLaunchRecipe : +explicit_split()
  C1_OccupancyStagingRowLaunchRecipe : +compile_warps()
  C1_OccupancyStagingRowLaunchRecipe : +stage_columns()
  C1_OccupancyStagingRowLaunchRecipe : +column_banked()
  C1_OccupancyStagingRowLaunchRecipe : +columns_per_bank()
  C1_OccupancyStagingRowLaunchRecipe : +bank_columns()
  C1_OccupancyStagingRowLaunchRecipe : +ring_bytes()
  C1_OccupancyStagingRowLaunchRecipe : +to_data()
  C1_OccupancyStagingRowLaunchRecipe : +from_data()
  class C2_PersistentRowLaunchRecipe["PersistentRowLaunchRecipe"]
  C2_PersistentRowLaunchRecipe : +token_rows
  C2_PersistentRowLaunchRecipe : +to_data()
  C2_PersistentRowLaunchRecipe : +from_data()
  class C3_TransportRowLaunchRecipe["TransportRowLaunchRecipe"]
  C3_TransportRowLaunchRecipe : +capacity
  C3_TransportRowLaunchRecipe : +whole_row
  C3_TransportRowLaunchRecipe : +to_data()
  C3_TransportRowLaunchRecipe : +from_data()
  class C4_MultirowConfig["MultirowConfig"]
  C4_MultirowConfig : +algorithm
  C4_MultirowConfig : +num_warps
  C4_MultirowConfig : +maxnreg
  C4_MultirowConfig : +cache_mode
  C4_MultirowConfig : +rows_per_warp
  C4_MultirowConfig : +pipelined
  C4_MultirowConfig : +ptx_options()
  C4_MultirowConfig : +tile()
  C4_MultirowConfig : +shared_bytes()
  C4_MultirowConfig : +entry()
  C4_MultirowConfig : +constexprs()
  class C5_ResourceContract["ResourceContract"]
  C5_ResourceContract : +compute_num_warps
  C5_ResourceContract : +resident_blocks_per_sm
  C5_ResourceContract : +registers_per_thread_limit
  C5_ResourceContract : +register_file_capacity_per_sm
  C5_ResourceContract : +shared_memory_capacity_bytes
  C5_ResourceContract : +warp_size
  class C6_CppCodegenConfig["CppCodegenConfig"]
  C6_CppCodegenConfig : +block_threads
  C6_CppCodegenConfig : +tiled_depth
  C6_CppCodegenConfig : +use_sme
  C6_CppCodegenConfig : +sme_slots
  C6_CppCodegenConfig : +sme_pad
  C6_CppCodegenConfig : +qkv_tiled
  C6_CppCodegenConfig : +from_data()
  C6_CppCodegenConfig : +from_env_or_defaults()
  class C7_DistributedBufferABI["DistributedBufferABI"]
  C7_DistributedBufferABI : +buffer_id
  C7_DistributedBufferABI : +storage_kind
  C7_DistributedBufferABI : +owner_index
  C7_DistributedBufferABI : +owner_coordinates
  C7_DistributedBufferABI : +logical_shape
  C7_DistributedBufferABI : +local_capacity_shape
  C7_DistributedBufferABI : +logical_axis_coordinate()
  C7_DistributedBufferABI : +storage_axis_coordinate()
  class C8_VerifiedExecutionPackage["VerifiedExecutionPackage"]
  C8_VerifiedExecutionPackage : +abi
  C8_VerifiedExecutionPackage : +launch_contract_sha256
  class C9_MaterializationContract["MaterializationContract"]
  C9_MaterializationContract : +schema
  C9_MaterializationContract : +byteorder
  C9_MaterializationContract : +writer_version
  C9_MaterializationContract : +op_versions
  C9_MaterializationContract : +supported_scalar_dtypes
  C9_MaterializationContract : +to_data()
  C9_MaterializationContract : +digest()
  class C10_ExecutionPackageDescriptor["ExecutionPackageDescriptor"]
  C10_ExecutionPackageDescriptor : +schema
  C10_ExecutionPackageDescriptor : +target_platform
  C10_ExecutionPackageDescriptor : +target_architecture
  C10_ExecutionPackageDescriptor : +entry
  C10_ExecutionPackageDescriptor : +reachable_functions
  C10_ExecutionPackageDescriptor : +root_schedule
  C10_ExecutionPackageDescriptor : +to_data()
  C10_ExecutionPackageDescriptor : +source_data()
  C10_ExecutionPackageDescriptor : +from_data()
  class C11_CompiledArithmeticExpr["CompiledArithmeticExpr"]
  C11_CompiledArithmeticExpr : +node
  C11_CompiledArithmeticExpr : +allow_broadcast_subscript
  C11_CompiledArithmeticExpr : +allow_bitwise_and_compare
  C11_CompiledArithmeticExpr : +allow_min_max
  C11_CompiledArithmeticExpr : +allow_boolean_literals
  C11_CompiledArithmeticExpr : +evaluate()
  class C12_MultiRowDecodeConfig["MultiRowDecodeConfig"]
  C12_MultiRowDecodeConfig : +heads_per_cta
  C12_MultiRowDecodeConfig : +rows_per_cta
  C12_MultiRowDecodeConfig : +num_warps
  C12_MultiRowDecodeConfig : +kv_unroll
  C12_MultiRowDecodeConfig : +num_stages
  C12_MultiRowDecodeConfig : +issue_v_with_k
  C12_MultiRowDecodeConfig : +block_n()
  class C13_SequenceEntry["SequenceEntry"]
  C13_SequenceEntry : +symbol
  C13_SequenceEntry : +calls
  C13_SequenceEntry : +views
  class C14_SequenceLaunchPlan["SequenceLaunchPlan"]
  C14_SequenceLaunchPlan : +roots
  C14_SequenceLaunchPlan : +entries
  C14_SequenceLaunchPlan : +derive()
  C14_SequenceLaunchPlan : +to_data()
  C14_SequenceLaunchPlan : +verified()
  class C15_SequenceRoot["SequenceRoot"]
  C15_SequenceRoot : +buffer
  C15_SequenceRoot : +role
  C15_SequenceRoot : +index
  C15_SequenceRoot : +dynamic_position
  class C16_WorkspaceView["WorkspaceView"]
  C16_WorkspaceView : +argument
  C16_WorkspaceView : +root
  C16_WorkspaceView : +byte_offset
  C16_WorkspaceView : +dtype
  class C17_DsaIndexerState["DsaIndexerState"]
  C17_DsaIndexerState : +packed_states
  C17_DsaIndexerState : +seq_lens
  C17_DsaIndexerState : +config
  C17_DsaIndexerState : +query_start_loc
  C17_DsaIndexerState : +slot_mapping
  C17_DsaIndexerState : +block_table
  C17_DsaIndexerState : +indexer_cache_pool()
  C17_DsaIndexerState : +bind_batch()
  C17_DsaIndexerState : +tensor_fields()
  C17_DsaIndexerState : +clone()
  C17_DsaIndexerState : +sequence_length()
  C17_DsaIndexerState : +validate()
  C17_DsaIndexerState : +append()
  C17_DsaIndexerState : +history()
  class C18_GatedDeltaNetState["GatedDeltaNetState"]
  C18_GatedDeltaNetState : +convolution
  C18_GatedDeltaNetState : +recurrent
  C18_GatedDeltaNetState : +config
  C18_GatedDeltaNetState : +state_slots
  C18_GatedDeltaNetState : +query_start_loc
  C18_GatedDeltaNetState : +bind_batch()
  C18_GatedDeltaNetState : +tensor_fields()
  C18_GatedDeltaNetState : +sequence_ranges()
  C18_GatedDeltaNetState : +slot_view()
  C18_GatedDeltaNetState : +clone()
  C18_GatedDeltaNetState : +convolution_layer()
  C18_GatedDeltaNetState : +update_convolution_layer()
  C18_GatedDeltaNetState : +recurrent_layer()
  C18_GatedDeltaNetState : +update_recurrent_layer()
  C18_GatedDeltaNetState : +validate()
  class C19_GatedDeltaNetUpdates["GatedDeltaNetUpdates"]
  C19_GatedDeltaNetUpdates : +recurrent
  C19_GatedDeltaNetUpdates : +pending()
  C19_GatedDeltaNetUpdates : +store()
  C19_GatedDeltaNetUpdates : +keep()
  class C20_KdaState["KdaState"]
  C20_KdaState : +convolution
  C20_KdaState : +recurrent
  C20_KdaState : +config
  C20_KdaState : +state_slots
  C20_KdaState : +query_start_loc
  C20_KdaState : +bind_batch()
  C20_KdaState : +tensor_fields()
  C20_KdaState : +slot_view()
  C20_KdaState : +clone()
  C20_KdaState : +convolution_layer()
  C20_KdaState : +recurrent_layer()
  C20_KdaState : +update_convolution_layer()
  C20_KdaState : +update_recurrent_layer()
  C20_KdaState : +validate()
  class C21_PagedAttentionState["PagedAttentionState"]
  C21_PagedAttentionState : +kv_caches
  C21_PagedAttentionState : +query_start_loc
  C21_PagedAttentionState : +seq_lens
  C21_PagedAttentionState : +slot_mapping
  C21_PagedAttentionState : +block_table
  C21_PagedAttentionState : +config
  C21_PagedAttentionState : +bind_batch()
  C21_PagedAttentionState : +tensor_fields()
  C21_PagedAttentionState : +clone()
  C21_PagedAttentionState : +sequence_length()
  C21_PagedAttentionState : +validate()
  C21_PagedAttentionState : +append()
  C21_PagedAttentionState : +update()
  C21_PagedAttentionState : +gather()
  class C22_PleState["PleState"]
  C22_PleState : +history
  C22_PleState : +config
  C22_PleState : +clone()
  C22_PleState : +history_layer()
  C22_PleState : +update_history_layer()
  C22_PleState : +validate()
  class C23_DescriptorResources["DescriptorResources"]
  C23_DescriptorResources : +bind()
  C23_DescriptorResources : +parameters()
  C23_DescriptorResources : +requests()
  class C24_ArgSlot["ArgSlot"]
  C24_ArgSlot : +_fields_
  class C25_ArgTag["ArgTag"]
  C25_ArgTag : +POINTER
  C25_ArgTag : +BOOL
  C25_ArgTag : +I32
  C25_ArgTag : +U32
  C25_ArgTag : +I64
  C25_ArgTag : +U64
  class C26_PlanResult["PlanResult"]
  C26_PlanResult : +_fields_
  class C27_PlanStage["PlanStage"]
  C27_PlanStage : +PREVALIDATE
  C27_PlanStage : +RESET
  C27_PlanStage : +LAUNCH
  C27_PlanStage : +COMPLETE
  class C28_ProgramRow["ProgramRow"]
  C28_ProgramRow : +_fields_
  class C29_ResourceRecord["ResourceRecord"]
  C29_ResourceRecord : +_fields_
  class C30__FrozenList["_FrozenList"]
  class C31_SafeExpressionError["SafeExpressionError"]
  class C32_PrefetchSlot["PrefetchSlot"]
  C32_PrefetchSlot : +NEXT_ROW
  C32_PrefetchSlot : +ISSUED_ROW
  C32_PrefetchSlot : +AVAILABLE_ROWS
  C32_PrefetchSlot : +RELEASED_ROW
  C32_PrefetchSlot : +RESERVED
  C32_PrefetchSlot : +OBSERVED_ROW
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/abi/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/__init__.py#L1) | `flagmega.abi` | 32 | 0 | 0 | 0 | 6 | 0 |
| [`src/flagmega/abi/diagnostics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/__init__.py#L1) | `flagmega.abi.diagnostics` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/diagnostics/diagnostic_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L1) | `flagmega.abi.diagnostics` | 165 | 1 | 13 | 2 | 1 | 7 |
| [`src/flagmega/abi/diagnostics/trace_schema.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1) | `flagmega.abi.diagnostics` | 107 | 0 | 3 | 6 | 1 | 17 |
| [`src/flagmega/abi/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/__init__.py#L1) | `flagmega.abi.formats` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/formats/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/__init__.py#L1) | `flagmega.abi.formats` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/formats/iq4_xs_q8_1/contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1) | `flagmega.abi.formats` | 83 | 0 | 3 | 9 | 2 | 6 |
| [`src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1) | `flagmega.abi.formats` | 227 | 3 | 19 | 6 | 3 | 6 |
| [`src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L1) | `flagmega.abi.formats` | 50 | 0 | 4 | 2 | 2 | 5 |
| [`src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L1) | `flagmega.abi.formats` | 182 | 1 | 12 | 2 | 3 | 9 |
| [`src/flagmega/abi/formats/q4_0/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/__init__.py#L1) | `flagmega.abi.formats` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/formats/q4_0/planar_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L1) | `flagmega.abi.formats` | 89 | 0 | 5 | 2 | 2 | 9 |
| [`src/flagmega/abi/formats/q4_0/routed_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1) | `flagmega.abi.formats` | 69 | 0 | 3 | 4 | 2 | 10 |
| [`src/flagmega/abi/formats/q8_0/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/__init__.py#L1) | `flagmega.abi.formats` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/formats/q8_0/schedule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L1) | `flagmega.abi.formats` | 100 | 0 | 3 | 2 | 3 | 8 |
| [`src/flagmega/abi/memory/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/__init__.py#L1) | `flagmega.abi.memory` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/memory/descriptor_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1) | `flagmega.abi.memory` | 149 | 1 | 9 | 5 | 1 | 10 |
| [`src/flagmega/abi/memory/function_pool_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1) | `flagmega.abi.memory` | 490 | 0 | 15 | 9 | 3 | 14 |
| [`src/flagmega/abi/memory/pool_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1) | `flagmega.abi.memory` | 116 | 0 | 5 | 4 | 2 | 8 |
| [`src/flagmega/abi/memory/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1) | `flagmega.abi.memory` | 170 | 0 | 7 | 6 | 3 | 8 |
| [`src/flagmega/abi/memory/readonly_scalars.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L1) | `flagmega.abi.memory` | 92 | 1 | 4 | 1 | 1 | 11 |
| [`src/flagmega/abi/memory/residency_contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1) | `flagmega.abi.memory` | 43 | 0 | 2 | 6 | 1 | 1 |
| [`src/flagmega/abi/memory/resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L1) | `flagmega.abi.memory` | 77 | 1 | 1 | 3 | 2 | 7 |
| [`src/flagmega/abi/native/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/__init__.py#L1) | `flagmega.abi.native` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/native/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1) | `flagmega.abi.native` | 86 | 1 | 4 | 7 | 1 | 7 |
| [`src/flagmega/abi/native/cpu_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1) | `flagmega.abi.native` | 196 | 0 | 6 | 7 | 1 | 13 |
| [`src/flagmega/abi/native/ggml.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/ggml.py#L1) | `flagmega.abi.native` | 6 | 0 | 0 | 3 | 0 | 0 |
| [`src/flagmega/abi/native/program_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1) | `flagmega.abi.native` | 153 | 6 | 7 | 11 | 2 | 8 |
| [`src/flagmega/abi/native/program_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L1) | `flagmega.abi.native` | 76 | 0 | 2 | 3 | 2 | 11 |
| [`src/flagmega/abi/native/program_validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L1) | `flagmega.abi.native` | 219 | 0 | 5 | 2 | 13 | 17 |
| [`src/flagmega/abi/package/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/__init__.py#L1) | `flagmega.abi.package` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/package/call_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1) | `flagmega.abi.package` | 951 | 0 | 13 | 8 | 11 | 12 |
| [`src/flagmega/abi/package/call_encoding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L1) | `flagmega.abi.package` | 100 | 0 | 4 | 2 | 1 | 14 |
| [`src/flagmega/abi/package/dim_format.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1) | `flagmega.abi.package` | 192 | 0 | 11 | 10 | 3 | 15 |
| [`src/flagmega/abi/package/distributed_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1) | `flagmega.abi.package` | 167 | 1 | 4 | 4 | 2 | 6 |
| [`src/flagmega/abi/package/distribution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L1) | `flagmega.abi.package` | 191 | 0 | 6 | 3 | 3 | 15 |
| [`src/flagmega/abi/package/launch_attestation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1) | `flagmega.abi.package` | 47 | 1 | 3 | 7 | 4 | 2 |
| [`src/flagmega/abi/package/materialization_contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L1) | `flagmega.abi.package` | 64 | 1 | 4 | 2 | 0 | 1 |
| [`src/flagmega/abi/package/package_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1) | `flagmega.abi.package` | 194 | 2 | 9 | 9 | 6 | 9 |
| [`src/flagmega/abi/package/package_plan.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1) | `flagmega.abi.package` | 152 | 0 | 5 | 23 | 10 | 18 |
| [`src/flagmega/abi/package/runtime_binding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1) | `flagmega.abi.package` | 729 | 0 | 22 | 19 | 12 | 16 |
| [`src/flagmega/abi/package/safe_expr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1) | `flagmega.abi.package` | 169 | 2 | 7 | 5 | 0 | 12 |
| [`src/flagmega/abi/package/vectorization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1) | `flagmega.abi.package` | 260 | 0 | 7 | 13 | 6 | 18 |
| [`src/flagmega/abi/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/__init__.py#L1) | `flagmega.abi.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/platforms/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/__init__.py#L1) | `flagmega.abi.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/platforms/ascend/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1) | `flagmega.abi.platforms` | 127 | 0 | 7 | 4 | 1 | 6 |
| [`src/flagmega/abi/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/__init__.py#L1) | `flagmega.abi.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/platforms/nvidia/gqa_decode_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L1) | `flagmega.abi.platforms` | 50 | 1 | 2 | 2 | 0 | 2 |
| [`src/flagmega/abi/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/__init__.py#L1) | `flagmega.abi.platforms` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L1) | `flagmega.abi.platforms` | 53 | 0 | 3 | 3 | 0 | 9 |
| [`src/flagmega/abi/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/__init__.py#L1) | `flagmega.abi.programs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/programs/attention_mesh.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/attention_mesh.py#L1) | `flagmega.abi.programs` | 13 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/abi/programs/composition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L1) | `flagmega.abi.programs` | 97 | 0 | 2 | 2 | 3 | 17 |
| [`src/flagmega/abi/programs/contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1) | `flagmega.abi.programs` | 200 | 0 | 8 | 14 | 4 | 14 |
| [`src/flagmega/abi/programs/counter_lifetime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L1) | `flagmega.abi.programs` | 103 | 0 | 4 | 2 | 5 | 11 |
| [`src/flagmega/abi/programs/dependencies.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1) | `flagmega.abi.programs` | 155 | 0 | 3 | 4 | 6 | 13 |
| [`src/flagmega/abi/programs/g32_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1) | `flagmega.abi.programs` | 8 | 0 | 0 | 6 | 0 | 0 |
| [`src/flagmega/abi/programs/kernel_dispatch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1) | `flagmega.abi.programs` | 98 | 0 | 3 | 4 | 2 | 4 |
| [`src/flagmega/abi/programs/kernel_materialization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L1) | `flagmega.abi.programs` | 502 | 0 | 12 | 2 | 9 | 15 |
| [`src/flagmega/abi/programs/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L1) | `flagmega.abi.programs` | 153 | 0 | 4 | 2 | 6 | 13 |
| [`src/flagmega/abi/programs/pipeline_function_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/pipeline_function_abi.py#L1) | `flagmega.abi.programs` | 82 | 0 | 2 | 1 | 2 | 16 |
| [`src/flagmega/abi/programs/prefetch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefetch.py#L1) | `flagmega.abi.programs` | 23 | 1 | 0 | 2 | 0 | 0 |
| [`src/flagmega/abi/programs/prefill_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1) | `flagmega.abi.programs` | 195 | 0 | 20 | 12 | 5 | 3 |
| [`src/flagmega/abi/programs/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1) | `flagmega.abi.programs` | 280 | 0 | 13 | 11 | 3 | 12 |
| [`src/flagmega/abi/programs/schedule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1) | `flagmega.abi.programs` | 331 | 0 | 4 | 6 | 7 | 14 |
| [`src/flagmega/abi/programs/sequence_launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1) | `flagmega.abi.programs` | 113 | 4 | 4 | 5 | 3 | 8 |
| [`src/flagmega/abi/programs/shared_expert.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_expert.py#L1) | `flagmega.abi.programs` | 68 | 0 | 1 | 2 | 5 | 9 |
| [`src/flagmega/abi/programs/shared_pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_pipeline.py#L1) | `flagmega.abi.programs` | 51 | 0 | 1 | 2 | 1 | 7 |
| [`src/flagmega/abi/programs/shared_validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L1) | `flagmega.abi.programs` | 64 | 1 | 3 | 2 | 4 | 10 |
| [`src/flagmega/abi/programs/validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1) | `flagmega.abi.programs` | 1208 | 0 | 42 | 3 | 20 | 18 |
| [`src/flagmega/abi/states/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/__init__.py#L1) | `flagmega.abi.states` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/abi/states/dsa_indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L1) | `flagmega.abi.states` | 121 | 1 | 10 | 2 | 3 | 6 |
| [`src/flagmega/abi/states/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1) | `flagmega.abi.states` | 229 | 2 | 20 | 4 | 4 | 5 |
| [`src/flagmega/abi/states/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L1) | `flagmega.abi.states` | 153 | 1 | 14 | 2 | 4 | 7 |
| [`src/flagmega/abi/states/paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1) | `flagmega.abi.states` | 263 | 1 | 15 | 5 | 3 | 9 |
| [`src/flagmega/abi/states/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L1) | `flagmega.abi.states` | 69 | 1 | 8 | 2 | 2 | 2 |
| [`src/flagmega/abi/states/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1) | `flagmega.abi.states` | 74 | 0 | 5 | 5 | 1 | 7 |
| [`src/flagmega/abi/states/tensor_pack.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L1) | `flagmega.abi.states` | 67 | 0 | 2 | 2 | 2 | 5 |

## Module inventory

??? note "src/flagmega/abi/__init__.py"

    [`src/flagmega/abi/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/__init__.py#L1)

    Execution contracts shared by compiler and runtime.

    **Internal imports**

    - [`flagmega.abi.memory.resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L1)
    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)

??? note "src/flagmega/abi/diagnostics/__init__.py"

    [`src/flagmega/abi/diagnostics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/__init__.py#L1)

??? note "src/flagmega/abi/diagnostics/diagnostic_resources.py"

    [`src/flagmega/abi/diagnostics/diagnostic_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L1)

    Bound diagnostic native resource proofs.

    **Classes**

    - [`BoundDiagnosticEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L98)
        - Fields `_entry: str`, `_pins: tuple[str, ...]`, `_payload: str`, `_seal: object`
        - [`require_bound(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L104) · C901 2
        - [`verify_identity(self, compiled)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L108) · C901 7 · Verify byte identities before reading the driver-loading launcher.
        - [`verify(self, compiled, resources, grid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L138) · C901 4
        - [`policy_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L160) · C901 1

    **Functions and methods**

    - [`_error(message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L15) · C901 1
    - [`_sha(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L18) · C901 2
    - [`_object(value, keys, label)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L23) · C901 2
    - [`_pin(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L28) · C901 3
    - [`_read(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L36) · C901 3
    - [`_json(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L46) · C901 3
    - [`_plain(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L55) · C901 4
    - [`_same_typed_value(actual, expected, *, types_only=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L64) · C901 6 · Compare JSON leaf types without treating bool/int/float as aliases.
    - [`_require_driver_counter_types(compiled, *, required)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L86) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/diagnostics/trace_schema.py"

    [`src/flagmega/abi/diagnostics/trace_schema.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)

    Schemas and validation for package instrumentation options.

    **Functions and methods**

    - [`validate_triton_trace_option(config, *, target, codegen_backend='triton', emit_executable=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L11) · C901 10
    - [`_validate_census_option(config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L39) · C901 17
    - [`validate_cpp_operator_profile_option(mode, *, target, codegen_backend='cpp', emit_executable=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L91) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/formats/__init__.py"

    [`src/flagmega/abi/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/__init__.py#L1)

??? note "src/flagmega/abi/formats/iq4_xs_q8_1/__init__.py"

    [`src/flagmega/abi/formats/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/__init__.py#L1)

??? note "src/flagmega/abi/formats/iq4_xs_q8_1/contract.py"

    [`src/flagmega/abi/formats/iq4_xs_q8_1/contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)

    Versioned descriptors for IQ4/Q8 graph contracts.

    **Functions and methods**

    - [`parameter_alignments(family, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L18) · C901 4 · Graph's TIR materializer applies these kernel-owned ABI requirements.
    - [`selected_parameter_alignments(family, attrs, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L40) · C901 6 · Read the native alignment requirements of a selected IQ4/Q8 call.
    - [`supports_projection_shape(n, k, mode, *, rows=1, head_dim=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L72) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.formats.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/iq4_xs_q8_1.py#L1)

??? note "src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py"

    [`src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)

    Launch recipe wire contracts shared by IQ4/Q8 codegen and runtime.

    **Classes**

    - [`PersistentRowLaunchRecipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L31) · Bases `TaskLaunchRecipe`
        - Fields `token_rows: int = 1`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L34) · C901 3
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L46) · C901 2
        - [`from_data(cls, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L59) · C901 2
    - [`TransportRowLaunchRecipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L68) · Bases `TaskLaunchRecipe`
        - Fields `capacity: int = 2`, `whole_row: bool = False`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L71) · C901 3
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L86) · C901 1
        - [`from_data(cls, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L89) · C901 2
    - [`OccupancyStagingRowLaunchRecipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L100) · Bases `TaskLaunchRecipe`
        - Fields `capacity: int = 2`, `transport_kind: str = 'cp_async'`, `register_budget: int = 56`, `token_rows: int = 2`, `cta_warps: int = 8`, `consumer_warps: int | None = None`, `producer_warps: int | None = None`, `producer_transport: str | None = None`
        - [`explicit_split(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L111) · C901 1
        - [`compile_warps(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L115) · C901 3
        - [`stage_columns(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L124) · C901 2
        - [`column_banked(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L130) · C901 1
        - [`columns_per_bank(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L134) · C901 2
        - [`bank_columns(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L140) · C901 1
        - [`ring_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L144) · C901 2
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L151) · C901 6
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L186) · C901 4
        - [`from_data(cls, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L209) · C901 2

    **Functions and methods**

    - [`_recipe_identity(schema: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L14) · C901 1
    - [`_row_ctas_per_sm(max_ctas: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L220) · C901 1
    - [`register_iq4_q8_launch_recipes() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L224) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py"

    [`src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L1)

    SM120 warp-per-row launch geometry and compile options.

    **Functions and methods**

    - [`variant_for(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L19) · C901 1
    - [`launch_parameters(family, variant=None, *, rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L22) · C901 5
    - [`compile_options(family, variant=None, *, rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L44) · C901 1
    - [`recipe(family, attrs, *, rows=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L48) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py"

    [`src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L1)

    The SM120 warp-row schedule, launch geometry and candidate contract.

    **Classes**

    - [`MultirowConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L39)
        - Fields `algorithm: str`, `num_warps: int`, `maxnreg: int`, `cache_mode: int`, `rows_per_warp: int = 1`, `pipelined: bool = False`, `k_split: int = 1`, `load_mode: int = 0`, `k_order: int = 0`, `min_ctas: int = 1`, `unroll: int = 0`, `stream_store: bool = False`, `packed_store: bool = True`, `q_evict_last: bool = True`
        - [`ptx_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L56) · C901 1
        - [`tile(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L60) · C901 1
        - [`shared_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L65) · C901 1
        - [`entry(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L69) · C901 1
        - [`constexprs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L72) · C901 3

    **Functions and methods**

    - [`_shape(family, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L31) · C901 2
    - [`variant_for(family, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L99) · C901 2
    - [`supports_shape(family, n, k, dtype=None, *, rows=1, head_dim=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L105) · C901 4
    - [`_config(family, shape, variant, *, head_dim=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L116) · C901 9
    - [`_warp_counts(config, variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L143) · C901 3
    - [`_register_budgets(family, variant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L152) · C901 3
    - [`parameters(family, attrs, *, rows=1, variant=None, num_warps=None, maxnreg=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L160) · C901 4

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)

??? note "src/flagmega/abi/formats/q4_0/__init__.py"

    [`src/flagmega/abi/formats/q4_0/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/__init__.py#L1)

??? note "src/flagmega/abi/formats/q4_0/planar_layout.py"

    [`src/flagmega/abi/formats/q4_0/planar_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L1)

    Readonly planar Q4 weight layout queries.

    **Functions and methods**

    - [`_parameter_arguments(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L15) · C901 4
    - [`_is_readonly_weight(module, weight_id, parameters, visiting=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L31) · C901 4
    - [`is_planar_q4_weight_candidate(module, weight_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L50) · C901 2 · A projection needs a dense, unsharded or replicated packed RHS.
    - [`planar_q4_0_weight_layout(module, weight_id, preferred_layout='row', tile_n=None, *, parameters=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L58) · C901 9 · Return the storage layout available to a constant-weight candidate.
    - [`_storage_layout(layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L87) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)

??? note "src/flagmega/abi/formats/q4_0/routed_layout.py"

    [`src/flagmega/abi/formats/q4_0/routed_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1)

    Planar Q4 expert bank layout and call bindings.

    **Functions and methods**

    - [`routed_planar_tile_n(parameters, rows, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L18) · C901 1 · Use the tiled layout when the row tiles and activation hoist fit.
    - [`_has_packable_type(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L24) · C901 2
    - [`planar_routed_q4_bindings(module, consumer, index, *, parameters=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L36) · C901 10 · Find the call operands to pack, or return None for runtime weights.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)

??? note "src/flagmega/abi/formats/q8_0/__init__.py"

    [`src/flagmega/abi/formats/q8_0/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/__init__.py#L1)

??? note "src/flagmega/abi/formats/q8_0/schedule.py"

    [`src/flagmega/abi/formats/q8_0/schedule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L1)

    Verification of vectorized Q8_0 launch views and partition requests.

    **Functions and methods**

    - [`q8_k256_tile(n, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L13) · C901 4 · Resolve the output tile for an admitted native Q8_0 shape.
    - [`verify_vectorized_q8_views(call, binding, plan, architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L24) · C901 6 · Check the typed named views before the emitter asserts load alignment.
    - [`verify_q8_schedule(module, abi, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L73) · C901 8

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)

??? note "src/flagmega/abi/memory/__init__.py"

    [`src/flagmega/abi/memory/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/__init__.py#L1)

??? note "src/flagmega/abi/memory/descriptor_resources.py"

    [`src/flagmega/abi/memory/descriptor_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)

    Function-local tensor-map backing resources and scalar-origin call ABI.

    **Classes**

    - [`DescriptorResources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L47) · Bases `list` · Ordered runtime specs with explicit, non-serialized rebasing contracts.
        - [`__init__(self, *, formal_origins=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L50) · C901 1
        - [`bind(self, spec, rebase_axis=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L58) · C901 10
        - [`_compatible_origin(base, candidate, axis)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L90) · C901 9
        - [`_binding(self, name, origin, axis)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L118) · C901 3
        - [`parameters(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L132) · C901 1
        - [`requests(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L142) · C901 1

    **Functions and methods**

    - [`origin_parameter(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L35) · C901 1
    - [`_entries(spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L39) · C901 1
    - [`_geometry(spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L43) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/memory/function_pool_abi.py"

    [`src/flagmega/abi/memory/function_pool_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)

    Preserve verified pool origins across reusable kernel-function boundaries.

    **Functions and methods**

    - [`expert_bank_pointer_binding(pool, abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L20) · C901 3 · Project a typed root directly, including the CUDA mapped device alias.
    - [`bank_row_strides(module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L31) · C901 6 · Dynamic bank rows have a stride; static grouped weights have none.
    - [`function_pool_origins(bindings, row_strides=None, *, entry=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L63) · C901 10 · Expose closed-call pool origins independently of signature savings.
    - [`_pool_candidates(bindings, callee, rows, row_strides, table_linear_symbol)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L100) · C901 6
    - [`_attach_record_affines(fields, groups, start, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L124) · C901 5
    - [`plan_function_pool_abis(bindings: Mapping[str, Mapping], row_strides: Mapping[str, int] | None=None, entry: str | None=None) -> tuple[dict, list]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L140) · C901 13 · Prove each physical argument's origin at every closed direct call.
    - [`_pool_binding_fields(candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L206) · C901 12
    - [`_origin(caller: Mapping, argument: Mapping, event: Mapping, row_strides: Mapping[str, int] | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L248) · C901 10
    - [`pool_parameter(storage: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L303) · C901 1
    - [`function_pool_aliases(plan: Mapping | None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L307) · C901 12
    - [`function_pool_signature(signature, plan: Mapping | None, *, has_tables: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L365) · C901 5
    - [`function_pool_actuals(caller, call, plan: Mapping | None, actuals: Mapping[str, str], *, has_tables: bool, row_index: str | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L380) · C901 6
    - [`constant_binding_value(module, buffer_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L411) · C901 4
    - [`pointer_binding(source, dtype, offset=0, stride=0, *, linear_source=None, linear_stride=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L426) · C901 2
    - [`typed_call_bindings(module, root, signature, callee, physical, pool_plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L434) · C901 14 · Use typed edges, pool frames and resource bindings, never emitted text.

    **Internal imports**

    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/memory/pool_abi.py"

    [`src/flagmega/abi/memory/pool_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1)

    Target-memory pool facts shared by call ABI and runtime binding.

    **Functions and methods**

    - [`memory_scope_count(module: IRModule, scope: MemorySharingScope) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L13) · C901 8 · Return physical instances of a target memory scope in one launch.
    - [`memory_scope_counts(module: IRModule, plan) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L39) · C901 1
    - [`is_runtime_pool_space(space) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L55) · C901 1
    - [`block_scope_stride(module: IRModule, scope: MemorySharingScope, scope_nbytes: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L68) · C901 2 · The byte stride between the per-block frames of one replicated pool.
    - [`emit_pool_scope_base(pool: Mapping[str, object], argument: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L82) · C901 6 · Select the current physical scope from one replicated byte pool.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/memory/readonly_layout.py"

    [`src/flagmega/abi/memory/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)

    Verified device byte permutations shared by FlagMega renderers.

    **Functions and methods**

    - [`readonly_roots(plan, buffer, seen=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L22) · C901 6 · Resolve every closed caller of a formal to canonical readonly roots.
    - [`apply_readonly_layout(pool, contract, module, *, schema=READONLY_DEVICE_LAYOUT_SCHEMA)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L41) · C901 8 · Validate all ranges, then permute fresh canonical bytes before any use.
    - [`owner_major_weight_records(plan, binding, n, k, stride)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L80) · C901 6
    - [`digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L125) · C901 1
    - [`validate_layout_data(codegen, *, module_semantic_hash=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L130) · C901 4 · Check the sealed device-layout/descriptor identity before pool mapping.
    - [`validate_layout_section(artifact, codegen, sections, module_semantic_hash)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L146) · C901 5
    - [`apply_cpp_readonly_layout(pool, contract, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L168) · C901 1 · Preserve the existing C++ artifact schema over the shared byte proof.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/memory/readonly_scalars.py"

    [`src/flagmega/abi/memory/readonly_scalars.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L1)

    Prove uniform readonly FP32 values without materializing tensor payloads.

    **Classes**

    - [`ReadonlyScalarAnalysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L16) · Invocation-local proof, never an assumption about a weight or parameter.
        - [`__init__(self, module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L24) · C901 1
        - [`float32_splat(self, buffer_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L31) · C901 4
        - [`_node_value(self, node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L44) · C901 11

    **Functions and methods**

    - [`annotate_readonly_scalars(calls, module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L80) · C901 5 · Attach proved values to fresh call bindings, leaving the physical ABI intact.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/memory/residency_contracts.py"

    [`src/flagmega/abi/memory/residency_contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)

    Versioned residency and compilation contracts for NVIDIA Q8 programs.

    **Functions and methods**

    - [`occupancy_barrier_abi(warps, *, explicit_split=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L27) · C901 1
    - [`four_row_v2_compile_options()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L31) · C901 1

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)

??? note "src/flagmega/abi/memory/resources.py"

    [`src/flagmega/abi/memory/resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L1)

    Execution package resource and layout contracts.

    **Classes**

    - [`ResourceContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L14)
        - Fields `compute_num_warps: int`, `resident_blocks_per_sm: int`, `registers_per_thread_limit: int = 255`, `register_file_capacity_per_sm: int = 65536`, `shared_memory_capacity_bytes: int = 227328`, `warp_size: int = 32`, `forbid_spills: bool = True`, `spill_tolerance_bytes: int = 0`, `requires_grid_wide_sync: bool = False`, `cooperative_launch_admission: bool = True`, `available_sm_count: int | None = None`, `reports_ptxas_resource_fields: bool = True`, `diagnostic_resources: BoundDiagnosticEntry | None = None`, `uses_gpu_occupancy: bool = True`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L53) · C901 7

    **Internal imports**

    - [`flagmega.abi.diagnostics.diagnostic_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/native/__init__.py"

    [`src/flagmega/abi/native/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/__init__.py#L1)

??? note "src/flagmega/abi/native/config.py"

    [`src/flagmega/abi/native/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)

    C++ source configuration shared with implementation selection.

    **Classes**

    - [`CppCodegenConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L15) · Tuning values shared by every entry in one C++ source package.
        - Fields `block_threads: int | None = None`, `tiled_depth: int = 2`, `use_sme: bool = True`, `sme_slots: int = 4`, `sme_pad: int = 0`, `qkv_tiled: bool = False`, `qkv_hoist: bool = False`, `qkv_pair: bool = True`, `narrow_loads: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L28) · C901 7
        - [`from_data(cls, data: Mapping[str, object]) -> CppCodegenConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L42) · C901 2
        - [`from_env_or_defaults(cls, env: Mapping[str, str] | None=None) -> CppCodegenConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L48) · C901 4

    **Functions and methods**

    - [`validate_cpp_max_registers(value: int | None, *, target: str, codegen_backend: str='cpp', emit_executable: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L73) · C901 4 · Reject unsupported resource requests before compilation or output writes.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/native/cpu_policy.py"

    [`src/flagmega/abi/native/cpu_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)

    CPU execution-policy contract shared by the target, codegen and runtime.

    **Functions and methods**

    - [`default_cpu_worker_count() -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L54) · C901 2
    - [`validate_cpu_execution_policy(policy: str, worker_count: int | None) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L62) · C901 6
    - [`validate_weight_quantization_contract(quantization: object, policy: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L80) · C901 4 · Return the declared weight quantization, checked against the policy.
    - [`codegen_content_sha256(codegen: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L94) · C901 2
    - [`verify_cpp_codegen_content(codegen: Mapping[str, object], *, target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L115) · C901 13
    - [`_verify_cpu_build_contract(contract, codegen, required_isa)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L156) · C901 10

    **Internal imports**

    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/abi/native/ggml.py"

    [`src/flagmega/abi/native/ggml.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/ggml.py#L1)

    Text format identifiers for the ggml-flagos CPU provider.

??? note "src/flagmega/abi/native/program_abi.py"

    [`src/flagmega/abi/native/program_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)

    Closed native serial program ABI; shared by codegen and ctypes runtime.

    **Classes**

    - [`ArgTag`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L17) · Bases `enum.IntEnum`
        - Fields `POINTER = 1`, `BOOL = 2`, `I32 = 3`, `U32 = 4`, `I64 = 5`, `U64 = 6`, `F32 = 7`
    - [`ArgSlot`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L33) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('tag', ctypes.c_uint32), ('reserved', ctypes.c_uint32), ('payload', ctypes.c_uint64)]`
    - [`ResourceRecord`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L37) · Bases `ctypes.Structure`
        - Fields `_fields_ = [(name, ctypes.c_uint32) for name in ('version', 'record_bytes', 'entry_id', 'device', 'cc_major', 'cc_minor', 'sm_count', 'warp_size', 'registers_per_thread', 'max_threads_per_block', 'block_threads', 'resident_blocks_per_sm', 'cooperative_supported', 'reserved')]`
    - [`ProgramRow`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L128) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('args', ctypes.POINTER(ArgSlot)), ('arg_count', ctypes.c_uint32), ('reserved', ctypes.c_uint32)]`
    - [`PlanStage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L133) · Bases `enum.IntEnum`
        - Fields `PREVALIDATE = 1`, `RESET = 2`, `LAUNCH = 3`, `COMPLETE = 4`
    - [`PlanResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L140) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('version', ctypes.c_uint32), ('record_bytes', ctypes.c_uint32), ('ordinal', ctypes.c_uint32), ('stage', ctypes.c_uint32), ('status', ctypes.c_int32), ('submitted', ctypes.c_uint32), ('reserved0', ctypes.c_uint32), ('reserved1', ctypes.c_uint32)]`

    **Functions and methods**

    - [`canonical_json(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L45) · C901 1
    - [`identity(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L49) · C901 1
    - [`slot(tag, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L53) · C901 8 · No tensor conversion or device scalar reads; exact closed scalar domain.
    - [`runtime_dimension_formal(name, bounds)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L78) · C901 1 · Transport dimensions in signed host slots and narrow at the device boundary.
    - [`external_span_expression(edge, itemsize)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L85) · C901 3 · Describe the addressable bytes of a compact runtime view in scalar bytes.
    - [`runtime_dimension_values(values, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L96) · C901 4 · Decode the declared dimension slots for native preflight and view spans.
    - [`validate_slots(slots, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L108) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/abi/native/program_profile.py"

    [`src/flagmega/abi/native/program_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L1)

    Variable-grid per-invocation diagnostics; no fixed-grid census reuse.

    **Functions and methods**

    - [`configure_descriptor(original, mode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L14) · C901 11
    - [`validate_observation(profile, scope, *, count, dropped, observed_warps, grid, records=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L64) · C901 6

    **Internal imports**

    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)

??? note "src/flagmega/abi/native/program_validation.py"

    [`src/flagmega/abi/native/program_validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L1)

    Cross-check native launch descriptors against typed signature roots and IR.

    **Functions and methods**

    - [`_require(condition, message=_PLAN_ERROR)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L34) · C901 2
    - [`verify_native_programs(codegen, module, *, package=None, config=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L39) · C901 2 · Verify the manifest, program proof, typed roots, and diagnostic ranges.
    - [`_verify_native_programs(codegen, module, package, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L48) · C901 17
    - [`_verify_native_entries(entries, request_by_call, config, *, is_amd=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L165) · C901 7
    - [`_verify_profile(profile, programs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L197) · C901 2

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.native.program_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.counter_epoch_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/counter_epoch_plan.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.program_execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_execution.py#L1)

??? note "src/flagmega/abi/package/__init__.py"

    [`src/flagmega/abi/package/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/__init__.py#L1)

??? note "src/flagmega/abi/package/call_abi.py"

    [`src/flagmega/abi/package/call_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)

    Concrete call-site ABI for bufferized Triton execution functions.

    **Functions and methods**

    - [`describe_function_call_abi(module: IRModule, *, function_name: str | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L50) · C901 10 · Describe one bufferized function without reconstructing model roles.
    - [`dynamic_grid_expressions(recipe: TaskLaunchRecipe) -> list[object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L208) · C901 2
    - [`_symbolic_program_launches(module, function_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L215) · C901 4
    - [`describe_kernel_call_abis(module: IRModule, *, function_name: str | None=None) -> tuple[dict[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L233) · C901 12 · Bind every selected kernel call to its actual physical buffers.
    - [`_execution_kernel_call_abi(module, plan, call, pool_scope_counts) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L380) · C901 7
    - [`_transfer_pipeline_abi(dispatch, shared_buffers) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L458) · C901 6 · Serialize selected transfer resources without a target/model lookup.
    - [`_nested_event(plan, call_id, callee, arguments, results, memory_pools, pool_scope_counts) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L536) · C901 2
    - [`describe_local_buffer_abi(buffer, plan=None, *, pool_scope_count: int=1) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L593) · C901 4 · Serialize the per-owner view which an ordinary kernel consumes.
    - [`_describe_local_buffer_abi_base(buffer) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L620) · C901 9 · Derive immutable-buffer local ABI fields without retaining BufferPlan.
    - [`_with_memory_space_abi(abi, buffer, plan, pool_scope_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L804) · C901 8
    - [`_bind_parameter(plan, call_id, formal, actual_node_id, actual_buffer_ids, pool_scope_counts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L846) · C901 4
    - [`_function_value_binding(plan, node_id, buffer_ids, pool_scope_counts) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L892) · C901 1
    - [`_buffer_edge(plan, formal: str, actual: str, pool_scope_counts) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L914) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1)
    - [`flagmega.abi.memory.readonly_scalars`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_scalars.py#L1)
    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.abi.package.distributed_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.programs.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/abi/package/call_encoding.py"

    [`src/flagmega/abi/package/call_encoding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L1)

    Call identities and verified arguments for source template encoders.

    **Functions and methods**

    - [`call_runtime_arguments(raw) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L11) · C901 14
    - [`call_symbol(function_name: str, ordinal: int, call_id: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L42) · C901 1
    - [`call_metadata(raw, function_name, ordinal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L52) · C901 4
    - [`encoder_arguments(raw, family, owned_pool_origins, readonly_device_views)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_encoding.py#L85) · C901 8

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/package/dim_format.py"

    [`src/flagmega/abi/package/dim_format.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)

    Emit FlagMega :class:`Dimension`/:class:`LogicalExpr` trees for source emission.

    **Functions and methods**

    - [`emit_dimension(value: Dimension, *, symbols: Mapping[str, str] | None=None, mode: str='triton') -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L23) · C901 2 · Render integer algebra for a Triton device or Python host expression.
    - [`emit_cpp_dimension(value: Dimension, *, symbols: Mapping[str, str] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L32) · C901 1 · Render C++ integer algebra with floor and ceil rounding for positive divisors.
    - [`emit_host_grid(symbol, expressions, symbols)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L37) · C901 1 · Produce the Python grid function shared by source emission and verification.
    - [`_division(op, lhs, rhs, mode, *, nonnegative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L47) · C901 6
    - [`_select(condition, yes, no, mode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L67) · C901 3
    - [`_dimension(value, symbols, mode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L75) · C901 15
    - [`_emit_symbol(value: DimVar, symbols: Mapping[str, str] | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L124) · C901 3
    - [`emit_logical(value: LogicalExpr, *, symbols: Mapping[str, str] | None=None, mode: str='triton') -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L133) · C901 2 · Render a scalar predicate over dimensions for Triton or the Python host.
    - [`emit_cpp_logical(value: LogicalExpr, *, symbols: Mapping[str, str] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L142) · C901 1 · Render a C++ scalar predicate over dimensions.
    - [`_logical(value, symbols, mode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L147) · C901 5
    - [`emit_triton_scalar_type(dtype: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L184) · C901 2 · Return Triton's spelling for one serialized scalar dtype.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.logical_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/logical_expr.py#L1)

??? note "src/flagmega/abi/package/distributed_abi.py"

    [`src/flagmega/abi/package/distributed_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1)

    Target-neutral local-shard ABI used by Triton source renderers.

    **Classes**

    - [`DistributedBufferABI`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L23) · Physical view of one buffer from one placement owner.
        - Fields `buffer_id: str`, `storage_kind: DistributedBufferStorageKind`, `owner_index: int`, `owner_coordinates: tuple[int, ...]`, `logical_shape: tuple[int, ...]`, `local_capacity_shape: tuple[int, ...]`, `active_shape: tuple[int, ...]`, `component_offset_elements: int`, `partial_axes: tuple[int, ...]`, `partial_group_owner_indices: tuple[int, ...]`, `_descriptor: object`, `_storage_descriptor: object`
        - [`logical_axis_coordinate(self, axis: int, local_coordinate: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L39) · C901 3 · Return the logical tensor coordinate represented by a local index.
        - [`storage_axis_coordinate(self, axis: int, local_coordinate: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L55) · C901 4 · Return the coordinate used by this buffer's physical pointer.

    **Functions and methods**

    - [`distributed_buffer_abi(buffer: BufferDescriptor, owner_index: int) -> DistributedBufferABI`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L72) · C901 6 · Bind a bufferized distributed value to a placement owner.
    - [`_linear_owner_index(coordinates: tuple[int, ...], hierarchy: tuple[int, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L152) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/package/distribution.py"

    [`src/flagmega/abi/package/distribution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L1)

    Target-neutral executable distribution contracts for Triton providers.

    **Functions and methods**

    - [`dense_matmul_distribution_contract(node: Node, module) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L21) · C901 15 · Describe the exact executable distribution schedule of a dense MatMul.
    - [`_require_reduction_split(value: DistributedType, reduction_axis: int, partial_axes: tuple[int, ...], node_id: str, role: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L122) · C901 3 · Verify only the semantic K relation needed to produce a partial.
    - [`_split_axes(policy) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L152) · C901 3
    - [`is_non_replicated_type(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L160) · C901 3 · Return whether an IR type carries split or partial runtime storage.
    - [`non_replicated_value_ids(module: IRModule) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L178) · C901 1
    - [`requires_distributed_grid(module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distribution.py#L182) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)

??? note "src/flagmega/abi/package/launch_attestation.py"

    [`src/flagmega/abi/package/launch_attestation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)

    Identity of backend launch facts persisted beside the execution ABI.

    **Classes**

    - [`VerifiedExecutionPackage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L28)
        - Fields `abi: ExecutionPackageDescriptor`, `launch_contract_sha256: str`

    **Functions and methods**

    - [`launch_facts(codegen, semantic_hash)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L33) · C901 1
    - [`launch_identity(codegen, semantic_hash)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L38) · C901 1
    - [`verify_launch_identity(codegen, module, *, package=None, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L42) · C901 2

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/package/materialization_contract.py"

    [`src/flagmega/abi/package/materialization_contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L1)

    Semantic versions for the evaluator and readonly writer used by reuse proofs.

    **Classes**

    - [`MaterializationContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L32)
        - Fields `schema: str`, `byteorder: str`, `writer_version: str`, `op_versions: Mapping[str, str]`, `supported_scalar_dtypes: tuple[str, ...]`
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L39) · C901 1
        - [`digest(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L48) · C901 1

    **Functions and methods**

    - [`_digest(data: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L52) · C901 1
    - [`current_materialization_contract() -> MaterializationContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L57) · C901 1

??? note "src/flagmega/abi/package/package_descriptor.py"

    [`src/flagmega/abi/package/package_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)

    Backend-independent execution package description and serialization.

    **Classes**

    - [`ExecutionPackageDescriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L23)
        - Fields `schema: str`, `target_platform: str`, `target_architecture: str`, `entry: str`, `reachable_functions: tuple[str, ...]`, `root_schedule: Mapping[str, object]`, `runtime_bindings: Mapping[str, Mapping[str, object]]`, `owned_pool_origins: Mapping[str, object]`, `package_plan: Mapping[str, object]`, `launch_contract: Mapping[str, object]`, `cooperative_grid: bool`, `capability_snapshot: Mapping[str, object]`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L37) · C901 9
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L62) · C901 1
        - [`source_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L65) · C901 1 · Make a mutable projection while retaining the original ABI sequence types.
        - [`from_data(cls, data: Mapping[str, object]) -> ExecutionPackageDescriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L70) · C901 2
    - [`_FrozenList`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L76) · Bases `tuple` · Retain the source ABI's distinction between arrays and tuples.

    **Functions and methods**

    - [`_freeze(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L80) · C901 4
    - [`_thaw(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L90) · C901 4
    - [`describe_execution_package(module: IRModule, *, pool_function_arguments: bool=True, capability_snapshot: Mapping[str, object] | None=None) -> ExecutionPackageDescriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L100) · C901 5 · Project the verified TIR and its selected launch plan into a portable ABI.
    - [`_verify_package_call_closure(package_plan: Mapping[str, object], bindings: Mapping[str, Mapping[str, object]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L153) · C901 3
    - [`_call_closure(values, *, source: str) -> dict[str, tuple[str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L176) · C901 3 · Return an order-independent implementation closure keyed by call id.

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/package/package_plan.py"

    [`src/flagmega/abi/package/package_plan.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)

    Serialized target-owned package-plan contract.

    **Functions and methods**

    - [`require_package_plan(module, kind: str) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L22) · C901 3
    - [`plain_package_value(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L38) · C901 7 · Convert frozen checkpoint values into JSON-safe descriptor data.
    - [`selected_task_recipe(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L72) · C901 1
    - [`task_recipe(parameters, result_type, *, node_id=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L75) · C901 4
    - [`verify_program_mesh(module, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L92) · C901 18 · A request cannot merge dynamic calls or reinterpret stale owner types.

    **Internal imports**

    - [`flagmega.abi.package.vectorization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)
    - [`flagmega.abi.programs.attention_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/attention_mesh.py#L1)
    - [`flagmega.abi.programs.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/abi/package/runtime_binding.py"

    [`src/flagmega/abi/package/runtime_binding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)

    Bind bufferized function storage to stable Triton pointer arguments.

    **Functions and methods**

    - [`runtime_dimension_arguments(binding) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L29) · C901 1 · Map ABI symbols to their physical scalar parameters in canonical order.
    - [`describe_function_runtime_binding(module: IRModule, *, function_name: str | None=None, call_abi: dict[str, object] | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L34) · C901 10 · Attach every call buffer to an external or pooled pointer root.
    - [`_buffer_logical_shape(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L153) · C901 3
    - [`_runtime_shape_binding(plan, function_plan, value_bindings, call_abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L161) · C901 7
    - [`_used_storages(plan, call_abi, value_bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L204) · C901 8
    - [`_bind_runtime_pools(module, plan, name, used_storages, pool_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L239) · C901 8
    - [`_bind_call_buffers(module, plan, name, call_abi, pool_by_storage, argument_by_physical)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L299) · C901 16
    - [`_make_pool_abi_scope_local(plan, abi: dict[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L372) · C901 2
    - [`_bind_view_offset(module, plan, abi, pools, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L382) · C901 6
    - [`_is_runtime_pool_storage(plan, storage: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L407) · C901 1
    - [`_resolve_runtime_root(module: IRModule, plan, abi: dict[str, object], buffer_id: str, pool_by_storage: dict[str, str], argument_by_physical: dict[str, str]) -> tuple[str | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L415) · C901 4
    - [`_scalar_immediate(module: IRModule, plan, buffer_id: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L434) · C901 8
    - [`_reserved_argument_name(value: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L518) · C901 1
    - [`_argument_stem(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L522) · C901 1
    - [`_moved_stem(stem: str, generated: frozenset[str]=frozenset()) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L527) · C901 2 · The spelling a name must move to when generated code binds or forbids it.
    - [`_external_argument_candidates(plan, function_name: str) -> list[tuple[tuple[str, str, int], str, tuple[str, str]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L534) · C901 5 · Each buffer of a function that gets its own runtime argument, with the spelling it asks for.
    - [`_package_argument_names(plan) -> tuple[dict[str, dict[tuple[str, str, int], str]], dict[str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L565) · C901 9 · Assign every function's runtime-argument and pool names in one pass.
    - [`_loop_induction_variable(module: IRModule, value_id: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L641) · C901 4 · Return the loop variable name when a value is a body's induction formal.
    - [`_callee_pool_storages(plan, name: str, seen: frozenset[str]=frozenset()) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L652) · C901 7 · Return every runtime pool storage a callee and its callees touch.
    - [`_dimension_symbols(module, expression, function_name=None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L675) · C901 5 · Bind a dimension expression's symbols to generated source names.
    - [`_owning_region(module, node_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L706) · C901 4 · Return the loop-body function whose closure contains this node.
    - [`_local_induction_formal(module, function_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L719) · C901 5 · Return this function's induction formal when it is a loop body.

    **Internal imports**

    - [`flagmega.abi.memory.pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/pool_abi.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.logical_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/logical_expr.py#L1)

??? note "src/flagmega/abi/package/safe_expr.py"

    [`src/flagmega/abi/package/safe_expr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)

    Interpret integer address expressions and optional predicates emitted by codegen.

    **Classes**

    - [`SafeExpressionError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L16) · Bases `ValueError` · Raised when an expression uses unsupported syntax, operators, or names.
    - [`CompiledArithmeticExpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L60)
        - Fields `node: ast.expr`, `allow_broadcast_subscript: bool = False`, `allow_bitwise_and_compare: bool = False`, `allow_min_max: bool = False`, `allow_boolean_literals: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L67) · C901 1
        - [`_validate(self, node: ast.expr, *, arithmetic_operand: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L70) · C901 10
        - [`evaluate(self, env: Mapping[str, Any]) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L112) · C901 1
        - [`_evaluate(self, node: ast.expr, env: Mapping[str, Any]) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L115) · C901 12

    **Functions and methods**

    - [`_require_arithmetic_operands(*values: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L40) · C901 3
    - [`_is_broadcast_slice(node: ast.expr) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L46) · C901 3
    - [`parse_arithmetic_expr(source: str, *, allow_broadcast_subscript: bool=False, allow_bitwise_and_compare: bool=False, allow_min_max: bool=False, allow_boolean_literals: bool=False) -> CompiledArithmeticExpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L153) · C901 2

??? note "src/flagmega/abi/package/vectorization.py"

    [`src/flagmega/abi/package/vectorization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L1)

    Typed AutoVectorize decisions lowered to executable Triton schedules.

    **Functions and methods**

    - [`vectorization_contract(node: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L32) · C901 18 · Return the normalized, semantic vector-layout contract for ``node``.
    - [`_arithmetic_result_lanes(node: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L135) · C901 3
    - [`_vectorized_matmul_contract(node: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L150) · C901 6
    - [`elementwise_work_size(tensor: TensorType, contract: Mapping[str, object]) -> int | Dimension`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L183) · C901 5 · Count the selected scalar traversal, including aligned outer tails.
    - [`configured_vector_schedule(contract: Mapping[str, object], *, lowering: str, **physical: object) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L198) · C901 1 · Build the serializable proof that a target candidate consumes a layout.
    - [`consumed_vector_contracts(module, requirements: Mapping[str, tuple[str, str]]) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L213) · C901 3 · Return contracts only when every fused semantic boundary is vector-legal.
    - [`require_vector_schedule(parameters: Mapping[str, object], node_id: str) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L233) · C901 3 · Reject the historical metadata-only vectorization failure mode.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/contracts.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/abi/platforms/__init__.py"

    [`src/flagmega/abi/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/__init__.py#L1)

??? note "src/flagmega/abi/platforms/ascend/__init__.py"

    [`src/flagmega/abi/platforms/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/__init__.py#L1)

??? note "src/flagmega/abi/platforms/ascend/geometry.py"

    [`src/flagmega/abi/platforms/ascend/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1)

    Ascend hardware geometry and launch parameter contracts.

    **Functions and methods**

    - [`ascend_small_block_tile_n(width: int, base_tile_n: int, vector_cores: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L13) · C901 1 · Choose the widest tile that provides work for every vector core.
    - [`ascend_wide_proj_geometry(width: int, parameters, vector_cores: int) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L19) · C901 4
    - [`ascend_inline_f16_projection_geometry(n: int, k: int, cores: int) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L32) · C901 3 · Choose a whole-tile AIV schedule for an underfilled FP16-code projection.
    - [`ascend_split_k_vocab_geometry(width: int, k: int, tile: int, cores: int) -> tuple[int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L48) · C901 2 · Return the full output tiles, tail tiles and K slices per tail tile.
    - [`ascend_gdn_v_split_geometry(heads: int, value_dim: int, cores: int) -> tuple[int, int, int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L61) · C901 4 · Return the split count, base split rows, extra lines, and padded state tile.
    - [`ascend_npu_options(options: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L81) · C901 6 · Validate the target-owned Cube/Vector compile switches stored in a launch.
    - [`ascend_planar_q4_parameters(width: int, k: int, vector_cores: int) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L97) · C901 6 · Select N-contiguous tiles for wide projections and K-contiguous matrix tiles for tails.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/platforms/nvidia/__init__.py"

    [`src/flagmega/abi/platforms/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/__init__.py#L1)

??? note "src/flagmega/abi/platforms/nvidia/gqa_decode_config.py"

    [`src/flagmega/abi/platforms/nvidia/gqa_decode_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L1)

    Shared launch geometry for SM120 GQA decode.

    **Classes**

    - [`MultiRowDecodeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L9)
        - Fields `heads_per_cta: int`, `rows_per_cta: int`, `num_warps: int`, `kv_unroll: int`, `num_stages: int = 1`, `issue_v_with_k: bool = False`, `q_in_bf16: bool = True`, `maxnreg: int | None = None`, `clamped_tiles: bool = False`
        - [`block_n(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L21) · C901 1

    **Functions and methods**

    - [`multirow_config(rows, query_heads, kv_heads, head_dim, block_size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L35) · C901 2

??? note "src/flagmega/abi/platforms/nvidia/sm120/__init__.py"

    [`src/flagmega/abi/platforms/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/__init__.py#L1)

    SM120-specific ABI launch geometry contracts.

??? note "src/flagmega/abi/platforms/nvidia/sm120/projection.py"

    [`src/flagmega/abi/platforms/nvidia/sm120/projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L1)

    Task geometry shared by SM120 selection and emission.

    **Functions and methods**

    - [`int8_gemv_task_geometry(rows, width, k=0, owners=1, *, shape_tuning=False, legacy_hc=False, reuse_rows=False, block_k=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L8) · C901 9
    - [`nvfp4_gemv_schedule(k, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L36) · C901 4 · Return output rows, K tile and per-thread packed bytes for one warp.
    - [`nvfp4_gemv_task_geometry(rows, width, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L49) · C901 2

??? note "src/flagmega/abi/programs/__init__.py"

    [`src/flagmega/abi/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/__init__.py#L1)

??? note "src/flagmega/abi/programs/attention_mesh.py"

    [`src/flagmega/abi/programs/attention_mesh.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/attention_mesh.py#L1)

    Execution mesh for context-sharded decode attention.

    **Internal imports**

    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)

??? note "src/flagmega/abi/programs/composition.py"

    [`src/flagmega/abi/programs/composition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L1)

    Access validation for composed execution programs.

    **Functions and methods**

    - [`_ascend_sibling_accesses(module, node, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L16) · C901 17
    - [`ascend_sibling_tasks(module, calls, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L85) · C901 4 · Prove the two calls have independent storage and matching launch options.

    **Internal imports**

    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/abi/programs/contracts.py"

    [`src/flagmega/abi/programs/contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)

    Launch and source identities for execution programs.

    **Functions and methods**

    - [`ascend_launch_options(spec, *, error_type=CodegenError)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L32) · C901 6 · Validate the Ascend fields shared by packaging and runtime preparation.
    - [`is_bounded_pdl_bucket(metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L55) · C901 1
    - [`pdl_ordered_entries(launches)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L62) · C901 1 · All invocations of a PDL entry must use ordinary same-stream program edges.
    - [`program_source_records(codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L78) · C901 14
    - [`verify_source_program_literals(codegen, raw, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L125) · C901 11
    - [`ascend_program_options(platform, calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L161) · C901 5
    - [`program_source_section_name(record)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L182) · C901 1
    - [`verify_program_source_sections(codegen, sections, *, supported)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L186) · C901 5

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)

??? note "src/flagmega/abi/programs/counter_lifetime.py"

    [`src/flagmega/abi/programs/counter_lifetime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L1)

    Lifetime proof for template device counters.

    **Functions and methods**

    - [`_grid_wide(barrier: Barrier) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L27) · C901 1
    - [`_fences(barrier: Barrier, call_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L31) · C901 1
    - [`counter_call_is_grid_fenced(module: IRModule, function_name: str, call_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L35) · C901 9 · Whether every execution of ``call_id`` completes before its next one starts.
    - [`call_writes_published_before_next_statement(module: IRModule, function_name: str, call_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L69) · C901 11 · Whether every write of ``call_id`` is visible grid-wide before any later statement reads.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_invoke`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_invoke.py#L1)
    - [`flagmega.ir.tir.nodes.barrier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/nodes/barrier.py#L1)
    - [`flagmega.ir.tir.nodes.sequential`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/nodes/sequential.py#L1)
    - [`flagmega.ir.tir.serde_verify.visitor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/serde_verify/visitor.py#L1)

??? note "src/flagmega/abi/programs/dependencies.py"

    [`src/flagmega/abi/programs/dependencies.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1)

    Prove explicit program dependencies from instantiated physical effects.

    **Functions and methods**

    - [`_program_effects(module, plan, programs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L12) · C901 8
    - [`verify_program_dependencies(module, programs, runtime_binding, *, with_device_completion=False, with_accesses=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L44) · C901 13
    - [`elide_completed_device_barriers(events, symbol, programs, accesses, device_completion)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L104) · C901 10 · Remove only leading memory fences discharged by global predecessors.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)

??? note "src/flagmega/abi/programs/g32_decode.py"

    [`src/flagmega/abi/programs/g32_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)

    G32 model and numerical contract identifiers used in compiler selection.

??? note "src/flagmega/abi/programs/kernel_dispatch.py"

    [`src/flagmega/abi/programs/kernel_dispatch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1)

    Read-only adapter from first-class selected TIR to template descriptors.

    **Functions and methods**

    - [`resolve_zero_copy_adapter(module: IRModule, value: str | Node) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L18) · C901 3 · Resolve a logical view to the value that owns its physical storage.
    - [`selected_kernel_node(module: IRModule, value: str | Node) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L41) · C901 4 · Return a compatibility view of one authoritative KernelDispatch.
    - [`selected_kernel_nodes(module: IRModule) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L86) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/programs/kernel_materialization.py"

    [`src/flagmega/abi/programs/kernel_materialization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L1)

    Intern selected kernel contracts without executable function boundaries.

    **Functions and methods**

    - [`materialize_kernel_definitions(module: IRModule, *, module_kind: str=_LEGACY_MODULE_KIND) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L35) · C901 8 · Intern one typed kernel contract per implementation/physical ABI.
    - [`_native_formal_alignment(node, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L90) · C901 15 · Declared scalar access requirements propagate through caller aliases.
    - [`_kernel_definition(node: Node, module: IRModule, *, module_kind: str=_LEGACY_MODULE_KIND) -> tuple[KernelDefinition, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L140) · C901 15
    - [`_parameter_role(effect: MemoryEffect, value_type) -> PrimParameterRole`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L353) · C901 4
    - [`_result_fields(result_type) -> tuple[tuple[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L368) · C901 3 · Expose every top-level tuple field as a distinct kernel ABI result.
    - [`_existing_kernel_identity(function: PrimFunction) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L387) · C901 3
    - [`_workspace_requirement(value) -> WorkspaceRequirement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L407) · C901 3
    - [`_parameter_info(parameters: tuple[ParameterInfo, ...], index: int) -> ParameterInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L421) · C901 4
    - [`_implementation_memory_effect(effect: MemoryEffect, node: Node, module: IRModule, *, is_result: bool=False, parameter_name: str | None=None, input_names: tuple[str, ...] | None=None) -> MemoryEffect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L431) · C901 1 · Expose implementation participation before storage and hazard planning.
    - [`_result_memory_effect(value_type) -> MemoryEffect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L444) · C901 1 · Describe physical writes performed through an implicit result.
    - [`_unique_parameter_names(parameters: tuple[ParameterInfo, ...]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L460) · C901 2
    - [`_inplace_alias_candidates(definition, parameter_infos: tuple[ParameterInfo, ...], parameter_names: tuple[str, ...], result_type, result_names: tuple[str, ...], fused_input_types: tuple | None=None) -> tuple[InplaceAliasCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L470) · C901 11 · Freeze definition-level ParameterInfo aliases into the named TIR ABI.

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/fp32_router_logits.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)

??? note "src/flagmega/abi/programs/launch.py"

    [`src/flagmega/abi/programs/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L1)

    Verify and normalize explicit native program launch requests.

    **Functions and methods**

    - [`_supports_static_shared(capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L12) · C901 2 · Accept a declared target capability or the NVIDIA compiler option.
    - [`_valid_symbol(symbol)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L20) · C901 1
    - [`target_kernel_programs(module, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L30) · C901 13 · Normalize explicit target requests while enforcing machine limits.
    - [`_verify_launch_options(request, capability, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L135) · C901 6

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_geometry.py#L1)
    - [`flagmega.ir.schemas.program_execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_execution.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)

??? note "src/flagmega/abi/programs/pipeline_function_abi.py"

    [`src/flagmega/abi/programs/pipeline_function_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/pipeline_function_abi.py#L1)

    Bind a formal pipeline resource interface to one physical function call.

    **Functions and methods**

    - [`descriptor_requests(specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/pipeline_function_abi.py#L17) · C901 2 · A callee's local descriptor instances become requests at its caller.
    - [`instantiate_resources(schedule: Mapping, shared_by_name: Mapping, stem: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/pipeline_function_abi.py#L27) · C901 16 · Clone only the resource interface, never the executable function body.

    **Internal imports**

    - [`flagmega.abi.memory.descriptor_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/programs/prefetch.py"

    [`src/flagmega/abi/programs/prefetch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefetch.py#L1)

    Progress slots shared by transport source generators.

    **Classes**

    - [`PrefetchSlot`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefetch.py#L8) · Bases `IntEnum`
        - Fields `NEXT_ROW = 0`, `ISSUED_ROW = 1`, `AVAILABLE_ROWS = 2`, `RELEASED_ROW = 3`, `RESERVED = 4`, `OBSERVED_ROW = 5`, `COMPLETED_ROWS = 6`, `WORKSPACE_ADDRESS = 8`, `CROSS_LAYER = 10`, `LOOKAHEAD_ROWS = 11`, `STREAM_ROW = 12`, `STREAM_EPOCH = 13`

??? note "src/flagmega/abi/programs/prefill_projection.py"

    [`src/flagmega/abi/programs/prefill_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)

    Launch geometry for SM120 prefill, including codegen refresh.

    **Functions and methods**

    - [`q6_k_affine_projection(width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L18) · C901 2
    - [`q6_k_prefill_tile(width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L26) · C901 3
    - [`q6_k_affine_row_bytes(k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L34) · C901 1
    - [`q6_k_affine_value_bytes(rows, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L38) · C901 1
    - [`q6_k_m8_tuning(width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L44) · C901 2
    - [`hc8_affine_projection(width, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L55) · C901 1
    - [`hc8_collapse_prefill_tile(reconstruct)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L59) · C901 1
    - [`hc8_verify_split_k(metadata, rows, width, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L63) · C901 1
    - [`hc8_prefill_tile(width, k, *, affine=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L68) · C901 3
    - [`hc8_unpack_tasks(rows, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L76) · C901 1
    - [`prefill_projection_recipe(rows, width, tile, paired=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L80) · C901 1
    - [`q6_k_unpack_tasks(rows, width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L86) · C901 1
    - [`q6_k_direct_unpack_recipe(rows, width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L91) · C901 1
    - [`prefill_slice_recipe(raw_recipe)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L100) · C901 3
    - [`hc8_pre_mix_phases(down_rows, tile_n=32, token_tile=8, *, packed_schedule=False, groups=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L110) · C901 1
    - [`hc8_pre_mix_recipes(token_rows, down_rows, tile_n, token_tile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L119) · C901 1
    - [`pooled_prefill_split_score(max_tokens, strip, pages)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L128) · C901 2 · Launch the eight-warp split-head score tile over the four-page short-context grid.
    - [`pooled_verify_rank_geometry(groups, ratio, budget, strip)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L135) · C901 3 · Fit short-window parallel selection into the unused pooled score rows.
    - [`pooled_verify_rank_launches(strip, geometry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L158) · C901 2
    - [`sm120_wy_subchunks(parent, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L169) · C901 3 · Enumerate ordered WY launches and the rows each may access.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/abi/programs/routed_experts.py"

    [`src/flagmega/abi/programs/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)

    Launch geometry for native routed expert programs.

    **Functions and methods**

    - [`grouped_activation_stripe(max_routes, hidden, intermediate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L34) · C901 1
    - [`grouped_workspace_shapes(tokens, top_k, experts, hidden, intermediate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L38) · C901 1
    - [`compact_grouped_streams(parameters, phase)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L81) · C901 6 · Describe the gather fork and the ordered publication of its inputs and outputs.
    - [`compact_gate_config(parameters, *, cold=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L96) · C901 5
    - [`compact_gate_flags(parameters, *, cold)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L112) · C901 1
    - [`compact_register_limit(parameters, phase)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L119) · C901 9
    - [`compact_down_config(parameters, *, cold=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L142) · C901 4
    - [`compact_gather_warps(parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L157) · C901 2
    - [`compact_grouped_grids(parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L165) · C901 3 · Resolve the saved compact launch geometry, including earlier artifacts.
    - [`compact_grouped_workspace_shapes(slot_bytes, tokens=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L183) · C901 1 · Scratch for the compact top-eight routes at token capacity.
    - [`encoding_for(family, attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L207) · C901 1
    - [`routed_launch(family, attrs, inputs, output, parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L212) · C901 12
    - [`launch_grid(family, dispatch, node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L268) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)

??? note "src/flagmega/abi/programs/schedule.py"

    [`src/flagmega/abi/programs/schedule.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)

    Physical Triton schedule derived from bufferized function-call ABIs.

    **Functions and methods**

    - [`describe_function_schedule(module: IRModule, *, function_name: str | None=None, call_abi_cache: dict[str, dict[str, object]] | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L34) · C901 14 · Plan one logical function without model- or distribution-specific roles.
    - [`_execution_events(module, function_name, abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L223) · C901 4 · Join typed execution order with the detailed physical call ABI.
    - [`_structured_loops(function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L254) · C901 4 · Yield each structured For region in this function's body, in order.
    - [`memory_barriers_for_function(module: IRModule, function_name: str) -> dict[str, tuple[dict[str, object], ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L271) · C901 10

    **Internal imports**

    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.distributed_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1)
    - [`flagmega.abi.programs.counter_lifetime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L1)
    - [`flagmega.abi.programs.dependencies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)

??? note "src/flagmega/abi/programs/sequence_launch.py"

    [`src/flagmega/abi/programs/sequence_launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)

    Per-sequence launch ABI derived from a structured program's argument bindings.

    **Classes**

    - [`SequenceRoot`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L15)
        - Fields `buffer: str`, `role: str`, `index: int`, `dynamic_position: int | None`
    - [`WorkspaceView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L23)
        - Fields `argument: int`, `root: int`, `byte_offset: int`, `dtype: str | None`
    - [`SequenceEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L31)
        - Fields `symbol: str`, `calls: tuple[str, ...]`, `views: tuple[WorkspaceView, ...]`
    - [`SequenceLaunchPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L38)
        - Fields `roots: tuple[SequenceRoot, ...]`, `entries: tuple[SequenceEntry, ...]`
        - [`derive(cls, package)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L43) · C901 6
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L68) · C901 1
        - [`verified(cls, package)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L80) · C901 4

    **Functions and methods**

    - [`_entry(kernel, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L94) · C901 8

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/programs/shared_expert.py"

    [`src/flagmega/abi/programs/shared_expert.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_expert.py#L1)

    Verify the shared-expert fork against the compact MLP and its physical frames.

    **Functions and methods**

    - [`shared_expert_launch_options(module, launches, runtime_binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_expert.py#L12) · C901 9

    **Internal imports**

    - [`flagmega.abi.programs.dependencies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)

??? note "src/flagmega/abi/programs/shared_pipeline.py"

    [`src/flagmega/abi/programs/shared_pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_pipeline.py#L1)

    Constrain a selected transfer pipeline to a shared-memory budget.

    **Functions and methods**

    - [`bound_transfer_pipeline_to_shared_memory(implementation, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_pipeline.py#L10) · C901 7 · Reduce resizable rings to the deepest pipeline that can fit in shared memory.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/programs/shared_validation.py"

    [`src/flagmega/abi/programs/shared_validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L1)

    Rebuild shared program argument projections from physical call edges.

    **Classes**

    - [`SharedProgramBindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L13)
        - [`__init__(self, module, abi, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L14) · C901 2
        - [`verify(self, spec, formals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L28) · C901 10
        - [`_verify_root_arguments(self, supplied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L60) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.function_pool_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/function_pool_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/abi/programs/validation.py"

    [`src/flagmega/abi/programs/validation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1)

    Verify persisted backend projections against the executable language ABI.

    **Functions and methods**

    - [`verify_structured_schedule(module, execution, launches, *, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L79) · C901 13
    - [`_verify_invocation_paths(plan, launches, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L120) · C901 16 · Resolve the published call path using typed For bounds and call edges.
    - [`verify_runtime_binding(binding, typed, *, message='Runtime binding differs from the typed physical call ABI.')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L170) · C901 3
    - [`verify_triton_programs(codegen, module, abi, *, allow_launch_options=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L189) · C901 7 · Verify launch resources without importing or executing generated Python.
    - [`_verify_flat_programs(codegen, module, abi, raw, requests, schema, allow_launch_options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L209) · C901 10
    - [`_verify_dynamic_grid(spec, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L288) · C901 4
    - [`_selected_parameters(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L302) · C901 1
    - [`_program_options(spec, request, selected, platform, allowed, *, structured=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L307) · C901 10
    - [`_prefill_stage_count(symbol, parent, params)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L341) · C901 5
    - [`_verify_task_owner(spec, request, abi, *, grid_override=None, check_grid=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L353) · C901 9
    - [`_expected_dynamic(spec, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L379) · C901 8
    - [`_verify_shared_expert_launches(module, raw, runtime_binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L403) · C901 4
    - [`_verify_bounded_pdl(module, abi, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L416) · C901 5
    - [`_verify_structured_programs(codegen, module, abi, raw, requests)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L431) · C901 18
    - [`_is_compact_grouped(request, selected, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L507) · C901 2
    - [`_verify_compact_grouped(raw, index, request, phase_count, parameters, *, return_parts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L524) · C901 7
    - [`_is_prefill_cache_update(request, selected, platform)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L559) · C901 2
    - [`_block_unpack_geometry(request, selected, platform)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L569) · C901 3
    - [`_hc8_projection_width(k, packed_k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L579) · C901 3
    - [`_verify_sm120_projection(raw, index, request, phase_count, module, params, warps)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L589) · C901 17
    - [`_sm120_direct_unpack_recipe(launch, dispatch, rows, width, k, paired)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L681) · C901 2
    - [`_verify_sm120_q6_m8(raw, index, request, phase_count, rows, width, k, *, prepared=False, q8_output=False, token_quads=False, paired=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L692) · C901 5
    - [`_projection_rows(module, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L729) · C901 1
    - [`_verify_sm120_hc8_m8(raw, index, request, phase_count, tile_n, token_tile, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L733) · C901 4
    - [`_verify_hc8_pre_mix(raw, index, request, phase_count, rows, tile_n=32, token_tile=8, *, packed_schedule=False, token_rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L751) · C901 5
    - [`_sm120_wy_parameters(request, selected, platform)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L779) · C901 2
    - [`_verify_sm120_wy(raw, index, request, phase_count, params, verified_end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L786) · C901 6
    - [`_verify_prefill_cache_update(raw, index, request, phase_count, module=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L810) · C901 9
    - [`_is_sm120_paged_flash_union(request, selected, platform, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L855) · C901 3
    - [`_verify_sm120_transactional_flash(raw, index, request, phase_count, tokens, splits)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L867) · C901 6
    - [`_verify_sm120_paged_flash_union(raw, index, request, phase_count, module, params)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L894) · C901 15
    - [`_sm120_sparse_prefill_symbols(parent, params)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L948) · C901 3
    - [`_verify_sm120_sparse_prefill_groups(phases, tokens, quad_cap)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L958) · C901 5
    - [`_is_pooled_qsa_indexer(request, selected, platform, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L975) · C901 3
    - [`_pooled_qsa_score_schedules(params, max_tokens, strip, pages)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L987) · C901 4
    - [`_verify_pooled_qsa_indexer(raw, index, request, phase_count, module, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1004) · C901 16
    - [`_verify_ordered_prefill_phase(raw, index, request, phase_count, suffix, tasks, warps, *, prepare_recipe=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1077) · C901 6
    - [`_invocation_key(spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1103) · C901 1
    - [`_verify_structured_launch(spec, request, abi, selected, phase_count, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1107) · C901 6
    - [`verify_launch_resources(codegen, abi, *, backend)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1134) · C901 9 · Compare the manifest's root launch geometry and signature to the typed plan.
    - [`_verify_cpp_root_threads(codegen, abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1168) · C901 2
    - [`_verify_root_signature(codegen, binding, *, device_context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1185) · C901 6

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.abi.programs.dependencies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/dependencies.py#L1)
    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.abi.programs.shared_expert`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_expert.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.program_execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_execution.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_dispatch.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/abi/states/__init__.py"

    [`src/flagmega/abi/states/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/__init__.py#L1)

    Tensor state containers shared by reference evaluation and runtime.

??? note "src/flagmega/abi/states/dsa_indexer.py"

    [`src/flagmega/abi/states/dsa_indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L1)

    Persistent cache for GLM DSA indexer keys and gate scores.

    **Classes**

    - [`DsaIndexerState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L16)
        - Fields `packed_states: Any`, `seq_lens: Any`, `config: DsaIndexerStateConfig`, `query_start_loc: Any = None`, `slot_mapping: Any = None`, `block_table: Any = None`
        - [`indexer_cache_pool(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L26) · C901 1
        - [`bind_batch(self, *, query_start_loc, seq_lens, slot_mapping, block_table)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L29) · C901 2
        - [`tensor_fields(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L37) · C901 1
        - [`clone(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L40) · C901 1
        - [`sequence_length(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L47) · C901 1
        - [`_index(self, layer_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L50) · C901 2
        - [`validate(self, *, dynamic_values: bool=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L56) · C901 6
        - [`append(self, value, *, layer_id, advance_sequence=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L71) · C901 6
        - [`history(self, *, layer_id, length=None, sequence=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L93) · C901 6

    **Functions and methods**

    - [`create_dsa_indexer_state(config: DsaIndexerStateConfig, *, device='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L114) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/dsa_indexer.py#L1)

??? note "src/flagmega/abi/states/gdn.py"

    [`src/flagmega/abi/states/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1)

    nncase-compatible physical ABI for persistent Gated DeltaNet state.

    **Classes**

    - [`GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L22) · Physical torch backing; vector lanes are explicit trailing dimensions.
        - Fields `convolution: Any`, `recurrent: Any`, `config: GatedDeltaNetStateConfig`, `state_slots: Any = None`, `query_start_loc: Any = None`
        - [`bind_batch(self, *, state_slots, query_start_loc) -> GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L32) · C901 2
        - [`tensor_fields(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L39) · C901 1
        - [`sequence_ranges(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L42) · C901 1
        - [`slot_view(self, slot: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L47) · C901 2
        - [`clone(self) -> GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L53) · C901 1
        - [`convolution_layer(self, layer_id: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L57) · C901 1
        - [`update_convolution_layer(self, value, layer_id: int=0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L66) · C901 2
        - [`recurrent_layer(self, layer_id: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L79) · C901 1
        - [`update_recurrent_layer(self, value, layer_id: int=0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L89) · C901 2
        - [`validate(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L103) · C901 5
        - [`_validate_layer(self, layer_id: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L123) · C901 3
        - [`__flagmega_ref_slice__(self, index: int, length: int=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L130) · C901 3
    - [`GatedDeltaNetUpdates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L142) · Per-token recurrent updates which the state does not contain yet.
        - Fields `recurrent: Any`
        - [`pending(self, layer_id: int, key_dim: int) -> list`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L153) · C901 3 · (key, value, beta, decay) of every kept token of a layer, oldest first.
        - [`store(self, layer_id: int, updates) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L162) · C901 3
        - [`keep(self, tokens: int, layers=slice(None)) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L171) · C901 3 · Drop every token from ``tokens`` on.
        - [`__flagmega_ref_slice__(self, index: int, length: int=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L178) · C901 2

    **Functions and methods**

    - [`advance_recurrent_state(state, key, value, beta, decay)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L184) · C901 1 · One token's update of a logical &#91;value heads, key, value&#93; state.
    - [`materialize_gdn_updates(recurrent, updates: GatedDeltaNetUpdates) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L191) · C901 4 · Apply the kept updates to packed &#91;layers, value heads, value, key / lanes, lanes&#93; storage.
    - [`create_gdn_state(config, *, device: str='cpu', activation_dtype=None) -> GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L205) · C901 2
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L224) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)
    - [`flagmega.abi.states.tensor_pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)

??? note "src/flagmega/abi/states/kda.py"

    [`src/flagmega/abi/states/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L1)

    Persistent state object for decode-time KDA layers.

    **Classes**

    - [`KdaState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L22) · Stacked backing storage with layer-id based accessors.
        - Fields `convolution: Any`, `recurrent: Any`, `config: KdaStateConfig`, `state_slots: Any = None`, `query_start_loc: Any = None`
        - [`bind_batch(self, *, state_slots, query_start_loc) -> KdaState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L37) · C901 2
        - [`tensor_fields(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L44) · C901 2
        - [`slot_view(self, slot: int) -> KdaState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L50) · C901 2
        - [`clone(self) -> KdaState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L56) · C901 1
        - [`_index(self, layer_id: object) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L60) · C901 3
        - [`convolution_layer(self, layer_id: object)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L68) · C901 1
        - [`recurrent_layer(self, layer_id: object)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L72) · C901 1
        - [`update_convolution_layer(self, value, layer_id: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L76) · C901 2
        - [`update_recurrent_layer(self, value, layer_id: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L83) · C901 2
        - [`validate(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L90) · C901 7

    **Functions and methods**

    - [`create_kda_state(config: KdaStateConfig, *, device: str='cpu') -> KdaState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L115) · C901 1
    - [`_torch_dtype(torch, dtype: DType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L136) · C901 1
    - [`_raise_dtype(dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L144) · C901 1
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L148) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/kda.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)

??? note "src/flagmega/abi/states/paged_attention.py"

    [`src/flagmega/abi/states/paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)

    Physical paged attention pools with legacy and ragged scheduler metadata.

    **Classes**

    - [`PagedAttentionState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L40)
        - Fields `kv_caches: Any`, `query_start_loc: Any`, `seq_lens: Any`, `slot_mapping: Any`, `block_table: Any`, `config: PagedAttentionStateConfig`
        - [`bind_batch(self, *, query_start_loc, seq_lens, slot_mapping, block_table) -> PagedAttentionState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L48) · C901 2 · Bind compact scheduler tensors to the existing physical pool.
        - [`tensor_fields(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L57) · C901 1
        - [`clone(self) -> PagedAttentionState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L60) · C901 1
        - [`sequence_length(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L65) · C901 1
        - [`validate(self, *, dynamic_values: bool=True, additional_tokens: int=0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L68) · C901 8
        - [`_validate_page_table(self, length: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L98) · C901 5
        - [`append(self, key, value, *, layer_id: int, advance_sequence: bool=True) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L112) · C901 2
        - [`update(self, slots, *, cache_kind: str, layer_id: int, advance_sequence: bool=False) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L127) · C901 7 · Update a K or V chunk while preserving reference identity.
        - [`_slot_chunk(self, slots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L178) · C901 3
        - [`gather(self, *, layer_id: int, length: int | None=None, sequence: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L187) · C901 9
        - [`_validate_layer(self, layer_id: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L230) · C901 2

    **Functions and methods**

    - [`_scalar_int(value) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L23) · C901 2
    - [`_scalar_bool(value) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L30) · C901 2
    - [`create_paged_attention_state(config: PagedAttentionStateConfig, *, device: str='cpu', pool=None) -> PagedAttentionState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L235) · C901 3
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L258) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/abi/states/ple.py"

    [`src/flagmega/abi/states/ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L1)

    Torch backing for the persistent PLE convolution history state.

    **Classes**

    - [`PleState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L14) · Torch backing for the PLE history state.
        - Fields `history: object`, `config: PleStateConfig`
        - [`clone(self) -> PleState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L20) · C901 1
        - [`history_layer(self, layer_id: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L23) · C901 1
        - [`update_history_layer(self, value, layer_id: int=0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L27) · C901 2
        - [`validate(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L34) · C901 2
        - [`_validate_layer(self, layer_id: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L42) · C901 2
        - [`__flagmega_ref_slice__(self, index: int, length: int=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L47) · C901 2

    **Functions and methods**

    - [`create_ple_state(config: PleStateConfig, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L54) · C901 1
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L61) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/ple.py#L1)

??? note "src/flagmega/abi/states/ragged.py"

    [`src/flagmega/abi/states/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)

    Validation for compact, host-owned scheduler metadata.

    **Functions and methods**

    - [`require_tensor(tensor, *, shape, dtype, device, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L8) · C901 2
    - [`active_extent(value, axis, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L16) · C901 3
    - [`query_ranges(query_start_loc, sequences, tokens=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L25) · C901 2
    - [`validate_paged_batch(state, pool, *, dynamic_values=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L34) · C901 7
    - [`validate_slot_batch(state, pool, *, dynamic_values=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L62) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/abi/states/tensor_pack.py"

    [`src/flagmega/abi/states/tensor_pack.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L1)

    Physical lane transforms used by device state containers.

    **Functions and methods**

    - [`pack_physical(value, outer_rank: int, lanes: tuple[int, ...], axes: tuple[int, ...], old_lanes=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L12) · C901 5 · Reference physical reshape used by Pack and vectorized evaluators.
    - [`unpack_physical(value, outer_rank: int, lanes: tuple[int, ...], axes: tuple[int, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L44) · C901 5 · Reference physical reshape for a leading subset of vector lanes.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.types.tensor_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/tensor_geometry.py#L1)
