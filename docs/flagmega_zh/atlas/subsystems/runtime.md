# Runtime (L5)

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
  n5["flagmega.runtime"]
  n6["flagmega.runtime.backends"]
  n7["flagmega.runtime.core"]
  n8["flagmega.runtime.device"]
  n9["flagmega.runtime.entries"]
  n10["flagmega.runtime.hal"]
  n11["flagmega.runtime.memory"]
  n12["flagmega.runtime.native_rt"]
  n13["flagmega.runtime.ple_gguf"]
  n14["flagmega.runtime.profiling"]
  n15["flagmega.runtime.programs"]
  n16["flagmega.runtime.states"]
  n4 -->|4| n5
  n4 -->|8| n6
  n4 -->|6| n7
  n4 -->|1| n8
  n4 -->|4| n10
  n4 -->|2| n11
  n4 -->|1| n13
  n4 -->|4| n14
  n4 -->|2| n15
  n5 -->|5| n7
  n5 -->|1| n9
  n5 -->|1| n11
  n5 -->|1| n14
  n5 -->|3| n15
  n5 -->|1| n16
  n6 -->|11| n0
  n6 -->|7| n1
  n6 -->|14| n2
  n6 -->|6| n3
  n6 -->|3| n7
  n6 -->|22| n9
  n6 -->|3| n10
  n6 -->|4| n11
  n6 -->|4| n14
  n6 -->|9| n15
  n7 -->|6| n0
  n7 -->|2| n1
  n7 -->|1| n2
  n7 -->|3| n3
  n7 -->|4| n6
  n7 -->|2| n9
  n7 -->|1| n10
  n7 -->|1| n14
  n7 -->|3| n15
  n7 -->|3| n16
  n8 -->|1| n0
  n9 -->|7| n0
  n9 -->|15| n1
  n9 -->|1| n6
  n9 -->|1| n7
  n9 -->|2| n10
  n9 -->|3| n11
  n9 -->|9| n16
  n10 -->|13| n0
  n10 -->|5| n1
  n10 -->|9| n2
  n10 -->|1| n6
  n10 -->|2| n7
  n11 -->|9| n0
  n11 -->|11| n1
  n11 -->|1| n2
  n11 -->|5| n3
  n11 -->|4| n6
  n11 -->|4| n7
  n11 -->|4| n9
  n11 -->|2| n10
  n11 -->|1| n15
  n11 -->|3| n16
  n13 -->|1| n0
  n14 -->|2| n0
  n14 -->|4| n1
  n14 -->|2| n2
  n14 -->|2| n3
  n14 -->|1| n6
  n14 -->|2| n7
  n14 -->|1| n15
  n15 -->|11| n0
  n15 -->|20| n1
  n15 -->|11| n2
  n15 -->|2| n3
  n15 -->|8| n6
  n15 -->|7| n7
  n15 -->|7| n9
  n15 -->|6| n10
  n15 -->|6| n11
  n15 -->|1| n14
  n16 -->|2| n0
  n16 -->|11| n1
  n16 -->|4| n2
  n16 -->|1| n9
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_BaseCallGraphRuntime["BaseCallGraphRuntime"]
  C0_BaseCallGraphRuntime : +_counter_slots
  C0_BaseCallGraphRuntime : +_counter_argument_names
  C0_BaseCallGraphRuntime : +_counter_values
  C0_BaseCallGraphRuntime : +_function_offset_affine
  C0_BaseCallGraphRuntime : +_trust_verified
  C0_BaseCallGraphRuntime : +prepared()
  C0_BaseCallGraphRuntime : +external_arguments()
  C0_BaseCallGraphRuntime : +bind_inputs()
  C0_BaseCallGraphRuntime : +prepare_arguments()
  C0_BaseCallGraphRuntime : +load()
  C0_BaseCallGraphRuntime : +load_with_shared_rdata()
  C0_BaseCallGraphRuntime : +captured_graph_count()
  C0_BaseCallGraphRuntime : +memory_pool()
  C0_BaseCallGraphRuntime : +prepare()
  C0_BaseCallGraphRuntime : +run_into()
  C0_BaseCallGraphRuntime : +diagnostic_workspace()
  C0_BaseCallGraphRuntime : +diagnostic_memory_pools()
  C0_BaseCallGraphRuntime : +capture_expert_bank()
  C0_BaseCallGraphRuntime : +close()
  C0_BaseCallGraphRuntime : +run()
  C0_BaseCallGraphRuntime : +bind_frozen_native()
  C0_BaseCallGraphRuntime : +bind_diagnostic_resources()
  class C1_DeviceHal["DeviceHal"]
  C1_DeviceHal : +platform
  C1_DeviceHal : +supports_target()
  C1_DeviceHal : +prepare_process_environment()
  C1_DeviceHal : +query_device_properties()
  C1_DeviceHal : +validate_device()
  C1_DeviceHal : +validate_artifact_storage()
  C1_DeviceHal : +build_resource_contract()
  C1_DeviceHal : +compilation_options()
  C1_DeviceHal : +supports_triton_step_graph()
  C1_DeviceHal : +minimum_workspace_bytes()
  C1_DeviceHal : +triton_program_context()
  C1_DeviceHal : +triton_program_grid()
  C1_DeviceHal : +triton_program_options()
  C1_DeviceHal : +verify_triton_program_resources()
  C1_DeviceHal : +compilation_knobs()
  C1_DeviceHal : +verify_joint_dag_device()
  C1_DeviceHal : +configure_joint_shared_carveout()
  class C2_NativeSequencePeer["NativeSequencePeer"]
  C2_NativeSequencePeer : +sequence_kind
  C2_NativeSequencePeer : +operation()
  C2_NativeSequencePeer : +native_library()
  C2_NativeSequencePeer : +for_sequence()
  C2_NativeSequencePeer : +launch_sequence()
  class C3__PrefillAttentionAdapter["_PrefillAttentionAdapter"]
  C3__PrefillAttentionAdapter : +_expected_grid
  C3__PrefillAttentionAdapter : +wrap()
  C3__PrefillAttentionAdapter : +try_launch()
  C3__PrefillAttentionAdapter : +uninstall()
  class C4_TritonCallGraphRuntime["TritonCallGraphRuntime"]
  C4_TritonCallGraphRuntime : +resource_report()
  C4_TritonCallGraphRuntime : +required_prefill_chunk_size()
  C4_TritonCallGraphRuntime : +sequence_programs()
  C4_TritonCallGraphRuntime : +bind_diagnostic_resources()
  C4_TritonCallGraphRuntime : +bind_frozen_native()
  C4_TritonCallGraphRuntime : +close()
  class C5_RuntimeModule["RuntimeModule"]
  C5_RuntimeModule : +runtime_state()
  C5_RuntimeModule : +device()
  C5_RuntimeModule : +close()
  class C6_CompositeModelEntry["CompositeModelEntry"]
  C6_CompositeModelEntry : +result_kind
  C6_CompositeModelEntry : +load()
  C6_CompositeModelEntry : +create_state()
  C6_CompositeModelEntry : +run_cli_steps()
  C6_CompositeModelEntry : +create_outputs()
  C6_CompositeModelEntry : +prepare()
  C6_CompositeModelEntry : +run_into()
  C6_CompositeModelEntry : +run()
  class C7_PagedAttentionEntry["PagedAttentionEntry"]
  C7_PagedAttentionEntry : +state_config()
  C7_PagedAttentionEntry : +create_state()
  class C8_PagedAttentionLayerEntry["PagedAttentionLayerEntry"]
  C8_PagedAttentionLayerEntry : +result_kind
  C8_PagedAttentionLayerEntry : +run_cli_steps()
  C8_PagedAttentionLayerEntry : +create_outputs()
  C8_PagedAttentionLayerEntry : +prepare()
  C8_PagedAttentionLayerEntry : +run_into()
  C8_PagedAttentionLayerEntry : +run()
  class C9_PagedAttentionModelEntry["PagedAttentionModelEntry"]
  C9_PagedAttentionModelEntry : +result_kind
  C9_PagedAttentionModelEntry : +run_cli_steps()
  C9_PagedAttentionModelEntry : +create_outputs()
  C9_PagedAttentionModelEntry : +prepare()
  C9_PagedAttentionModelEntry : +run_into()
  C9_PagedAttentionModelEntry : +run()
  class C10_PagedAttentionPrefillEntry["PagedAttentionPrefillEntry"]
  C10_PagedAttentionPrefillEntry : +result_kind
  C10_PagedAttentionPrefillEntry : +num_tokens()
  C10_PagedAttentionPrefillEntry : +create_outputs()
  C10_PagedAttentionPrefillEntry : +prepare()
  C10_PagedAttentionPrefillEntry : +run_into()
  C10_PagedAttentionPrefillEntry : +run()
  class C11_GatedDeltaNetEntry["GatedDeltaNetEntry"]
  C11_GatedDeltaNetEntry : +result_kind
  C11_GatedDeltaNetEntry : +run_cli_steps()
  C11_GatedDeltaNetEntry : +create_outputs()
  C11_GatedDeltaNetEntry : +create_state()
  C11_GatedDeltaNetEntry : +prepare()
  C11_GatedDeltaNetEntry : +run_into()
  C11_GatedDeltaNetEntry : +run()
  class C12_SingleTensorEntry["SingleTensorEntry"]
  C12_SingleTensorEntry : +result_kind
  C12_SingleTensorEntry : +prepare_arguments()
  C12_SingleTensorEntry : +create_outputs()
  C12_SingleTensorEntry : +prepare()
  C12_SingleTensorEntry : +run_into()
  C12_SingleTensorEntry : +run()
  class C13_BaseDeviceHal["BaseDeviceHal"]
  C13_BaseDeviceHal : +platform
  C13_BaseDeviceHal : +shared_memory_limits
  C13_BaseDeviceHal : +warp_size
  C13_BaseDeviceHal : +supports_target()
  C13_BaseDeviceHal : +prepare_process_environment()
  C13_BaseDeviceHal : +shared_memory_capacity()
  C13_BaseDeviceHal : +validate_device()
  C13_BaseDeviceHal : +validate_artifact_storage()
  C13_BaseDeviceHal : +query_device_properties()
  C13_BaseDeviceHal : +build_resource_contract()
  C13_BaseDeviceHal : +compilation_options()
  C13_BaseDeviceHal : +supports_triton_step_graph()
  C13_BaseDeviceHal : +minimum_workspace_bytes()
  C13_BaseDeviceHal : +triton_program_context()
  C13_BaseDeviceHal : +triton_program_grid()
  C13_BaseDeviceHal : +triton_program_options()
  C13_BaseDeviceHal : +verify_triton_program_resources()
  C13_BaseDeviceHal : +compilation_knobs()
  C13_BaseDeviceHal : +verify_joint_dag_device()
  C13_BaseDeviceHal : +configure_joint_shared_carveout()
  class C14_HostStagedDecodeEntry["HostStagedDecodeEntry"]
  C14_HostStagedDecodeEntry : +result_kind
  C14_HostStagedDecodeEntry : +_staging_device
  C14_HostStagedDecodeEntry : +load()
  C14_HostStagedDecodeEntry : +create_state()
  C14_HostStagedDecodeEntry : +ensure_kv_capacity()
  C14_HostStagedDecodeEntry : +snapshot_prefix()
  C14_HostStagedDecodeEntry : +restore_prefix()
  C14_HostStagedDecodeEntry : +reset_state()
  C14_HostStagedDecodeEntry : +run_cli_steps()
  C14_HostStagedDecodeEntry : +create_outputs()
  C14_HostStagedDecodeEntry : +read_next_token()
  C14_HostStagedDecodeEntry : +keep_tokens()
  C14_HostStagedDecodeEntry : +rollback()
  C14_HostStagedDecodeEntry : +materialize()
  C14_HostStagedDecodeEntry : +prepare()
  C14_HostStagedDecodeEntry : +run_into()
  C14_HostStagedDecodeEntry : +run()
  class C15_SharedReadonlyPool["SharedReadonlyPool"]
  class C16_MultiBucketCallGraphRuntime["MultiBucketCallGraphRuntime"]
  C16_MultiBucketCallGraphRuntime : +bucket_ids()
  C16_MultiBucketCallGraphRuntime : +shared_rdata_nbytes()
  C16_MultiBucketCallGraphRuntime : +shared_workspace_nbytes()
  C16_MultiBucketCallGraphRuntime : +prepare_count()
  C16_MultiBucketCallGraphRuntime : +resource_report()
  C16_MultiBucketCallGraphRuntime : +bucket_runtime()
  C16_MultiBucketCallGraphRuntime : +load()
  C16_MultiBucketCallGraphRuntime : +select_bucket()
  C16_MultiBucketCallGraphRuntime : +bucket_for_inputs()
  C16_MultiBucketCallGraphRuntime : +run()
  C16_MultiBucketCallGraphRuntime : +run_into()
  C16_MultiBucketCallGraphRuntime : +close()
  class C17_FrozenNativeSpecializations["FrozenNativeSpecializations"]
  C17_FrozenNativeSpecializations : +_serialized
  C17_FrozenNativeSpecializations : +_seal
  C17_FrozenNativeSpecializations : +from_data()
  C17_FrozenNativeSpecializations : +from_manifest()
  C17_FrozenNativeSpecializations : +bind()
  class C18_DecodeConfig["DecodeConfig"]
  C18_DecodeConfig : +block_n
  C18_DecodeConfig : +num_warps
  C18_DecodeConfig : +num_stages
  C18_DecodeConfig : +issue_v_with_k
  C18_DecodeConfig : +maxnreg
  C18_DecodeConfig : +clamped_tiles
  class C19_NativePrefillStats["NativePrefillStats"]
  C19_NativePrefillStats : +registered
  C19_NativePrefillStats : +launched
  C19_NativePrefillStats : +dense_registered
  C19_NativePrefillStats : +moe_registered
  C19_NativePrefillStats : +dense_launched
  C19_NativePrefillStats : +moe_launched
  class C20__BufferBounds["_BufferBounds"]
  C20__BufferBounds : +rdata_ptr
  C20__BufferBounds : +rdata_nbytes
  C20__BufferBounds : +workspace_ptr
  C20__BufferBounds : +workspace_nbytes
  class C21__DenseOp["_DenseOp"]
  C21__DenseOp : +cfg
  C21__DenseOp : +k
  C21__DenseOp : +n
  C21__DenseOp : +x_ptr
  C21__DenseOp : +w_ptr
  C21__DenseOp : +y_ptr
  class C22__DenseSpec["_DenseSpec"]
  C22__DenseSpec : +layer_kind
  C22__DenseSpec : +k
  C22__DenseSpec : +n
  C22__DenseSpec : +delta_bytes
  C22__DenseSpec : +sx
  C22__DenseSpec : +sy
  class C23__MoeDispatchSkipOp["_MoeDispatchSkipOp"]
  C23__MoeDispatchSkipOp : +layer_kind
  C23__MoeDispatchSkipOp : +layer
  C23__MoeDispatchSkipOp : +gate_index
  class C24__MoeDownOp["_MoeDownOp"]
  C24__MoeDownOp : +layer_kind
  C24__MoeDownOp : +layer
  C24__MoeDownOp : +ids_ptr
  C24__MoeDownOp : +x_ptr
  C24__MoeDownOp : +down_w_ptr
  C24__MoeDownOp : +y_ptr
  class C25__MoeGateOp["_MoeGateOp"]
  C25__MoeGateOp : +layer_kind
  C25__MoeGateOp : +layer
  C25__MoeGateOp : +ids_ptr
  C25__MoeGateOp : +x_ptr
  C25__MoeGateOp : +gate_w_ptr
  C25__MoeGateOp : +up_w_ptr
  class C26__MoeLayerSpec["_MoeLayerSpec"]
  C26__MoeLayerSpec : +layer_kind
  C26__MoeLayerSpec : +base_bytes
  C26__MoeLayerSpec : +gate_x_col
  C26__MoeLayerSpec : +gate_y_col
  C26__MoeLayerSpec : +down_y_col
  C26__MoeLayerSpec : +gate_delta
  class C27__NativeLibrary["_NativeLibrary"]
  C27__NativeLibrary : +cdll
  C27__NativeLibrary : +fm_dense
  C27__NativeLibrary : +fm_group
  C27__NativeLibrary : +fm_gate
  C27__NativeLibrary : +fm_down
  C27__NativeLibrary : +q4_idx
  class C28__NativePrefillConfig["_NativePrefillConfig"]
  C28__NativePrefillConfig : +path
  C28__NativePrefillConfig : +dense
  C28__NativePrefillConfig : +moe
  C28__NativePrefillConfig : +stats
  C28__NativePrefillConfig : +qsa_decode
  C28__NativePrefillConfig : +hc_decode
  C28__NativePrefillConfig : +load_library()
  C28__NativePrefillConfig : +load_qsa_library()
  C28__NativePrefillConfig : +load_hc_library()
  class C29__PinnedBuffers["_PinnedBuffers"]
  C29__PinnedBuffers : +rdata
  C29__PinnedBuffers : +workspace
  C29__PinnedBuffers : +scratch
  C29__PinnedBuffers : +scratch_ptr
  C29__PinnedBuffers : +pack0
  C29__PinnedBuffers : +pack1
  class C30_BatchedDecodeStats["BatchedDecodeStats"]
  C30_BatchedDecodeStats : +batched_compact_ops
  C30_BatchedDecodeStats : +batched_gemv_ops
  C30_BatchedDecodeStats : +batched_moe_ops
  C30_BatchedDecodeStats : +batched_hc_ops
  C30_BatchedDecodeStats : +batched_router_ops
  C30_BatchedDecodeStats : +batched_stateful_ops
  class C31__CudaBuffer["_CudaBuffer"]
  C31__CudaBuffer : +ptr
  C31__CudaBuffer : +nbytes
  C31__CudaBuffer : +dtype
  C31__CudaBuffer : +device
  C31__CudaBuffer : +keepalive
  class C32_CompactGemvStats["CompactGemvStats"]
  C32_CompactGemvStats : +enabled
  C32_CompactGemvStats : +verified_matrices
  C32_CompactGemvStats : +registered
  C32_CompactGemvStats : +launched
  C32_CompactGemvStats : +captured
  C32_CompactGemvStats : +fallbacks
  class C33__CompactOp["_CompactOp"]
  C33__CompactOp : +entry_id
  C33__CompactOp : +K
  C33__CompactOp : +N
  C33__CompactOp : +cfg
  C33__CompactOp : +ws_x_off
  C33__CompactOp : +ws_out_off
  class C34_DecFastStats["DecFastStats"]
  C34_DecFastStats : +enabled
  C34_DecFastStats : +registered
  C34_DecFastStats : +launched
  C34_DecFastStats : +captured
  C34_DecFastStats : +fallbacks
  C34_DecFastStats : +disabled_fallbacks
  class C35__DecFastOp["_DecFastOp"]
  C35__DecFastOp : +kind
  C35__DecFastOp : +ws_off
  C35__DecFastOp : +rdata_off
  C35__DecFastOp : +x_rel
  C35__DecFastOp : +logits_rel
  C35__DecFastOp : +weights_rel
  C5_RuntimeModule <|-- C0_BaseCallGraphRuntime
  C0_BaseCallGraphRuntime <|-- C4_TritonCallGraphRuntime
  C7_PagedAttentionEntry <|-- C8_PagedAttentionLayerEntry
  C7_PagedAttentionEntry <|-- C9_PagedAttentionModelEntry
  C7_PagedAttentionEntry <|-- C10_PagedAttentionPrefillEntry
  C5_RuntimeModule <|-- C16_MultiBucketCallGraphRuntime
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/runtime/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1) | `flagmega.runtime` | 88 | 0 | 0 | 4 | 12 | 0 |
| [`src/flagmega/runtime/backends/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/__init__.py#L1) | `flagmega.runtime.backends` | 6 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/runtime/backends/cpp/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/__init__.py#L1) | `flagmega.runtime.backends` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/cpp/library.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L1) | `flagmega.runtime.backends` | 293 | 1 | 10 | 3 | 3 | 15 |
| [`src/flagmega/runtime/backends/cpp/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/module.py#L1) | `flagmega.runtime.backends` | 11 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/runtime/backends/cpp/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/cpp/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/__init__.py#L1) | `flagmega.runtime.backends` | 10 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L1) | `flagmega.runtime.backends` | 452 | 3 | 22 | 2 | 4 | 14 |
| [`src/flagmega/runtime/backends/cpp/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L1) | `flagmega.runtime.backends` | 723 | 1 | 35 | 3 | 11 | 15 |
| [`src/flagmega/runtime/backends/triton/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/cold_expert_prefill.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L1) | `flagmega.runtime.backends` | 912 | 1 | 48 | 1 | 5 | 12 |
| [`src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1) | `flagmega.runtime.backends` | 713 | 7 | 48 | 6 | 4 | 18 |
| [`src/flagmega/runtime/backends/triton/frozen_native.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L1) | `flagmega.runtime.backends` | 350 | 2 | 22 | 2 | 4 | 15 |
| [`src/flagmega/runtime/backends/triton/kernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1) | `flagmega.runtime.backends` | 12 | 0 | 0 | 5 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L1) | `flagmega.runtime.backends` | 164 | 0 | 6 | 0 | 2 | 9 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L1) | `flagmega.runtime.backends` | 623 | 0 | 29 | 0 | 2 | 8 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L1) | `flagmega.runtime.backends` | 97 | 0 | 4 | 0 | 3 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L1) | `flagmega.runtime.backends` | 157 | 0 | 7 | 3 | 3 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L1) | `flagmega.runtime.backends` | 348 | 0 | 12 | 2 | 1 | 13 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py#L1) | `flagmega.runtime.backends` | 14 | 0 | 1 | 2 | 0 | 1 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py#L1) | `flagmega.runtime.backends` | 68 | 0 | 2 | 0 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L1) | `flagmega.runtime.backends` | 967 | 0 | 46 | 2 | 1 | 13 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L1) | `flagmega.runtime.backends` | 90 | 0 | 6 | 1 | 0 | 3 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L1) | `flagmega.runtime.backends` | 172 | 0 | 9 | 3 | 0 | 7 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L1) | `flagmega.runtime.backends` | 154 | 0 | 8 | 1 | 1 | 3 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L1) | `flagmega.runtime.backends` | 116 | 0 | 6 | 1 | 1 | 3 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L1) | `flagmega.runtime.backends` | 860 | 0 | 37 | 0 | 1 | 14 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L1) | `flagmega.runtime.backends` | 554 | 1 | 16 | 0 | 1 | 17 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py#L1) | `flagmega.runtime.backends` | 52 | 0 | 3 | 0 | 1 | 2 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1) | `flagmega.runtime.backends` | 403 | 0 | 15 | 6 | 0 | 8 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py#L1) | `flagmega.runtime.backends` | 29 | 0 | 1 | 0 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L1) | `flagmega.runtime.backends` | 378 | 0 | 17 | 3 | 1 | 18 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L1) | `flagmega.runtime.backends` | 511 | 0 | 22 | 0 | 2 | 13 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L1) | `flagmega.runtime.backends` | 699 | 0 | 25 | 1 | 0 | 11 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py#L1) | `flagmega.runtime.backends` | 31 | 0 | 1 | 0 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L1) | `flagmega.runtime.backends` | 548 | 0 | 22 | 1 | 2 | 12 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L1) | `flagmega.runtime.backends` | 156 | 0 | 7 | 0 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L1) | `flagmega.runtime.backends` | 87 | 0 | 3 | 1 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py#L1) | `flagmega.runtime.backends` | 43 | 0 | 2 | 1 | 0 | 2 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L1) | `flagmega.runtime.backends` | 315 | 0 | 6 | 1 | 1 | 10 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L1) | `flagmega.runtime.backends` | 622 | 0 | 29 | 1 | 3 | 9 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L1) | `flagmega.runtime.backends` | 536 | 0 | 16 | 1 | 0 | 5 |
| [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L1) | `flagmega.runtime.backends` | 679 | 0 | 35 | 1 | 2 | 11 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py#L1) | `flagmega.runtime.backends` | 13 | 0 | 1 | 2 | 0 | 1 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L1) | `flagmega.runtime.backends` | 141 | 0 | 9 | 2 | 1 | 3 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L1) | `flagmega.runtime.backends` | 72 | 0 | 7 | 1 | 0 | 2 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py#L1) | `flagmega.runtime.backends` | 31 | 0 | 1 | 0 | 1 | 2 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L1) | `flagmega.runtime.backends` | 70 | 0 | 2 | 2 | 0 | 3 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L1) | `flagmega.runtime.backends` | 96 | 0 | 3 | 1 | 1 | 10 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L1) | `flagmega.runtime.backends` | 728 | 0 | 35 | 0 | 2 | 13 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L1) | `flagmega.runtime.backends` | 847 | 0 | 35 | 1 | 1 | 13 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L1) | `flagmega.runtime.backends` | 764 | 0 | 33 | 0 | 4 | 16 |
| [`src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py#L1) | `flagmega.runtime.backends` | 83 | 0 | 2 | 0 | 2 | 6 |
| [`src/flagmega/runtime/backends/triton/mr100.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1) | `flagmega.runtime.backends` | 1767 | 14 | 50 | 4 | 8 | 18 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py#L1) | `flagmega.runtime.backends` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L1) | `flagmega.runtime.backends` | 843 | 2 | 28 | 1 | 3 | 13 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1) | `flagmega.runtime.backends` | 51 | 0 | 2 | 16 | 1 | 5 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1) | `flagmega.runtime.backends` | 448 | 2 | 21 | 15 | 1 | 10 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L1) | `flagmega.runtime.backends` | 455 | 4 | 16 | 1 | 5 | 14 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L1) | `flagmega.runtime.backends` | 519 | 4 | 17 | 1 | 4 | 14 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L1) | `flagmega.runtime.backends` | 925 | 4 | 17 | 2 | 4 | 17 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L1) | `flagmega.runtime.backends` | 1043 | 6 | 39 | 1 | 5 | 18 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L1) | `flagmega.runtime.backends` | 914 | 5 | 30 | 1 | 4 | 14 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1) | `flagmega.runtime.backends` | 1235 | 5 | 22 | 1 | 6 | 17 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1) | `flagmega.runtime.backends` | 1314 | 8 | 42 | 1 | 4 | 18 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L1) | `flagmega.runtime.backends` | 616 | 5 | 22 | 1 | 4 | 14 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L1) | `flagmega.runtime.backends` | 1017 | 5 | 23 | 1 | 5 | 14 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L1) | `flagmega.runtime.backends` | 732 | 4 | 17 | 1 | 3 | 16 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L1) | `flagmega.runtime.backends` | 572 | 5 | 22 | 1 | 3 | 16 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/score49.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L1) | `flagmega.runtime.backends` | 537 | 4 | 18 | 3 | 5 | 13 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1) | `flagmega.runtime.backends` | 49 | 2 | 4 | 10 | 1 | 4 |
| [`src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L1) | `flagmega.runtime.backends` | 964 | 4 | 30 | 1 | 3 | 13 |
| [`src/flagmega/runtime/backends/triton/mr100_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L1) | `flagmega.runtime.backends` | 1000 | 9 | 47 | 1 | 5 | 13 |
| [`src/flagmega/runtime/backends/triton/mr100_groups.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L1) | `flagmega.runtime.backends` | 689 | 2 | 17 | 1 | 16 | 15 |
| [`src/flagmega/runtime/backends/triton/mr100_hc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L1) | `flagmega.runtime.backends` | 1120 | 8 | 35 | 1 | 6 | 18 |
| [`src/flagmega/runtime/backends/triton/mr100_qsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1) | `flagmega.runtime.backends` | 1156 | 9 | 62 | 4 | 4 | 8 |
| [`src/flagmega/runtime/backends/triton/precompiled_cubins.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1) | `flagmega.runtime.backends` | 954 | 4 | 34 | 13 | 4 | 14 |
| [`src/flagmega/runtime/backends/triton/q8_dequant_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/q8_dequant_runtime.py#L1) | `flagmega.runtime.backends` | 43 | 0 | 2 | 1 | 2 | 2 |
| [`src/flagmega/runtime/backends/triton/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1) | `flagmega.runtime.backends` | 953 | 2 | 39 | 13 | 23 | 18 |
| [`src/flagmega/runtime/backends/triton/small_t_cpu_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L1) | `flagmega.runtime.backends` | 323 | 2 | 14 | 2 | 7 | 15 |
| [`src/flagmega/runtime/backends/triton/verify_state_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L1) | `flagmega.runtime.backends` | 140 | 1 | 7 | 3 | 3 | 8 |
| [`src/flagmega/runtime/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/__init__.py#L1) | `flagmega.runtime.core` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/core/device_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1) | `flagmega.runtime.core` | 160 | 0 | 15 | 15 | 1 | 6 |
| [`src/flagmega/runtime/core/lifecycle.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1) | `flagmega.runtime.core` | 90 | 2 | 13 | 4 | 2 | 5 |
| [`src/flagmega/runtime/core/loader.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L1) | `flagmega.runtime.core` | 438 | 0 | 15 | 2 | 11 | 18 |
| [`src/flagmega/runtime/core/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/module.py#L1) | `flagmega.runtime.core` | 76 | 0 | 0 | 2 | 9 | 0 |
| [`src/flagmega/runtime/core/prepared.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1) | `flagmega.runtime.core` | 647 | 3 | 24 | 7 | 5 | 17 |
| [`src/flagmega/runtime/core/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L1) | `flagmega.runtime.core` | 95 | 2 | 6 | 3 | 1 | 4 |
| [`src/flagmega/runtime/core/scalar.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/scalar.py#L1) | `flagmega.runtime.core` | 19 | 0 | 1 | 1 | 1 | 5 |
| [`src/flagmega/runtime/device/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/__init__.py#L1) | `flagmega.runtime.device` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/device/hexagon.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L1) | `flagmega.runtime.device` | 302 | 2 | 16 | 1 | 1 | 8 |
| [`src/flagmega/runtime/entries/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/__init__.py#L1) | `flagmega.runtime.entries` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/entries/composite_entry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L1) | `flagmega.runtime.entries` | 394 | 1 | 15 | 2 | 12 | 15 |
| [`src/flagmega/runtime/entries/entry_adapters.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L1) | `flagmega.runtime.entries` | 59 | 7 | 1 | 3 | 6 | 3 |
| [`src/flagmega/runtime/entries/entry_selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1) | `flagmega.runtime.entries` | 193 | 0 | 3 | 4 | 11 | 17 |
| [`src/flagmega/runtime/entries/paged_entries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L1) | `flagmega.runtime.entries` | 427 | 5 | 27 | 3 | 6 | 8 |
| [`src/flagmega/runtime/entries/shape_unification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L1) | `flagmega.runtime.entries` | 67 | 0 | 3 | 2 | 3 | 13 |
| [`src/flagmega/runtime/entries/tensor_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1) | `flagmega.runtime.entries` | 216 | 0 | 15 | 32 | 5 | 5 |
| [`src/flagmega/runtime/entries/tensor_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L1) | `flagmega.runtime.entries` | 532 | 1 | 14 | 2 | 2 | 14 |
| [`src/flagmega/runtime/entries/tensor_entries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L1) | `flagmega.runtime.entries` | 269 | 2 | 19 | 2 | 6 | 5 |
| [`src/flagmega/runtime/hal/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1) | `flagmega.runtime.hal` | 27 | 0 | 2 | 7 | 8 | 1 |
| [`src/flagmega/runtime/hal/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/amd/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1) | `flagmega.runtime.hal` | 181 | 2 | 8 | 4 | 2 | 7 |
| [`src/flagmega/runtime/hal/amd/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/launch.py#L1) | `flagmega.runtime.hal` | 19 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/ascend/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L1) | `flagmega.runtime.hal` | 95 | 1 | 8 | 2 | 5 | 6 |
| [`src/flagmega/runtime/hal/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1) | `flagmega.runtime.hal` | 172 | 3 | 33 | 12 | 2 | 5 |
| [`src/flagmega/runtime/hal/cpu/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/cpu/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L1) | `flagmega.runtime.hal` | 37 | 1 | 4 | 2 | 2 | 3 |
| [`src/flagmega/runtime/hal/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/__init__.py#L1) | `flagmega.runtime.hal` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/hal/enflame/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L1) | `flagmega.runtime.hal` | 163 | 1 | 9 | 1 | 3 | 6 |
| [`src/flagmega/runtime/hal/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/iluvatar/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L1) | `flagmega.runtime.hal` | 50 | 1 | 3 | 2 | 2 | 5 |
| [`src/flagmega/runtime/hal/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/nvidia/async_submit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1) | `flagmega.runtime.hal` | 59 | 2 | 7 | 5 | 1 | 2 |
| [`src/flagmega/runtime/hal/nvidia/direct_cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L1) | `flagmega.runtime.hal` | 550 | 6 | 22 | 1 | 1 | 9 |
| [`src/flagmega/runtime/hal/nvidia/function_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/function_config.py#L1) | `flagmega.runtime.hal` | 45 | 0 | 1 | 2 | 1 | 5 |
| [`src/flagmega/runtime/hal/nvidia/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L1) | `flagmega.runtime.hal` | 266 | 1 | 13 | 2 | 12 | 18 |
| [`src/flagmega/runtime/hal/nvidia/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/launch.py#L1) | `flagmega.runtime.hal` | 13 | 0 | 2 | 0 | 1 | 1 |
| [`src/flagmega/runtime/hal/nvidia/residency.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L1) | `flagmega.runtime.hal` | 195 | 0 | 6 | 1 | 6 | 11 |
| [`src/flagmega/runtime/hal/nvidia/tensor_map.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L1) | `flagmega.runtime.hal` | 184 | 0 | 5 | 1 | 1 | 6 |
| [`src/flagmega/runtime/hal/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/__init__.py#L1) | `flagmega.runtime.hal` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/runtime/hal/spacemit/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L1) | `flagmega.runtime.hal` | 58 | 1 | 4 | 2 | 2 | 4 |
| [`src/flagmega/runtime/memory/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/__init__.py#L1) | `flagmega.runtime.memory` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/memory/cuda_vmm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L1) | `flagmega.runtime.memory` | 484 | 9 | 28 | 2 | 2 | 11 |
| [`src/flagmega/runtime/memory/expert_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1) | `flagmega.runtime.memory` | 758 | 1 | 37 | 5 | 1 | 15 |
| [`src/flagmega/runtime/memory/host_row_helpers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L1) | `flagmega.runtime.memory` | 201 | 4 | 13 | 1 | 3 | 6 |
| [`src/flagmega/runtime/memory/host_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1) | `flagmega.runtime.memory` | 2364 | 6 | 107 | 4 | 24 | 18 |
| [`src/flagmega/runtime/memory/mapped_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L1) | `flagmega.runtime.memory` | 325 | 5 | 13 | 2 | 4 | 13 |
| [`src/flagmega/runtime/memory/shared_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1) | `flagmega.runtime.memory` | 142 | 1 | 5 | 4 | 5 | 10 |
| [`src/flagmega/runtime/memory/source_rdata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L1) | `flagmega.runtime.memory` | 872 | 4 | 28 | 3 | 8 | 18 |
| [`src/flagmega/runtime/memory/source_rdata_kernel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L1) | `flagmega.runtime.memory` | 81 | 0 | 3 | 1 | 0 | 6 |
| [`src/flagmega/runtime/memory/source_rdata_windows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L1) | `flagmega.runtime.memory` | 159 | 2 | 6 | 1 | 1 | 8 |
| [`src/flagmega/runtime/memory/state_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/state_storage.py#L1) | `flagmega.runtime.memory` | 48 | 0 | 1 | 1 | 4 | 7 |
| [`src/flagmega/runtime/native_rt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L1) | `flagmega.runtime.native_rt` | 68 | 2 | 3 | 0 | 0 | 3 |
| [`src/flagmega/runtime/ple_gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L1) | `flagmega.runtime.ple_gguf` | 562 | 2 | 23 | 1 | 1 | 11 |
| [`src/flagmega/runtime/profiling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/__init__.py#L1) | `flagmega.runtime.profiling` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/profiling/diagnostic_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L1) | `flagmega.runtime.profiling` | 324 | 2 | 10 | 2 | 5 | 13 |
| [`src/flagmega/runtime/profiling/graph_trace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L1) | `flagmega.runtime.profiling` | 313 | 3 | 12 | 3 | 4 | 9 |
| [`src/flagmega/runtime/profiling/operator_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L1) | `flagmega.runtime.profiling` | 262 | 1 | 12 | 2 | 0 | 11 |
| [`src/flagmega/runtime/profiling/profile_clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/profile_clock.py#L1) | `flagmega.runtime.profiling` | 70 | 0 | 2 | 1 | 0 | 9 |
| [`src/flagmega/runtime/profiling/workspace_diagnostics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L1) | `flagmega.runtime.profiling` | 315 | 1 | 8 | 3 | 5 | 15 |
| [`src/flagmega/runtime/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/__init__.py#L1) | `flagmega.runtime.programs` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/runtime/programs/call_graph_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1) | `flagmega.runtime.programs` | 1825 | 3 | 82 | 6 | 28 | 17 |
| [`src/flagmega/runtime/programs/cpp_bundle_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L1) | `flagmega.runtime.programs` | 293 | 1 | 18 | 1 | 4 | 18 |
| [`src/flagmega/runtime/programs/cpp_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L1) | `flagmega.runtime.programs` | 690 | 6 | 35 | 2 | 5 | 16 |
| [`src/flagmega/runtime/programs/dflash2_drafter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L1) | `flagmega.runtime.programs` | 1006 | 3 | 47 | 1 | 7 | 11 |
| [`src/flagmega/runtime/programs/dflash2_speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L1) | `flagmega.runtime.programs` | 302 | 1 | 13 | 1 | 5 | 18 |
| [`src/flagmega/runtime/programs/draft_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L1) | `flagmega.runtime.programs` | 168 | 1 | 13 | 2 | 0 | 6 |
| [`src/flagmega/runtime/programs/function_offsets.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L1) | `flagmega.runtime.programs` | 85 | 0 | 4 | 2 | 2 | 7 |
| [`src/flagmega/runtime/programs/kernel_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L1) | `flagmega.runtime.programs` | 79 | 0 | 4 | 2 | 7 | 10 |
| [`src/flagmega/runtime/programs/multi_bucket_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1) | `flagmega.runtime.programs` | 1292 | 2 | 77 | 2 | 17 | 14 |
| [`src/flagmega/runtime/programs/program_arguments.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L1) | `flagmega.runtime.programs` | 119 | 2 | 11 | 2 | 1 | 8 |
| [`src/flagmega/runtime/programs/program_dag.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L1) | `flagmega.runtime.programs` | 173 | 1 | 5 | 1 | 5 | 9 |
| [`src/flagmega/runtime/programs/program_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_resources.py#L1) | `flagmega.runtime.programs` | 74 | 0 | 1 | 1 | 0 | 17 |
| [`src/flagmega/runtime/programs/speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L1) | `flagmega.runtime.programs` | 67 | 1 | 2 | 1 | 1 | 7 |
| [`src/flagmega/runtime/programs/verify_transaction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L1) | `flagmega.runtime.programs` | 101 | 1 | 6 | 1 | 3 | 5 |
| [`src/flagmega/runtime/states/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/__init__.py#L1) | `flagmega.runtime.states` | 17 | 0 | 0 | 1 | 9 | 0 |
| [`src/flagmega/runtime/states/composite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1) | `flagmega.runtime.states` | 75 | 1 | 6 | 4 | 7 | 4 |
| [`src/flagmega/runtime/states/dsa_indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/dsa_indexer.py#L1) | `flagmega.runtime.states` | 10 | 0 | 0 | 3 | 1 | 0 |
| [`src/flagmega/runtime/states/entry_configs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1) | `flagmega.runtime.states` | 111 | 0 | 2 | 4 | 5 | 9 |
| [`src/flagmega/runtime/states/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/gdn.py#L1) | `flagmega.runtime.states` | 10 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/runtime/states/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1) | `flagmega.runtime.states` | 10 | 0 | 0 | 4 | 1 | 0 |
| [`src/flagmega/runtime/states/paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1) | `flagmega.runtime.states` | 16 | 0 | 0 | 5 | 1 | 0 |
| [`src/flagmega/runtime/states/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1) | `flagmega.runtime.states` | 17 | 1 | 0 | 4 | 4 | 0 |

## Module inventory

??? note "src/flagmega/runtime/__init__.py"

    [`src/flagmega/runtime/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1)

    Generated artifact runtime namespace.

    **Internal imports**

    - [`flagmega.runtime.core.lifecycle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1)
    - [`flagmega.runtime.core.loader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L1)
    - [`flagmega.runtime.core.module`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/module.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L1)
    - [`flagmega.runtime.entries.tensor_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L1)
    - [`flagmega.runtime.memory.shared_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1)
    - [`flagmega.runtime.profiling.workspace_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)
    - [`flagmega.runtime.programs.multi_bucket_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1)
    - [`flagmega.runtime.programs.speculative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L1)
    - [`flagmega.runtime.states`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/__init__.py#L1)

??? note "src/flagmega/runtime/backends/__init__.py"

    [`src/flagmega/runtime/backends/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/__init__.py#L1)

    Peer runtime implementations for generated call graphs.

    **Internal imports**

    - [`flagmega.runtime.backends.cpp.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)

??? note "src/flagmega/runtime/backends/cpp/__init__.py"

    [`src/flagmega/runtime/backends/cpp/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/__init__.py#L1)

??? note "src/flagmega/runtime/backends/cpp/library.py"

    [`src/flagmega/runtime/backends/cpp/library.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L1)

    Bindings to the native single-entry library ABI.

    **Classes**

    - [`_CppPackageLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L14) · One loaded generated library and its validated C entry points.
        - [`__init__(self, path: Path, *, expected_arguments: int, abi_version: int=1, resource_admission: bool=False, operator_profile: Mapping | None=None, runtime_dim_count: int=0, execution_contract: Mapping | None=None, worker_count: int | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L17) · C901 15
        - [`_bind_execution_contract(self, execution_contract, worker_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L123) · C901 13
        - [`_read_weight_quantization(self, expected) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L183) · C901 4 · Confirm the DSO itself decodes the weights the contract declares.
        - [`profile_device_identity(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L210) · C901 2
        - [`profile_event_create(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L226) · C901 2
        - [`profile_event_destroy(self, event)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L233) · C901 2
        - [`profile_event_elapsed(self, start, end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L238) · C901 2
        - [`launch_profile(self, pointers, stream, *, scratch, trace, capacity, epoch, events=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L245) · C901 3
        - [`validate_resources(self) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L254) · C901 3
        - [`launch(self, pointers: tuple[int, ...], stream: int, *, scratch: int=0, runtime_dims=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L276) · C901 5

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.profiling.operator_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L1)

??? note "src/flagmega/runtime/backends/cpp/module.py"

    [`src/flagmega/runtime/backends/cpp/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/module.py#L1)

    Compatibility exports for the generated C++ call-graph runtime.

    **Internal imports**

    - [`flagmega.runtime.backends.cpp.library`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L1)
    - [`flagmega.runtime.backends.cpp.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L1)

??? note "src/flagmega/runtime/backends/cpp/platforms/__init__.py"

    [`src/flagmega/runtime/backends/cpp/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/__init__.py#L1)

    Platform-specific C++ runtime adapters.

??? note "src/flagmega/runtime/backends/cpp/platforms/spacemit/__init__.py"

    [`src/flagmega/runtime/backends/cpp/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/__init__.py#L1)

    SpacemiT C++ runtime adapters.

??? note "src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/__init__.py"

    [`src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/__init__.py#L1)

    SpacemiT K3 native C++ call-graph runtime adapter.

    **Internal imports**

    - [`flagmega.runtime.backends.cpp.platforms.spacemit.k3.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L1)

??? note "src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py"

    [`src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L1)

    SpacemiT K3 native shared-library call-graph execution over standard rdata.

    **Classes**

    - [`_LaunchContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L43) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('user', ctypes.c_void_p), ('resolve', _RESOLVE_CALLBACK), ('spans', ctypes.c_void_p), ('ordinal', ctypes.c_size_t)]`
    - [`_SpacemitK3Library`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L52) · Bind and validate a generated SpacemiT K3 native shared library.
        - [`__init__(self, path: Path, *, expected_arguments: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L55) · C901 5
        - [`_register_shared_pool(library: ctypes.CDLL) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L92) · C901 4
        - [`launch(self, pointers: tuple[ctypes.c_void_p, ...], context: _LaunchContext, dim_tokens: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L107) · C901 1
        - [`launch_raw(self, arg_array, context: _LaunchContext, dim_tokens: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L111) · C901 2
    - [`SpacemitK3CallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L239) · Bases `BaseCallGraphRuntime` · Execute a generated SpacemiT K3 C++ package over mmap'd standard rdata.
        - Fields `prefers_stable_token_buffers: bool = True`
        - [`__init__(self, artifact, manifest, ir_module, kernel=None, *, hal=None, package_descriptor=None, trust_verified=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L244) · C901 2
        - [`_k3_library(self) -> _SpacemitK3Library`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L273) · C901 4
        - [`_map_readonly_file(self, torch, path: Path, *, offset: int, nbytes: int, device, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L289) · C901 3
        - [`_advise_tensor_huge_pages(self, value: object, *, collapse: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L301) · C901 4
        - [`_build_launch_context(self) -> _LaunchContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L316) · C901 6
        - [`_prepare_backend(self, external_arguments: tuple[object, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L340) · C901 4
        - [`_can_capture_backend(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L367) · C901 1
        - [`resource_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L371) · C901 1
        - [`_launch_external(self, external_arguments, *, stream=None, capture_graph=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L374) · C901 1
        - [`_launch_external_eager(self, external_arguments, *, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L378) · C901 1
        - [`_launch_prepared(self, external_arguments: tuple[object, ...], *, stream=None, dynamic_descriptors=(), runtime_dims=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L382) · C901 8
        - [`_release_backend(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L418) · C901 1

    **Functions and methods**

    - [`_linux_libc() -> ctypes.CDLL | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L119) · C901 3
    - [`_advise_huge_pages(address: int, nbytes: int, *, collapse: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L139) · C901 5
    - [`_munmap_region(address: int, nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L157) · C901 3
    - [`_load_anon_hugepage_readonly(torch, path: Path, *, offset: int, nbytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L166) · C901 14 · Stream rdata into a 2 MiB-aligned anonymous THP mapping and evict file page cache.
    - [`_tensor_pointer(value: object) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L230) · C901 2
    - [`create_spacemit_k3_runtime(artifact, manifest, ir_module, kernel=None, *, hal=None, package_descriptor=None, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L428) · C901 3

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.entries.entry_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)

??? note "src/flagmega/runtime/backends/cpp/runtime.py"

    [`src/flagmega/runtime/backends/cpp/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L1)

    Native C++ call-graph execution and resource ownership.

    **Classes**

    - [`CppCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L112) · Bases `BaseCallGraphRuntime` · Bind, admit and launch a generated native shared library.
        - [`__init__(self, artifact, manifest, ir_module, kernel=None, *, hal=None, package_descriptor=None, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L115) · C901 2
        - [`load(self, device: str='cuda:0', *, shared_rdata=None, worker_count=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L124) · C901 4
        - [`_has_readonly_device_layout(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L134) · C901 1
        - [`_transform_readonly_pool(self, pool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L137) · C901 2
        - [`_cpp_library(self) -> _CppPackageLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L144) · C901 5
        - [`_prepare_backend(self, external_arguments: tuple[object, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L189) · C901 9 · Validate arguments and bind the library; nothing is JIT-compiled.
        - [`_can_capture_backend(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L244) · C901 1
        - [`_launch_external(self, external_arguments, *, stream=None, capture_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L249) · C901 2
        - [`resource_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L256) · C901 1
        - [`_launch_prepared(self, external_arguments: tuple[object, ...], *, stream=None, dynamic_descriptors=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L259) · C901 11
        - [`_cpp_program_roots(self, external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L314) · C901 1
        - [`_prepare_cpp_programs(self, external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L319) · C901 6
        - [`_launch_cpp_programs(self, external_arguments, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L353) · C901 4
        - [`capture_cpp_programs(self, external_arguments, *, stream=None, before=None, after=None, keepalive=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L371) · C901 4 · Capture the complete normal plan and return its managed replay owner.
        - [`retire_cpp_program_graphs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L393) · C901 3 · Actually retire owned graphs, including a failed capture quarantine.
        - [`enqueue_cpp_program_trace(self, external_arguments, *, stream, epoch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L403) · C901 1 · Enqueue into preallocated ranges; collection is a separate completion boundary.
        - [`collect_cpp_program_trace(self, stream, *, epoch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L415) · C901 5
        - [`acknowledge_cpp_program_trace(self, epoch, durable_pin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L450) · C901 2
        - [`complete_cpp_programs(self, stream, *, graph_released=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L461) · C901 4 · Retire a native frame after its owned stream and graph lifetime.
        - [`profile_identity(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L479) · C901 1
        - [`profile_event_observation(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L488) · C901 1
        - [`profile_failure(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L493) · C901 1
        - [`attach_profile_sink(self, sink, *, failure_sink=None, stream_id=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L497) · C901 4
        - [`acknowledge_profile(self, epoch, durable_index_pin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L509) · C901 1
        - [`launch_profiled(self, external_arguments, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L512) · C901 9 · One explicit eager token launch; returns complete raw bytes after stream completion.
        - [`calibrate_profile_clock(self, iterations, seed, epoch, *, stream, failure_sink=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L562) · C901 15 · Normal auxiliary kernel, owned events; returns raw observation, never a passed receipt.
        - [`acknowledge_clock(self, epoch, durable_pin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L625) · C901 7 · Release calibration cells only after the exact observation is persisted.
        - [`close(self, *, synchronize=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L650) · C901 4
        - [`_release_backend(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L663) · C901 6

    **Functions and methods**

    - [`_cuda_device_guard(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L18) · C901 2 · Enter a CUDA device context only for a CUDA device.
    - [`_cpu_host_isa() -> frozenset[str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L29) · C901 4
    - [`_validate_cpu_execution_contract(codegen) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L42) · C901 11
    - [`_cpp_program_stream(torch, device, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L90) · C901 4 · Select the launch stream for capture inspection, then restore the caller.
    - [`_device_pointer(value: object) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L696) · C901 2
    - [`create_cpp_tir_runtime(artifact, manifest, ir_module, kernel=None, *, hal=None, package_descriptor=None, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L707) · C901 3

    **Internal imports**

    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)
    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.abi.native.program_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.cpp.library`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L1)
    - [`flagmega.runtime.entries.entry_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1)
    - [`flagmega.runtime.profiling.operator_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L1)
    - [`flagmega.runtime.profiling.profile_clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/profile_clock.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)
    - [`flagmega.runtime.programs.cpp_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L1)

??? note "src/flagmega/runtime/backends/triton/__init__.py"

    [`src/flagmega/runtime/backends/triton/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/__init__.py#L1)

    Triton runtime support.

??? note "src/flagmega/runtime/backends/triton/cold_expert_prefill.py"

    [`src/flagmega/runtime/backends/triton/cold_expert_prefill.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L1)

    Copy active NVFP4 expert slots from the pinned bank while resident MMA runs.

    **Classes**

    - [`ColdExpertPrefillStager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L166)
        - [`__init__(self, torch, device, mapped_bank, layout, groups, *, expert_offsets=None, fixed_tokens=None, resident_base=None, layer_desc=None, original_cold_bytes=0, staging_buffer=None, num_banks=None, stage_slots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L167) · C901 9
        - [`_init_sparse_admit(self, torch, layout, resident_base, layer_desc, expert_offsets, original_cold_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L274) · C901 4
        - [`entry_variants(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L314) · C901 3
        - [`bind_prepared(self, entries)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L322) · C901 2
        - [`phase_grid(phase, grid, experts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L335) · C901 1
        - [`_copied_event(self, bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L338) · C901 1
        - [`_submit_slot_copies(self, bank, sources, copy, cached=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L341) · C901 4
        - [`_submit_chunk_copy(self, bank, sources, host_map, slot_len, copy, cached=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L360) · C901 1
        - [`_enqueue_next_lookahead(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L366) · C901 2
        - [`_copy_ahead_enabled(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L380) · C901 1
        - [`begin_prefill(self, compute, active_tokens, *, warmup_prompt_tokens=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L385) · C901 7 · Enable zero-sync layer-ahead prefetching for large-T prefills.
        - [`rebind_staging(self, staging_buffer, active_banks, active_slots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L453) · C901 3 · Rebind active bank/slot views into a dynamically sized borrowed tail slice.
        - [`bind_cpu(self, offload)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L472) · C901 1
        - [`begin_cpu(self, pool_roots, names, indices, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L475) · C901 2
        - [`captures_cpu_hidden(self, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L481) · C901 1
        - [`capture_cpu_hidden(self, index, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L484) · C901 2
        - [`drain_prefill(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L488) · C901 2
        - [`end_prefill(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L496) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L503) · C901 2
        - [`_plan_clock_warmup(self, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L507) · C901 2
        - [`_copy_clock_warmup(self, layer, bank, cold_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L530) · C901 2
        - [`_publish_clock_warmup(self, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L559) · C901 2
        - [`_active_projections(self, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L577) · C901 3
        - [`_cold_projections(self, kernels, expert_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L588) · C901 4
        - [`_launch_lookahead(self, index, compute, launch, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L599) · C901 11
        - [`_prepare_sparse_admit(self, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L639) · C901 10 · Rank genuinely cold prompt experts in this layer for zero-PCIe D2D cache admission.
        - [`_admit_chunk_experts(self, layer, bank, chunk_experts, state, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L680) · C901 12 · D2D-copy promoted prompt experts from staging&#91;bank&#93; into core dynamic slots.
        - [`_snapshot_sparse(self, layer, compute, copy, *, admit_enabled)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L748) · C901 2
        - [`_launch_sparse(self, index, compute, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L764) · C901 7
        - [`_reuse_copy_ahead(self, index, experts, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L807) · C901 5
        - [`_wait_to_write_bank(self, bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L825) · C901 2
        - [`_enqueue_copy_ahead(self, index, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L830) · C901 5
        - [`_launch_sparse_chunks(self, layer, compute, launch, gpu_experts, cold, cached, *, admit_enabled)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L855) · C901 8
        - [`_publish_sparse_admit(self, layer, admit_state, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L890) · C901 2
        - [`launch(self, index, compute, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L902) · C901 2
        - [`_check(status)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L910) · C901 2

    **Functions and methods**

    - [`cold_stage_enabled()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L32) · C901 1
    - [`_pack_chunks(active, experts, stage_slots=STAGE_SLOTS)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L36) · C901 3
    - [`lookahead_threshold()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L45) · C901 2
    - [`_admit_token_limit()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L53) · C901 1
    - [`prefill_expert_admit(tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L60) · C901 1
    - [`prefill_cpu_share(tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L65) · C901 3
    - [`_active_cold(snapshot, sources)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L76) · C901 3
    - [`partition_cold_experts(snapshot, sources, share)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L86) · C901 1
    - [`cold_chunks(snapshot, sources, experts, *, stage_slots=STAGE_SLOTS)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L95) · C901 1
    - [`dense_cold_chunks(sources, experts, resident_offsets=None, *, stage_slots=STAGE_SLOTS)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L100) · C901 1 · Partition all currently cold experts into fixed stage_slots batches.
    - [`_cold_stage_marker(kernel, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L109) · C901 4
    - [`cold_stage_groups(kernels, specs, sources, experts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L123) · C901 10 · Identify isolated grouped launches and their source-bound alternatives.

    **Internal imports**

    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.prefill_clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.memory.expert_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)

??? note "src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py"

    [`src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)

    Evaluate light expert batches directly from packed host bank slots.

    **Classes**

    - [`PackedRowShard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L111) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('data', ctypes.c_void_p), ('row_end', ctypes.c_size_t)]`
    - [`VerifyRowTables`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L115) · Bases `ctypes.Structure`
        - Fields `_fields_ = [*((name, ctypes.c_void_p) for name in ('multipliers', 'sizes', 'offsets', 'shards', 'embedding')), *((name, ctypes.c_size_t) for name in ('heads', 'shard_count', 'ple_stride', 'vocab_size', 'embedding_stride', 'context_size')), ('eos', ctypes.c_int64), ('padding', ctypes.c_int64)]`
    - [`NativeExpertFallback`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L177) · Report CPU path fallbacks once across the buckets in one runtime load.
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L180) · C901 1
        - [`available(self, source_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L184) · C901 3
        - [`warn(self, reason)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L196) · C901 2
    - [`CpuNvfp4Ring`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L228) · Own the workers for a serial producer using stable host or CUDA-mapped arrays.
        - [`__init__(self, host_address, bank_bytes, layout, hidden, plan, output, doorbell, done, abort, *, threads=None, source_path=None, route_parts=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L231) · C901 6
        - [`enable_quantization(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L272) · C901 1
        - [`enable_misses(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L276) · C901 2
        - [`take_misses(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L283) · C901 1
        - [`write_plan(self, routes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L287) · C901 5 · Fill an idle ring slot from the host, for standalone consumers.
        - [`__enter__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L313) · C901 1
        - [`__exit__(self, *exc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L316) · C901 1
        - [`__del__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L319) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L322) · C901 2
    - [`CpuNvfp4ExpertPool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L348) · Submit expert work while the caller schedules device kernels.
        - [`__init__(self, host_address, layout, *, threads=None, source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L351) · C901 1
        - [`native_available(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L359) · C901 1
        - [`__enter__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L362) · C901 1
        - [`__exit__(self, *exc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L365) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L368) · C901 1
        - [`submit(self, hidden, routes, *, ready=None, output=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L371) · C901 1 · Accumulate (expert, byte offset, token indices, scores) into FP32 rows.
        - [`_evaluate(self, hidden, routes, ready, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L375) · C901 6
    - [`PrefillCpuOffload`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L572) · Keep the CPU worker and the device-to-host stream alive across prompts.
        - [`__init__(self, torch, device, host_base, layout, bindings, *, source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L575) · C901 1
        - [`begin(self, tokens, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L583) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L588) · C901 1
    - [`_PrefillCpuBatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L593)
        - [`__init__(self, offload, tokens, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L594) · C901 1
        - [`capture(self, index, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L616) · C901 2
        - [`_capture_hidden(self, group, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L621) · C901 2
        - [`for_group(self, group, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L632) · C901 3
        - [`copy_routes(self, compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L640) · C901 2
        - [`submit(self, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L650) · C901 2
        - [`combine(self, count, compute, launch, combine_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L667) · C901 3
        - [`_combine_delta(self, parts, contribution, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L686) · C901 2
        - [`drain(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L710) · C901 2

    **Functions and methods**

    - [`_native_arch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L27) · C901 3
    - [`_native_library_result(source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L38) · C901 2
    - [`_compile_native(code, arch, flags)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L49) · C901 6
    - [`_bind_native_library(native)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L81) · C901 5
    - [`_load_native_library(source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L107) · C901 1
    - [`load_dflash_cuda_submit(source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L125) · C901 6 · Bind the optional host submission helpers on hosts with a CUDA driver.
    - [`load_host_row_kernels(source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L156) · C901 3
    - [`_load_native(source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L206) · C901 1
    - [`_worker_cpus(threads)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L211) · C901 4
    - [`_project_numpy(address, rows, width, activations, scale_values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L329) · C901 2
    - [`_nested_grouped_views(operands, call, names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L423) · C901 6 · Resolve a callee's formal operands and scratch into its root call frame.
    - [`_prefill_operands(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L454) · C901 1
    - [`_fused_prefill_delta(specs, index, local_calls, route_spec, operands)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L460) · C901 5
    - [`_prefill_group_operands(specs, index, call, local_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L481) · C901 3
    - [`prefill_cpu_bindings(groups, specs, runtime_binding, *, module=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L492) · C901 18 · Find root-addressable grouped operands and the launch that produces hidden.
    - [`_host_view_binding(operand)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L554) · C901 2
    - [`_view(torch, roots, binding, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L563) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.ir.formats.host_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/host_fp8.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.portable.residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

??? note "src/flagmega/runtime/backends/triton/frozen_native.py"

    [`src/flagmega/runtime/backends/triton/frozen_native.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L1)

    Explicit immutable precompiled specializations for the normal TIR runtime.

    **Classes**

    - [`FrozenNativeSpecializations`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L191) · Verified JSON value; edits to caller input cannot change this binding.
        - Fields `_serialized: str`, `_seal: object`
        - [`from_data(cls, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L197) · C901 1
        - [`from_manifest(cls, identity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L203) · C901 1
        - [`bind(self, artifact, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L206) · C901 8
    - [`BoundFrozenNative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L239)
        - [`__init__(self, data, artifact, manifest, seal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L240) · C901 2
        - [`verify_artifact(self, artifact, manifest, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L246) · C901 15
        - [`validate_kernels(self, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L292) · C901 6
        - [`prepare(self, kernel, arguments, dynamic_indices, *, grid, contract, allocation_device=None, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L313) · C901 9

    **Functions and methods**

    - [`_error(message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L26) · C901 1
    - [`_object(value, fields, label)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L29) · C901 2
    - [`_canonical(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L33) · C901 2
    - [`_sha(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L39) · C901 2
    - [`_pin(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L43) · C901 3
    - [`_stat(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L51) · C901 1
    - [`_digest(path, identity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L56) · C901 3
    - [`_verify_file(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L65) · C901 4
    - [`_json_file(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L78) · C901 3
    - [`_runtime_library_path()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L89) · C901 1
    - [`_mapped_library_identity(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L93) · C901 4
    - [`_verify_runtime_driver(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L102) · C901 3
    - [`_indices(value, label)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L111) · C901 2
    - [`_validate(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L116) · C901 7
    - [`_validate_entry(entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L139) · C901 15

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/__init__.py#L1)

    Device functions imported by packaged Triton source.

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/__init__.py#L1)

    Triton device functions for Ascend.

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/__init__.py#L1)

    Triton device functions for Ascend C220.

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)

    CANN intrinsics used by the Ascend Triton kernels.

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L1)

    Ascend vector tiles for the grouped-stream Q4_0 prologue.

    **Functions and methods**

    - [`_q4_coefficients(lo, hi, F16_CODES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L18) · C901 2
    - [`_tiled_q4_groups(weight, tile, group, lo, hi, correction, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, GROUPS: tl.constexpr, F16_CODES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L28) · C901 3
    - [`_store_collapse(norm, result, projected, start, COUNT: tl.constexpr, WIDTH: tl.constexpr, BN: tl.constexpr, STREAM_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L57) · C901 1
    - [`up_collapse(norm, head, weight, result, pid, COUNT: tl.constexpr, WIDTH: tl.constexpr, RANK: tl.constexpr, BN: tl.constexpr, STREAM_SCALE: tl.constexpr, CORES: tl.constexpr=48, LEGACY: tl.constexpr=True, F16_CODES: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L67) · C901 4
    - [`_down_tile(lo, hi, weight, tile, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, F16_CODES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L95) · C901 2
    - [`norm_down_gate(streams, residual, affine, weight, updated, norm, head, gates, pid, COUNT: tl.constexpr, WIDTH: tl.constexpr, RANK: tl.constexpr, ROWS: tl.constexpr, EPS: tl.constexpr, BIAS: tl.constexpr, SCALE: tl.constexpr, RESIDUAL: tl.constexpr, LEGACY: tl.constexpr=True, F16_CODES: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/hc_prologue.py#L110) · C901 9

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.extensions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.small_block_proj`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L1)

    Ascend vector kernels for native and planar Q4_0 expert banks.

    **Functions and methods**

    - [`_load_activations(value, start, K_BLOCKS: tl.constexpr, BLOCKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L14) · C901 1
    - [`_block_products(bank, row_start, start, x, N: tl.constexpr, K_BLOCKS: tl.constexpr, TILE_N: tl.constexpr, BLOCKS: tl.constexpr, ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L20) · C901 3
    - [`q4_0_gate_up(value, ids, gate, up, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, BLK_BLOCKS: tl.constexpr, ALIGNED: tl.constexpr, HOIST_X: tl.constexpr, STAGES: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L49) · C901 5
    - [`q4_0_down(value, ids, bank, scores, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, BLK_BLOCKS: tl.constexpr, ALIGNED: tl.constexpr, STAGES: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L84) · C901 4
    - [`_planar_weights(bank, expert, rows, cols, blocks, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, FP32_SCALES: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L110) · C901 3
    - [`_vector_products(lo_x, hi_x, bank, expert, rows, cols, blocks, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L130) · C901 1
    - [`_planar_projection(value, bank, expert, rows, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L139) · C901 2
    - [`_prepare_planar_activation(value, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L154) · C901 1
    - [`_prepared_activation_tile(lo, delta, bias, start, TILE_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L162) · C901 1
    - [`_accumulate_planar_tile(acc, lo, delta, bias, bank, expert, rows, start, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L172) · C901 1
    - [`_prepared_gate_up_tile(lo, delta, bias, gate, up, expert, rows, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L182) · C901 2
    - [`q4_0_planar_gate_up(value, ids, gate, up, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, PREPARE_X: tl.constexpr=False, STAGES: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L198) · C901 6
    - [`_weighted_planar_down_tile(value, ids, bank, scores, rows, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L236) · C901 3
    - [`q4_0_planar_down(value, ids, bank, scores, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, PREPARE_X: tl.constexpr=False, STAGES: tl.constexpr=1, WEIGHTED_ACC: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L254) · C901 6
    - [`_kmajor_activation_tile(lo, delta, bias, start, GROUPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L284) · C901 1
    - [`_kmajor_accumulate(acc, lo, delta, bias, bank, tile, start, score, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, GROUPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L292) · C901 1
    - [`_kmajor_gate_up_tile(lo, delta, bias, gate, up, tile, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, GROUPS: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L307) · C901 2
    - [`q4_0_kmajor_gate_up(value, ids, gate, up, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L323) · C901 4
    - [`_kmajor_down_accumulate(acc, lo, delta, bias, bank, tile, score, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, GROUPS: tl.constexpr, STAGES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L354) · C901 3
    - [`q4_0_kmajor_down(value, ids, bank, scores, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr=1, ROUTE_GROUPS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L366) · C901 5
    - [`q4_0_reduce_down_routes(partials, result, N: tl.constexpr, ROUTE_GROUPS: tl.constexpr, TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L416) · C901 1
    - [`_scheduled_activation(value, K: tl.constexpr, FP16_CODES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L426) · C901 2
    - [`_scheduled_accumulate(acc, lo, delta, bias, bank, tile, start, score, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, GROUPS: tl.constexpr, FP16_CODES: tl.constexpr, FAST_U8: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L438) · C901 3
    - [`q4_0_scheduled_gate_up(value, ids, gate, up, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr, K_SPLITS: tl.constexpr, FP16_CODES: tl.constexpr, FAST_U8: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L466) · C901 4
    - [`q4_0_gate_up_reduce_silu(partials, result, ELEMENTS: tl.constexpr, K_SPLITS: tl.constexpr, TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L503) · C901 1
    - [`_scheduled_down_lane_accumulate(acc, value, bank, tile, start, score, N: tl.constexpr, K: tl.constexpr, TILE_N: tl.constexpr, GROUPS: tl.constexpr, FP16_CODES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L514) · C901 2
    - [`q4_0_scheduled_down(value, ids, bank, scores, result, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr, K_SPLITS: tl.constexpr, ROUTE_GROUPS: tl.constexpr, FP16_CODES: tl.constexpr, FAST_U8: tl.constexpr, DEFER_LANE_SUM: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L543) · C901 8
    - [`q4_0_down_route_partials(value, ids, bank, scores, partials, N: tl.constexpr, K: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, STAGES: tl.constexpr, FP16_CODES: tl.constexpr, CORES: tl.constexpr, TILED_PARTIALS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L593) · C901 3
    - [`q4_0_reduce_down_tiles(partials, result, N: tl.constexpr, ROUTES: tl.constexpr, TILE_N: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/q4_0_routed.py#L617) · C901 1

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.extensions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.small_block_proj`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L1)

    Tile-major Q4_0 projection shared by the Ascend expert kernels.

    **Functions and methods**

    - [`shared_expert_source(source, K: tl.constexpr, FP16_CODES: tl.constexpr, CENTERED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L15) · C901 3
    - [`shared_expert_chunk(lo, hi, bias, codes, scales, start, BN: tl.constexpr, BK: tl.constexpr, FP16_CODES: tl.constexpr, CENTERED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L33) · C901 4
    - [`shared_expert_tile(lo, hi, bias, weight, rows, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, FP16_CODES: tl.constexpr, CENTERED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L62) · C901 4
    - [`shared_expert_split_k(source, weight, tile, split, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, SPLITS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/shared_expert_planar.py#L83) · C901 1

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.extensions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.small_block_proj`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.vocab_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L1)

    Ascend vector tiles for projections with native GGML weights.

    **Functions and methods**

    - [`wide_proj_source(source, K: tl.constexpr, BURST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L15) · C901 2
    - [`wide_q4_burst_dot(x0, x1, x2, x3, weight, row_offsets, row_mask, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L31) · C901 2
    - [`wide_proj_dot(activation, weight, row_offsets, row_mask, K: tl.constexpr, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L67) · C901 3
    - [`planar_q4_source(source, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L87) · C901 1
    - [`planar_q4_activation(lo, hi, start, GROUPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L98) · C901 1
    - [`planar_q4_k_major(lo, hi, weight, tile_start, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, EXPAND_SCALES: tl.constexpr, STAGES: tl.constexpr=None, FP16_CODES: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L105) · C901 4 · Reduce a tile whose packed bytes and FP16 headers are contiguous along N.
    - [`planar_q4_matrix(lo, hi, weight, rows, active, N: tl.constexpr, K: tl.constexpr, BK: tl.constexpr, ROW_PLANAR: tl.constexpr, STAGES: tl.constexpr=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/small_block_proj.py#L134) · C901 3 · Compute masked tails and narrow projections from dense planar rows.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.extensions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.vocab_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.portable.ggml_dequant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py"

    [`src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L1)

    Persistent vector GEMV over native GGUF small blocks on Ascend.

    **Functions and methods**

    - [`inline_f16_q4_0_dot(source, weight, tile, split, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, SPLITS: tl.constexpr, GROUP_TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L13) · C901 2
    - [`f16_q4_0_accumulate(xlo, xhi, weight, tile, start, count, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, GROUP_TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L33) · C901 4
    - [`inline_f16_q4_0_gemv(source, weight, destination, task, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, SPLITS: tl.constexpr, GROUP_TILE: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L67) · C901 1
    - [`reduce_inline_f16_q4_0_gemv(partials, destination, TILE: tl.constexpr, SPLITS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L76) · C901 1
    - [`prepare_planar_q4_0_gemv(source, scratch, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L86) · C901 1
    - [`_split_k_planar_q4_0_tile(xlo, xhi, bias, weight, scales, tile, split, rotation, N: tl.constexpr, K: tl.constexpr, TILE: tl.constexpr, SPLITS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L103) · C901 3
    - [`split_k_planar_q4_0_gemv(scratch, weight, destination, partials, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, CORES: tl.constexpr, FULL: tl.constexpr, SPLITS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L132) · C901 5
    - [`reduce_planar_q4_0_tail(partials, destination, FULL: tl.constexpr, SPLITS: tl.constexpr, TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L159) · C901 1
    - [`_tiled_planar_q4_0_tile(weight, x_lo, x_hi_delta, bias, tile, col_start, K: tl.constexpr, N: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, WIDTH: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L168) · C901 5
    - [`tiled_planar_q4_0_gemv(source, weight, destination, row_start, row_step, K: tl.constexpr, N: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, TAIL_N: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L213) · C901 6
    - [`planar_q4_0_gemv(source, weight, destination, row_start, row_step, K: tl.constexpr, N: tl.constexpr, TILE_N: tl.constexpr, TILE_K: tl.constexpr, MATRIX_PLANAR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L250) · C901 5
    - [`vocab_gemv(source, weight, destination, row_start, row_step, K: tl.constexpr, N: tl.constexpr, TILE_N: tl.constexpr, BLK: tl.constexpr, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/vocab_gemv.py#L291) · C901 13

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.ascend.c220.extensions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/ascend/c220/extensions.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/__init__.py#L1)

    Triton device functions for NVIDIA.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/common/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/__init__.py#L1)

    Triton device functions shared across NVIDIA architectures.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py#L1)

    Signed byte dot product for native quantized kernels.

    **Functions and methods**

    - [`dp4a(w, x, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py#L10) · C901 1

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py#L1)

    Triton device implementation for NVIDIA router logits.

    **Functions and methods**

    - [`router_row_k256(activation, weights, result, K: tl.constexpr, BLOCK_K: tl.constexpr, MASKED_K: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py#L17) · C901 4
    - [`router_four_rows_k256(activation, weights, result, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/fp32_router_logits.py#L51) · C901 2

    **Internal imports**

    - [`flagmega.ir.schemas.router_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/router_layout.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L1)

    SM90 IQ4_XS row tasks with one cooperative Q8_1 preparation per CTA.

    **Functions and methods**

    - [`_iq4_xor(value, delta: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L15) · C901 1
    - [`_iq4_broadcast(value, lane: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L23) · C901 1
    - [`_iq4_quantize_word(source, group, lane, K: tl.constexpr, WIDE_SOURCE: tl.constexpr, active, EXACT_DIV: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L31) · C901 4
    - [`_iq4_quantize(source, packed, scales, first, GROUPS: tl.constexpr, WARPS: tl.constexpr, K: tl.constexpr, WIDE_SOURCE: tl.constexpr, EXACT_DIV: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L104) · C901 1
    - [`_iq4_load_pair(weight, offset, active, ALIGNMENT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L124) · C901 4
    - [`_iq4_packets(word, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L141) · C901 1
    - [`_iq4_step(weight, offset, part, active, x0, x1, x2, x3, tables, ALIGNMENT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L161) · C901 1
    - [`_iq4_dot_half(s0, s1, w0, w1, group, x0, x1, x2, x3, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L168) · C901 1
    - [`iq4_xs_dp4a_rows(source, weight, destination, K: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, SIMT_K128_ORDER: tl.constexpr=False, EXACT_DIV: tl.constexpr=True, SCHEDULE: tl.constexpr='v3', inject_result=None, output_row=0, UP_RANK: tl.constexpr=0, DOWN_SCALE: tl.constexpr=1.0, INJECT_IN_SCALE: tl.constexpr=1.0, INJECT_OUT_SCALE: tl.constexpr=1.0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L183) · C901 3 · Project a consecutive tile of native rows into contiguous FP32 output.
    - [`_iq4_dp4a_rows(source, weight, destination, warp, lane, layout: tl.constexpr, K: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, rows: tl.constexpr, split_k: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, SIMT_K128_ORDER: tl.constexpr, EXACT_DIV: tl.constexpr, SCHEDULE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L217) · C901 13
    - [`_iq4_accumulate(accum, compensation, term, COMPENSATE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L281) · C901 2
    - [`_iq4_v3_rows(weight, destination, packed, scales, warp, lane, layout: tl.constexpr, row_base, first_pair, K: tl.constexpr, rows: tl.constexpr, WARPS: tl.constexpr, SPLIT_K: tl.constexpr, ALIGNMENT: tl.constexpr, SIMT_K128_ORDER: tl.constexpr, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L293) · C901 7
    - [`_iq4_activation_half(packed, group, half)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L329) · C901 1
    - [`_iq4_global_cs64(address, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L338) · C901 1
    - [`_iq4_fetch_row(address, lane, ALIGNMENT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L349) · C901 6
    - [`_iq4_stage_row(shared, tail, lane, packets, ALIGNMENT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L379) · C901 4
    - [`_iq4_warp_barrier()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L405) · C901 1
    - [`_iq4_shared64(address)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L411) · C901 1
    - [`_iq4_dot_group(s0, s1, address, packed, scales, block, sub, half: tl.constexpr, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L419) · C901 1
    - [`_iq4_coalesced_rows(weight, destination, packed, scales, warp, lane, first_row, ROWS: tl.constexpr, WARPS: tl.constexpr, ALIGNMENT: tl.constexpr, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L434) · C901 5
    - [`_iq4_fetch_pair(weight, row, lane, pair, BLOCKS: tl.constexpr, ALIGNMENT: tl.constexpr, STREAMING: tl.constexpr=True, active=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L468) · C901 2
    - [`_iq4_fold_k128(dot, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L484) · C901 1
    - [`_iq4_k256_rows(weight, destination, packed, scales, warp, lane, first_pair, ROW_PAIRS: tl.constexpr, ALIGNMENT: tl.constexpr, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L492) · C901 3
    - [`_iq4_pipelined_rows(weight, destination, packed, scales, warp, lane, first_weight, row_base, first_pair, K: tl.constexpr, ROWS: tl.constexpr, SPLIT_K: tl.constexpr, ALIGNMENT: tl.constexpr, STREAMING: tl.constexpr, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L514) · C901 6
    - [`_iq4_fp32_load4(address, WIDE_SOURCE: tl.constexpr, SHARED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L544) · C901 2
    - [`_iq4_fp32_max4(values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L555) · C901 1
    - [`_iq4_fp32_params(maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L561) · C901 1
    - [`_iq4_fp32_dequantize(values, inverse, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L568) · C901 1
    - [`_iq4_fp32_quantize4_contig(source, group_base, lane, WIDE_SOURCE: tl.constexpr, SHARE_HALVES: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L576) · C901 6
    - [`_iq4_fp32_exchange_columns(lo, hi, lane, BIT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L612) · C901 1
    - [`_iq4_fp32_simt_columns(x, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L619) · C901 1
    - [`_iq4_fp32_group_contig(weights, lane, local_group, group_lane, x, acc, FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L630) · C901 1
    - [`_iq4_fp32_weight_scale(header, scales, group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L637) · C901 1
    - [`_iq4_fp32_lookup(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L644) · C901 1
    - [`_iq4_fp32_fma4(lo, hi, x, scale, acc, FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L649) · C901 2
    - [`_iq4_fp32_group(weights, lane, local_group, group_lane, x, acc, FIRST: tl.constexpr, column)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L677) · C901 1
    - [`_iq4_fp32_contiguous_dot(weights, lane, group, group_lane, x, acc, FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L693) · C901 1
    - [`_iq4_fp32_fold(acc, CONTIG: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L709) · C901 1
    - [`_iq4_k256_fp32_rows(source, weight, destination, warp, lane, ROWS: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, inject_result, output_row, UP_RANK: tl.constexpr, DOWN_SCALE: tl.constexpr, INJECT_IN_SCALE: tl.constexpr, INJECT_OUT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L716) · C901 5
    - [`_iq4_stage_fp32(source, shared, warp, lane, K: tl.constexpr, WARPS: tl.constexpr, WIDE_SOURCE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L744) · C901 4
    - [`_hc_down_gate_store(destination, inject_result, row, value, writer, UP_RANK: tl.constexpr, DOWN_SCALE: tl.constexpr, INJECT_IN_SCALE: tl.constexpr, INJECT_OUT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L763) · C901 3
    - [`_iq4_fused_down_fp32_rows(source, weight, destination, inject_result, output_row, warp, lane, K: tl.constexpr, WARPS: tl.constexpr, SPLIT_K: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, UP_RANK: tl.constexpr, DOWN_SCALE: tl.constexpr, INJECT_IN_SCALE: tl.constexpr, INJECT_OUT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L777) · C901 7
    - [`_iq4_direct_fp32_rows(source, weight, destination, warp, lane, K: tl.constexpr, WARPS: tl.constexpr, SPLIT_K: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L817) · C901 8
    - [`_iq4_pipelined_fp32_rows(source, weight, destination, warp, lane, K: tl.constexpr, ROWS: tl.constexpr, WARPS: tl.constexpr, SPLIT_K: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, inject_result, output_row, UP_RANK: tl.constexpr, DOWN_SCALE: tl.constexpr, INJECT_IN_SCALE: tl.constexpr, INJECT_OUT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L878) · C901 3
    - [`_iq4_shared_fp32_rows(source, weight, destination, warp, lane, K: tl.constexpr, ROWS: tl.constexpr, WARPS: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, inject_result, output_row, UP_RANK: tl.constexpr, DOWN_SCALE: tl.constexpr, INJECT_IN_SCALE: tl.constexpr, INJECT_OUT_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L898) · C901 7
    - [`_flagmega_iq4_k256_collapse_fp32(source, weight, norm, destination, start, WIDTH: tl.constexpr, HC_COUNT: tl.constexpr, TILE_C: tl.constexpr, WARPS: tl.constexpr, ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, STREAM_SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L936) · C901 5

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.common.dp4a`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/__init__.py#L1)

    Triton device functions for NVIDIA SM120.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/__init__.py#L1)

    Triton-TLE kernels for the SM120 DFlash2 block drafter.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L1)

    Two-tap causal grouped convolution and standard RMS normalization.

    **Functions and methods**

    - [`rmsnorm_bf16(X, W, Y, H: tl.constexpr, EPS: tl.constexpr=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L11) · C901 1
    - [`_convolve(X, Dynamic, Base, t, c, H: tl.constexpr, GROUP: tl.constexpr, SIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L21) · C901 1
    - [`dyn_conv2_bf16(X, Dynamic, Base, Out, H: tl.constexpr, GROUP: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L33) · C901 1
    - [`dyn_conv2_add(X, Dynamic, Base, Residual, H: tl.constexpr, GROUP: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L41) · C901 1
    - [`dyn_conv2_add_norm(X, Dynamic, Base, Residual, W, Out, Planes, Scales, H: tl.constexpr, GROUP: tl.constexpr, SKIP_ANCHOR: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L50) · C901 3
    - [`embed_block(Table, Mask, Anchor, Out, NormW, Norm, H: tl.constexpr, GATHERED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L78) · C901 2

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L1)

    Row-INT8 and BF16 block projections with FP32 accumulation.

    **Functions and methods**

    - [`_add_dot_fragment(acc, partial)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L10) · C901 1
    - [`_wait_for_predecessor()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L19) · C901 1
    - [`_launch_dependents()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L26) · C901 1
    - [`_weight_tile_offset(n, k, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L33) · C901 1
    - [`gemm_bf16_m8(X, W, Y, Base, Act, M: tl.constexpr, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, CONV: tl.constexpr=False, PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L38) · C901 5
    - [`gemm_mma(X, W, WS, Y, M, N: tl.constexpr, K: tl.constexpr, BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr, GROUP: tl.constexpr=0, WIDE_X: tl.constexpr=False, PACKED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L79) · C901 7
    - [`_dot_bf16_wide(w, x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L116) · C901 1
    - [`_dot_bf16_packed(w, x, SPLIT: tl.constexpr, BN: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L123) · C901 1
    - [`gemm_m8(X, W, WS, Y, M: tl.constexpr, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, SPLIT: tl.constexpr, SWIGLU: tl.constexpr=False, WEIGHT_EVICTION: tl.constexpr='evict_first', PDL: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L134) · C901 7 · Use FP32 scales on exact INT8-code × BF16 fragment dot products.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L1)

    NeoX RoPE, committed ring writes and split-KV grouped-query attention.

    **Functions and methods**

    - [`commit_bounds(words, bounds, rows: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L13) · C901 1
    - [`qk_norm_rope_ring_write(QKV, QNorm, KNorm, Freq, Position, Q, K, V, CAP: tl.constexpr, HQ: tl.constexpr, HK: tl.constexpr, D: tl.constexpr, COMMIT: tl.constexpr, EPS: tl.constexpr=1e-06, DEVICE_POSITION: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L19) · C901 3
    - [`_dot_fp16_pair(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L59) · C901 1
    - [`_dot_fp16_rhs(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L69) · C901 1
    - [`_attend_tile(q, k, v, seq, valid, query_pos, W: tl.constexpr, D: tl.constexpr, DRAFT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L76) · C901 1
    - [`_attention_split(Q, K, V, DraftK, DraftV, Position, Bounds, Partial, Stats, CAP: tl.constexpr, W: tl.constexpr, HQ: tl.constexpr, HK: tl.constexpr, D: tl.constexpr, TILE: tl.constexpr, SPLITS: tl.constexpr, BM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L90) · C901 3
    - [`_attention_merge(Partial, Stats, Out, SPLITS: tl.constexpr, BLOCK: tl.constexpr, D: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L134) · C901 1
    - [`swa_gqa_attn_b8(q, k, v, dk, dv, pos, bounds, partial, stats, out, *, window=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L146) · C901 1 · Attend over the committed ring and the current block with a per-row causal window.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.gemm_m8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L1)

    Fused vocabulary projection/top-k and the seven-position greedy selector.

    **Functions and methods**

    - [`publish_context_row(source, all_pred, all_succ, codes, scales, pred, succ, ids, col_of, column, old, token, K: tl.constexpr, RANK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L13) · C901 1
    - [`_key(score, col)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L31) · C901 1
    - [`_head_tiles(X, W, XS, WS, Tokens, Partial, N: tl.constexpr, K: tl.constexpr, BN: tl.constexpr, TILES: tl.constexpr, BK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L38) · C901 2
    - [`_head_merge(Partial, Tokens, Ids, Logits, ITEMS: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L64) · C901 1
    - [`draft_vocab_head_topk16(weight, wscale, tokens, planes, xscale, scratch, ids, logits)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L78) · C901 1 · Score resident INT8 weights against split FP16 activations and merge the top-16.
    - [`candidate_selector_walk(Anchor, Ids, Logits, Hidden, ColOf, Pred, Succ, AllPred, AllSucc, Out, OutConf=None, RANK: tl.constexpr=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L92) · C901 3

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.gemm_m8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L1)

    Ordinary SM120 CTAs for batch-one GDN (16 Q/K heads, 48 V heads).

    **Functions and methods**

    - [`_unit_l2(value, ADD_EPS: tl.constexpr, EPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L20) · C901 2
    - [`_conv_weights(weight, channel, DTYPE: tl.constexpr, VECTOR_WEIGHTS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L28) · C901 2
    - [`_history_offsets(channel, HIST_LAYOUT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L42) · C901 2
    - [`_conv_sample(h0, h1, h2, x, w0, w1, w2, w3, DTYPE: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L53) · C901 4
    - [`_conv(history, current, weight, out, head, NW: tl.constexpr, HIST_LAYOUT: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, NORMALIZE: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr, ROWS: tl.constexpr=1, history_out=None, VECTOR_WEIGHTS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L74) · C901 5
    - [`_conv_four_heads(history, current, weight, out, first_head, HIST_LAYOUT: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr, ROWS: tl.constexpr, history_out=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L106) · C901 11
    - [`_unpack_bytes(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L161) · C901 1
    - [`_batched_byte_dot(f, x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L167) · C901 1
    - [`_load_gate_input(x, i, VECTOR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L172) · C901 3
    - [`_dp4a(a, b, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L194) · C901 1
    - [`_q8_byte(x, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L200) · C901 1
    - [`_q8_pack(x0, x1, x2, x3, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L206) · C901 1
    - [`_iq4_packet(weight, block, lane, VECTOR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L212) · C901 2
    - [`_gate_values(a, b, dt, factor, DTYPE: tl.constexpr, A_IS_LOG: tl.constexpr, ROUND_PROJECTIONS: tl.constexpr, ROUND_BETA: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L233) · C901 4
    - [`_ab_exchange(a_sums, b_sums, warp, lane, ROWS: tl.constexpr, LAYOUT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L252) · C901 2
    - [`_read_ab_exchange(shared, lane, ROWS: tl.constexpr, NW: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L275) · C901 1
    - [`_ab_gates(x, wa, wb, dt, decay, beta, gate, head, USE_Q8_1: tl.constexpr, A_IS_LOG: tl.constexpr, ROUND_PROJECTIONS: tl.constexpr, ROUND_BETA: tl.constexpr, ROWS: tl.constexpr=1, NW: tl.constexpr=4, OPTIMIZED: tl.constexpr=False, HIDDEN_K: tl.constexpr=5120, NUM_VALUE_HEADS: tl.constexpr=48)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L296) · C901 14
    - [`_gdn_prep_fused_kernel(history, current, weight, out, x, wa, wb, dt, decay, beta, gate, HIST_LAYOUT: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr, USE_Q8_1: tl.constexpr, A_IS_LOG: tl.constexpr, ROUND_PROJECTIONS: tl.constexpr, ROUND_BETA: tl.constexpr, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L384) · C901 2
    - [`_gdn_conv_l2_kernel(history, current, weight, out, HIST_LAYOUT: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr, NUM_WARPS: tl.constexpr=4, NORMALIZE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L402) · C901 1
    - [`_gdn_ab_gates_kernel(x, wa, wb, dt, decay, beta, gate, USE_Q8_1: tl.constexpr, A_IS_LOG: tl.constexpr, ROUND_PROJECTIONS: tl.constexpr, ROUND_BETA: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L413) · C901 1
    - [`_normalize_qk(qkv, normalized, head, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, ROUND_QK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L421) · C901 3
    - [`_rms_silu(scratch, z, gamma, out, head, EPS: tl.constexpr, NW: tl.constexpr, SIGMOID_ONLY: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L433) · C901 2
    - [`_recurrent_delta_step(old, key, value, gate, beta)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L450) · C901 1
    - [`_state_update(conv, beta, gate, state, head, TILE_V: tl.constexpr, NUM_WARPS: tl.constexpr, PRESCALE_Q: tl.constexpr, TILED_HEADS: tl.constexpr, state_out=None, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L458) · C901 2
    - [`_state_head_tile(TILE_V: tl.constexpr, HEAD_CONTIGUOUS: tl.constexpr, NUM_VALUE_HEADS: tl.constexpr=48, VALUE_DIM: tl.constexpr=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L486) · C901 2
    - [`_state_prefix_step(conv, beta, gate, s, head, q_head, k, row, m, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, CONV_CHANNELS: tl.constexpr=10240)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L496) · C901 1
    - [`_state_step(conv, beta, gate, scratch, s, head, q_head, k, row, m, dtype: tl.constexpr, PRESCALE_Q: tl.constexpr, ROUND_CORE: tl.constexpr, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, CONV_CHANNELS: tl.constexpr=10240)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L508) · C901 3
    - [`_state_update_rows(conv, beta, gate, state, scratch, head, v_tile, dtype: tl.constexpr, TILE_V: tl.constexpr, NUM_WARPS: tl.constexpr, PRESCALE_Q: tl.constexpr, TILED_HEADS: tl.constexpr, ROUND_CORE: tl.constexpr, ROWS: tl.constexpr, UNROLL_M: tl.constexpr, state_out=None, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, CONV_CHANNELS: tl.constexpr=10240)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L526) · C901 4
    - [`_commit_q_history(history, history_out, qkv, head, COUNT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L587) · C901 3
    - [`_gdn_commit_prefix_prep_kernel(history, history_out, traces, rdata, weight_offsets, normalized, beta, gate, ROWS: tl.constexpr, COUNT: tl.constexpr, CONV_DTYPE: tl.constexpr, DT_DTYPE: tl.constexpr, A_DTYPE: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, ROUND_BETA: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L599) · C901 3
    - [`_gdn_commit_prefix_kernel(normalized, beta, gate, backup, state, ROWS: tl.constexpr, COUNT: tl.constexpr, TILED_HEADS: tl.constexpr, TILE_V: tl.constexpr=16, NUM_WARPS: tl.constexpr=4, CTA_ORDER: tl.constexpr=0, BACKUP_CACHE: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L635) · C901 7
    - [`_gdn_state_core_kernel(conv, beta, gate, state, scratch, done, z, gamma, out, TILE_V: tl.constexpr, NUM_WARPS: tl.constexpr, FUSE_EPILOGUE: tl.constexpr, PRESCALE_Q: tl.constexpr, EPS: tl.constexpr, TILED_HEADS: tl.constexpr=True, ROUND_CORE: tl.constexpr=False, SIGMOID_ONLY: tl.constexpr=False, ROWS: tl.constexpr=1, UNROLL_M: tl.constexpr=False, HEAD_CONTIGUOUS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L676) · C901 6
    - [`_gdn_rms_silu_out_kernel(scratch, z, gamma, out, EPS: tl.constexpr, SIGMOID_ONLY: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L706) · C901 1
    - [`_conv_general(history, current, weight, out, head, history_out, CONV_CHANNELS: tl.constexpr, KEY_DIM: tl.constexpr, NUM_KEY_HEADS: tl.constexpr, TAPS: tl.constexpr, ROWS: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L712) · C901 12
    - [`_gdn_prep_fused_q8_kernel(history, current, weight, out, x, wa, wb, dt, decay, beta, gate, done, HIST_LAYOUT: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_BEFORE_ACTIVATION: tl.constexpr, CURRENT_FIRST: tl.constexpr, QK_NORM_ADD: tl.constexpr, QK_NORM_EPS: tl.constexpr, PRESCALE_Q: tl.constexpr, USE_Q8_1: tl.constexpr, A_IS_LOG: tl.constexpr, ROUND_PROJECTIONS: tl.constexpr, ROUND_BETA: tl.constexpr, ROWS: tl.constexpr=1, history_out=None, PREP_NUM_WARPS: tl.constexpr=4, CONV_HEADS_PER_CTA: tl.constexpr=1, CONV_CHANNELS: tl.constexpr=10240, HIDDEN_K: tl.constexpr=5120, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, CONV_KERNEL_SIZE: tl.constexpr=4)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L758) · C901 4
    - [`_rms_silu_rows(scratch, z, gamma, out, head, EPS: tl.constexpr, NW: tl.constexpr, SIGMOID_ONLY: tl.constexpr, ROWS: tl.constexpr, Q8: tl.constexpr, NUM_VALUE_HEADS: tl.constexpr=48, VALUE_DIM: tl.constexpr=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L793) · C901 7
    - [`_gdn_state_core_q8_kernel(conv, beta, gate, state, scratch, done, z, gamma, q8_out, TILE_V: tl.constexpr, NUM_WARPS: tl.constexpr, PRESCALE_Q: tl.constexpr, EPS: tl.constexpr, TILED_HEADS: tl.constexpr=True, ROUND_CORE: tl.constexpr=False, SIGMOID_ONLY: tl.constexpr=False, ROWS: tl.constexpr=1, UNROLL_M: tl.constexpr=False, HEAD_CONTIGUOUS: tl.constexpr=False, state_out=None, NUM_KEY_HEADS: tl.constexpr=16, NUM_VALUE_HEADS: tl.constexpr=48, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, CONV_CHANNELS: tl.constexpr=10240)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gdn_q8.py#L833) · C901 4

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.glu_wpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L1)

    Batch-one GQA decode with a paged KV cache.

    **Classes**

    - [`DecodeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L26)
        - Fields `block_n: int`, `num_warps: int`, `num_stages: int`, `issue_v_with_k: bool`, `maxnreg: int | None`, `clamped_tiles: bool = False`, `variant: str = '1launch'`

    **Functions and methods**

    - [`_norm_rope(source, weight, cosine, sine, dim, ROUND_INTERMEDIATES: tl.constexpr, HEAD_DIM: tl.constexpr, ROTARY_DIM: tl.constexpr, EPSILON: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L40) · C901 3
    - [`_page_base(table, logical_page, layer_id, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, BLOCK_SIZE: tl.constexpr, KV_STRIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L66) · C901 1
    - [`_current_key_offset(table, pos, layer_id, kv_head, dim, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, BLOCK_SIZE: tl.constexpr, NUM_KV_HEADS: tl.constexpr, HEAD_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L74) · C901 1
    - [`_paged_attn_gated(q, k_cur, v_cur, gate, out, cache, table, pos, layer_id, kv_head, dim, KV_LAYOUT: tl.constexpr, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, BLOCK_N: tl.constexpr, NUM_STAGES: tl.constexpr, ISSUE_V_WITH_K: tl.constexpr, CLAMPED_TILES: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, BLOCK_SIZE: tl.constexpr, NUM_KV_HEADS: tl.constexpr, HEAD_DIM: tl.constexpr, SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L82) · C901 6
    - [`flagmega_main_gqa_decode_attn_fused(q_raw, gate, k_raw, v_raw, q_weight, k_weight, cosine, sine, cache, seq_lens, slot_mapping, table, out, layer_id, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, BLOCK_N: tl.constexpr, NUM_WARPS: tl.constexpr, NUM_STAGES: tl.constexpr, ISSUE_V_WITH_K: tl.constexpr, CLAMPED_TILES: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, query_start_loc=None, NUM_Q_HEADS: tl.constexpr=24, NUM_KV_HEADS: tl.constexpr=4, HEAD_DIM: tl.constexpr=256, ROTARY_DIM: tl.constexpr=64, BLOCK_SIZE: tl.constexpr=256, SCALE: tl.constexpr=0.0625, EPSILON: tl.constexpr=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L145) · C901 4
    - [`flagmega_main_gqa_qk_norm_rope_kv_cache(q_raw, k_raw, v_raw, q_weight, k_weight, cosine, sine, cache, seq_lens, slot_mapping, table, q_prepared, layer_id, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, NUM_Q_HEADS: tl.constexpr=24, NUM_KV_HEADS: tl.constexpr=4, HEAD_DIM: tl.constexpr=256, ROTARY_DIM: tl.constexpr=64, BLOCK_SIZE: tl.constexpr=256, SCALE: tl.constexpr=0.0625, EPSILON: tl.constexpr=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L210) · C901 3
    - [`flagmega_main_gqa_paged_attn_gated(q_prepared, gate, cache, seq_lens, table, out, layer_id, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, BLOCK_N: tl.constexpr, NUM_WARPS: tl.constexpr, NUM_STAGES: tl.constexpr, ISSUE_V_WITH_K: tl.constexpr, CLAMPED_TILES: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, NUM_Q_HEADS: tl.constexpr=24, NUM_KV_HEADS: tl.constexpr=4, HEAD_DIM: tl.constexpr=256, ROTARY_DIM: tl.constexpr=64, BLOCK_SIZE: tl.constexpr=256, SCALE: tl.constexpr=0.0625, EPSILON: tl.constexpr=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L243) · C901 1
    - [`_norm_rope_hoisted(source, weight, partner_weight, cosine, sine, dim, active, ROUND_INTERMEDIATES: tl.constexpr, HEAD_DIM: tl.constexpr, ROTARY_DIM: tl.constexpr, EPSILON: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L272) · C901 3
    - [`_gqa_score(q, key, valid, SCALE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L294) · C901 1
    - [`_online_update_step(state, score, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L300) · C901 1
    - [`_epilogue_store(state, gate, out, dim, ROUND_INTERMEDIATES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L312) · C901 2
    - [`_prepare_query_tile(q_raw, q_weight, cosine, sine, dim, row_base, q_head_base, ROWS: tl.constexpr, ROWS_PER_CTA: tl.constexpr, HEADS_PER_CTA: tl.constexpr, NUM_Q_HEADS: tl.constexpr, HEAD_DIM: tl.constexpr, ROTARY_DIM: tl.constexpr, EPSILON: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, Q_IN_BF16: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L325) · C901 4
    - [`flagmega_main_gqa_decode_attn_fused_m(q_raw, gate, k_raw, v_raw, q_weight, k_weight, cosine, sine, cache, seq_lens, slot_mapping, table, out, layer_id, NUM_PAGES: tl.constexpr, NUM_LAYERS: tl.constexpr, ROWS: tl.constexpr, HEADS_PER_CTA: tl.constexpr, ROWS_PER_CTA: tl.constexpr, NUM_WARPS: tl.constexpr, KV_UNROLL: tl.constexpr, NUM_STAGES: tl.constexpr, ISSUE_V_WITH_K: tl.constexpr, Q_IN_BF16: tl.constexpr, CLAMPED_TILES: tl.constexpr, ROUND_INTERMEDIATES: tl.constexpr, query_start_loc=None, NUM_Q_HEADS: tl.constexpr=24, NUM_KV_HEADS: tl.constexpr=4, HEAD_DIM: tl.constexpr=256, ROTARY_DIM: tl.constexpr=64, BLOCK_SIZE: tl.constexpr=256, SCALE: tl.constexpr=0.0625, EPSILON: tl.constexpr=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L350) · C901 17
    - [`flagmega_main_gqa_advance_seq(seq_lens, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L469) · C901 1
    - [`launch_decode_layer(q, gate, k, v, q_weight, k_weight, cosine, sine, cache, seq_lens, slot_mapping, table, out, layer_id, *, round_intermediates=True, advance_sequence=False, config=DEFAULT_CONFIG, q_workspace=None, query_start_loc=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L473) · C901 4 · Enqueue one layer on the active stream with the paged cache ABI.
    - [`launch_decode_layer_m(q, gate, k, v, q_weight, k_weight, cosine, sine, cache, seq_lens, slot_mapping, table, out, layer_id, *, round_intermediates=True, advance_sequence=False, config: MultiRowDecodeConfig | None=None, query_start_loc=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/gqa_decode.py#L531) · C901 4 · Enqueue one multi-row layer using the same paged-cache ABI as decode-1.

    **Internal imports**

    - [`flagmega.abi.platforms.nvidia.gqa_decode_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/gqa_decode_config.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/__init__.py#L1)

    IQ4_XS and Q8_1 device functions for NVIDIA SM120.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py#L1)

    Batch the accepted tree; shared stores include warp0's original accumulator.

    **Functions and methods**

    - [`batch_partial_store(p, u, S, slot, w, lane_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py#L17) · C901 1
    - [`batch_partial_read(S, slot, lane_index, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py#L24) · C901 2
    - [`batch_typed_reduce(S, owner_slot, w, lane_index, G: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/batch_reduce.py#L44) · C901 1

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)

    **Functions and methods**

    - [`packets(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L25) · C901 1
    - [`dot_group(W, Q, row, kbx, g, active, K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L43) · C901 2
    - [`partial_store(p, S, w, lane_index, plane: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L83) · C901 1
    - [`partial_read(p, S, w, lane_index, plane: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L91) · C901 2
    - [`warp0_sum(p, w, lane_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L103) · C901 2
    - [`typed_reduce(p, u, w, lane_index, GLU: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L118) · C901 4
    - [`q8_quantize_lanes(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L136) · C901 3
    - [`q8_prepare(X, Q, K: tl.constexpr, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L201) · C901 2
    - [`dp4a_single_row(Q, W, U, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L213) · C901 6
    - [`accumulate_group(W, Q, row, kbx, g, active, acc, K: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L264) · C901 5
    - [`dp4a_m1(Q, W, U, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L307) · C901 8
    - [`packets_pair_lut(word, LUT, w)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L348) · C901 1
    - [`make_pair_lut(tid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L367) · C901 2
    - [`iq4_xs_packets(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L380) · C901 1
    - [`packets_cached_tables(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L402) · C901 1

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py#L1)

    **Functions and methods**

    - [`typed_reduce(p, u, w, lane_index, GLU: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/consumer_barrier.py#L17) · C901 4

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L1)

    SM120 warp-per-output-row IQ4_XS SwiGLU and eight-warp Q8_1 prepare.

    **Functions and methods**

    - [`q8_prepare_w8(X, Q, K: tl.constexpr, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L13) · C901 1
    - [`_packets(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L26) · C901 1
    - [`_load_weights(W, U, row, block, group, N: tl.constexpr, K: tl.constexpr, WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, EVICT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L52) · C901 2
    - [`_half_scale(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L71) · C901 1
    - [`_load_q8(Q, block, group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L76) · C901 2
    - [`_dp4a(a, b, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L88) · C901 1
    - [`_accumulate(weight, q, dx, sh_s, sh_h, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L95) · C901 2
    - [`_reduce_glu(gate, up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L117) · C901 1
    - [`iq4_q8_glu_wpr(Q, W, U, Y, N: tl.constexpr, K: tl.constexpr, WARPS: tl.constexpr=4, PIPELINE: tl.constexpr=True, ROWS_PER_WARP: tl.constexpr=1, WEIGHT_EVICT_FIRST: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L150) · C901 8
    - [`_packets_m(word, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L196) · C901 1
    - [`_load_weight_pair(P, offset, active, EVICT: tl.constexpr, LD256: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L223) · C901 2
    - [`_load_weights_m(W, U, row, block, group, N: tl.constexpr, K: tl.constexpr, TILE: tl.constexpr, RPW: tl.constexpr, EVICT: tl.constexpr, LD256: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L234) · C901 2
    - [`_decode_weight_m(weight, sh_s, sh_h, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L252) · C901 2
    - [`_accumulate_m(weight, q, dx, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L266) · C901 2
    - [`_stage_q_m(S, Q, tid, start, slot, K: tl.constexpr, ROWS: tl.constexpr, WARPS: tl.constexpr, WORDS: tl.constexpr, E: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L279) · C901 3
    - [`_load_shared_q_m(S, index, WARPS: tl.constexpr, E: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L291) · C901 2
    - [`iq4_q8_glu_wpr_m(Q, W, U, Y, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, WARPS: tl.constexpr, PIPELINE: tl.constexpr, ROWS_PER_WARP: tl.constexpr, WEIGHT_EVICT_FIRST: tl.constexpr, USE_PTX_LD256: tl.constexpr, STAGE_Q_SMEM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L303) · C901 18

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.portable.q8_packets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L1)

    Warp-local IQ4_XS x Q8_1 projection for a single token.

    **Functions and methods**

    - [`warp_row_layout(NUM_WARPS)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L19) · C901 1
    - [`iq4_dp4a_step(word, q0, q1, acc, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L24) · C901 1
    - [`warp_reduce_step(x, offset)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L52) · C901 1
    - [`_load_weights_m1(WP, row, k_block, codes_offset, N: tl.constexpr, K: tl.constexpr, MASK_WEIGHTS: tl.constexpr, CACHE_MOD: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L64) · C901 1
    - [`_load_q8_m1(QP, lane, it)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L76) · C901 2
    - [`_accumulate_m1(weight, dx, q0, q1, acc, group, NUM_WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L87) · C901 2
    - [`_step_m1(QP, WP, it, lane, row_base, acc, N: tl.constexpr, K: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, LOAD_BATCH: tl.constexpr, MASK_WEIGHTS: tl.constexpr, CACHE_MOD: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L111) · C901 4
    - [`_pipeline_m1(QP, WP, lane, row_base, acc, N: tl.constexpr, K: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, LOAD_BATCH: tl.constexpr, MASK_WEIGHTS: tl.constexpr, CACHE_MOD: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L132) · C901 7
    - [`_warp_row_tile(Q, W, Y, tile_id, N: tl.constexpr, K: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, LOAD_BATCH: tl.constexpr, MASK_WEIGHTS: tl.constexpr, CACHE_MOD: tl.constexpr, STREAM_STORE: tl.constexpr, LOOP_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L164) · C901 10
    - [`iq4_q8_lm_head_warp_row(Q, W, U, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=1, NUM_WARPS: tl.constexpr=4, ROWS_PER_WARP: tl.constexpr=4, LOAD_BATCH: tl.constexpr=1, GRID_CTAS: tl.constexpr=0, CACHE_MOD: tl.constexpr='', STREAM_STORE: tl.constexpr=0, LOOP_MODE: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L208) · C901 3
    - [`_weight_pair_m(ptr, active, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L235) · C901 4
    - [`_iq4_scale_m(lo, hi, group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L265) · C901 1
    - [`_iq4_packets_m(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L271) · C901 1
    - [`_dot_pair_m(a, b, q0, q1, dot)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L279) · C901 1
    - [`_store_logit_m(ptr, value, active, STREAM_STORE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L292) · C901 2
    - [`_warp_row_tile_m(Q, W, Y, tile_id, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, MASK_WEIGHTS: tl.constexpr, STREAM_STORE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L304) · C901 13
    - [`iq4_q8_lm_head_warp_row_m(Q, W, U, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=6, NUM_WARPS: tl.constexpr=4, ROWS_PER_WARP: tl.constexpr=1, CACHE_MODE: tl.constexpr=0, GRID_CTAS: tl.constexpr=0, STREAM_STORE: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L371) · C901 3
    - [`_lane_read_m(x, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L393) · C901 1
    - [`_mma_word_m(base, active, lane, s, LOAD_MODE: tl.constexpr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L402) · C901 2
    - [`_mma_dot_m(a0, a1, a2, a3, b0, b1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L416) · C901 1
    - [`_mma_tile_m(Q, W, Y, tile_id, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, NUM_WARPS: tl.constexpr, K_SPLIT: tl.constexpr, LOAD_MODE: tl.constexpr, CACHE_MODE: tl.constexpr, MASK_WEIGHTS: tl.constexpr, STREAM_STORE: tl.constexpr, FACTOR_DW: tl.constexpr, REUSE_SMEM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L430) · C901 6
    - [`iq4_q8_lm_head_mma_m(Q, W, U, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, ROWS: tl.constexpr=6, NUM_WARPS: tl.constexpr=4, K_SPLIT: tl.constexpr=1, LOAD_MODE: tl.constexpr=1, CACHE_MODE: tl.constexpr=2, GRID_CTAS: tl.constexpr=0, STREAM_STORE: tl.constexpr=False, FACTOR_DW: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/lm_head.py#L493) · C901 3

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.glu_wpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L1)

    SM120 batch-one IQ4_XS/Q8_1 down projection.

    **Functions and methods**

    - [`_lanes(WARPS: tl.constexpr, E: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L16) · C901 1
    - [`q8_prepare_mlp_down(X, Q, K: tl.constexpr, WARPS_PER_CTA: tl.constexpr, GROUPS_PER_WARP: tl.constexpr, ROWS: tl.constexpr=1, PACKED_STORE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L23) · C901 8
    - [`_load_pair(ptr, active, PTX: tl.constexpr, MASK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L138) · C901 3
    - [`_dot_word(word, q0, q1, acc, c0, c1, c2, c3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L153) · C901 1
    - [`_half_low(h)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L177) · C901 1
    - [`_group(W, Q, row, blk, g, acc, active, K: tl.constexpr, PTX: tl.constexpr, MASK: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L182) · C901 6
    - [`_warp_sum(p)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L215) · C901 2
    - [`iq4_xs_q8_mlp_down(Q, W, R, Y, N: tl.constexpr, K: tl.constexpr, HAS_RESIDUAL: tl.constexpr, WARPS_PER_CTA: tl.constexpr, ROWS_PER_WARP: tl.constexpr, UNROLL: tl.constexpr, USE_PTX_LD256: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L226) · C901 5
    - [`iq4_xs_q8_mlp_down_4w(Q, W, R, Y, N: tl.constexpr, K: tl.constexpr, HAS_RESIDUAL: tl.constexpr, WARPS_PER_CTA: tl.constexpr, ROWS_PER_WARP: tl.constexpr, UNROLL: tl.constexpr, USE_PTX_LD256: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L247) · C901 3
    - [`_iq4_packets(word, c0, c1, c2, c3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L266) · C901 1
    - [`_iq4_scale(header, scales, group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L289) · C901 1
    - [`_load_iq4_word(ptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L295) · C901 1
    - [`_quad_words(lo, hi, lane, t)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L302) · C901 1
    - [`_mma_subblock(Q, w0, w1, blk, group, g, t, h0, s0, h1, s1, sums, K: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L321) · C901 1
    - [`_mma_direct_subblock(Q, wp0, wp1, blk, group, g, t, h0, s0, h1, s1, sums, K: tl.constexpr, ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L353) · C901 1
    - [`_mma_reduce(ptr, kw, tile, a0, a1, a2, a3, K_SPLIT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L362) · C901 1
    - [`_down_store(R, Y, idx, value, active, HAS_RESIDUAL: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L405) · C901 2
    - [`iq4_xs_q8_mlp_down_mma(Q, W, R, Y, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, HAS_RESIDUAL: tl.constexpr, K_SPLIT: tl.constexpr, N_TILES_PER_CTA: tl.constexpr, LOAD_MODE: tl.constexpr, K_ORDER: tl.constexpr, UNROLL: tl.constexpr, SUBBLOCK_UNROLL: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L412) · C901 11
    - [`_dp4a_pair(a, b, q0, q1, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L484) · C901 1
    - [`iq4_xs_q8_mlp_down_dp4a_smem(Q, W, R, Y, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, HAS_RESIDUAL: tl.constexpr, WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L493) · C901 11
    - [`_load_wpr_pair(ptr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L550) · C901 4
    - [`_wpr_reduce_pair(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L566) · C901 1
    - [`_load_wpr_weights(W, base, group, STRIDE: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L595) · C901 2
    - [`_wpr_down_step(W, Q, base, group, lane, step, acc, loaded, K: tl.constexpr, ROWS: tl.constexpr, STRIDE: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, EVICTION: tl.constexpr, PIPELINED: tl.constexpr, PREFETCH: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L608) · C901 8
    - [`iq4_xs_q8_mlp_down_wpr_dp4a(Q, W, R, Y, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, HAS_RESIDUAL: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, UNROLL: tl.constexpr, PIPELINED: tl.constexpr, Q_EVICT_LAST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L646) · C901 10

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py#L1)

    **Functions and methods**

    - [`persistent_typed_reduce(p, u, w, lane_index, GLU: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/persistent_reduce.py#L17) · C901 4

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L1)

    Ordinary multi-CTA IQ4_XS × Q8_1 projections with warp-local reductions.

    **Functions and methods**

    - [`_threads(NUM_WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L11) · C901 1
    - [`_warp_sum(x, INTEGER: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L17) · C901 2
    - [`q8_prepare_warp_row(X, Q, K: tl.constexpr, NUM_WARPS: tl.constexpr=8, ROWS: tl.constexpr=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L39) · C901 2
    - [`_load_weight(pointer, active, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L84) · C901 4
    - [`_weights(w, base, group, active, ROWS_PER_WARP: tl.constexpr, STRIDE: tl.constexpr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L97) · C901 2
    - [`_dot_word(word, qlo, qhi, acc, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L113) · C901 1
    - [`_accumulate(acc, weights, dq, qlo, qhi, group, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L138) · C901 2
    - [`iq4_q8_gemv_warp_row(Q, W, Y, Z, N: tl.constexpr, K: tl.constexpr, MODE: tl.constexpr, OUT_FP32: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, PIPELINED: tl.constexpr, HEAD_DIM: tl.constexpr=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L166) · C901 10
    - [`q8_prepare_warp_row_m(X, Q, K: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS: tl.constexpr, PACKED_STORE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L240) · C901 2
    - [`_load_streaming_weight(pointer, active, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L266) · C901 1
    - [`_load_weight64(pointer, active, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L274) · C901 3
    - [`_load_warp_weights(w, base, group, active, STRIDE: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L287) · C901 2
    - [`_load_q8_row(q, EVICTION: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L300) · C901 2
    - [`_projection_destination(Y, Z, row, N: tl.constexpr, MODE: tl.constexpr, HEAD_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L310) · C901 2
    - [`_dot_pair_m(a, b, q0, q1, dot)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L322) · C901 1
    - [`_warp_row_step(w, q, base, group, lane, active, step, sums, loaded, K: tl.constexpr, ROWS: tl.constexpr, STRIDE: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, EVICTION: tl.constexpr, PIPELINED: tl.constexpr, PREFETCH: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L332) · C901 7
    - [`_store_warp_row(ptr, value, active, STREAM_STORE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L361) · C901 1
    - [`_pack_bf16(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L366) · C901 1
    - [`iq4_q8_gemm_warp_row(Q, W, Y, Z, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, MODE: tl.constexpr, OUT_FP32: tl.constexpr, NUM_WARPS: tl.constexpr, ROWS_PER_WARP: tl.constexpr, CACHE_MODE: tl.constexpr, PIPELINED: tl.constexpr, Q_EVICT_LAST: tl.constexpr, UNROLL: tl.constexpr=0, STREAM_STORE: tl.constexpr=False, HEAD_DIM: tl.constexpr=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L372) · C901 12
    - [`_mma_word(ptr, CACHE_MODE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L442) · C901 3
    - [`_reduce_mma_splits(acc, tile, split, lane, E: tl.constexpr, NUM_WARPS: tl.constexpr, K_SPLIT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L453) · C901 2
    - [`iq4_q8_gemm_mma(Q, W, Y, Z, N: tl.constexpr, K: tl.constexpr, ROWS: tl.constexpr, MODE: tl.constexpr, OUT_FP32: tl.constexpr, NUM_WARPS: tl.constexpr, K_SPLIT: tl.constexpr, LOAD_MODE: tl.constexpr, CACHE_MODE: tl.constexpr, K_ORDER: tl.constexpr=0, HEAD_DIM: tl.constexpr=256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/warp_row.py#L490) · C901 6

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.glu_wpr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/glu_wpr.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.mlp_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/mlp_down.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L1)

    Warp-owned Q8_1 records and single-CTA residual statistics for SM120.

    **Functions and methods**

    - [`_store_q8_record(Q, group, lane, q, header)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L14) · C901 1
    - [`add_rms_norm_q8_sm120(SRC, ADDEND, GAMMA, RES_OUT, Q_OUT, D: tl.constexpr, EPS: tl.constexpr, WARPS: tl.constexpr, KEEP_IN_REGS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L20) · C901 4
    - [`dual_rms_norm_q8_sm120(E_IN, E_GAMMA, H_IN, H_GAMMA, Q_OUT, D: tl.constexpr, EPS: tl.constexpr, WARPS: tl.constexpr, KEEP_IN_REGS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L53) · C901 4
    - [`norm_apply_q8_sm120(X, STATS, GAMMA, Q_OUT, BF16_OUT, D: tl.constexpr, EPS: tl.constexpr, DUAL_OUTPUT: tl.constexpr, WARPS: tl.constexpr=8, ROWS: tl.constexpr=1, GROUPS_PER_WARP: tl.constexpr=1, COL_SHARE: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L82) · C901 4
    - [`add_norm_stats_sm120_fast(SRC, ADDEND, OUT, STATS, D: tl.constexpr, TILE: tl.constexpr, VEC: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L108) · C901 2
    - [`norm_stats_sm120_fast(SRC, STATS, D: tl.constexpr, TILE: tl.constexpr, VEC: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L128) · C901 2
    - [`norm_apply_sm120_fast(X, STATS, GAMMA, BIAS, OUT, D: tl.constexpr, EPS: tl.constexpr, VEC: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/norm_q8.py#L143) · C901 1

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.portable.q8_packets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L1)

    Admit the final prefill chunk's hot experts from the SM120 staging arena.

    **Functions and methods**

    - [`plan_clock_warmup(Prefix, Offsets, Clock, Destinations, Replacements, Copied, RouteCounts=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L20) · C901 2
    - [`copy_staged_clock_rows(Resident, Staging, StageMap, Destinations, Copied, LayerBase, SLOT_WORDS: tl.constexpr, BLOCK: tl.constexpr, STRIPES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L54) · C901 4
    - [`publish_clock_warmup(Offsets, Clock, Replacements, Copied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/prefill_clock.py#L73) · C901 1

    **Internal imports**

    - [`flagmega.runtime.memory.expert_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py#L1)

    Unpack streamed Q8_0 rows with one FP32 multiply and BF16 rounding.

    **Functions and methods**

    - [`_unpack_q8_rows(Packed, Output, size, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py#L10) · C901 1
    - [`q8_0_rows_to_bf16(packed, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py#L24) · C901 2 · Decode contiguous uint8 row bytes into an existing BF16 tensor.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L1)

    System-scope handoff for the runtime's compact SM120 host expert ring.

    **Functions and methods**

    - [`_route_max(left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L32) · C901 1
    - [`plan_cpu_routes_m8(Ids, Layers, ExpertOffsets, Offsets, Tokens, Routes, Experts, Groups, Counts, ColdRows, ColdPairMask, PromoCount, PromoSources, PromoTargets, Layer, active_tokens, NUM_LAYERS: tl.constexpr, NUM_EXPERTS: tl.constexpr, TOP_K: tl.constexpr, ROUTES: tl.constexpr, ROUTE_TILE: tl.constexpr, PROMOTE_CAP: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L37) · C901 7 · Classify routes against the old slots, then admit the most-used cold experts.
    - [`gather_cpu_promotions(ColdMapped, PromoCount, PromoSources, PromoTargets, SLOT_BYTES: tl.constexpr, WARPS: tl.constexpr, TILE_BYTES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L151) · C901 4 · Copy promotions using addresses that survive subsequent layers' planning.
    - [`publish_quantize_m8(X, Ids, Scores, Layers, Table, Offsets, Tokens, Routes, Groups, Counts, ColdRows, Q, Qs, Qg, Hid, Plan, Bell, Abort, Epoch, Arrived, Layer, active_tokens, NLAYERS: tl.constexpr, NEXPERTS: tl.constexpr, TOP_K: tl.constexpr, WIDTH: tl.constexpr, R: tl.constexpr, P: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L173) · C901 7
    - [`_wait_cpu_done(Epoch, Done, Abort, Layer, NLAYERS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L257) · C901 1
    - [`combine_cpu_m8(Parts, CpuOut, Output, ColdPairMask, Counts, Epoch, Done, Abort, Layer, active_tokens, NLAYERS: tl.constexpr, WIDTH: tl.constexpr, TOP_K: tl.constexpr, BLOCK: tl.constexpr, RETURN_PARTS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L286) · C901 10 · Join the host ring, then publish preweighted parts or fold all routes in order.

    **Internal imports**

    - [`flagmega.runtime.memory.expert_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L1)

    Batch-one transactional state kernels for SM120.

    **Functions and methods**

    - [`_conv_history(channel, PACK: tl.constexpr, ROW_STRIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L30) · C901 1
    - [`_verify_conv(history, raw, weight, out, trace, FIRST_LAYER: tl.constexpr, SRC: tl.constexpr, DST: tl.constexpr, PACK: tl.constexpr, ROW_STRIDE: tl.constexpr, CURRENT_FIRST: tl.constexpr, ROUND_PRODUCTS: tl.constexpr, ROUND_ACTIVATION: tl.constexpr, tokens=8, TRACE_TOKENS: tl.constexpr=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L35) · C901 8
    - [`_load_scan4(ptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L80) · C901 2
    - [`_replay_rank_one(s0, s1, s2, s3, trace_k, trace_delta, trace_decay, row, col, first, keep)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L88) · C901 2
    - [`_store_committed_state(ptr, s0, s1, s2, s3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L102) · C901 1
    - [`_pending_gdn_marker(trace_decay, layer, head, TRACE_TOKENS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L110) · C901 1
    - [`_verify_scan(state, qkv, z, beta, decay_gate, a_log, dt_bias, norm, out, trace_k, trace_delta, trace_decay, FIRST_LAYER: tl.constexpr, STRIDES: tl.constexpr, WARPS: tl.constexpr, TILED_HEADS: tl.constexpr, QK_EPS: tl.constexpr, EPS: tl.constexpr, q8_codes=None, q8_scales=None, STORE_Q8: tl.constexpr=None, tokens=8, TRACE_TOKENS: tl.constexpr=8, LAZY_GDN: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L115) · C901 9
    - [`_kv_row(src, plane, token, head: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L227) · C901 1
    - [`_rotary_frequencies(rotary_half, theta)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L243) · C901 1
    - [`_index_inv_freq(rotary_half, theta, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L250) · C901 3
    - [`_index_frequency(d, ROTARY_HALF: tl.constexpr, THETA: tl.constexpr, inv_freq)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L263) · C901 3
    - [`_index_pool(cache, table, norm, raw, saved, layer, base, keep, RAW_STRIDE: tl.constexpr, ROTARY_HALF: tl.constexpr, THETA: tl.constexpr, EPS: tl.constexpr, NORM_LAYER_STRIDE: tl.constexpr=128, UPDATE_TAIL: tl.constexpr=True, GROUP=None, inv_freq=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L277) · C901 7
    - [`_restore_index_tail(cache, table, raw, saved, layer, base, keep, RAW_STRIDE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L335) · C901 3
    - [`_snapshot_index_tail(cache, table, raw, trace_raw, trace_tail, trace_base, layer, base, ROW_STRIDE: tl.constexpr, tokens=8, TRACE_TOKENS: tl.constexpr=8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L351) · C901 1
    - [`_verify_kv(paged_cache, paged_lengths, paged_table, index_cache, index_lengths, index_table, key, value, index_raw, norm, trace_raw, trace_tail, trace_base, FIRST_LAYER: tl.constexpr, STRIDES: tl.constexpr, ROTARY_HALF: tl.constexpr, THETA: tl.constexpr, EPS: tl.constexpr, tokens=8, TRACE_TOKENS: tl.constexpr=8, inv_freq=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L367) · C901 4
    - [`_verify_ple(history, normalized, weight, out, trace, residual0, residual1, HAS_RESIDUAL0: tl.constexpr, HAS_RESIDUAL1: tl.constexpr, TAP_MAJOR: tl.constexpr, tokens=8, RING_ROWS: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L395) · C901 7
    - [`_commit_scan(state, trace_k, trace_delta, trace_decay, pid, keep, TRACE_TOKENS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L433) · C901 1
    - [`_flush_pending_gdn(state, trace_k, trace_delta, trace_decay, keep, TRACE_TOKENS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L447) · C901 1
    - [`_commit_history(history, trace, channel, keep, ROWS: tl.constexpr, PACK: tl.constexpr, ROW_STRIDE: tl.constexpr, RING: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L454) · C901 2
    - [`_commit(state, conv, ple, paged_lengths, index_cache, index_lengths, index_table, index_norm, conv_trace, trace_k, trace_delta, trace_decay, ple_trace, trace_raw, trace_tail, trace_base, keep_arg, DEVICE_KEEP: tl.constexpr, PACK: tl.constexpr, ROW_STRIDE: tl.constexpr, ROTARY_HALF: tl.constexpr, THETA: tl.constexpr, EPS: tl.constexpr, POOL_READY: tl.constexpr=False, TRACE_TOKENS: tl.constexpr=8, PLE_RING: tl.constexpr=False, inv_freq=None, LAZY_GDN: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L469) · C901 9
    - [`_history_layout(history)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L513) · C901 4
    - [`_row_strides(tensor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L523) · C901 2
    - [`_layers(tensor, first_layer, maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L529) · C901 2
    - [`gdn_verify_conv_m8(history, raw, weight, out, trace, *, first_layer=0, current_first=True, round_products=False, round_before_activation=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L536) · C901 1 · Verify one or more layers from packed raw QKV rows and save their raw histories.
    - [`gdn_verify_scan_m8(state, qkv, z, beta, decay_gate, a_log, dt_bias, norm, out, trace, *, first_layer=0, tiled_value_heads=False, qk_epsilon=1e-06, epsilon=1e-06, lazy_gdn=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L548) · C901 1 · Emit recurrent outputs and FP32 replay operands for eight tokens per layer.
    - [`qsa_verify_kv_update_m8(paged_cache, paged_lengths, paged_table, index_cache, index_lengths, index_table, key, value, index_raw, norm, trace, *, first_layer=0, rotary_half=32, theta=10000000.0, epsilon=1e-06)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L560) · C901 1 · Fill speculative rows in the contiguous SM120 int8_g64 and pooled caches.
    - [`ple_verify_conv_m8(history, normalized, weight, out, trace, *, residual0=None, residual1=None, tap_major=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L579) · C901 1 · Compute the eight PLE outputs and save the normalized FP32 inputs.
    - [`verify_commit_fused_960cta(state, conv, ple, paged_lengths, index_cache, index_lengths, index_table, index_norm, trace, *, n_keep=None, n_keep_ptr=None, rotary_half=32, theta=10000000.0, epsilon=1e-06, pooled_ready=False, lazy_gdn=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L587) · C901 5 · Publish the accepted prefix with one CTA per GDN layer and head.
    - [`flush_pending_gdn(state, trace, keep)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L618) · C901 1 · Publish a deferred recurrent prefix before switching execution paths.

    **Internal imports**

    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm90.gdn_whole_head_phased`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L1)
    - [`flagmega.runtime.backends.triton.verify_state_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/__init__.py#L1)

    Triton device functions for NVIDIA SM90.

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L1)

    Direct-register Hopper recurrence for packed-weight decode.

    **Functions and methods**

    - [`_flagmega_iq4_xs_packets(word)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L13) · C901 1 · Decode four low and four high IQ4_XS nibbles into two i8x4 packets.
    - [`_project_groups(weight, head, groups, words, low, high, activation_scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L40) · C901 1
    - [`_gates(projection, b, a, a_log, bias, head, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L60) · C901 3
    - [`_decode_projection_chunk(weight, head, k, PROJ_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L114) · C901 1
    - [`_gates_ordered(projection, b, a, a_log, bias, head, WARPS: tl.constexpr, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L145) · C901 2
    - [`_normalize_qk(values, EPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L170) · C901 1
    - [`_normalize_qk_exact(values, EPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L205) · C901 1
    - [`_recur(qkv, projection, b, a, a_log, bias, state, head, first, ROWS: tl.constexpr, WARPS: tl.constexpr, QK_EPS: tl.constexpr, V3: tl.constexpr=False, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L211) · C901 5
    - [`whole_head_sm90_direct32(qkv, z, projection, b, a, a_log, bias, norm, state, result, head, QK_EPS: tl.constexpr, EPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L246) · C901 1
    - [`whole_head_sm90_direct128(qkv, z, projection, b, a, a_log, bias, norm, state, result, core, partial_ss, arrival, task, QK_EPS: tl.constexpr, EPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L278) · C901 2
    - [`direct32(qkv, z, projection, b, a, a_log, bias, norm, state, result, QK_EPS: tl.constexpr, EPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L326) · C901 1
    - [`direct128(qkv, z, projection, b, a, a_log, bias, norm, state, result, core, partial_ss, arrival, QK_EPS: tl.constexpr, EPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L336) · C901 1
    - [`_finish_head(core, partial_ss, arrival, norm, z, result, head, SLICES: tl.constexpr, WARPS: tl.constexpr, EPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L367) · C901 2
    - [`_finish_head_generic(core, partial_ss, arrival, norm, z, result, head, SLICES: tl.constexpr, WARPS: tl.constexpr, EPS: tl.constexpr, VALUE_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L459) · C901 2
    - [`whole_head_sm90_direct_v3(qkv, z, projection, b, a, a_log, bias, norm, state, result, core, partial_ss, arrival, task, QK_EPS: tl.constexpr, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L476) · C901 3
    - [`direct_v3(qkv, z, projection, b, a, a_log, bias, norm, state, result, core, partial_ss, arrival, QK_EPS: tl.constexpr, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L506) · C901 1

??? note "src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py"

    [`src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L1)

    Hopper GDN preparation, state update, and normalization for IQ4_XS decode.

    **Functions and methods**

    - [`_projection_partials(weight, head, chunks, lanes, activation, PROJ_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L22) · C901 1
    - [`_ordered_sum(partials, chunks, WARPS: tl.constexpr, CHUNKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L64) · C901 4
    - [`_prepare_gates(projection_input, b_weight, a_weight, a_log, dt_bias, gate_scratch, head, WARPS: tl.constexpr, BETA: tl.constexpr, DECAY: tl.constexpr, PROJ_K: tl.constexpr, VALUE_HEADS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L80) · C901 3
    - [`_prepare_qk(qkv, qk_norm_scratch, head, EPS: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr, KEY_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L110) · C901 1
    - [`whole_head_sm90_prep_v4(qkv, projection_input, b_weight, a_weight, a_log, dt_bias, qk_norm_scratch, gate_scratch, task, QK_EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L123) · C901 6
    - [`whole_head_sm90_core_v4(qkv, qk_norm_scratch, gate_scratch, state, core_scratch, task, GRID: tl.constexpr, WARPS: tl.constexpr, EVICTION: tl.constexpr='', KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L152) · C901 1
    - [`whole_head_sm90_norm_v4(core_scratch, z, norm_weight, result, task, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L179) · C901 1
    - [`prep_v4(qkv, projection_input, b_weight, a_weight, a_log, dt_bias, qk_norm_scratch, gate_scratch, QK_EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L196) · C901 1
    - [`core_v4(qkv, qk_norm_scratch, gate_scratch, state, core_scratch, GRID: tl.constexpr, WARPS: tl.constexpr, EVICTION: tl.constexpr='')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L203) · C901 1
    - [`norm_v4(core_scratch, z, norm_weight, result, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L210) · C901 1
    - [`_sm90_load4(ptr, MODIFIER: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L215) · C901 1
    - [`_sm90_load_nc(ptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L225) · C901 1
    - [`_prep_load4(ptr, aligned)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L233) · C901 2
    - [`_qk_shuffle(value, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L242) · C901 1
    - [`_qk_exchange(a, b, lane, BIT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L250) · C901 1
    - [`normalized_qk_v5(a, b, c, d, lane, EPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L257) · C901 2
    - [`_prepare_qk_v5(qkv, scratch, head, EPS: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L272) · C901 2
    - [`_quantize_prep_v5(source, codes, scales, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L290) · C901 3
    - [`_prep_weight_pair(ptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L335) · C901 1
    - [`_prep_weight_pair_aligned(ptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L349) · C901 1
    - [`_prep_fetch_k128(row, block, part, aligned8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L357) · C901 2
    - [`_prep_dot_k128(weights, block, part, codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L370) · C901 1
    - [`_prep_fold_pair(total, pair)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L380) · C901 2
    - [`_prep_write_gate(total, a_log, dt_bias, gate_scratch, head, gate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L387) · C901 2
    - [`_prepare_gates_v5(projection, b_weight, a_weight, a_log, dt_bias, gate_scratch, head, only_gate, WARPS: tl.constexpr, GATES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L404) · C901 11
    - [`whole_head_sm90_prep_v5(qkv, projection_input, b_weight, a_weight, a_log, dt_bias, qk_norm_scratch, gate_scratch, task, QK_EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048, PREPROJECTED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L480) · C901 9
    - [`prep_v5(qkv, projection_input, b_weight, a_weight, a_log, dt_bias, qk_norm_scratch, gate_scratch, QK_EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L520) · C901 1
    - [`_sm90_row_layout(task, GRID: tl.constexpr, WARPS: tl.constexpr, VALUE_HEADS: tl.constexpr, VALUE_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L527) · C901 1
    - [`whole_head_sm90_state_load_v5(state, task, GRID: tl.constexpr, WARPS: tl.constexpr, LOAD_MODIFIER: tl.constexpr, KEY_DIM: tl.constexpr=128, VALUE_HEADS: tl.constexpr=32, VALUE_DIM: tl.constexpr=128)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L540) · C901 2
    - [`whole_head_sm90_core_v5(qkv, qk_norm_scratch, gate_scratch, core_scratch, state_ptr, previous, task, GRID: tl.constexpr, WARPS: tl.constexpr, STORE_MODIFIER: tl.constexpr, KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048, GROUPED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L553) · C901 2
    - [`core_v5(state, layer, workspace, offsets, record, GRID: tl.constexpr, WARPS: tl.constexpr, LOAD_MODIFIER: tl.constexpr, STORE_MODIFIER: tl.constexpr, QKV_OFFSET: tl.constexpr=0, QK_OFFSET: tl.constexpr=8192, GATE_OFFSET: tl.constexpr=12288, CORE_OFFSET: tl.constexpr=12352)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L591) · C901 1
    - [`_sm90_sigmoid_v5(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L606) · C901 1
    - [`_store_norm_q8(result, task, lane, r0, r1, r2, r3, WIDTH: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L620) · C901 2
    - [`whole_head_sm90_norm_v5(core_scratch, z, norm_weight, result, task, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, CORE_MODIFIER: tl.constexpr='', Z_MODIFIER: tl.constexpr='', KEY_HEADS: tl.constexpr=16, VALUE_HEADS: tl.constexpr=32, KEY_DIM: tl.constexpr=128, VALUE_DIM: tl.constexpr=128, PROJ_K: tl.constexpr=2048, Q8_1: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L642) · C901 3
    - [`norm_v5(core_scratch, z, norm_weight, result, EPS: tl.constexpr, GRID: tl.constexpr, WARPS: tl.constexpr, CORE_MODIFIER: tl.constexpr='', Z_MODIFIER: tl.constexpr='')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_phased.py#L676) · C901 1

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.common.iq4_xs_dp4a`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm90.gdn_whole_head_direct`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm90/gdn_whole_head_direct.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/__init__.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/__init__.py#L1)

    Portable Triton device functions.

??? note "src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py#L1)

    Explicitly rounded arithmetic for native kernels.

    **Functions and methods**

    - [`mul_rn(lhs, rhs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py#L10) · C901 1

??? note "src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L1)

    Operand arithmetic for packed GGML matrix-vector products.

    **Functions and methods**

    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L10) · C901 2
    - [`iq4_value(code)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L19) · C901 1
    - [`ascend_q8_1_quantize(value, width: tl.constexpr, FP32: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L28) · C901 2
    - [`ascend_q8_1_dequantize(value, width: tl.constexpr, FP32: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L46) · C901 1
    - [`load_small_block_weights(weight, row_offset, feature, mask, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L52) · C901 2
    - [`load_small_block_codes(weight, row_offsets, blocks, row_mask, block_mask, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L66) · C901 1
    - [`decode_small_block_tile(weight, row_offsets, blocks, row_mask, block_mask, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L84) · C901 2
    - [`decode_small_block_k_tile(weight, row_offsets, start, row_mask, K: tl.constexpr, TILE_K: tl.constexpr, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L97) · C901 3
    - [`small_block_dot(source, weight, row_offsets, row_mask, K: tl.constexpr, N: tl.constexpr, Q4: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L122) · C901 3

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.portable.ggml_dequant_gpu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L1)

    Operand arithmetic for packed GGML matrix-vector products.

    **Functions and methods**

    - [`q8_1_quantize(value, width: tl.constexpr, FP32: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L12) · C901 2
    - [`q8_1_dequantize(value, width: tl.constexpr, FP32: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L27) · C901 1
    - [`q8_1_dequantize_1d_128(value, group, FP32: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L33) · C901 2 · Dequantize four Q8_1 groups while preserving the input slice layout.
    - [`_q8_1_encode_scale(maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L53) · C901 1
    - [`_q8_1_divisor(scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L58) · C901 1
    - [`_q8_1_store_scale(scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L63) · C901 1
    - [`store_q8_1_group(output, columns, value, WIDTH: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant_gpu.py#L68) · C901 1

??? note "src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py#L1)

    **Functions and methods**

    - [`collapse_q8(norm, up, mixed, packed, token, start, WIDTH: tl.constexpr, COUNT: tl.constexpr, SCALE: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/hc_collapse_q8.py#L12) · C901 2

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.portable.ggml_dequant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/ggml_dequant.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L1)

    Warp layout and Q8_1 packet construction.

    **Functions and methods**

    - [`_warp_lanes(WARPS: tl.constexpr, E: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L12) · C901 1
    - [`_q8_lanes(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/q8_packets.py#L19) · C901 3

??? note "src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L1)

    **Functions and methods**

    - [`_add_rn(lhs, rhs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L13) · C901 1
    - [`gated_residual_inject(streams, activation, gate_weight, shared_down, routed_out, inject_gate, result, K: tl.constexpr, D: tl.constexpr, FULL: tl.constexpr, CHUNK: tl.constexpr, WARPS: tl.constexpr, BLOCK_K: tl.constexpr, BLOCK_D: tl.constexpr, OFFSET: tl.constexpr, APPLY_SCALE: tl.constexpr, PRE_SCALE: tl.constexpr, POST_SCALE: tl.constexpr, VECTOR_DOT: tl.constexpr=False, VECTOR_OUTPUT: tl.constexpr=False, ROUND_OUTPUT_BF16: tl.constexpr=False, route_scores=None, ROUTES: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L20) · C901 10
    - [`combine_cpu_gated_delta(parts, scores, logit, down, cold_delta, output, WIDTH: tl.constexpr, ROUTES: tl.constexpr, TILE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/residual_inject.py#L77) · C901 3

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.portable.arithmetic`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L1)

    SM90 half-warp native bank loads and ordered MoE reduction.

    **Functions and methods**

    - [`_pack_q8(code)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L16) · C901 1
    - [`_load_unaligned_word(base, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L30) · C901 1
    - [`_xor(value, delta: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L40) · C901 1
    - [`_idx(value, source_lane: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L48) · C901 1
    - [`_exact_q8(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L57) · C901 1
    - [`_quantize(x, Q5: tl.constexpr, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L65) · C901 3
    - [`_quantize_approx(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L84) · C901 1
    - [`_quantize_approx_group(x, maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L89) · C901 1
    - [`_store_pair(ptr, first, second, mask)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L129) · C901 1
    - [`_load_shared_pair(pointer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L138) · C901 1
    - [`_store_word(ptr, value, mask)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L146) · C901 1
    - [`_pair(bank, offset, ALIGNED: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L156) · C901 3
    - [`_activation_pair(codes, group, part)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L171) · C901 1
    - [`_dp4a(weight, value, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L177) · C901 1
    - [`_half(bits)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L185) · C901 1
    - [`_iq4_lane(bank, offset, lane, block, codes, scales, ALIGNED: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L190) · C901 1
    - [`_signed_byte(packet, byte)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L209) · C901 1
    - [`_iq4_fp32_lane(bank, offset, lane, block, activation, ALIGNED: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L217) · C901 6
    - [`_column_packet(word, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L246) · C901 1
    - [`_iq4_fp32_exact_lane(bank, offset, lane, block, activation, ALIGNED: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L254) · C901 3
    - [`_scale_min(first, second, high, group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L300) · C901 1
    - [`_q5_lane(bank, offset, lane, block, codes, scales, ALIGNED: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L311) · C901 1
    - [`_q5_accumulate(weights, lane, block, codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L320) · C901 1
    - [`routed_down(value, ids, bank, scores, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, Q5: tl.constexpr, ALIGNED: tl.constexpr=True, EXACT_DIV: tl.constexpr=False, FP32_SIMT: tl.constexpr=False, EXACT_REDUCTION: tl.constexpr=False, CACHE: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L346) · C901 11
    - [`_shfl_idx_reg(value, src_lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L420) · C901 1
    - [`_load_activation_stripe(value, stripe, lane, VECTOR_SOURCE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L429) · C901 3
    - [`_prepare_x_deq_transposed(value, x_deq, stripe, lane, VECTOR_SOURCE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L451) · C901 1
    - [`_decode_and_fma_one(ws, pa, pb, sel_byte, x0, x1, x2, x3, k128_acc, FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L470) · C901 2
    - [`_pair_step_a_simt(weights, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L515) · C901 1
    - [`_prepare_down_activation(value, codes, scales, stripe, lane, Q5: tl.constexpr, VECTOR_SOURCE: tl.constexpr, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L529) · C901 4
    - [`_accumulate_iq4_pair(weights, lane, block, codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L570) · C901 1
    - [`_load_weight_word(bank, offset, ALIGNED: tl.constexpr, CACHE: tl.constexpr, PURE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L590) · C901 2
    - [`_down_pair_weights(bank, offset, lane, Q5: tl.constexpr, ALIGNED: tl.constexpr, CACHE: tl.constexpr, PURE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L601) · C901 2
    - [`_accumulate_exact_simt_pair(weights, lane, x_deq, group0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L615) · C901 2
    - [`routed_down_v4(value, ids, bank, scores, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, Q5: tl.constexpr, WARPS: tl.constexpr, PRE_LOAD: tl.constexpr, ALIGNED: tl.constexpr=True, VECTOR_SOURCE: tl.constexpr=True, EXACT_DIV: tl.constexpr=True, CACHE: tl.constexpr=0, IQ4_DP4A: tl.constexpr=False, VECTOR_RESULT: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_down.py#L637) · C901 13

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.portable.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L1)

    Ordinary SM90 row tasks for two IQ4_XS projections of one routed token.

    **Functions and methods**

    - [`_shuffle_xor(value, distance: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L15) · C901 1
    - [`_pack_q8(code)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L24) · C901 1
    - [`_quantize_q8_1(x, maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L38) · C901 1
    - [`_store_q8(codes, scales, group, lane, code, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L75) · C901 1
    - [`_load_u64(bank, offset, ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L98) · C901 3
    - [`_load_weights(bank, block, half_lane, ALIGNED: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L112) · C901 1
    - [`_accumulate(weights, group, x_low, x_high, x_scale, acc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L119) · C901 1
    - [`_pair_block(pair, half, BLOCKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L143) · C901 1
    - [`_load_activation(codes, scales, block, group, chunk)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L148) · C901 1
    - [`routed_gate_up_v2(value, ids, gate, up, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, PAIR_UNROLL: tl.constexpr, GATE_ALIGNED: tl.constexpr=True, UP_ALIGNED: tl.constexpr=True, PREFETCH: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L155) · C901 11 · Each warp owns one or more rows and computes two K256 blocks at a time.
    - [`_q8_1_reciprocal(maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L230) · C901 1
    - [`_q8_1_round(value, inverse)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L260) · C901 1
    - [`_store_shared_word(pointer, word, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L277) · C901 1
    - [`_load_x4(ptr, active, VECTOR_SOURCE: tl.constexpr, CACHE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L288) · C901 2
    - [`_q8_parameters(maximum, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L305) · C901 2
    - [`_pack_x4(values, inverse, factor, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L315) · C901 2
    - [`_max_abs_x4(values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L337) · C901 1
    - [`_prepare_q8_1(value, codes, scales, stripe, lane, active, BLOCKS: tl.constexpr, VECTOR_SOURCE: tl.constexpr, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L343) · C901 2
    - [`_store_q8_packets(codes, scales, group, sublane, packed, scale, active, BLOCKS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L357) · C901 2
    - [`_direct_q8_packets(value, group, chunk, VECTOR_SOURCE: tl.constexpr, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L375) · C901 1
    - [`_load_weight_word(pointer, active, OFFSET: tl.constexpr, CACHE: tl.constexpr, PURE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L392) · C901 1
    - [`_load_pair_weights(bases, active, OFFSET: tl.constexpr, ALIGNED: tl.constexpr, CACHE: tl.constexpr, PURE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L404) · C901 2
    - [`_shuffle_from(value, lane: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L419) · C901 1
    - [`_iq4_xs_packets_with_tables(word, t0, t1, t2, t3)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L428) · C901 1
    - [`_accumulate_pair(weights, group, activation, acc, tables, FULL_PAIR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L454) · C901 1
    - [`_fold_pair(score, acc, FULL_PAIR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L481) · C901 2
    - [`_shfl_idx_reg(value, src_lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L492) · C901 1
    - [`_prepare_x_deq_transposed(value, x_deq, stripe, lane, active, VECTOR_SOURCE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L501) · C901 3
    - [`_decode_and_fma_one(ws, pa, pb, sel_byte, x0, x1, x2, x3, k128_acc, FIRST: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L541) · C901 2
    - [`_pair_step_a_simt(weights, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L586) · C901 1
    - [`_accumulate_exact_simt_pair(g_weights, u_weights, lane, x_deq, x_k128_group0, gate_acc, up_acc, FULL_PAIR: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L600) · C901 4
    - [`_routed_gate_up_simt(value, ids, gate, up, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, GATE_ALIGNED: tl.constexpr, UP_ALIGNED: tl.constexpr, VECTOR_SOURCE: tl.constexpr, CACHE: tl.constexpr, PRE_LOAD: tl.constexpr, PIPELINE: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L641) · C901 10
    - [`_routed_gate_up_pairs(value, ids, gate, up, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, GATE_ALIGNED: tl.constexpr, UP_ALIGNED: tl.constexpr, VECTOR_SOURCE: tl.constexpr, CACHE: tl.constexpr, PRE_LOAD: tl.constexpr, PIPELINE: tl.constexpr, EXACT_DIV: tl.constexpr, NO_SMEM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L719) · C901 13 · Compute IQ4_XS gate/up with one pending pair per pipelined row.
    - [`routed_gate_up_v3(value, ids, gate, up, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, GATE_ALIGNED: tl.constexpr=True, UP_ALIGNED: tl.constexpr=True, VECTOR_SOURCE: tl.constexpr=True, CACHE: tl.constexpr='', PRE_LOAD: tl.constexpr=True, PIPELINE: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L824) · C901 1
    - [`routed_gate_up_v4(value, ids, gate, up, result, K: tl.constexpr, N: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, GATE_ALIGNED: tl.constexpr=True, UP_ALIGNED: tl.constexpr=True, VECTOR_SOURCE: tl.constexpr=True, CACHE: tl.constexpr='', PRE_LOAD: tl.constexpr=True, PIPELINE: tl.constexpr=True, FP32_SIMT: tl.constexpr=False, NO_SMEM: tl.constexpr=False, EXACT_DIV: tl.constexpr=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_bank_gate_up.py#L834) · C901 2 · Select FP32 SIMT or register-pipelined IQ4_XS DP4A arithmetic.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L1)

    SM120 kernels for the routed Q8_1 and expert-bank ABI.

    **Functions and methods**

    - [`warp_coords()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L38) · C901 1
    - [`warp_add(value, delta, FTZ: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L45) · C901 2
    - [`store_q8_1_cuda_v1(x, Q, packet_index, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L57) · C901 2
    - [`hidden_q8_cuda_v1(X, Q)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L99) · C901 1
    - [`swiglu_cuda_fast(gate, up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L107) · C901 1
    - [`swiglu_q8_cuda_v1(GateUp, Q, TOP_K: tl.constexpr=8, INTERMEDIATE_DIM: tl.constexpr=512)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L124) · C901 1
    - [`half_scale(ptr, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L135) · C901 1
    - [`u32(ptr, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L141) · C901 1
    - [`b2_word(ptr, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L146) · C901 1 · A word at a naturally aligned halfword address, wholly in one block.
    - [`iq3_signed(mag, sign)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L154) · C901 1
    - [`group_integer(W, X, g, LUT, active, FORMAT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L166) · C901 8
    - [`packet_group(W, Q, idx, LUT, active, FORMAT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L214) · C901 3
    - [`group_product(W, Q, idx, LUT, active, FORMAT: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L232) · C901 1
    - [`mul_rn(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L238) · C901 1
    - [`add_rn(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L246) · C901 1
    - [`routed_project(Resident, Stage, Layers, Offsets, Ids, Q, LUT, Y, LAYER: tl.constexpr, GATE_UP: tl.constexpr, FORMAT: tl.constexpr, TOP_K: tl.constexpr=8, HIDDEN_DIM: tl.constexpr=2048, INTERMEDIATE_DIM: tl.constexpr=512, NUM_EXPERTS: tl.constexpr=256, STAGE_SLOT_BYTES: tl.constexpr=DEFAULT_STAGE_SLOT_BYTES)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L254) · C901 7
    - [`_bit_or(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L297) · C901 1
    - [`_flagmega_plan_static_experts(Offsets, experts, ranks, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr, NUM_LAYERS: tl.constexpr, TOP_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L302) · C901 2
    - [`_protected_expert_slots(victim, experts, valid, TOP_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L319) · C901 1
    - [`_flagmega_plan_dynamic_experts(Offsets, experts, ranks, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr, NUM_LAYERS: tl.constexpr, TOP_K: tl.constexpr, STAGE_SLOT_BYTES: tl.constexpr, SLOT_TILE: tl.constexpr, RANKED_VICTIMS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L325) · C901 16
    - [`plan_expert_cache(ColdMapped, Layers, Offsets, Ids, Stage, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr, NUM_LAYERS: tl.constexpr, TOP_K: tl.constexpr, STAGE_SLOT_BYTES: tl.constexpr, SLOT_TILE: tl.constexpr=MAX_SLOTS, RANKED_VICTIMS: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L419) · C901 2
    - [`_copy_expert_tile(source, destination, size, tile, COPY_TILE_BYTES: tl.constexpr, LAYOUT: tl.constexpr=_COPY_LAYOUT)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L433) · C901 2
    - [`gather_mapped_experts(ColdMapped, Layers, Offsets, Ids, Stage, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr=256, STAGE_SLOT_BYTES: tl.constexpr=DEFAULT_STAGE_SLOT_BYTES, COPY_TILE_BYTES: tl.constexpr=4096, NUM_LAYERS: tl.constexpr=0, TOP_K: tl.constexpr=0, COPY_CTAS: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L448) · C901 11
    - [`routed_combine(Parts, Scores, Y, TOP_K: tl.constexpr, HIDDEN_DIM: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L497) · C901 3
    - [`decode_e2m1(code)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L516) · C901 1
    - [`nvfp4_activations(X, col, WIDTH: tl.constexpr, GATE_UP: tl.constexpr, TOP_K: tl.constexpr, route)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L524) · C901 2
    - [`_nvfp4_unpack_words(packed, TILE_ROWS: tl.constexpr, BLOCK_K: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L533) · C901 1
    - [`_nvfp4_weight_tile(words, scales, row, start, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr, BLOCK_K: tl.constexpr, WORD_LAYOUT: tl.constexpr, NATIVE_UNPACK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L549) · C901 2
    - [`_nvfp4_tile_k512_dot(words, scales, x_tile, row, start, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L574) · C901 1
    - [`_nvfp4_gate_up_paired_tiled(gate_weights, gate_scales, up_weights, up_scales, X, row, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr, BLOCK_K: tl.constexpr, NATIVE_UNPACK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L593) · C901 4
    - [`_nvfp4_project_tiled(weights, scales, X, row, route, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr, BLOCK_K: tl.constexpr, GATE_UP: tl.constexpr, TOP_K: tl.constexpr, NATIVE_UNPACK: tl.constexpr, PREACTIVATED: tl.constexpr=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L621) · C901 8
    - [`routed_project_nvfp4(Resident, Stage, Layers, Offsets, Ids, X, Y, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr, GATE_UP: tl.constexpr, TOP_K: tl.constexpr, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr, TILE_WIDTH: tl.constexpr, STAGE_SLOT_BYTES: tl.constexpr, VECTORIZED: tl.constexpr=False, BLOCK_K: tl.constexpr=0, NATIVE_UNPACK: tl.constexpr=False, PREACTIVATED: tl.constexpr=False, CACHE_LAYERS: tl.constexpr=0, CACHE_PHASE: tl.constexpr=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L660) · C901 4 · One tile of E2M1 GEMV with checkpoint-native E4M3FN block scales.
    - [`_routed_project_nvfp4_route(Resident, Stage, Layers, Offsets, Ids, X, Y, route, LAYER: tl.constexpr, NUM_EXPERTS: tl.constexpr, GATE_UP: tl.constexpr, TOP_K: tl.constexpr, ROWS: tl.constexpr, WIDTH: tl.constexpr, TILE_ROWS: tl.constexpr, TILE_WIDTH: tl.constexpr, STAGE_SLOT_BYTES: tl.constexpr, VECTORIZED: tl.constexpr, BLOCK_K: tl.constexpr, NATIVE_UNPACK: tl.constexpr, PREACTIVATED: tl.constexpr, CACHE_PHASE: tl.constexpr, route_active=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/routed_experts.py#L690) · C901 8

    **Internal imports**

    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.common.dp4a`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/dp4a.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.iq4_xs_q8_1.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/iq4_xs_q8_1/common.py#L1)
    - [`flagmega.runtime.memory.expert_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)

??? note "src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py"

    [`src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py#L1)

    SM90 SwiGLU row tasks over separate native IQ4_XS projection weights.

    **Functions and methods**

    - [`_swiglu_k128(pair, part, activation, scale, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py#L22) · C901 1
    - [`iq4_swiglu_rows(source, gate_weight, up_weight, destination, K: tl.constexpr, TILE: tl.constexpr, WARPS: tl.constexpr, GATE_ALIGNMENT: tl.constexpr, UP_ALIGNMENT: tl.constexpr, WIDE_SOURCE: tl.constexpr, EXACT_DIV: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/swiglu_block_scaled.py#L33) · C901 6

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.common.iq4_xs_dp4a`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/common/iq4_xs_dp4a.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.portable.arithmetic`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/portable/arithmetic.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100.py"

    [`src/flagmega/runtime/backends/triton/mr100.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1)

    Opt-in MR-V100 native C++ prefill, QSA decode, and HC decode adapter for Triton.

    **Classes**

    - [`_DenseSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L105)
        - Fields `layer_kind: str`, `k: int`, `n: int`, `delta_bytes: int`, `sx: int`, `sy: int`, `cfg: int`, `can_cublas: bool = True`
    - [`_MoeLayerSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L117)
        - Fields `layer_kind: str`, `base_bytes: int`, `gate_x_col: int`, `gate_y_col: int`, `down_y_col: int`, `gate_delta: int`, `up_delta: int`
    - [`NativePrefillStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L228) · Counters collected while `native_prefill` is active.
        - Fields `registered: int = 0`, `launched: int = 0`, `dense_registered: int = 0`, `moe_registered: int = 0`, `dense_launched: int = 0`, `moe_launched: int = 0`, `fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `qsa_decode: NativeQsaDecodeStats | None = None`, `hc_decode: NativeHcDecodeStats | None = None`, `attention: NativeAttentionStats | None = None`, `moe_dispatch_skips: int = 0`, `moe_direct_launched: int = 0`, `extra_groups: NativeExtraGroupsStats | None = None`, `numerical_contract: str = g32_decode.REFERENCE`
    - [`_NativeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L260)
        - Fields `cdll: ctypes.CDLL`, `fm_dense: object | None`, `fm_group: object | None`, `fm_gate: object | None`, `fm_down: object | None`, `q4_idx: object | None = None`, `q4_pv: object | None = None`, `q4_dhc_sigmoid_mix4: object | None = None`, `q4_dhc_mlp_prep: object | None = None`, `fm_gate_direct: object | None = None`, `fm_pack_gate: object | None = None`, `fm_pack_down: object | None = None`, `mma_dense_cdll: ctypes.CDLL | None = None`, `mma_moe_cdll: ctypes.CDLL | None = None`, `mma_dense_cfg: int | Mapping[tuple[int, int], int] | None = None`
    - [`_BufferBounds`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L279)
        - Fields `rdata_ptr: int`, `rdata_nbytes: int`, `workspace_ptr: int`, `workspace_nbytes: int`
    - [`_PinnedBuffers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L287)
        - Fields `rdata: object`, `workspace: object`, `scratch: object`, `scratch_ptr: ctypes.c_void_p`, `pack0: object | None = None`, `pack1: object | None = None`, `pack0_ptr: ctypes.c_void_p | None = None`, `pack1_ptr: ctypes.c_void_p | None = None`
    - [`_NativePrefillConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L299)
        - Fields `path: Path`, `dense: bool`, `moe: bool`, `stats: NativePrefillStats`, `qsa_decode: bool = False`, `hc_decode: bool = False`, `extra_groups: Mr100ExtraGroups | None = None`, `mma: bool = False`, `bf16_routed_moe: bool = False`, `mma_dense_path: Path | None = None`, `mma_moe_path: Path | None = None`, `mma_dense_cfg: int | Mapping[tuple[int, int], int] | None = None`, `extra_libs_dir: Path | None = None`, `library: _NativeLibrary | None = None`, `qsa_library: QsaDecodeLibrary | None = None`, `hc_library: HcDecodeLibrary | None = None`
        - [`_shared_cdll(self) -> ctypes.CDLL | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L317) · C901 4
        - [`load_library(self) -> _NativeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L326) · C901 3
        - [`load_qsa_library(self) -> QsaDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L344) · C901 3
        - [`load_hc_library(self) -> HcDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L355) · C901 3
    - [`_DenseOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L494)
        - Fields `cfg: int`, `k: int`, `n: int`, `x_ptr: ctypes.c_void_p`, `w_ptr: ctypes.c_void_p`, `y_ptr: ctypes.c_void_p`, `can_cublas: bool = False`
    - [`_MoeGateOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L505)
        - Fields `layer_kind: str`, `layer: int`, `ids_ptr: ctypes.c_void_p`, `x_ptr: ctypes.c_void_p`, `gate_w_ptr: ctypes.c_void_p`, `up_w_ptr: ctypes.c_void_p`, `y_ptr: ctypes.c_void_p`, `raw_x_ptr: ctypes.c_void_p | None = None`
    - [`_MoeDispatchSkipOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L517)
        - Fields `layer_kind: str`, `layer: int`, `gate_index: int`
    - [`_MoeDownOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L524)
        - Fields `layer_kind: str`, `layer: int`, `ids_ptr: ctypes.c_void_p`, `x_ptr: ctypes.c_void_p`, `down_w_ptr: ctypes.c_void_p`, `y_ptr: ctypes.c_void_p`
    - [`_NativeLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1279) · Launch peer wrapping a BoundProgram for MR-V100 native 2048-token prefill.
        - [`__init__(self, wrapped: object, adapter: _Mr100NativePrefillAdapter, op: _DenseOp | _MoeGateOp | _MoeDownOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1282) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1292) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1295) · C901 4
    - [`_NativeDispatchSkipPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1314) · No-op launch peer skipping confirmed MoE dispatch when direct gate is active.
        - [`__init__(self, wrapped: object, adapter: _Mr100NativePrefillAdapter, op: _MoeDispatchSkipOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1317) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1327) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1330) · C901 4
    - [`_Mr100NativePrefillAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1344) · Per-runtime MR-V100 native prefill bindings and pre-allocated scratch.
        - [`__init__(self, *, torch, device, library: _NativeLibrary, stats: NativePrefillStats, token_arg_pos: int, pinned: _PinnedBuffers, ops: dict[int, _DenseOp | _MoeGateOp | _MoeDownOp], dispatch_skips: dict[int, _MoeDispatchSkipOp] | None=None, use_cublas_dense: bool=False, packed_weights: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1347) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1374) · C901 5
        - [`try_skip_moe_dispatch(self, op: _MoeDispatchSkipOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1390) · C901 4
        - [`_launch_dense_op(self, op: _DenseOp, stream_arg: ctypes.c_void_p) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1406) · C901 5
        - [`_launch_moe_gate_op(self, op: _MoeGateOp, stream_handle: int, stream_arg: ctypes.c_void_p, scratch_ptr: ctypes.c_void_p) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1423) · C901 8
        - [`launch_op(self, op: _DenseOp | _MoeGateOp | _MoeDownOp, stream) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1459) · C901 8

    **Functions and methods**

    - [`native_prefill(path: str | PathLike[str], *, dense: bool=True, moe: bool=True, qsa_decode: bool=False, hc_decode: bool=False, attention: bool=False, extra_libs_dir: str | PathLike[str] | None=None, mma: bool=False, bf16_routed_moe: bool=True, mma_dense_lib: str | PathLike[str] | None=None, mma_moe_lib: str | PathLike[str] | None=None, mma_dense_cfg: int | Mapping[tuple[int, int], int] | None=None) -> Iterator[NativePrefillStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L374) · C901 18 · Enable opt-in MR-V100 native C++ prefill (and optional QSA/HC decode, extra groups, and MMA) dispatch.
    - [`_is_plain_int(value: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L533) · C901 1
    - [`_check_bounds(offset: int, size: int, limit: int, alignment: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L537) · C901 1
    - [`_ranges_overlap(start_a: int, size_a: int, start_b: int, size_b: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L541) · C901 1
    - [`_resolve_cuda_device(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L545) · C901 4
    - [`_load_library(path: Path, *, dense: bool, moe: bool, qsa_decode: bool=False, hc_decode: bool=False, mma_dense_path: Path | None=None, mma_moe_path: Path | None=None, mma_dense_cfg: int | Mapping[tuple[int, int], int] | None=None, inplace_fl_packed: bool=False, bf16_routed_moe: bool=False) -> _NativeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L557) · C901 8
    - [`_resolve_cuda_stream(torch, device, stream) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L673) · C901 3
    - [`_is_compatible_platform(runtime) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L682) · C901 4
    - [`_device_and_manifest_skip_reason(runtime, torch, resolved_device) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L695) · C901 10
    - [`_verify_program_sources(codegen: Mapping[str, object], expected_hashes: Mapping[str, str]=_PROGRAM_SHA256) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L721) · C901 8
    - [`_extract_offset_table(codegen: Mapping[str, object]) -> tuple[Sequence[int], Sequence[int]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L746) · C901 8
    - [`_extract_token_arg_pos(codegen: Mapping[str, object]) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L767) · C901 6
    - [`_extract_offset_index(spec: Mapping[str, object]) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L783) · C901 5
    - [`_frame_offsets(layer_kind: str, layer: int, values: Sequence[int], strides: Sequence[int]) -> tuple[int, int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L799) · C901 6
    - [`_build_dense_op(dense_spec: _DenseSpec, frame: tuple[int, int, int], buffers: _BufferBounds) -> _DenseOp | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L823) · C901 4
    - [`_build_moe_gate_op(moe_spec: _MoeLayerSpec, layer: int, frame: tuple[int, int, int], buffers: _BufferBounds) -> _MoeGateOp | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L852) · C901 6
    - [`_build_moe_down_op(moe_spec: _MoeLayerSpec, layer: int, frame: tuple[int, int, int], buffers: _BufferBounds) -> _MoeDownOp | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L885) · C901 5
    - [`_plan_dense_entry(dense_spec: _DenseSpec, layer: int, config: _NativePrefillConfig, values: Sequence[int], strides: Sequence[int], buffers: _BufferBounds) -> tuple[_DenseOp | None] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L914) · C901 4
    - [`_plan_moe_entry(entry_symbol: str, layer: int, config: _NativePrefillConfig, values: Sequence[int], strides: Sequence[int], buffers: _BufferBounds, pending_moe_layer: tuple[str, int] | None) -> tuple[_MoeGateOp | _MoeDownOp | None, tuple[str, int] | None] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L933) · C901 7
    - [`_build_op_plan(specs: Sequence[Mapping[str, object]], config: _NativePrefillConfig, values: Sequence[int], strides: Sequence[int], buffers: _BufferBounds) -> dict[int, _DenseOp | _MoeGateOp | _MoeDownOp] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L968) · C901 10
    - [`_binding_root_index(binding: Mapping[str, object]) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1025) · C901 6
    - [`_normalize_binding(binding: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1044) · C901 1
    - [`_normalize_immediate_binding(binding: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1048) · C901 2
    - [`_validate_dispatch_gate_bindings(dispatch_spec: Mapping[str, object], gate_spec: Mapping[str, object], expected_layer: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1055) · C901 16
    - [`_resolve_moe_direct_raw_x_ptr(moe_spec: _MoeLayerSpec, frame: tuple[int, int, int], buffers: _BufferBounds, *, scratch_bounds: tuple[int, int] | None=None) -> ctypes.c_void_p | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1107) · C901 10
    - [`_direct_pair(specs, gate_index, op, dispatch_signatures)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1143) · C901 8 · Check that the preceding dispatch expands precisely this Gate/Up input.
    - [`_plan_moe_direct_ops(codegen: Mapping[str, object], specs: Sequence[Mapping[str, object]], ops: Mapping[int, _DenseOp | _MoeGateOp | _MoeDownOp], values: Sequence[int], strides: Sequence[int], buffers: _BufferBounds, *, scratch_bounds: tuple[int, int] | None=None) -> tuple[dict[int, _DenseOp | _MoeGateOp | _MoeDownOp], dict[int, _MoeDispatchSkipOp]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1183) · C901 17
    - [`_validate_root_buffers(torch, arguments: Sequence[object], resolved_device) -> tuple[object, object, _BufferBounds] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1488) · C901 7
    - [`_record_prepare_skip(stats: NativePrefillStats, reason: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1520) · C901 1
    - [`_validate_prefill_contract(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], config: _NativePrefillConfig, torch, resolved_device) -> tuple[tuple[int, object, object, dict[int, _DenseOp | _MoeGateOp | _MoeDownOp]] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1525) · C901 7
    - [`_try_prepare_decode(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], config: _NativePrefillConfig, device) -> tuple[bool, object | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1558) · C901 9
    - [`_resolve_mma_attention_libs(config: _NativePrefillConfig) -> tuple[Path | None, Path | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1615) · C901 7
    - [`prepare_native_prefill(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, device) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1637) · C901 9 · Validate MR-V100 R39 prefill/decode contract and return an adapter when opted in.
    - [`_prepare_projections(runtime, specs, arguments, device, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1686) · C901 10

    **Internal imports**

    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.batched_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_groups`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_hc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_qsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py#L1)

    Internal MR-V100 validated C++ adapter group implementations.

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L1)

    True B=2 batched CUDA-Graph decode runner over FlagMega's verified MR100 decode graph.

    **Classes**

    - [`BatchedDecodeStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L73)
        - Fields `batched_compact_ops: int = 0`, `batched_gemv_ops: int = 0`, `batched_moe_ops: int = 0`, `batched_hc_ops: int = 0`, `batched_router_ops: int = 0`, `batched_stateful_ops: int = 0`, `paired_ops: int = 0`, `skipped_noop_ops: int = 0`, `graph_captures: int = 0`, `graph_replays: int = 0`, `eager_steps: int = 0`
    - [`MR100BatchedDecodeRunner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L159) · True B=2 batched CUDA-Graph decoder over a loaded MR100 `ArtifactBackend`.
        - [`__init__(self, backend: Any, *, cuda_graph: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L162) · C901 2
        - [`__enter__(self) -> MR100BatchedDecodeRunner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L203) · C901 1
        - [`__exit__(self, exc_type, exc, tb) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L206) · C901 1
        - [`_verify_isolated_buffers(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L209) · C901 6
        - [`_root_ptr_pair(self, buffer: str, ext0: tuple[Any, ...], ext1: tuple[Any, ...]) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L242) · C901 1
        - [`_classify_peer(self, peer, entry: SequenceEntry, lane) -> tuple[str, Any, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L246) · C901 13
        - [`_classify_decfast_peer(self, peer: Any) -> tuple[str, Any, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L280) · C901 4
        - [`_classify_decfuse_peer(self, peer, entry, lane) -> tuple[str, Any, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L293) · C901 5
        - [`_classify_moe_peer(self, peer: Any) -> tuple[str, Any, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L310) · C901 4
        - [`_build_paired_entry(self, peer, entry: SequenceEntry, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L323) · C901 1
        - [`_launch_gemv_b2(self, op: Any, ext0: tuple[Any, ...], ext1: tuple[Any, ...], sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L327) · C901 4
        - [`_launch_moe_b2(self, kind: str, op: Any, sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L352) · C901 4
        - [`_launch_decfuse_b2(self, fn_key: str, op: Any, ext0: tuple[Any, ...], ext1: tuple[Any, ...], sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L399) · C901 6
        - [`_launch_decfuse_b2_extra(self, fn_key: str, op: Any, ext0: tuple[Any, ...], ext1: tuple[Any, ...], w0: int, w1: int, rd: int, sh: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L465) · C901 5
        - [`_launch_stateful_b2(self, kind: str, aux: Any, ext0: tuple[Any, ...], ext1: tuple[Any, ...], sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L549) · C901 6
        - [`_launch_router_b2(self, kind: str, op: Any, sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L621) · C901 3
        - [`_launch_b2_graph_body(self, ext0: tuple[Any, ...], ext1: tuple[Any, ...], sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L646) · C901 9
        - [`_ensure_capacity(self, state: Any, next_len: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L687) · C901 3
        - [`_graph_key(self, s0: Any, s1: Any, in0: Any, in1: Any, nt0: Any, nt1: Any) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L696) · C901 1
        - [`reset_pair(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L708) · C901 1
        - [`prefill_pair(self, prompt_ids_0: list[int], prompt_ids_1: list[int]) -> tuple[int, int, float]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L712) · C901 2 · Prefill seq 0 into state0 and seq 1 into state1; returns (tok0, tok1, prefill_wall_s).
        - [`step_pair(self, tok0: int, tok1: int) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L727) · C901 5 · Execute one true B=2 batched decode step (CUDA Graph captured per buffer pointer tuple).
        - [`generate_pair(self, prompt_ids_0: list[int], prompt_ids_1: list[int], *, max_new_tokens: int=1024) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L784) · C901 3 · Run full B=2 (2 x (prompt + max_new_tokens)) benchmark &amp; return detailed metrics.
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L835) · C901 3

    **Functions and methods**

    - [`_bind_optional(cdll: ctypes.CDLL | None, sym: str, argtypes: list[Any], restype: Any=ctypes.c_int) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L87) · C901 3
    - [`_bind_b2_symbols(compact_cdll: ctypes.CDLL, decmoe_cdll: ctypes.CDLL, decfuse_cdll: ctypes.CDLL | None, decfast_cdll: ctypes.CDLL | None, hc_cdll: ctypes.CDLL | None, decgdn_cdll: ctypes.CDLL | None, strict_routes: bool) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L97) · C901 4
    - [`_discover_cdlls(prepared: Any) -> tuple[Any, Any, Any, Any, Any, Any, bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L132) · C901 5
    - [`_tensor_ptrs(obj: Any, torch_mod: Any) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/batched_decode.py#L151) · C901 3

    **Internal imports**

    - [`flagmega.abi.programs.sequence_launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.decfuse`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)

    Pinned call identities for the experimental MR100 artifact only.

    **Functions and methods**

    - [`validate_libraries(directory: Path, filenames: set[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L21) · C901 5 · Check the complete MMA bundle before the first native library is opened.
    - [`validate_tuned_library(path: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L45) · C901 2

    **Internal imports**

    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/common.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)

    Shared CUDA buffer, contract validation, and launch-preamble helpers for MR100 adapters.

    **Classes**

    - [`_CudaBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L146)
        - Fields `ptr: int`, `nbytes: int`, `dtype: str`, `device: object`, `keepalive: object`
    - [`_CompositeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L154)
        - [`__init__(self, base: object, extra: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L155) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L159) · C901 1
        - [`wrap(self, index: int, entry: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L162) · C901 1

    **Functions and methods**

    - [`_is_int(v: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L166) · C901 1
    - [`_as_int_scalar(v: object, torch) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L170) · C901 5
    - [`_in_bounds(off: int, sz: int, lim: int, align: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L185) · C901 1
    - [`_norm_dtype(dt: object) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L189) · C901 4
    - [`_resolve_device(torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L198) · C901 3
    - [`_resolve_stream(torch, dev, stream) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L208) · C901 4
    - [`_read_ptr(obj: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L221) · C901 4
    - [`_is_contig(obj: object) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L236) · C901 3
    - [`_extract_wrapper_buffer(obj: object, inner: _CudaBuffer, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L246) · C901 7
    - [`_extract_cuda_buffer(obj: object, torch, dev, *, _depth: int=0) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L273) · C901 9
    - [`_read_shape(obj: object) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L309) · C901 2
    - [`_check_seq_lens(b: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L320) · C901 2
    - [`_check_offsets(b: _CudaBuffer, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L327) · C901 1
    - [`_ranges_overlap(a0: int, a_bytes: int, b0: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L331) · C901 2
    - [`_valid_grid(grid: object, expected: tuple[int, int, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L339) · C901 1
    - [`validate_runtime_header(runtime, specs: Sequence[object], torch, dev, *, expected_kernels: int, expected_hash: str, check_dag: bool=True) -> tuple[Mapping[str, object] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L349) · C901 8 · Validate runtime mode, manifest, device, schema, kernel count, and semantic hash.
    - [`resolve_launch_stream(torch, dev, stream: object, *, uninstalled: bool, enabled: bool, arity_ok: bool, kwargs_ok: bool) -> tuple[int | None, bool, str | None, bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L386) · C901 9 · Validate common adapter launch preconditions; returns (stream_handle, capturing, reason, disabled).
    - [`unlink_peers_from_runtime(rt: object | None, peers: Mapping[int, object], expected_count: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L420) · C901 10 · Safely unlink wrapped launch peers even when nested inside outer adapter peers.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L1)

    MR-V100 lossless compact w8a16_g128 decode GEMV adapter (D2).

    **Classes**

    - [`CompactGemvStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L68) · Diagnostic counters for D2 lossless compact w8a16_g128 decode GEMVs.
        - Fields `enabled: bool = True`, `verified_matrices: int = 0`, `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_CompactOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L84)
        - Fields `entry_id: int`, `K: int`, `N: int`, `cfg: int`, `ws_x_off: int`, `ws_out_off: int`, `q_off: int`, `s_off: int`, `rdata_off: int`
    - [`_CompactLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L277) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.COMPACT`
        - [`compact_address(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L281) · C901 1
        - [`__init__(self, wrapped: object, adapter: _CompactGemvAdapter, op: _CompactOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L284) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L287) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L290) · C901 2
    - [`_CompactGemvAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L295)
        - [`__init__(self, runtime, torch, dev, lib_tuple, blob_gpu, stats: CompactGemvStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L296) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L307) · C901 2
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L316) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L322) · C901 2
        - [`try_launch(self, op: _CompactOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L328) · C901 13
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L372) · C901 1

    **Functions and methods**

    - [`_load_and_validate_compact_meta(meta_path: Path, bin_path: Path) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L96) · C901 10
    - [`_validate_compact_layout(meta: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L128) · C901 9 · Validate every packed range before passing any offsets to native code.
    - [`_load_library(lib_path: Path, meta_path: Path, bin_path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L160) · C901 1
    - [`_plan_compact_ops(specs, vals: Sequence[int], meta: Mapping[str, object], cfgs: Mapping[int, int]) -> tuple[dict[int, _CompactOp] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L192) · C901 8
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, meta, cfgs: Mapping[int, int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L234) · C901 14
    - [`_prepare_compact_gemv_adapter(runtime, specs, arguments, *, device, lib_tuple, cfgs: Mapping[int, int], blob_cache: list[object], stats: CompactGemvStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L380) · C901 10

    **Internal imports**

    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L1)

    MR-V100 exact-parity decode adapter for D1 fast operators:

    **Classes**

    - [`DecFastStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L87) · Diagnostic counters for D1 exact-parity decode native operators.
        - Fields `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_DecFastOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L102)
        - Fields `kind: int`, `ws_off: int`, `rdata_off: int`, `x_rel: int`, `logits_rel: int`, `weights_rel: int`, `indices_rel: int`, `layer_id: int`
    - [`_DecFastLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L372) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.FAST`
        - [`__init__(self, wrapped: object, adapter: _DecFastAdapter, op: _DecFastOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L375) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L378) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L381) · C901 2
    - [`_DecFastAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L386)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: DecFastStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L387) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L396) · C901 2
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L405) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L411) · C901 2
        - [`try_launch(self, op: _DecFastOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L417) · C901 12
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L487) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L113) · C901 1
    - [`_check_decfast_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L159) · C901 6
    - [`_plan_qsa_decfast(sym: str, bnds, vals: Sequence[int]) -> tuple[_DecFastOp | None, int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L187) · C901 5
    - [`_plan_decfast_ops(specs, vals: Sequence[int]) -> tuple[dict[int, _DecFastOp] | None, dict[int, int], str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L210) · C901 11
    - [`_check_decfast_op_bounds(ops: Mapping[int, _DecFastOp], ws_buf: _CudaBuffer, rd_buf: _CudaBuffer) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L245) · C901 14
    - [`_validate_decfast_roots(arguments, dyn_pos, tlen: int, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L271) · C901 11
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L312) · C901 10
    - [`_prepare_decfast_adapter(runtime, specs, arguments, *, device, lib_tuple, stats: DecFastStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L494) · C901 5

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L1)

    MR-V100 exact-parity Decode Super-Fusion adapter (D3a).

    **Classes**

    - [`DecFuseStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L203) · Diagnostic counters for D3a exact-parity decode super-fusion.
        - Fields `enabled: bool = True`, `registered: int = 0`, `registered_leaders: int = 0`, `registered_noops: int = 0`, `launched: int = 0`, `captured: int = 0`, `skipped_nodes: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_DecFuseOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L221)
        - Fields `kind: int`, `a_off: int = 0`, `b_off: int = 0`, `c_off: int = 0`, `d_off: int = 0`, `e_off: int = 0`, `f_off: int = 0`, `r_off: int = 0`
    - [`_DecFuseLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L645) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.FUSED`
        - [`__init__(self, wrapped: object, adapter: _DecFuseAdapter, op: _DecFuseOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L648) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L651) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L654) · C901 2
    - [`_DecFuseAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L659)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: DecFuseStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L660) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L686) · C901 3
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L699) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L705) · C901 2
        - [`_dispatch_core(self, op: _DecFuseOp, wptr: int, rptr: int, sh_p: ctypes.c_void_p) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L711) · C901 10
        - [`_dispatch_stateful(self, op: _DecFuseOp, args: tuple[object, ...], wptr: int, rptr: int, sh_p: ctypes.c_void_p) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L780) · C901 10
        - [`try_launch(self, op: _DecFuseOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L836) · C901 10
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L871) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L233) · C901 9
    - [`_build_lin_decfuse_op(sym: str, bnds, vals: Sequence[int], *, skip_routed_sum: bool) -> _DecFuseOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L362) · C901 12
    - [`_build_qsa_decfuse_op(sym: str, bnds, vals: Sequence[int], *, skip_routed_sum: bool) -> tuple[_DecFuseOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L438) · C901 17
    - [`_plan_decfuse_ops(specs, vals: Sequence[int], *, enable_v2: bool, enable_v3: bool, skip_dispatch: bool, skip_routed_sum: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L520) · C901 15
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, *, enable_v2: bool=False, enable_v3: bool=False, skip_dispatch: bool=False, skip_routed_sum: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L568) · C901 14
    - [`_prepare_decfuse_adapter(runtime, specs, arguments, *, device, lib_tuple, stats: DecFuseStats, skip_dispatch: bool=False, skip_routed_sum: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L878) · C901 5

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L1)

    Standalone MR-V100 real-model decode GDN recurrent (entry #15) hook.

    **Classes**

    - [`DecGdnStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L184) · Diagnostic counters and live toggle (`enabled`) for decode #15 GDN hook.
        - Fields `cfg: int = 0`, `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `scratch_bytes: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `fallback_reasons: dict[str, int] = field(default_factory=dict)`
    - [`_CudaBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L208)
        - Fields `ptr: int`, `nbytes: int`, `dtype: str`, `device: object`, `keepalive: object`
    - [`_DecGdnOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L217)
        - Fields `layer_id: int`, `call_offsets: int`, `rdata_off: int`, `ws_off: int`
    - [`_DecGdnLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L790) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.GDN`
        - [`__init__(self, wrapped: object, adapter: _DecGdnAdapter, op: _DecGdnOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L793) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L796) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L799) · C901 2
    - [`_DecGdnAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L804)
        - [`__init__(self, runtime, torch, dev, lib_tuple, cfg: int, stats: DecGdnStats, plan, scratch_buf: object | None, scratch_ptr: int, scratch_bytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L805) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L835) · C901 2
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L844) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L851) · C901 2
        - [`try_launch(self, op: _DecGdnOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L858) · C901 11
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L912) · C901 1
    - [`_CompositeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L924)
        - [`__init__(self, base: object, child: _DecGdnAdapter) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L925) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L928) · C901 1
        - [`wrap(self, index: int, entry: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L931) · C901 1

    **Functions and methods**

    - [`_is_int(v: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L224) · C901 1
    - [`_in_bounds(off: int, sz: int, lim: int, align: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L228) · C901 1
    - [`_ranges_overlap(a0: int, a_bytes: int, b0: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L232) · C901 3
    - [`_valid_grid(grid: object, expected: tuple[int, int, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L242) · C901 1
    - [`_norm_dtype(dt: object) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L252) · C901 4
    - [`_resolve_device(torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L261) · C901 3
    - [`_resolve_stream(torch, dev, stream) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L271) · C901 4
    - [`_read_ptr(obj: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L284) · C901 4
    - [`_read_shape(obj: object) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L299) · C901 5
    - [`_is_contig(obj: object) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L315) · C901 3
    - [`_find_backing_tensor(keepalive: object, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L325) · C901 2
    - [`_requires_grad(raw: object, keepalive: object, torch) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L332) · C901 3
    - [`_extract_cuda_buffer(obj: object, torch, dev, *, _depth: int=0) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L341) · C901 15
    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L402) · C901 1
    - [`_alloc_scratch(torch, dev, nbytes: int) -> tuple[object, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L426) · C901 5
    - [`_shape_matches_nbytes(raw: object, b: _CudaBuffer) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L451) · C901 3
    - [`_check_offsets(b: _CudaBuffer, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L461) · C901 1
    - [`_check_state1(b: _CudaBuffer, raw: object, min_layer: int, torch) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L465) · C901 13
    - [`_check_rdata(b: _CudaBuffer, raw: object, rdata_off: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L495) · C901 5
    - [`_check_ws(b: _CudaBuffer, raw: object, ws_off: int, torch) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L511) · C901 6
    - [`_op_has_overlap(s1_ptr: int, rd_ptr: int, ws_ptr: int, op: _DecGdnOp, scratch_ptr: int, scratch_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L529) · C901 11
    - [`_verify_offset_table(off_buf: _CudaBuffer, ops: Mapping[int, _DecGdnOp], torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L574) · C901 10
    - [`_check_decgdn_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L608) · C901 8
    - [`_plan_decgdn_ops(specs, cg, vals: Sequence[int], expected_sdyn: set[int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L656) · C901 8
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L715) · C901 18
    - [`_prepare_decgdn_adapter(runtime, specs, arguments, *, device, lib_tuple, cfg: int, stats: DecGdnStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L935) · C901 10
    - [`install_decgdn(lib_path: str | PathLike[str], cfg: int=0) -> Iterator[DecGdnStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L989) · C901 9 · Temporarily hook MR-V100 decode GDN entry #15 (30 layers) to `q4_decgdn_decode`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L1)

    Standalone MR-V100 real-model extra BF16 projection (#112/#114/#119/#124/#74/#89) hook.

    **Classes**

    - [`_EntrySpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L82)
        - Fields `entry_id: int`, `entry_symbol: str`, `kind: str`, `expected_call: str`, `expected_count: int`, `n_dim: int`, `grid_row_div: int`, `grid_n_tiles: int`, `expected_grid: tuple[int, int, int]`, `x_inner_rel: int`, `w_add: int`, `y_inner_rel: int`, `w_bytes: int`, `y_bytes: int`
    - [`ExtraStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L228) · Diagnostic counters and live toggle (`enabled`) for extra prefill projections.
        - Fields `configs: dict[int, int] = field(default_factory=dict)`, `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `reasons: dict[str, int] = field(default_factory=dict)`, `by_entry: dict[str, dict[str, int]] = field(default_factory=dict)`
    - [`_ExtraOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L245)
        - Fields `entry_symbol: str`, `entry_id: int`, `kind: str`, `cfg: int`, `layer_id: int`, `call_offsets: int`, `expected_grid: tuple[int, int, int]`, `x_off: int`, `w_off: int`, `y_off: int`, `w_bytes: int`, `y_bytes: int`
    - [`_ExtraLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L687)
        - [`__init__(self, wrapped: object, adapter: _ExtraAdapter, op: _ExtraOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L688) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L691) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L694) · C901 2
    - [`_ExtraAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L699)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: ExtraStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L700) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L714) · C901 2
        - [`_fb(self, op: _ExtraOp, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L724) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L732) · C901 2
        - [`_check_launch_env(self, op: _ExtraOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L739) · C901 10
        - [`try_launch(self, op: _ExtraOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L762) · C901 14
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L816) · C901 1

    **Functions and methods**

    - [`_init_by_entry(configs: Mapping[int, int]) -> dict[str, dict[str, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L223) · C901 1
    - [`_validate_configs(configs: object) -> dict[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L260) · C901 7
    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L277) · C901 1
    - [`_range_wraps(base: int, length: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L292) · C901 1
    - [`_ranges_overlap(a: int, a_bytes: int, b: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L296) · C901 2
    - [`_check_rdata(b: _CudaBuffer, raw: object, w_off: int, w_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L302) · C901 3
    - [`_check_ws_qsa(b: _CudaBuffer, raw: object, x_off: int, y_off: int, y_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L311) · C901 3
    - [`_check_ws_ple(b: _CudaBuffer, raw: object, y_off: int, y_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L326) · C901 3
    - [`_check_ple_rows(b: _CudaBuffer, raw: object, *, min_rows: int=_M_TOTAL) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L335) · C901 10
    - [`_is_tokens_sym(expr: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L360) · C901 2
    - [`_is_fixed_int(expr: object, expected: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L367) · C901 3
    - [`_is_ceil_div_tokens(expr: object, divisor: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L376) · C901 3
    - [`_valid_dynamic_grid(dgrid: object, entry: _EntrySpec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L385) · C901 7
    - [`_valid_bindings(bnds: Sequence[Mapping], ptr_spec, arg_spec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L408) · C901 1
    - [`_check_extra_metadata(runtime, specs, arguments, torch, dev, active_specs: Mapping[str, _EntrySpec])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L427) · C901 11
    - [`_plan_single_extra(sym: str, entry: _EntrySpec, spec: Mapping, cg, cfg: int, vals, strides, exp_qsa, exp_ple, seen) -> tuple[_ExtraOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L506) · C901 11
    - [`_validate_extra_roots(arguments, ops: Mapping[int, _ExtraOp], dyn_pos, has_ple: bool, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L595) · C901 12
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, configs: Mapping[int, int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L639) · C901 10
    - [`_prepare_extra_adapter(runtime, specs, arguments, *, device, lib_tuple, configs: Mapping[int, int], stats: ExtraStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L823) · C901 6
    - [`install_extra(lib_path: str | PathLike[str], configs: dict[int, int]) -> Iterator[ExtraStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L867) · C901 8 · Temporarily hook MR-V100 2048-token extra BF16 projection entries (#112/#114/#119/#124/#74/#89) to `fm_extra`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1)

    Standalone MR-V100 real-model decode dense GEMV hook (extended v61).

    **Classes**

    - [`_EntrySpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L184)
        - Fields `entry_id: int`, `entry_symbol: str`, `expected_call: str`, `kind: str`, `grid: tuple[int, int, int]`, `K: int`, `N: int`, `out_elem_bytes: int`, `rdata_const_bytes: int`, `ws_x_bytes: int`, `ws_out_bytes: int`, `allowed_cfgs: tuple[int, ...] = _EXTRA_VALID_CFGS`, `x_is_ple_rows: bool = False`, `is_logits: bool = False`
    - [`GemvStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L510) · Diagnostic counters and live toggle (`enabled`) for decode GEMV hooks.
        - Fields `configs: dict[int, int]`, `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `registered_by_entry: dict[int, int] = field(default_factory=dict)`, `launched_by_entry: dict[int, int] = field(default_factory=dict)`, `captured_by_entry: dict[int, int] = field(default_factory=dict)`, `fallbacks_by_entry: dict[int, int] = field(default_factory=dict)`, `fallback_reasons: dict[str, int] = field(default_factory=dict)`
    - [`_GemvOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L537)
        - Fields `entry_id: int`, `layer_id: int`, `cfg: int`, `K: int`, `N: int`, `expected_grid: tuple[int, int, int]`, `w_off: int`, `w_bytes: int`, `x_off: int`, `x_bytes: int`, `out_off: int`, `out_bytes: int`, `xw_align: int`, `out_align: int`, `x_is_ple_rows: bool`, `out_is_logits: bool`
    - [`_GemvLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L991) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.GEMV`
        - [`__init__(self, wrapped: object, adapter: _GemvAdapter, op: _GemvOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L994) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L997) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1000) · C901 2
    - [`_GemvAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1005)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: GemvStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1006) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1020) · C901 2
        - [`_fb(self, entry_id: int, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1030) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1038) · C901 2
        - [`try_launch(self, op: _GemvOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1045) · C901 15
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1131) · C901 1

    **Functions and methods**

    - [`_normalize_configs(configs: Mapping[int, int]) -> dict[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L556) · C901 5
    - [`_load_library(path: Path, *, mma_bf16: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L570) · C901 2
    - [`_ranges_overlap(a0: int, a_bytes: int, b0: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L602) · C901 2
    - [`_check_rdata_op(b: _CudaBuffer, op: _GemvOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L610) · C901 1
    - [`_check_ws_op(b: _CudaBuffer, op: _GemvOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L618) · C901 3
    - [`_check_ple_rows(b: _CudaBuffer, raw: object, xw_align: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L630) · C901 2
    - [`_check_logits(b: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L637) · C901 2
    - [`_check_gemv_metadata(runtime, specs, torch, dev, selected: Mapping[int, int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L644) · C901 11
    - [`_plan_single_gemv(espec: _EntrySpec, spec: Mapping, cg, cfg: int, vals: Sequence[int] | None, exp_sdyn: Mapping[str, set[int]], seen_lin: dict[int, set[int]], seen_qsa: dict[int, set[int]], seen_main: dict[int, int]) -> tuple[_GemvOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L688) · C901 17
    - [`_validate_gemv_roots(arguments, ops: Mapping[int, _GemvOp], dyn_pos, vals, need_offsets: bool, need_ple: bool, need_logits: bool, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L850) · C901 15
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, selected: Mapping[int, int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L906) · C901 16
    - [`_prepare_gemv_adapter(runtime, specs, arguments, *, device, lib_tuple, selected: Mapping[int, int], stats: GemvStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1138) · C901 5
    - [`install_gemv(lib_path: str | PathLike[str], configs: dict[int, int]) -> Iterator[GemvStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1169) · C901 9 · Temporarily hook selected MR-V100 decode GEMV entries to `q4_gemv`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.score49`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1)

    Standalone MR-V100 real-model 2048-token prefill HC fusion hook.

    **Classes**

    - [`_ChainTemplate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L144)
        - Fields `kind: str`, `family: str`, `op_type: str`, `steps: tuple[tuple[str, str, int], ...]`, `out_dtype: int = _HC_OUT_BF16`, `expect_stage: bool = False`, `follow_symbol: str | None = None`, `follow_call: str | None = None`
    - [`HcStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L267) · Diagnostic counters and live toggle (`enabled`) for with/without HC on one backend.
        - Fields `mode: int = HC_MODE_FL`, `mode_name: str = 'fl'`, `enabled: bool = True`, `registered: int = 0`, `registered_chains: int = 0`, `registered_norm_chains: int = 0`, `registered_mix_chains: int = 0`, `staged_mix_chains: int = 0`, `launched: int = 0`, `launched_norm: int = 0`, `launched_mix: int = 0`, `staged_copies: int = 0`, `skipped_kernels: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `interrupted_chains: int = 0`, `prepare_skips: int = 0`, `scratch_bytes: int = 0`, `copy_backend: str | None = None`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `launched_by_chain: dict[str, int] = field(default_factory=dict)`, `fallbacks_by_chain: dict[str, int] = field(default_factory=dict)`
    - [`_CudaBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L296)
        - Fields `ptr: int`, `nbytes: int`, `dtype: str`, `device: object`, `keepalive: object`, `tensor: object | None = None`, `tensor_delta: int = 0`
    - [`_HcChainOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L307)
        - Fields `chain_id: int`, `kind: str`, `family: str`, `op_type: str`, `layer_id: int`, `call_offsets: int`, `grids: tuple[tuple[int, int, int], ...]`, `in0_off: int`, `in1_off: int`, `out_off: int`, `out_bytes: int`, `out_dtype: int`, `needs_stage: bool`
    - [`_HcStepRef`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L324)
        - Fields `chain: _HcChainOp`, `step: int`
    - [`_HcLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L983)
        - [`__init__(self, wrapped: object, adapter: _HcAdapter, ref: _HcStepRef) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L984) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L987) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L990) · C901 2
    - [`_HcAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L995)
        - [`__init__(self, runtime, torch, dev, lib_tuple, mode: int, stats: HcStats, plan, scratch_buf, scratch_ptr: int, scratch_bytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L996) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1028) · C901 2
        - [`_fb(self, chain: _HcChainOp, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1037) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1044) · C901 1
        - [`_valid_kwargs(self, kwargs: dict[str, object], expected_grid: tuple[int, int, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1048) · C901 3
        - [`_can_copy_d2d(self, ws: _CudaBuffer, stream, sh: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1062) · C901 5
        - [`_copy_d2d(self, ws: _CudaBuffer, dst_off: int, nbytes: int, stream, sh: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1073) · C901 5
        - [`_try_skip_step(self, chain: _HcChainOp, step: int, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1098) · C901 4
        - [`_launch_chain_op(self, chain: _HcChainOp, ws: _CudaBuffer, rd: _CudaBuffer | None, stream, sh: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1122) · C901 10
        - [`try_launch(self, ref: _HcStepRef, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1174) · C901 18
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1224) · C901 1
    - [`_CompositeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1237)
        - [`__init__(self, base: object, hc: _HcAdapter) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1238) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1241) · C901 1
        - [`wrap(self, index: int, entry: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1244) · C901 1

    **Functions and methods**

    - [`_is_int(v: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L329) · C901 1
    - [`_normalize_mode(mode: int | str) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L333) · C901 4
    - [`_as_int_scalar(v: object, torch) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L344) · C901 5
    - [`_in_bounds(off: int, sz: int, lim: int, align: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L359) · C901 1
    - [`_ranges_overlap(a_off: int, a_sz: int, b_off: int, b_sz: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L363) · C901 1
    - [`_norm_dtype(dt: object) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L367) · C901 4
    - [`_resolve_device(torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L376) · C901 3
    - [`_resolve_stream(torch, dev, stream) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L386) · C901 4
    - [`_read_ptr(obj: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L399) · C901 4
    - [`_is_contig(obj: object) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L414) · C901 3
    - [`_extract_cuda_buffer(obj: object, torch, dev, *, _depth: int=0) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L424) · C901 15
    - [`_alloc_scratch(torch, dev, nbytes: int) -> tuple[object, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L483) · C901 3
    - [`_resolve_cuda_memcpy_async(cdll)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L501) · C901 6
    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L523) · C901 1
    - [`_valid_dynamic_grid(dgrid: object, expected_mult: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L554) · C901 7
    - [`_check_offsets_buf(b: _CudaBuffer, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L587) · C901 1
    - [`_check_pool(b: _CudaBuffer) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L591) · C901 1
    - [`_check_chain_bounds(chain: _HcChainOp, ws: _CudaBuffer, rd: _CudaBuffer | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L595) · C901 8
    - [`_validate_step_spec(spec: Mapping, cg: Mapping, family: str, expected_sym: str, expected_call: str, grid_mult: int, expected_lin_sdyn: set[int], expected_qsa_sdyn: set[int]) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L626) · C901 10
    - [`_build_chain_op(chain_id: int, tmpl: _ChainTemplate, lid: int, coff: int, vals: Sequence[int], strides: Sequence[int]) -> tuple[_HcChainOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L715) · C901 14
    - [`_check_hc_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L814) · C901 9
    - [`_plan_hc_chains(specs, cg, vals, strides, expected_lin_sdyn, expected_qsa_sdyn)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L875) · C901 15
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, has_cpy_fn: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L930) · C901 17
    - [`_prepare_hc_adapter(runtime, specs, arguments, *, device, lib_tuple, mode: int, stats: HcStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1248) · C901 6
    - [`install_hc(lib_path: str | PathLike[str], mode: int | str=HC_MODE_FL) -> Iterator[HcStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1282) · C901 7 · Temporarily hook MR-V100 2048-token prefill HC chains to `q4_hc_group_rmsnorm` and `q4_hc_sigmoid_mix4`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L1)

    Standalone MR-V100 real-model HC-down (entries #7/#37/#101/#148) diagnostic hook.

    **Classes**

    - [`_EntrySpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L78)
        - Fields `kind: str`, `expected_call: str`, `num_layers: int`, `x_rel: int`, `y_rel: int`, `w_add: int`
    - [`HcDownStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L124) · Diagnostic counters and live toggle (`enabled`) for with/without HC-down on one backend.
        - Fields `cfg: int = 1`, `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `scratch_bytes: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_HcDownOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L140)
        - Fields `entry_symbol: str`, `layer_id: int`, `call_offsets: int`, `x_off: int`, `w_off: int`, `y_off: int`, `uses_offset_table: bool`
    - [`_HcDownLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L440)
        - [`__init__(self, wrapped: object, adapter: _HcDownAdapter, op: _HcDownOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L441) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L444) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L447) · C901 2
    - [`_HcDownAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L452)
        - [`__init__(self, runtime, torch, dev, lib_tuple, cfg: int, stats: HcDownStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L453) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L462) · C901 2
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L471) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L477) · C901 2
        - [`_check_launch_env(self, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L484) · C901 11
        - [`try_launch(self, op: _HcDownOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L509) · C901 10
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L547) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L150) · C901 1
    - [`_ranges_overlap(a: int, a_bytes: int, b: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L158) · C901 1
    - [`_check_rdata(b: _CudaBuffer, raw: object, w_off: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L162) · C901 3
    - [`_check_ws(b: _CudaBuffer, raw: object, x_off: int, y_off: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L171) · C901 3
    - [`_check_offsets_buf(b: _CudaBuffer, raw: object, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L184) · C901 2
    - [`_valid_dynamic_grid(dgrid: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L191) · C901 7
    - [`_valid_bindings(bnds: Sequence[Mapping], ptr_spec, arg_spec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L224) · C901 1
    - [`_check_hcdown_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L236) · C901 6
    - [`_plan_single_hcdown(sym: str, entry: _EntrySpec, spec: Mapping, cg, vals, strides, exp_lin, exp_qsa, seen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L296) · C901 12
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L378) · C901 14
    - [`_prepare_hcdown_adapter(runtime, specs, arguments, *, device, lib_tuple, cfg: int, stats: HcDownStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L554) · C901 5
    - [`install_hcdown(lib_path: str | PathLike[str], cfg: int=1) -> Iterator[HcDownStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L583) · C901 8 · Temporarily hook MR-V100 2048-token HC-down entries #7/#37/#101/#148 to `fm_hcdown`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L1)

    Standalone MR-V100 real-model decode W4A16 Q4_0 MoE hook.

    **Classes**

    - [`_EntrySpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L115)
        - Fields `entry_id: int`, `entry_symbol: str`, `expected_call: str`, `grid: tuple[int, int, int]`, `is_qsa: bool`, `is_gate: bool`, `routes: int`, `num_experts: int`, `rdata_w0_bytes: int`, `rdata_w1_bytes: int | None`, `ws_x_bytes: int`, `ws_ids_bytes: int`, `ws_y_bytes: int`
    - [`MoeStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L256) · Diagnostic counters and live toggle (`enabled`) for decode MoE hooks.
        - Fields `configs: dict[int, int]`, `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `registered_by_entry: dict[int, int] = field(default_factory=dict)`, `launched_by_entry: dict[int, int] = field(default_factory=dict)`, `captured_by_entry: dict[int, int] = field(default_factory=dict)`, `fallbacks_by_entry: dict[int, int] = field(default_factory=dict)`, `fallback_reasons: dict[str, int] = field(default_factory=dict)`
    - [`_MoeOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L283)
        - Fields `entry_id: int`, `layer_id: int`, `cfg: int`, `is_gate: bool`, `routes: int`, `expected_grid: tuple[int, int, int]`, `w0_off: int`, `w1_off: int | None`, `w_bytes: int`, `x_off: int`, `x_bytes: int`, `ids_off: int`, `ids_bytes: int`, `y_off: int`, `y_bytes: int`, `xw_align: int`, `y_align: int`, `weights_off: int = -1`, `sum_out_off: int = -1`
    - [`_MoeLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L762) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.MOE`
        - [`strict_routes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L766) · C901 1
        - [`__init__(self, wrapped: object, adapter: _MoeAdapter, op: _MoeOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L769) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L772) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L775) · C901 2
    - [`_MoeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L780)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: MoeStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L781) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L793) · C901 2
        - [`_fb(self, entry_id: int, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L803) · C901 1
        - [`_ws_buf(self, args: tuple[object, ...]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L811) · C901 2
        - [`try_launch(self, op: _MoeOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L817) · C901 11
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L896) · C901 1

    **Functions and methods**

    - [`_normalize_configs(configs: Mapping[int, int]) -> dict[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L305) · C901 5
    - [`_load_library(path: Path, *, strict_routes: bool=False, require_sum: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L318) · C901 3
    - [`_find_backing_tensor(keepalive: object, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L363) · C901 2
    - [`_verify_unit_scales(rd_buf: _CudaBuffer, torch, dev, *, need_routed: bool, need_shared: bool) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L370) · C901 12
    - [`_check_rdata_op(b: _CudaBuffer, op: _MoeOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L414) · C901 3
    - [`_check_ws_op(b: _CudaBuffer, op: _MoeOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L424) · C901 1
    - [`_op_has_overlap(ws_ptr: int, rd_ptr: int, op: _MoeOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L436) · C901 4
    - [`_check_moe_metadata(runtime, specs, torch, dev, selected: Mapping[int, int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L454) · C901 9
    - [`_plan_single_moe(espec: _EntrySpec, spec: Mapping, cg, cfg: int, vals: Sequence[int], exp_lin: set[int], exp_qsa: set[int], seen: dict[int, set[int]], *, skip_dispatch: bool, fuse_routed_sum: bool) -> tuple[_MoeOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L493) · C901 12
    - [`_validate_moe_roots(arguments, ops: Mapping[int, _MoeOp], dyn_pos, vals, need_routed: bool, need_shared: bool, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L639) · C901 10
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, selected: Mapping[int, int], *, skip_dispatch: bool=False, fuse_routed_sum: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L668) · C901 14
    - [`_prepare_moe_adapter(runtime, specs, arguments, *, device, lib_tuple, selected: Mapping[int, int], stats: MoeStats, skip_dispatch: bool=False, fuse_routed_sum: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L903) · C901 5
    - [`install_moe(lib_path: str | PathLike[str], configs: dict[int, int]) -> Iterator[MoeStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L953) · C901 9 · Temporarily hook selected MR-V100 decode MoE entries to `q4_decmoe.cu`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.score49`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L1)

    MR-V100 Prefill Turbo adapter (M2b-1 + M2b-3 BoundProgram super-fusions).

    **Classes**

    - [`PrefillTurboStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L125)
        - Fields `enabled: bool = False`, `registered: int = 0`, `launched: int = 0`, `noops: int = 0`, `fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_PfTurboOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L137)
        - Fields `kind: int`, `layer_id: int = 0`, `call_offsets: int = 0`, `advance: int = 0`, `rd_val: int = 0`, `rd_stride: int = 0`, `ws_val: int = 0`, `ws_stride: int = 0`, `aux_val: int = 0`, `aux_stride: int = 0`, `qsa_rd_base: int = 0`
    - [`_PfTurboLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L295)
        - Fields `__slots__ = ('_adapter', '_op', '_wrapped')`
        - [`__init__(self, adapter: _PrefillTurboAdapter, op: _PfTurboOp, wrapped) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L298) · C901 1
        - [`launch(self, *args, stream=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L303) · C901 2
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L308) · C901 1
    - [`_PrefillTurboAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L312)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: PrefillTurboStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L313) · C901 1
        - [`wrap(self, index: int, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L340) · C901 2
        - [`_fb(self, reason: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L349) · C901 1
        - [`_arg(self, ridx: int, args: tuple[object, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L354) · C901 1
        - [`_dispatch_linear(self, op: _PfTurboOp, args: tuple[object, ...], rptr: int, wptr: int, tokens: int, sh_p: ctypes.c_void_p) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L358) · C901 15
        - [`_dispatch_qsa(self, op: _PfTurboOp, args: tuple[object, ...], rptr: int, wptr: int, tokens: int, sh_p: ctypes.c_void_p) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L482) · C901 9
        - [`_dispatch_qsa_tail(self, op: _PfTurboOp, args: tuple[object, ...], rptr: int, wptr: int, tokens: int, sh_p: ctypes.c_void_p) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L564) · C901 9
        - [`_try_launch(self, op: _PfTurboOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L635) · C901 16
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L692) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L151) · C901 3
    - [`_plan_linear_op(sym: str, bnds, vals, strides, *, bf16_routed_moe: bool) -> tuple[_PfTurboOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L181) · C901 8
    - [`_plan_qsa_op(sym: str, bnds, *, bf16_routed_moe: bool) -> tuple[_PfTurboOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L226) · C901 4
    - [`_validate_and_plan(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, bf16_routed_moe: bool=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L241) · C901 16
    - [`_prepare_prefill_turbo_adapter(runtime, specs, arguments, *, device, lib_tuple, stats: PrefillTurboStats, bf16_routed_moe: bool=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L698) · C901 5

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L1)

    Standalone MR-V100 real-model QSA prefill RoPE (entries #117/#122/#130) diagnostic hook.

    **Classes**

    - [`_EntrySpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L71)
        - Fields `entry_id: int`, `expected_call: str`, `num_heads: int`, `head_dim: int`, `src_inner_rel: int`, `dst_inner_rel: int`, `data_bytes: int`
    - [`RopeStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L128) · Diagnostic counters and live toggle (`enabled`) for QSA prefill RoPE (#117/#122/#130).
        - Fields `enabled: bool = True`, `registered: int = 0`, `launched: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `reasons: dict[str, int] = field(default_factory=dict)`, `by_entry: dict[str, dict[str, int]] = field(default_factory=_default_by_entry)`
    - [`_RopeOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L144)
        - Fields `entry_symbol: str`, `entry_id: int`, `layer_id: int`, `call_offsets: int`, `src_off: int`, `dst_off: int`, `data_bytes: int`
    - [`_RopeLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L391)
        - [`__init__(self, wrapped: object, adapter: _RopeAdapter, op: _RopeOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L392) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L395) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L398) · C901 2
    - [`_RopeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L403)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: RopeStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L404) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L412) · C901 2
        - [`_fb(self, op: _RopeOp, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L422) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L430) · C901 2
        - [`try_launch(self, op: _RopeOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L437) · C901 16
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L501) · C901 1

    **Functions and methods**

    - [`_default_by_entry() -> dict[str, dict[str, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L123) · C901 1
    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L154) · C901 1
    - [`_range_wraps(base: int, length: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L170) · C901 1
    - [`_ranges_overlap(a: int, a_bytes: int, b: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L174) · C901 2
    - [`_check_ws(b: _CudaBuffer, raw: object, src_off: int, dst_off: int, data_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L180) · C901 3
    - [`_is_fixed_one(expr: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L213) · C901 3
    - [`_valid_dynamic_grid(dgrid: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L222) · C901 3
    - [`_valid_bindings(bnds: Sequence[Mapping], ptr_spec, arg_spec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L230) · C901 1
    - [`_check_rope_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L242) · C901 5
    - [`_plan_rope_ops(specs, cg, expected_sdyn)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L285) · C901 9
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L355) · C901 8
    - [`_prepare_rope_adapter(runtime, specs, arguments, *, device, lib_tuple, stats: RopeStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L508) · C901 6
    - [`install_rope(lib_path: str | PathLike[str]) -> Iterator[RopeStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L543) · C901 7 · Temporarily hook MR-V100 2048-token QSA prefill RoPE entries #117/#122/#130 to `fm_rope`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/score49.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/score49.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L1)

    Standalone MR-V100 real-model decode QSA score (entry #108_score) diagnostic hook.

    **Classes**

    - [`ScoreStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L104) · Diagnostic counters and live toggle (`enabled`) for decode #108_score.
        - Fields `enabled: bool = True`, `registered: int = 0`, `noops: int = 0`, `launched: int = 0`, `captured: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`_ScoreOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L126)
        - Fields `layer_id: int`, `call_offsets: int`, `ws_off: int`, `is_noop: bool = False`
    - [`_ScoreLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L364) · Bases `NativeSequencePeer`
        - Fields `sequence_kind = SequenceKind.SCORE`
        - [`__init__(self, wrapped: object, adapter: _ScoreAdapter, op: _ScoreOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L367) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L370) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L373) · C901 2
    - [`_ScoreAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L378)
        - [`__init__(self, runtime, torch, dev, lib_tuple, stats: ScoreStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L379) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L388) · C901 3
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L400) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L406) · C901 2
        - [`try_launch(self, op: _ScoreOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L413) · C901 12
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L466) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path, *, symbol: str='q4_score')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L133) · C901 1
    - [`_check_kv(b: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L148) · C901 3
    - [`_check_block_table(b: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L167) · C901 3
    - [`_check_ws(b: _CudaBuffer, ws_off: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L177) · C901 1
    - [`_check_score_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L187) · C901 7
    - [`_plan_score_ops(specs, cg, vals, expected_sdyn, *, flash_mode: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L230) · C901 10
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev, *, flash_mode: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L297) · C901 13
    - [`_prepare_score_adapter(runtime, specs, arguments, *, device, lib_tuple, stats: ScoreStats, flash_mode: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L473) · C901 5
    - [`install_score(lib_path: str | PathLike[str]) -> Iterator[ScoreStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L504) · C901 8 · Temporarily hook MR-V100 decode QSA entry #108_score to `q4_score`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)

    Native adapter operations exposed to the experimental paired schedule.

    **Classes**

    - [`SequenceKind`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L12) · Bases `Enum`
        - Fields `COMPACT = auto()`, `GEMV = auto()`, `MOE = auto()`, `GDN = auto()`, `HC = auto()`, `FAST = auto()`, `FUSED = auto()`, `SCORE = auto()`, `QSA = auto()`
    - [`NativeSequencePeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L24) · Keep the operation and library shared, and give each invocation its own roots.
        - Fields `sequence_kind: SequenceKind`
        - [`operation(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L30) · C901 1
        - [`native_library(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L34) · C901 1
        - [`for_sequence(self, entry: SequenceEntry, pools)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L37) · C901 4
        - [`launch_sequence(self, *args, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L48) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.sequence_launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py"

    [`src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L1)

    Standalone MR-V100 real-model shared-expert (entries #67/#68/#178/#179) diagnostic hook.

    **Classes**

    - [`SharedStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L135) · Diagnostic counters and live toggle (`enabled`) for shared-expert entries #67/#68/#178/#179.
        - Fields `gate_cfg: int = 0`, `down_cfg: int = 0`, `gate_cfg_name: str | None = None`, `down_cfg_name: str | None = None`, `enabled: bool = True`, `registered: int = 0`, `registered_gate: int = 0`, `registered_down: int = 0`, `launched: int = 0`, `launched_gate: int = 0`, `launched_down: int = 0`, `fallbacks: int = 0`, `disabled_fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `fallback_reasons: dict[str, int] = field(default_factory=dict)`
    - [`_SharedOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L158)
        - Fields `entry_symbol: str`, `is_gate: bool`, `is_gdn: bool`, `layer_id: int`, `call_offsets: int`, `expected_grid: tuple[int, int, int]`, `x_off: int`, `x_bytes: int`, `y_off: int`, `y_bytes: int`, `y_align: int`, `expert_off: int`, `w0_off: int`, `w1_off: int`
    - [`_SharedLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L732)
        - [`__init__(self, wrapped: object, adapter: _SharedAdapter, op: _SharedOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L733) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L736) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L739) · C901 2
    - [`_SharedAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L744)
        - [`__init__(self, runtime, torch, dev, lib_tuple, gate_cfg: int, down_cfg: int, stats: SharedStats, plan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L745) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L762) · C901 3
        - [`_fb(self, reason: str, *, disabled: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L775) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L782) · C901 2
        - [`_check_launch_env(self, op: _SharedOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L789) · C901 8
        - [`try_launch(self, op: _SharedOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L808) · C901 12
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L865) · C901 1

    **Functions and methods**

    - [`_load_library(path: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L175) · C901 1
    - [`_valid_mul_tokens_expr(expr: object, expected_fixed: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L207) · C901 4
    - [`_valid_dynamic_grid(dgrid: object, expected_factor: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L233) · C901 4
    - [`_valid_launch_recipe(recipe: object, expected_work_factor: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L243) · C901 5
    - [`_valid_program_execution(pe: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L258) · C901 13
    - [`_check_pool_shape(b: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L289) · C901 2
    - [`_check_offsets_buf(b: _CudaBuffer, raw: object, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L298) · C901 2
    - [`_check_rdata_scale_bounds(b: _CudaBuffer) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L305) · C901 1
    - [`_check_rdata_op(b: _CudaBuffer, raw: object, op: _SharedOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L313) · C901 3
    - [`_check_ws_op(b: _CudaBuffer, raw: object, op: _SharedOp) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L321) · C901 5
    - [`_unwrap_torch_tensor(obj: object, torch, dev, *, _depth: int=0) -> tuple[object, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L333) · C901 11
    - [`_read_rdata_scale_bytes(base_tensor, total_off: int, expected_ptr: int, torch) -> tuple[bytes | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L366) · C901 5
    - [`_verify_rdata_unit_scale(raw_rdata: object, buf: _CudaBuffer, torch, dev) -> tuple[bool, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L383) · C901 8
    - [`_check_shared_metadata(runtime, specs, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L409) · C901 7
    - [`_build_shared_op(sym: str, is_gate: bool, is_gdn: bool, lid: int, coff: int, rdata_off: int, ws_off: int) -> _SharedOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L471) · C901 4
    - [`_plan_single_shared(idx: int, sym: str, spec: Mapping, cg, vals, strides, exp_gdn: set[int], exp_qsa: set[int], seen_layers) -> tuple[_SharedOp | None, int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L543) · C901 13
    - [`_validate_shared_roots(arguments, ops: Mapping[int, _SharedOp], dyn_pos, tlen: int, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L646) · C901 8
    - [`_validate_and_plan(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L670) · C901 13
    - [`_prepare_shared_adapter(runtime, specs, arguments, *, device, lib_tuple, gate_cfg: int, down_cfg: int, stats: SharedStats)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L872) · C901 5
    - [`install_shared(lib_path: str | PathLike[str], gate_cfg: int=0, down_cfg: int=0) -> Iterator[SharedStats]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L903) · C901 12 · Temporarily hook MR-V100 2048-token shared-expert entries #67/#68 (GDN) and #178/#179 (QSA).

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_attention.py"

    [`src/flagmega/runtime/backends/triton/mr100_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L1)

    Opt-in MR-V100 native C++ prefill attention adapter: GDN (#22) and QSA (#131).

    **Classes**

    - [`AttentionOpStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L133) · Diagnostic counters for one native prefill attention operator.
        - Fields `registered: int = 0`, `launched: int = 0`, `fallbacks: int = 0`, `prepare_skips: int = 0`, `scratch_bytes: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`NativeAttentionStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L146) · Diagnostic counters for MR-V100 prefill GDN (#22) and QSA (#131).
        - Fields `gdn: AttentionOpStats = field(default_factory=AttentionOpStats)`, `qsa: AttentionOpStats = field(default_factory=AttentionOpStats)`
        - [`registered(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L153) · C901 1
        - [`launched(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L157) · C901 1
        - [`fallbacks(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L161) · C901 1
        - [`prepare_skips(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L165) · C901 1
    - [`AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L170) · Loaded MR-V100 native symbols for prefill GDN (#22) and QSA (#131).
        - Fields `cdll: ctypes.CDLL`, `q4_gdn_scratch_bytes: object`, `q4_gdn_prefill_dev_offsets: object`, `q4_qsa_required_scratch_bytes: object`, `q4_qsa_launch_scratch_8h: object`
    - [`_GdnOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L180) · Bases `NamedTuple`
        - Fields `layer_id: int`, `call_offsets: int`, `rdata_off: int`, `ws_off: int`
    - [`_QsaOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L187) · Bases `NamedTuple`
        - Fields `layer_id: int`, `call_offsets: int`
    - [`_LaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L614)
        - [`__init__(self, wrapped: object, adapter: _PrefillAttentionAdapter, op: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L615) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L618) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L621) · C901 2
    - [`_PrefillAttentionAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L626)
        - Fields `_expected_grid: tuple[int, int, int]`
        - [`__init__(self, *, runtime, torch, device, library: AttentionLibrary, stats: AttentionOpStats, arity: int, dyn_pos: dict[int, int], static_bufs: dict[int, _CudaBuffer], ops: Mapping[int, object], scratch: _CudaBuffer) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L629) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L653) · C901 2
        - [`_fallback(self, reason: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L662) · C901 1
        - [`_get_buf(self, ridx: int, args: tuple[object, ...], check: Callable[[_CudaBuffer, object], bool]) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L667) · C901 2
        - [`_check_preamble(self, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L677) · C901 10
        - [`_invoke(self, op: object, args: tuple[object, ...], sh: int, scratch: _CudaBuffer) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L700) · C901 1
        - [`try_launch(self, op: object, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L703) · C901 4
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L714) · C901 1
    - [`_GdnPrefillAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L725) · Bases `_PrefillAttentionAdapter`
        - Fields `_expected_grid = _GDN_EXPECTED_GRID`
        - [`__init__(self, *, tlen: int, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L728) · C901 1
        - [`_invoke(self, op: _GdnOp, args: tuple[object, ...], sh: int, scratch: _CudaBuffer) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L732) · C901 7
    - [`_QsaPrefillAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L774) · Bases `_PrefillAttentionAdapter`
        - Fields `_expected_grid = _QSA_EXPECTED_GRID`
        - [`_invoke(self, op: _QsaOp, args: tuple[object, ...], sh: int, scratch: _CudaBuffer) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L777) · C901 7

    **Functions and methods**

    - [`bind_attention_library(cdll: ctypes.CDLL, label: str | PathLike[str]='<cdll>') -> AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L192) · C901 3 · Bind GDN (#22) and QSA (#131) symbols on an already-opened CDLL.
    - [`load_attention_library(path: str | PathLike[str]) -> AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L218) · C901 2 · Load the MR-V100 shared library and bind GDN (#22) and QSA (#131) symbols.
    - [`_as_int_scalar(value: object, torch) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L226) · C901 5
    - [`_is_sha256_hex(value: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L241) · C901 1
    - [`_extract_buffer(obj: object, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L245) · C901 2
    - [`_resolve_stream_handle(torch, dev, stream) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L251) · C901 3
    - [`_alloc_scratch(torch, dev, nbytes: int) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L261) · C901 7
    - [`_has_alias(bufs: Sequence[_CudaBuffer], writable_count: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L279) · C901 1
    - [`_check_slice_pool(buf: _CudaBuffer, off: int, align: int, slices: tuple[tuple[int, int, int], ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L285) · C901 1
    - [`_check_state1(buf: _CudaBuffer, layer_id: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L294) · C901 1
    - [`_check_qsa_kv(buf: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L302) · C901 1
    - [`_check_block_table(buf: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L306) · C901 2
    - [`_valid_qsa_dynamic_grid(dgrid: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L318) · C901 6
    - [`_check_program_sources_for(cg: Mapping[str, object], symbol: str) -> tuple[bool, bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L348) · C901 11
    - [`_check_op_meta(runtime, cg: Mapping[str, object], sig_names: Mapping[int, str], sym: str, has_sem: bool) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L377) · C901 3
    - [`_check_common_metadata(runtime, specs, arguments, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L393) · C901 13
    - [`_check_spec_header(spec: Mapping[str, object], cg: Mapping[str, object], grid, call: str, n_bnds: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L441) · C901 1
    - [`_check_bindings(bnds: Sequence[Mapping[str, object]], ptr_specs, arg_specs) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L456) · C901 1
    - [`_imm_ok(bnd: Mapping[str, object], dtype: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L468) · C901 1
    - [`_validate_roots(arguments, checks, torch, dev) -> tuple[dict[int, _CudaBuffer] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L472) · C901 4
    - [`_plan_gdn(runtime, specs, arguments, common, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L485) · C901 13
    - [`_plan_qsa(runtime, specs, arguments, common, torch, dev)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L561) · C901 11
    - [`_record_skip(op_stats: AttentionOpStats, reason: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L808) · C901 1
    - [`_resolve_library(path: str | PathLike[str] | ctypes.CDLL | AttentionLibrary | Callable[[], AttentionLibrary]) -> AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L813) · C901 2
    - [`_alloc_verified_scratch(sbytes: int, min_bytes: int, check_bufs: Sequence[_CudaBuffer], writable_before: int, stats: AttentionOpStats, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L825) · C901 4
    - [`_bind_required_symbol(cdll: ctypes.CDLL, name: str, argtypes: tuple, restype: object, label: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L848) · C901 2
    - [`_resolve_gdn_override_library(base_lib: AttentionLibrary, gdn_lib_path: Path) -> AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L856) · C901 1
    - [`_resolve_qsa_override_library(base_lib: AttentionLibrary, qsa_lib_path: Path) -> AttentionLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L876) · C901 1
    - [`prepare_native_attention(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, device, path: str | PathLike[str] | ctypes.CDLL | AttentionLibrary | Callable[[], AttentionLibrary], stats: NativeAttentionStats | None=None, base_adapter: object | None=None, qsa_lib_path: Path | None=None, gdn_lib_path: Path | None=None) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_attention.py#L896) · C901 11 · Validate MR-V100 3049-kernel prefill GDN (#22) + QSA (#131) and compose adapters.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_qsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_groups.py"

    [`src/flagmega/runtime/backends/triton/mr100_groups.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L1)

    Opt-in MR-V100 direct bundle composition for the validated C++ adapter groups.

    **Classes**

    - [`NativeExtraGroupsStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L109) · Serializable aggregate statistics for the MR100 extra adapter groups.
        - Fields `score: score49.ScoreStats`, `gemv: gemv61.GemvStats`, `hcdown: hcdown55.HcDownStats`, `shared: shared56.SharedStats`, `moe: moe57.MoeStats`, `hc: hc51.HcStats`, `decgdn: dg68.DecGdnStats`, `rope: rope66.RopeStats`, `extra: extra70.ExtraStats`, `decfast: decfast.DecFastStats | None = None`, `compact_gemv: compact_gemv.CompactGemvStats | None = None`, `decfuse: decfuse.DecFuseStats | None = None`, `prefill_turbo: prefill_turbo.PrefillTurboStats | None = None`
    - [`Mr100ExtraGroups`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L218) · Explicit bundle of validated MR100 C++ adapter groups.
        - [`__init__(self, directory: Path, *, mma: bool=False, bf16_routed_moe: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L221) · C901 4
        - [`_load_all_libs(self, paths: Mapping[str, Path], compact_meta: Path | None, compact_bin: Path | None, decfuse_lib) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L264) · C901 5
        - [`_configure_inplace_hooks(self, decfuse_lib) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L297) · C901 5
        - [`_validate_shared_configs(self) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L329) · C901 3
        - [`_init_stats(self, hc_mode_name: str, gate_name: str, down_name: str) -> NativeExtraGroupsStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L346) · C901 1
        - [`ensure_inplace_fl_packed(self, runtime, n_specs: int, arguments: Sequence[object], device) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L387) · C901 11
        - [`ensure_inplace_dense_unpacked(self, runtime, n_specs: int, arguments: Sequence[object], device) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L455) · C901 13
        - [`_prepare_decode_groups(self, runtime, specs, arguments, device, track) -> list[object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L524) · C901 15
        - [`_prepare_prefill_groups(self, runtime, specs, arguments, device, track) -> list[object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L593) · C901 3
        - [`prepare(self, runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, device, base_adapter: object | None=None) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L630) · C901 10
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L673) · C901 3

    **Functions and methods**

    - [`_rdata_key(rdata: object) -> tuple[int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L97) · C901 1
    - [`_set_rdata_state(state_map: dict[tuple[int, int, int], str], rdata: object, state: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L101) · C901 2
    - [`_resolve_bundle_paths(resolved_dir: Path, *, mma: bool) -> tuple[dict[str, Path], Path | None, Path | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L127) · C901 11
    - [`_extract_frame_bases(runtime, n_specs: int) -> tuple[list[int], list[int]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L163) · C901 8
    - [`_validate_rdata_for_inplace(arguments: Sequence[object], device, state_map: dict[tuple[int, int, int], str])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L189) · C901 8
    - [`create_extra_groups(directory: str | PathLike[str], *, mma: bool=False, bf16_routed_moe: bool=True) -> Mr100ExtraGroups`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_groups.py#L682) · C901 1 · Create a validated MR100 extra-groups bundle from a directory of compiled .so files.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.compact_gemv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/compact_gemv.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.decfast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfast.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.decfuse`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/decfuse.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.dg68`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/dg68.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.extra70`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/extra70.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.gemv61`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/gemv61.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.hc51`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hc51.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.hcdown55`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/hcdown55.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.moe57`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/moe57.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.prefill_turbo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/prefill_turbo.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.rope66`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/rope66.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.score49`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/score49.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.shared56`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/shared56.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_qsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_hc.py"

    [`src/flagmega/runtime/backends/triton/mr100_hc.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L1)

    Opt-in MR-V100 native C++ HC decode binding (`q4_dhc_sigmoid_mix4`, `q4_dhc_mlp_prep`).

    **Classes**

    - [`_ChainTemplate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L121)
        - Fields `kind: str`, `chain_num: int`, `family: str`, `op_kind: str`, `steps: tuple[tuple[str, str, tuple[int, int, int]], ...]`, `ws_in0_local: int`, `ws_out0_local: int`, `ws_in1_local: int = -1`, `ws_out1_local: int = -1`
    - [`NativeHcDecodeStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L284) · Counters collected while MR-V100 native HC decode dispatch is active.
        - Fields `registered: int = 0`, `registered_chains: int = 0`, `launched: int = 0`, `captured: int = 0`, `skipped_kernels: int = 0`, `fallbacks: int = 0`, `interrupted_chains: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`, `fallback_reasons: dict[str, int] = field(default_factory=dict)`, `registered_by_chain: dict[str, int] = field(default_factory=dict)`, `registered_chains_by_chain: dict[str, int] = field(default_factory=dict)`, `launched_by_chain: dict[str, int] = field(default_factory=dict)`, `captured_by_chain: dict[str, int] = field(default_factory=dict)`, `skipped_by_chain: dict[str, int] = field(default_factory=dict)`, `fallbacks_by_chain: dict[str, int] = field(default_factory=dict)`
    - [`HcDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L307) · Loaded MR-V100 native symbols for HC decode (`q4_dhc_sigmoid_mix4`, `q4_dhc_mlp_prep`).
        - Fields `cdll: ctypes.CDLL`, `q4_dhc_sigmoid_mix4: object`, `q4_dhc_mlp_prep: object`
    - [`_HcChainOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L316)
        - Fields `chain_id: int`, `kind: str`, `op_kind: str`, `layer_id: int`, `grids: tuple[tuple[int, int, int], ...]`, `ws_in0_off: int`, `ws_in1_off: int`, `ws_out0_off: int`, `ws_out1_off: int`, `ws_slices: tuple[tuple[int, int, int], ...]`, `rd_slices: tuple[tuple[int, int, int], ...]`, `offset_checks: tuple[tuple[int, int], ...]`
    - [`_HcStepRef`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L332)
        - Fields `chain: _HcChainOp`, `step: int`
    - [`_HcPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L338)
        - Fields `arity: int`, `dyn_pos: dict[int, int]`, `static_bufs: dict[int, _CudaBuffer]`, `step_refs: dict[int, _HcStepRef]`
    - [`_HcLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L812) · Bases `NativeSequencePeer` · Launch peer wrapping a BoundProgram for MR-V100 native HC decode.
        - Fields `sequence_kind = SequenceKind.HC`
        - [`operation(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L818) · C901 1
        - [`native_library(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L822) · C901 1
        - [`launch_sequence(self, *args, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L825) · C901 2
        - [`__init__(self, wrapped: object, adapter: _Mr100HcDecodeAdapter, ref: _HcStepRef) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L833) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L836) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L839) · C901 2
    - [`_Mr100HcDecodeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L844) · Per-runtime MR-V100 native HC decode adapter for proven decode B1 chains.
        - [`__init__(self, *, runtime, torch, device, library: HcDecodeLibrary, stats: NativeHcDecodeStats, plan: _HcPlan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L847) · C901 2
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L881) · C901 3
        - [`_fallback(self, chain: _HcChainOp, reason: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L895) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L902) · C901 2
        - [`_valid_kwargs(self, kwargs: dict[str, object], expected_grid: tuple[int, int, int]) -> tuple[bool, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L909) · C901 4
        - [`_dispatch_native(self, chain: _HcChainOp, ws_ptr: int, rd_ptr: int, sh: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L919) · C901 3
        - [`_interrupt(self, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L951) · C901 1
        - [`_try_skip_step(self, chain: _HcChainOp, step: int, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L956) · C901 10
        - [`try_launch(self, ref: _HcStepRef, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L999) · C901 15
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L1063) · C901 1 · Detach peers from the runtime (if still alive) and release pinned buffers.

    **Functions and methods**

    - [`_st(num: int, call: str, gx: int) -> tuple[str, str, tuple[int, int, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L133) · C901 1
    - [`bind_hc_decode_library(cdll: ctypes.CDLL, label: str | PathLike[str]='<cdll>') -> HcDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L345) · C901 3 · Bind required `q4_dhc_sigmoid_mix4` and `q4_dhc_mlp_prep` symbols on a CDLL.
    - [`load_hc_decode_library(path: str | PathLike[str]) -> HcDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L362) · C901 2 · Load MR-V100 shared library and bind `q4_dhc_sigmoid_mix4` and `q4_dhc_mlp_prep`.
    - [`_ranges_overlap(a0: int, a_bytes: int, b0: int, b_bytes: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L370) · C901 3
    - [`_extract_hc_buffer(obj: object, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L379) · C901 1
    - [`_find_backing_tensor(keepalive: object, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L384) · C901 2
    - [`_requires_grad(raw: object, keepalive: object, torch) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L391) · C901 2
    - [`_shape_matches_nbytes(raw: object, buf: _CudaBuffer) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L398) · C901 2
    - [`_arg_identity_sig(obj: object, *, _depth: int=0) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L406) · C901 6 · Zero-alloc, zero-sync identity signature for mid-chain skipped-step validation.
    - [`_slices_ok(buf: _CudaBuffer, slices: tuple[tuple[int, int, int], ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L436) · C901 1
    - [`_check_chain_buffers(chain: _HcChainOp, ws: _CudaBuffer | None, ws_raw: object, rd: _CudaBuffer | None, rd_raw: object, torch, *, check_ws: bool=True, check_rd: bool=True) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L443) · C901 18 · Validate workspace/rdata bounds, dtypes, shapes, mutation safety, and C++ alias rules.
    - [`_verify_offset_table(off_buf: _CudaBuffer, chains: Sequence[_HcChainOp], torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L506) · C901 11
    - [`_check_hc_metadata(runtime, specs: Sequence[Mapping[str, object]], torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L535) · C901 10
    - [`_validate_linear_bindings(bnds: Sequence[Mapping[str, object]]) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L580) · C901 3
    - [`_validate_step_spec(spec: object, cg: Mapping[str, object], family: str, expected_symbol: str, expected_call: str, expected_grid: tuple[int, int, int], expected_lin_sdyn: set[int], expected_qsa_sdyn: set[int]) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L611) · C901 5
    - [`_build_chain_op(chain_id: int, tmpl: _ChainTemplate, lid: int, coff: int, vals: Sequence[int]) -> tuple[_HcChainOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L644) · C901 6
    - [`_plan_chains(specs: Sequence[Mapping[str, object]], cg: Mapping[str, object], vals: Sequence[int], dyn_pos: Mapping[int, int]) -> tuple[tuple[_HcChainOp, ...] | None, dict[int, _HcStepRef] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L701) · C901 18
    - [`_validate_and_plan(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], torch, dev) -> tuple[_HcPlan | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L766) · C901 13
    - [`prepare_native_hc_decode(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, device, library: HcDecodeLibrary | Callable[[], HcDecodeLibrary], stats: NativeHcDecodeStats, base_adapter: object | None=None, skip_fused_mix: bool=False) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_hc.py#L1078) · C901 5 · Validate MR-V100 R39 decode HC contract and compose with `base_adapter`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/common.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_qsa`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/mr100_qsa.py"

    [`src/flagmega/runtime/backends/triton/mr100_qsa.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1)

    Opt-in MR-V100 native C++ QSA decode binding (`q4_idx` and `q4_pv`).

    **Classes**

    - [`NativeQsaDecodeStats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L186) · Counters collected while MR-V100 native QSA decode dispatch is active.
        - Fields `registered: int = 0`, `launched: int = 0`, `captured: int = 0`, `idx_registered: int = 0`, `pv_registered: int = 0`, `idx_launched: int = 0`, `pv_launched: int = 0`, `idx_captured: int = 0`, `pv_captured: int = 0`, `fallbacks: int = 0`, `prepare_skips: int = 0`, `skip_reason: str | None = None`, `last_fallback_reason: str | None = None`
    - [`QsaDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L205) · Loaded MR-V100 native symbols for QSA decode (`q4_idx` and `q4_pv`).
        - Fields `cdll: ctypes.CDLL`, `q4_idx: object`, `q4_pv: object`
    - [`_OpSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L214)
        - Fields `name: str`, `c_symbol: str`, `entry_symbol: str`, `expected_call: str`, `expected_grid: tuple[int, int, int]`, `ws_slices: tuple[tuple[int, int, int], ...]`
    - [`_CudaBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L246)
        - Fields `ptr: int`, `nbytes: int`, `dtype: str`, `device: object`, `keepalive: object`
    - [`_SiteOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L255)
        - Fields `spec: _OpSpec`, `layer_id: int`, `call_offsets: int`, `ws_off: int`
    - [`_DecodePlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L263)
        - Fields `arity: int`, `dyn_pos: dict[int, int]`, `static_bufs: dict[int, _CudaBuffer]`, `ops: dict[int, _SiteOp]`
    - [`CompositeNativeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L270) · Compose two native adapters by applying `overlay.wrap` after `base.wrap`.
        - [`__init__(self, base: object, overlay: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L273) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L277) · C901 1
        - [`wrap(self, index: int, entry: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L280) · C901 1
    - [`_QsaLaunchPeer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L930) · Bases `NativeSequencePeer` · Launch peer wrapping a BoundProgram for MR-V100 native QSA decode.
        - Fields `sequence_kind = SequenceKind.QSA`
        - [`__init__(self, wrapped: object, adapter: _Mr100QsaDecodeAdapter, op: _SiteOp) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L935) · C901 1
        - [`__getattr__(self, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L940) · C901 1
        - [`launch(self, *args, stream=None, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L943) · C901 2
    - [`_Mr100QsaDecodeAdapter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L948) · Per-runtime MR-V100 native QSA decode adapter for `q4_idx` and `q4_pv`.
        - [`__init__(self, *, runtime, torch, device, library: QsaDecodeLibrary, stats: NativeQsaDecodeStats, plan: _DecodePlan) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L951) · C901 1
        - [`wrap(self, index: int, program: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L973) · C901 3
        - [`_fallback(self, reason: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L986) · C901 1
        - [`_buf(self, ridx: int, args: tuple[object, ...]) -> tuple[_CudaBuffer | None, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L991) · C901 2
        - [`_check_call_shape(self, op: _SiteOp, args: tuple[object, ...], kwargs: dict[str, object]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L998) · C901 5
        - [`_resolve_launch_stream(self, stream) -> tuple[int | None, bool, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1010) · C901 6
        - [`_launch_idx(self, op: _SiteOp, args: tuple[object, ...], ws: _CudaBuffer, sh: int) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1027) · C901 8
        - [`_launch_pv(self, op: _SiteOp, args: tuple[object, ...], ws: _CudaBuffer, sh: int) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1053) · C901 3
        - [`_record_launch(self, op_spec: _OpSpec, capturing: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1068) · C901 4
        - [`try_launch(self, op: _SiteOp, args: tuple[object, ...], stream, kwargs: dict[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1081) · C901 7
        - [`uninstall(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1101) · C901 5 · Detach peers from the runtime (if still alive) and release pinned buffers.

    **Functions and methods**

    - [`compose_native_adapters(base: object | None, overlay: object | None) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L284) · C901 3 · Compose two optional native adapters without modifying either.
    - [`_is_seq(obj: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L293) · C901 1
    - [`_is_grid_match(grid: object, expected: tuple[int, int, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L297) · C901 2
    - [`_norm_dtype(dt: object) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L303) · C901 4
    - [`_read_shape(obj: object) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L312) · C901 4
    - [`_read_ptr(obj: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L322) · C901 4
    - [`_is_contiguous(obj: object) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L337) · C901 3
    - [`_resolve_stream(torch, dev, stream) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L347) · C901 4
    - [`_extract_tensor_buffer(obj: object, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L360) · C901 3
    - [`_resolve_wrapper_ptr(obj: object, inner: _CudaBuffer) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L371) · C901 6
    - [`_extract_wrapper_view(obj: object, inner: _CudaBuffer, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L389) · C901 5
    - [`_extract_duck_buffer(obj: object, torch, dev) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L408) · C901 5
    - [`_extract_cuda_buffer(obj: object, torch, dev, *, _depth: int=0) -> _CudaBuffer | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L428) · C901 6
    - [`_bufs_overlap(a: _CudaBuffer, b: _CudaBuffer) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L443) · C901 1
    - [`_check_offsets(buf: _CudaBuffer, entries: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L447) · C901 1
    - [`_check_seq_lens(buf: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L451) · C901 2
    - [`_check_rank_ws(buf: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L458) · C901 2
    - [`_check_kv(buf: _CudaBuffer, raw: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L465) · C901 4
    - [`_check_ws(buf: _CudaBuffer, ws_off: int, slices: tuple[tuple[int, int, int], ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L481) · C901 2
    - [`_verify_decode_contract(cdll: object, label: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L487) · C901 5
    - [`bind_qsa_decode_library(cdll: ctypes.CDLL, label: str | PathLike[str]='<cdll>') -> QsaDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L511) · C901 3 · Bind required `q4_idx` and `q4_pv` symbols on an already-opened CDLL.
    - [`load_qsa_decode_library(path: str | PathLike[str]) -> QsaDecodeLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L530) · C901 2 · Load MR-V100 shared library and bind `q4_idx` and `q4_pv` symbols.
    - [`_check_runtime_mode_and_device(runtime, torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L538) · C901 6
    - [`_rank_contract_matches(binding: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L554) · C901 2
    - [`_check_layout_and_fingerprint(runtime, specs: Sequence[Mapping[str, object]], cg: Mapping[str, object]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L566) · C901 6
    - [`_check_signature(runtime, cg: Mapping[str, object]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L596) · C901 4
    - [`_symbol_source_valid(srcs: list[object], symbol: str, expected: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L625) · C901 4
    - [`_check_program_sources(cg: Mapping[str, object]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L637) · C901 4
    - [`_extract_offset_values(cg: Mapping[str, object]) -> tuple[Sequence[int] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L647) · C901 3
    - [`_extract_dynamic_map(cg: Mapping[str, object]) -> tuple[int, dict[int, int] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L666) · C901 3
    - [`_valid_site_header(spec: Mapping[str, object], cg: Mapping[str, object], op_spec: _OpSpec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L680) · C901 5
    - [`_valid_site_bindings(bnds: Sequence[Mapping[str, object]]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L701) · C901 3
    - [`_extract_site_immediates(bnds: Sequence[Mapping[str, object]]) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L716) · C901 4
    - [`_validate_site_entry(spec: Mapping[str, object], cg: Mapping[str, object], op_spec: _OpSpec, vals: Sequence[int], expected_sdyn: set[int], seen_layers: set[int]) -> tuple[_SiteOp | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L743) · C901 6
    - [`_plan_site_ops(specs: Sequence[Mapping[str, object]], cg: Mapping[str, object], vals: Sequence[int], expected_sdyn: set[int]) -> tuple[dict[int, _SiteOp] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L771) · C901 6
    - [`_root_buffer_ok(ridx: int, raw: object, buf: _CudaBuffer, ops: Mapping[int, _SiteOp], tlen: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L795) · C901 5
    - [`_validate_single_root(ridx: int, raw: object, buf: _CudaBuffer, ops: Mapping[int, _SiteOp], tlen: int) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L813) · C901 3
    - [`_check_prepare_aliases(arguments: Sequence[object], bufs: Mapping[int, _CudaBuffer], torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L827) · C901 6
    - [`_validate_root_buffers(arguments: Sequence[object], ops: Mapping[int, _SiteOp], tlen: int, torch, dev) -> tuple[dict[int, _CudaBuffer] | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L847) · C901 6
    - [`_check_decode_metadata(runtime, specs: Sequence[Mapping[str, object]], torch, dev) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L872) · C901 4
    - [`_expected_site_dynamic(dyn_pos: Mapping[int, int]) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L893) · C901 1
    - [`_extract_static_buffers(bufs: Mapping[int, _CudaBuffer], dyn_pos: Mapping[int, int]) -> dict[int, _CudaBuffer]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L897) · C901 1
    - [`_validate_and_plan(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], torch, dev) -> tuple[_DecodePlan | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L904) · C901 6
    - [`_record_prepare_skip(stats: NativeQsaDecodeStats, reason: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1119) · C901 1
    - [`prepare_native_qsa_decode(runtime, specs: Sequence[Mapping[str, object]], arguments: Sequence[object], *, device, library: QsaDecodeLibrary | Callable[[], QsaDecodeLibrary], stats: NativeQsaDecodeStats, base_adapter: object | None=None) -> object | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_qsa.py#L1124) · C901 4 · Validate MR-V100 real39 decode QSA contract and compose with `base_adapter`.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.mr100`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.bindings`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/bindings.py#L1)
    - [`flagmega.runtime.backends.triton.mr100_adapters.sequence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/sequence.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/backends/triton/precompiled_cubins.py"

    [`src/flagmega/runtime/backends/triton/precompiled_cubins.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

    Portable precompiled kernel binary (cubin/hsaco) bundle for zero-JIT, Triton-free startup.

    **Classes**

    - [`DirectCubinKernelProxy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L307) · Triton-free kernel handle substituting for an exec'd JITFunction when direct cubins exist.
        - Fields `is_direct_cubin_proxy = True`
        - [`__init__(self, symbol: str, *, bucket_semantic_hash: str, arg_names: Sequence[str]=(), launch_contract_sha256: str='', function_offset_tables_sha256: str='') -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L312) · C901 1
    - [`PrecompiledCubinBundle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L330) · Read-only verified packed cubin/hsaco bundle attached to an artifact directory.
        - [`__init__(self, bundle_dir: Path, entries: Mapping[str, Mapping[str, Any]], *, blob_path: Path | None=None, artifact_semantic_hash: str='', direct_launch: bool=False, buckets: Mapping[str, Mapping[str, Any]] | None=None, direct_index: Mapping[str, Sequence[str]] | None=None, cuda_driver: DirectCudaDriver | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L333) · C901 1
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L358) · C901 2
        - [`load_if_present(cls, artifact: str | Path | None, *, cuda_driver: DirectCudaDriver | None=None) -> PrecompiledCubinBundle | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L365) · C901 8
        - [`try_build_direct_proxies(cls, artifact: str | Path, root_semantic_hash: str, bucket_manifest: Mapping[str, Any]) -> DirectCubinKernelProxy | tuple[DirectCubinKernelProxy, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L406) · C901 14 · Return verified Triton-free kernel proxies if direct cubin launch covers this bucket.
        - [`_read_entry_bytes(self, symbol: str, key: str, entry: Mapping[str, Any]) -> tuple[bytes, bytes]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L483) · C901 5
        - [`load_direct_compiled(self, kernel: Any, arguments: Sequence[object], launch_options: Mapping[str, object], *, bucket_semantic_hash: str='', device: object=None) -> DirectCudaCompiledKernel | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L504) · C901 7 · Load a cubin directly via libcuda.so.1 without importing Triton.
        - [`launch_direct_helper(self, symbol: str, grid: tuple[int, ...], arguments: Sequence[object], launch_options: Mapping[str, object], *, namespace: str=HELPER_BUCKET_NAMESPACE, device: object=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L549) · C901 10 · Launch a precompiled helper kernel directly via libcuda.so.1 without importing Triton.
        - [`load_compiled(self, kernel: Any, arguments: Sequence[object], launch_options: Mapping[str, object], *, device: object=None) -> Any | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L621) · C901 2
    - [`PrecompileCaptureSummary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L640)
        - Fields `bundle_dir: Path`, `captured_count: int`, `total_binary_bytes: int`, `direct_launch: bool = False`
        - [`to_dict(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L646) · C901 1
    - [`PrecompiledCubinRecorder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L655) · Capture compiled Triton kernel binaries and direct CUDA launch ABIs into 2 files.
        - [`__init__(self, artifact: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L658) · C901 3
        - [`record_bucket_metadata(self, manifest: Mapping[str, Any], function_offset_specs: Sequence[Mapping[str, Any]], kernels: Sequence[Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L674) · C901 10
        - [`record(self, kernel: Any, arguments: Sequence[object], launch_options: Mapping[str, object], compiled: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L729) · C901 6
        - [`record_helper(self, namespace: str, symbol: str, kernel: Any, arguments: Sequence[object], launch_options: Mapping[str, object], compiled: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L758) · C901 6
        - [`finalize(self) -> PrecompileCaptureSummary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L793) · C901 3

    **Functions and methods**

    - [`_sha256_bytes(data: bytes) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L48) · C901 1
    - [`canonical_function_offset_sha256(specs: Sequence[Mapping[str, Any]]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L52) · C901 1 · Deterministic SHA-256 over validated function-offset table specs.
    - [`artifact_semantic_hash_of(manifest: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L74) · C901 8 · Return a stable non-empty semantic hash for single-bucket, v3 multi-bucket, and serve manifests.
    - [`_artifact_root(path: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L94) · C901 2
    - [`cubin_bundle_dir(artifact: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L101) · C901 1
    - [`_arg_kind(value: object) -> list[Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L105) · C901 6
    - [`_canonical_launch_options(launch_options: Mapping[str, object]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L119) · C901 3
    - [`compute_direct_key(bucket_semantic_hash: str, symbol: str, arguments: Sequence[object], launch_options: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L127) · C901 1 · Compute a Triton-independent lookup key for a kernel specialization.
    - [`_resolve_device_index(device: object) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L144) · C901 7
    - [`_kernel_symbol(kernel: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L166) · C901 1
    - [`_extract_direct_abi(kernel: Any, signature: Mapping[str, Any], constexprs: Mapping[Any, Any], attrs: Mapping[Any, Any], binary_ext: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L173) · C901 13
    - [`_direct_preconditions_met(entry: Mapping[str, Any], arguments: Sequence[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L232) · C901 13
    - [`_kernel_specialization(kernel: Any, arguments: Sequence[object], launch_options: Mapping[str, object]) -> tuple[str, Any, Any, str, Mapping[str, Any], Mapping[Any, Any], Mapping[Any, Any]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L267) · C901 5 · Build a portable (key, ASTSource, backend, symbol, sig, consts, attrs) tuple.
    - [`active_cubin_bundle() -> PrecompiledCubinBundle | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L843) · C901 1
    - [`active_cubin_recorder() -> PrecompiledCubinRecorder | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L847) · C901 1
    - [`bind_cubin_bundle(bundle: PrecompiledCubinBundle | None) -> Iterator[PrecompiledCubinBundle | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L852) · C901 3 · Bind an already-loaded precompiled cubin bundle to the current thread without reloading.
    - [`launch_helper_kernel(symbol: str, kernel_loader: Callable[[], Any], grid: tuple[int, ...], arguments: Sequence[object], launch_options: Mapping[str, object] | None=None, *, device: object=None, bundle: PrecompiledCubinBundle | None=None, namespace: str=HELPER_BUCKET_NAMESPACE) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L866) · C901 3 · Launch a runtime helper kernel via direct cubin if bundled, else Triton (recording if active).
    - [`use_precompiled_cubins(artifact: str | Path | None, *, bucket_semantic_hash: str='') -> Iterator[PrecompiledCubinBundle | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L893) · C901 3 · Attach an artifact's precompiled cubin bundle (or bucket context) to the current thread.
    - [`capture_precompiled_cubins(artifact: str | Path) -> Iterator[PrecompiledCubinRecorder]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L920) · C901 1 · Capture every Triton kernel compiled while preparing/warming an artifact.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.runtime.hal.nvidia.direct_cubin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L1)

??? note "src/flagmega/runtime/backends/triton/q8_dequant_runtime.py"

    [`src/flagmega/runtime/backends/triton/q8_dequant_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/q8_dequant_runtime.py#L1)

    Triton-free runtime helper for unpacking streamed Q8_0 rows to BF16.

    **Functions and methods**

    - [`_load_unpack_q8_rows()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/q8_dequant_runtime.py#L10) · C901 1
    - [`q8_0_rows_to_bf16(packed, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/q8_dequant_runtime.py#L16) · C901 2 · Decode contiguous uint8 row bytes into an existing BF16 tensor without importing Triton.

    **Internal imports**

    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.q8_dequant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/q8_dequant.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

??? note "src/flagmega/runtime/backends/triton/runtime.py"

    [`src/flagmega/runtime/backends/triton/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)

    Triton JIT preparation, launch and resource admission.

    **Classes**

    - [`TritonCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L63) · Bases `BaseCallGraphRuntime` · Prepare JIT entries and submit their verified serial or DAG schedule.
        - [`__init__(self, artifact, manifest, ir_module, kernel, *, hal=None, package_descriptor=None, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L66) · C901 2
        - [`resource_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L92) · C901 3
        - [`required_prefill_chunk_size(self) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L107) · C901 1
        - [`sequence_programs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L110) · C901 1 · Resolve the compiler's per-invocation ABI in verified launch order.
        - [`_kernel_launch_specs(self) -> tuple[dict[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L120) · C901 8 · Per-kernel (dynamic_argument_indices, grid) for each entry in
        - [`bind_diagnostic_resources(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L180) · C901 3
        - [`bind_frozen_native(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L194) · C901 2
        - [`_triton_hal_method(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L202) · C901 2
        - [`_load_pools(self, device, shared_rdata, workspace, workspace_pools, shared_expert_bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L209) · C901 3
        - [`_create_cold_stager(self, specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L235) · C901 11
        - [`_wrap_optional_native(native_adapter, index: int, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L302) · C901 2
        - [`_native_expert_source(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L307) · C901 2
        - [`_prepare_small_t_cpu_experts(self, specs, arguments, *, enabled)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L313) · C901 13
        - [`_bank_step_context(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L385) · C901 1
        - [`_prepare_backend(self, external_arguments: tuple[object, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L389) · C901 18
        - [`_prepare_staged_variants(self, stager, entry, spec, arguments, bindings, grid, contract, options, program_context, *, static_roots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L568) · C901 6
        - [`_runtime_grid_function(self, kernel, spec, recipe, cores)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L617) · C901 7
        - [`_step_graph_kernel_compatible(self, kernel)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L646) · C901 4
        - [`_launch_prepared(self, external_arguments, *, stream=None, dynamic_descriptors=(), runtime_dims=None, kernel_indices=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L662) · C901 9
        - [`_launch_prepared_gather(self, indices, arguments, grids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L704) · C901 13
        - [`_launch_cold_staged(self, stager, arguments, stream, grids, *, active_tokens=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L758) · C901 16
        - [`_cold_prefill_graphs(self, compute, arguments, grids, stream, active_tokens, schedule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L824) · C901 8
        - [`_release_backend(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L851) · C901 3
        - [`_abort_small_t_cpu(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L864) · C901 2
        - [`_release_resources(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L869) · C901 1
        - [`close(self, *, synchronize=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L874) · C901 1
        - [`__del__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L878) · C901 2
        - [`_can_capture_backend(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L883) · C901 1
        - [`_has_readonly_device_layout(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L886) · C901 1
        - [`_transform_readonly_pool(self, pool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L889) · C901 1
    - [`_DynamicWeightStagedProgram`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L919) · Wrap a cold-staged PreparedKernel whose staging-weight pointer is bound per prefill.
        - Fields `_accepts_stage_weights = True`
        - [`__init__(self, prepared, bindings, dynamic_indices, root_dynamic_indices, *, static_roots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L924) · C901 1
        - [`__getattr__(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L930) · C901 1
        - [`launch(self, *arguments, stage_weights=None, stream=None, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L933) · C901 2

    **Functions and methods**

    - [`_requires_grid_wide_sync(ir_module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L31) · C901 2
    - [`_resource_contract(codegen, target, *, requires_grid_wide_sync=False, device=None, diagnostic_resources=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L38) · C901 1
    - [`_target_shared_memory_capacity_bytes(target: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L47) · C901 1
    - [`_triton_readonly_device_pool(pool, codegen, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L51) · C901 3 · Transform a freshly verified pool once, before preparation or capture.
    - [`_replay_dense_segment(graphs, stream, begin, end, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L893) · C901 6
    - [`create_triton_tir_runtime(artifact, manifest, ir_module, kernel, *, hal=None, package_descriptor=None, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L943) · C901 3

    **Internal imports**

    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)
    - [`flagmega.abi.programs.sequence_launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.runtime.backends.triton.cold_expert_prefill`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cold_expert_prefill.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.backends.triton.frozen_native`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L1)
    - [`flagmega.runtime.backends.triton.mr100`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.backends.triton.small_t_cpu_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.entries.entry_adapters`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)
    - [`flagmega.runtime.profiling.diagnostic_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)
    - [`flagmega.runtime.programs.function_offsets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L1)
    - [`flagmega.runtime.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L1)
    - [`flagmega.runtime.programs.program_arguments`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L1)
    - [`flagmega.runtime.programs.program_dag`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L1)

??? note "src/flagmega/runtime/backends/triton/small_t_cpu_experts.py"

    [`src/flagmega/runtime/backends/triton/small_t_cpu_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L1)

    Bind compact verify groups to an optional CUDA-mapped host expert ring.

    **Classes**

    - [`_MappedArray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L119) · A pinned CPU array and its Triton device pointer to the same bytes.
        - [`__init__(self, shape, dtype, torch_dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L122) · C901 2
        - [`_check(status)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L144) · C901 2
        - [`data_ptr(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L148) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L151) · C901 2
    - [`SmallTCpuExperts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L157) · One serial producer, with resident GPU work overlapping the native ring.
        - [`__init__(self, torch, device, bank, layout, max_tokens, *, source_path=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L160) · C901 5
        - [`step(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L201) · C901 5
        - [`abort(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L219) · C901 2
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L225) · C901 2
        - [`__del__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L231) · C901 2
        - [`prepare(self, groups, specs, arguments, codegen, device, build_contract, *, token_symbol=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L236) · C901 10

    **Functions and methods**

    - [`_compact_cpu_phase_count(specs, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L27) · C901 1
    - [`_matches_compact_stream(spec, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L33) · C901 1
    - [`compact_cpu_groups(specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L40) · C901 5 · Locate complete compact programs, with or without a standalone combine.
    - [`compact_cpu_bindings(specs, runtime_binding, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L63) · C901 15 · Project the typed compact operands into the root ABI, including reused layer functions.

    **Internal imports**

    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.small_t_cpu_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/small_t_cpu_experts.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.programs.program_arguments`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L1)

??? note "src/flagmega/runtime/backends/triton/verify_state_runtime.py"

    [`src/flagmega/runtime/backends/triton/verify_state_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L1)

    Triton-free runtime helpers for SM120 transactional verify state.

    **Classes**

    - [`VerifyTraceArena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L15) · One reusable allocation for the raw conv inputs and rank-one updates.
        - Fields `layout = {name: (shape, getattr(torch, dtype)) for name, (shape, dtype) in VERIFY_TRACE_LAYOUT.items()}`
        - [`__init__(self, device=None, *, storage=None, ple_output=False, tokens=8, ple_ring=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L20) · C901 8

    **Functions and methods**

    - [`_history_layout(history)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L58) · C901 4
    - [`_index_inv_freq(rotary_half, theta, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L68) · C901 2
    - [`_load_commit_kernel()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L78) · C901 1
    - [`_load_flush_pending_gdn_kernel()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L84) · C901 1
    - [`verify_commit_fused_960cta(state, conv, ple, paged_lengths, index_cache, index_lengths, index_table, index_norm, trace, *, n_keep=None, n_keep_ptr=None, rotary_half=32, theta=10000000.0, epsilon=1e-06, pooled_ready=False, lazy_gdn=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L90) · C901 5 · Publish the accepted prefix via direct cubin if bundled, else Triton.
    - [`flush_pending_gdn(state, trace, keep)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L123) · C901 1 · Publish a deferred recurrent prefix via direct cubin if bundled, else Triton.

    **Internal imports**

    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.verify_state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/verify_state.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

??? note "src/flagmega/runtime/core/__init__.py"

    [`src/flagmega/runtime/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/__init__.py#L1)

??? note "src/flagmega/runtime/core/device_backend.py"

    [`src/flagmega/runtime/core/device_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)

    PyTorch accelerator namespaces and stream interoperability.

    **Functions and methods**

    - [`gcu_native_64bit_storage_disabled() -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L17) · C901 3 · Return whether torch_gcu's int64/uint64 storage narrowing is active.
    - [`require_gcu_native_64bit_storage() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L32) · C901 2 · Reject torch_gcu's narrowing mode, which truncates CPU-&gt;GCU int64 copies.
    - [`initialize_gcu_runtime(torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L42) · C901 1 · Import torch_gcu and apply the GCU process defaults.
    - [`_device_kind(device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L61) · C901 2
    - [`prepare_device_io(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L68) · C901 4 · Import the accelerator extension before ``device`` is used for I/O.
    - [`device_namespace(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L85) · C901 1 · Return the accelerator API, or None for a host device.
    - [`stream_pointer(stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L92) · C901 3
    - [`stream_handle(stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L99) · C901 1
    - [`torch_stream(namespace, device, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L103) · C901 6 · Resolve a prepared launch's raw stream handle for PyTorch event timing.
    - [`device_graph_cls(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L126) · C901 1
    - [`device_graph_ctx(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L133) · C901 1
    - [`make_event(torch, device, *, enable_timing=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L137) · C901 1
    - [`make_stream(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L141) · C901 2
    - [`synchronize_device(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L148) · C901 2
    - [`is_capturing(torch, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L154) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/core/lifecycle.py"

    [`src/flagmega/runtime/core/lifecycle.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1)

    Explicit generated-runtime resource lifecycle.

    **Classes**

    - [`RuntimeState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L13) · Bases `str`, `Enum`
        - Fields `CREATED = 'created'`, `LOADED = 'loaded'`, `PREPARED = 'prepared'`, `CLOSED = 'closed'`
    - [`RuntimeModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L20) · Base lifecycle matching runtime initialize/prepare/uninitialize phases.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L23) · C901 1
        - [`runtime_state(self) -> RuntimeState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L28) · C901 1
        - [`device(self) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L32) · C901 1
        - [`_mark_loaded(self, device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L35) · C901 2
        - [`_require_loaded(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L42) · C901 2
        - [`_mark_prepared(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L47) · C901 1
        - [`_require_prepared(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L51) · C901 2
        - [`_launch_external_eager(self, external_arguments: tuple[object, ...], *, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L56) · C901 1
        - [`_synchronize_device(self, torch) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L59) · C901 2
        - [`close(self, *, synchronize: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L63) · C901 5
        - [`_release_resources(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L78) · C901 1
        - [`__enter__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L81) · C901 2
        - [`__exit__(self, exc_type, exc_value, traceback) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L86) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)

??? note "src/flagmega/runtime/core/loader.py"

    [`src/flagmega/runtime/core/loader.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L1)

    Validated artifact-to-runtime-module loader.

    **Functions and methods**

    - [`_locate_def_header(lines: list[str], start_idx: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L34) · C901 9
    - [`_paren_delta(text: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L66) · C901 1
    - [`_fast_function_block(lines: list[str], start_idx: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L73) · C901 12
    - [`_fast_getsourcelines(obj)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L110) · C901 4
    - [`_fast_program_source_lines()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L122) · C901 4
    - [`_bytecode_cache_path(filename: str, raw: bytes) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L140) · C901 1
    - [`_compile_cached_source(source: Path, raw: bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L151) · C901 3
    - [`load(path: str | Path, *, device: str | None=None, shared_rdata=None, diagnostic_resources=None, frozen_native=None, expert_bank_pins=None, trust_verified: bool=False, worker_count=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L169) · C901 1
    - [`_load_cpp_bundle(artifact, manifest, module, package, packages, resolve_hal, *, device, trust_verified)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L178) · C901 3
    - [`load_with_registry(path, packages, resolve_hal, *, device=None, shared_rdata=None, diagnostic_resources=None, frozen_native=None, expert_bank_pins=None, trust_verified: bool=False, worker_count=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L208) · C901 18
    - [`_create_runtime(artifact, manifest, module, package, packages, resolve_hal, *, multi_bucket=False, diagnostic_resources=None, frozen_native=None, trust_verified=False, root_semantic_hash=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L296) · C901 15
    - [`_bind_context(runtime, hook, *args)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L356) · C901 2
    - [`_import_source(source, module_name, *, registered_lines=None, use_bytecode_cache=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L363) · C901 4
    - [`_load_program_sources(artifact, codegen, records, module_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L383) · C901 6
    - [`_resolve_kernel(generated, codegen: Mapping[str, object], source: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L406) · C901 5 · Resolve a manifest's entry kernel(s) from the generated module.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.contracts.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.frozen_native`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/frozen_native.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L1)
    - [`flagmega.runtime.profiling.diagnostic_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L1)
    - [`flagmega.runtime.programs.cpp_bundle_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L1)
    - [`flagmega.runtime.programs.multi_bucket_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1)

??? note "src/flagmega/runtime/core/module.py"

    [`src/flagmega/runtime/core/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/module.py#L1)

    Compatibility exports for generated Triton runtimes.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.entries.entry_adapters`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)
    - [`flagmega.runtime.states.composite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1)
    - [`flagmega.runtime.states.entry_configs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1)
    - [`flagmega.runtime.states.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1)

??? note "src/flagmega/runtime/core/prepared.py"

    [`src/flagmega/runtime/core/prepared.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)

    Prepared direct C-launcher wrapper for FlagTree Triton kernels.

    **Classes**

    - [`PreparedKernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L26) · A compiled specialization with immutable static argument bindings.
        - [`__init__(self, compiled_kernel, arguments: Sequence[object], dynamic_argument_indices: Sequence[int], *, grid: Sequence[int], contract: ResourceContract, allocation_device=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L35) · C901 5
        - [`with_static_arguments(self, replacements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L76) · C901 3 · Bind a second invocation without changing this specialization's launcher or scratch.
        - [`dynamic_argument_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L89) · C901 1
        - [`static_argument_indices(self) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L93) · C901 1
        - [`resource_report(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L98) · C901 2
        - [`launch(self, *dynamic_arguments: object, stream=None, grid=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L131) · C901 7
        - [`_launch(self, arguments: Sequence[object], *, stream=None, grid=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L160) · C901 14
    - [`_PreparedGlobalScratch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L260)
        - [`__init__(self, storage, buffer, nbytes: int, alignment: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L261) · C901 1
        - [`__call__(self, size: int, alignment: int, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L267) · C901 3
    - [`_ScratchBufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L278) · Pointer-only view over the prepared scratch allocation.
        - Fields `pre_zeroed = True`
        - [`__init__(self, buffer, nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L296) · C901 1
        - [`data_ptr(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L300) · C901 1
        - [`nbytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L303) · C901 1

    **Functions and methods**

    - [`_compiled_pointer_alignments(compiled, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L229) · C901 8 · Retain actual JIT pointer facts, without inferring them from dtype lanes.
    - [`_prepare_global_scratch(compiled, arguments: Sequence[object], grid: Sequence[int], *, allocation_device=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L307) · C901 6
    - [`prepare_jit_kernel(kernel, arguments: Sequence[object], dynamic_argument_indices: Sequence[int], *, grid: Sequence[int], contract: ResourceContract, allocation_device=None, **launch_options: object) -> PreparedKernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L358) · C901 9 · Compile one JIT specialization, validate resources, and bind statics.
    - [`prepare_compiled_kernel(compiled, arguments: Sequence[object], dynamic_argument_indices: Sequence[int], *, grid: Sequence[int], contract: ResourceContract, allocation_device=None) -> PreparedKernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L423) · C901 2 · Validate an explicitly selected compiled kernel through ordinary preparation.
    - [`_instance_launcher(compiled, admission)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L441) · C901 2 · The instance-private launcher of an admitted RDNA kernel, else None.
    - [`_rdna_launch_admission(compiled, grid, allocation_device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L459) · C901 3 · Choose HIP cooperative admission or a proven-resident ordinary launch on RDNA.
    - [`_required_ub_bytes(compiled) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L476) · C901 1
    - [`_validate_resources(compiled, contract: ResourceContract, grid: Sequence[int]=(1,)) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L480) · C901 17
    - [`_spill_resource_report(compiled, contract: ResourceContract) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L568) · C901 4
    - [`_normalize_grid(grid: Sequence[int]) -> tuple[int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L603) · C901 2
    - [`_validate_tle_launch_contract(metadata, grid: tuple[int, int, int], *, direct_only: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L610) · C901 8 · Validate flags32 cooperative launch contract without importing Triton when unnecessary.
    - [`_stream_identity(stream: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L642) · C901 2

    **Internal imports**

    - [`flagmega.abi.memory.resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.hal.amd.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1)

??? note "src/flagmega/runtime/core/registry.py"

    [`src/flagmega/runtime/core/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L1)

    Explicit generated-package adapter registry.

    **Classes**

    - [`RuntimePackageSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L18)
        - Fields `kind: str`, `target: str`, `factory: RuntimeFactory`, `configure_host: bool = False`, `python_source: bool = True`, `supports_specializations: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L26) · C901 4
    - [`RuntimePackageRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L35) · Maps a versioned codegen package and target to one runtime adapter.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L38) · C901 1
        - [`register(self, kind: str, target: str, factory: RuntimeFactory, *, configure_host: bool=False, python_source: bool=True, supports_specializations: bool=False) -> RuntimePackageSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L41) · C901 2
        - [`resolve(self, kind: str, target: str) -> RuntimePackageSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L54) · C901 4
        - [`create(self, kind: str, target: str, artifact: Path, manifest: dict[str, object], ir_module: object, kernel: object) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L71) · C901 1
        - [`specs(self) -> tuple[RuntimePackageSpec, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L83) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/core/scalar.py"

    [`src/flagmega/runtime/core/scalar.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/scalar.py#L1)

    Host values passed by value through a typed TIR scalar ABI.

    **Functions and methods**

    - [`validate_scalar_argument(name: str, value, dtype: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/scalar.py#L8) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/device/__init__.py"

    [`src/flagmega/runtime/device/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/__init__.py#L1)

    Device sessions that PyTorch has no device type for.

??? note "src/flagmega/runtime/device/hexagon.py"

    [`src/flagmega/runtime/device/hexagon.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L1)

    Hexagon (cDSP over FastRPC) sessions and buffers.

    **Classes**

    - [`HexagonBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L33)
        - Fields `fd: int`, `address: int`, `nbytes: int`
        - [`tensor(self, dtype=None, shape=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L38) · C901 2 · A CPU tensor over this buffer's memory (no copy).
    - [`HexagonSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L97) · One cDSP session executing one generated FlagMega library.
        - Fields `_open: dict[int, HexagonSession] = {}`, `_active: HexagonSession | None = None`
        - [`__init__(self, library: str, *, session: int=0, host_library: str | None=None, stack_bytes: int=DEFAULT_STACK_BYTES)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L107) · C901 4
        - [`allocate(self, nbytes: int) -> HexagonBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L130) · C901 2
        - [`import_buffer(self, buffer: HexagonBuffer) -> HexagonBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L139) · C901 2 · Map another session's buffer into this one (one memory, both sessions).
        - [`free(self, buffer: HexagonBuffer) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L148) · C901 2
        - [`set_host_access(self, buffer: HexagonBuffer, host: bool | int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L152) · C901 2 · Host buffers are CPU-coherent between launches; device-only ones are
        - [`set_delayed(self, buffer: HexagonBuffer, delayed: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L161) · C901 3 · Switch a device-only dmabuf between FASTRPC_MAP_FD (pinned, 0 us/tok Decode)
        - [`sync_range(self, buffer: HexagonBuffer, offset: int, nbytes: int, to_host: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L172) · C901 3 · Sync only &#91;offset, offset + nbytes) between host and device when supported by the host library.
        - [`buffer_of(self, address: int) -> tuple[HexagonBuffer, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L182) · C901 3 · The session buffer containing a host address, and the offset in it.
        - [`launch(self, arguments: Sequence[tuple[HexagonBuffer | None, int]], program: int=0) -> tuple[int, int, float]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L189) · C901 2 · Run the entry (``program`` of a multi-program library) once; returns
        - [`launch_chain_reply(self, segments, reply_bytes: int) -> tuple[int, int, float, bytes]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L202) · C901 2 · launch_chain returning the whole reply (reply_bytes long, e.g. 16 + a kernel profile table).
        - [`launch_chain(self, segments) -> tuple[int, int, float]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L219) · C901 5 · Run several programs of a multi-program library in one call: ``segments``
        - [`register_w8a8_arena(self, total_bytes: int, max_slab_bytes: int=1536 << 20, bind_program: int | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L253) · C901 8 · Allocate and register up to ``total_bytes`` of device-only dmabuf slabs as the
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L289) · C901 4

    **Functions and methods**

    - [`_numel(shape) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L48) · C901 2
    - [`_host_library(path: str | None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L58) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/entries/__init__.py"

    [`src/flagmega/runtime/entries/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/__init__.py#L1)

??? note "src/flagmega/runtime/entries/composite_entry.py"

    [`src/flagmega/runtime/entries/composite_entry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L1)

    Composite decode invocation and state validation.

    **Classes**

    - [`CompositeModelEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L38) · Runtime adapter for a model with several tensor states and one page cache.
        - Fields `result_kind = 'composite_logits_token_state'`
        - [`__init__(self, artifact, manifest, ir_module, kernel, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L50) · C901 15
        - [`_bind_tensor_states(self, ir_module, abi, by_name, output_by_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L124) · C901 12
        - [`load(self, device: str='cuda:0', *, shared_rdata=None) -> CompositeModelEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L172) · C901 4
        - [`create_state(self) -> CompositeModelState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L189) · C901 1
        - [`run_cli_steps(self, step_inputs: Sequence[Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L199) · C901 2
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L216) · C901 1
        - [`prepare(self, input_ids, state: CompositeModelState, *, logits=None, next_token=None, prefill=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L224) · C901 3
        - [`run_into(self, logits, next_token, input_ids, state: CompositeModelState, *, stream=None, prefill=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L239) · C901 1
        - [`_run_into(self, logits, next_token, input_ids, state, *, stream, prefill, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L242) · C901 1
        - [`run(self, input_ids, state: CompositeModelState, *, stream=None, prefill=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L262) · C901 1
        - [`_entry_buffer_values(self, input_ids, state, logits, next_token, *, prefill=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L267) · C901 3
        - [`_bind_entry_inputs(self, plan, values, state, input_ids, prefill)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L278) · C901 15
        - [`_bind_entry_outputs(self, plan, values, state, logits, next_token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L316) · C901 13
        - [`_validate_state(self, input_ids, state, *, dynamic_values=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L351) · C901 9

    **Functions and methods**

    - [`_is_composite_model_entry(ir_module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L380) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/kda.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.runtime.entries.paged_entries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.memory.state_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/state_storage.py#L1)
    - [`flagmega.runtime.states.composite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1)
    - [`flagmega.runtime.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/dsa_indexer.py#L1)
    - [`flagmega.runtime.states.entry_configs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1)
    - [`flagmega.runtime.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1)
    - [`flagmega.runtime.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)

??? note "src/flagmega/runtime/entries/entry_adapters.py"

    [`src/flagmega/runtime/entries/entry_adapters.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L1)

    Select an entry interface by the structural TIR ABI.

    **Classes**

    - [`GeneratedTirSingleTensorModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L18) · Bases `SingleTensorEntry`, `TritonCallGraphRuntime`
    - [`GeneratedTirGatedDeltaNetModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L22) · Bases `GatedDeltaNetEntry`, `TritonCallGraphRuntime`
    - [`GeneratedTirPagedAttentionLayerModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L26) · Bases `PagedAttentionLayerEntry`, `TritonCallGraphRuntime`
    - [`GeneratedTirPagedAttentionModelModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L30) · Bases `PagedAttentionModelEntry`, `TritonCallGraphRuntime`
    - [`GeneratedTirPagedAttentionPrefillModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L34) · Bases `PagedAttentionPrefillEntry`, `TritonCallGraphRuntime`
    - [`GeneratedTirCompositeModelModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L38) · Bases `CompositeModelEntry`, `TritonCallGraphRuntime`
    - [`GeneratedHostStagedDecodeModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L42) · Bases `HostStagedDecodeEntry`, `TritonCallGraphRuntime`

    **Functions and methods**

    - [`tir_runtime_type(ir_module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L46) · C901 3

    **Internal imports**

    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.entries.composite_entry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L1)
    - [`flagmega.runtime.entries.entry_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1)
    - [`flagmega.runtime.entries.paged_entries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L1)
    - [`flagmega.runtime.entries.tensor_entries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L1)
    - [`flagmega.runtime.memory.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1)

??? note "src/flagmega/runtime/entries/entry_selection.py"

    [`src/flagmega/runtime/entries/entry_selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1)

    Select a backend-independent entry interface by its structural TIR ABI.

    **Functions and methods**

    - [`_is_host_staged_decode_entry(ir_module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L22) · C901 10
    - [`_paged_attention_interface(tensor_outputs, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L85) · C901 4
    - [`entry_interface(ir_module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L103) · C901 17 · Return the backend-independent invocation interface for an entry.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.entries.composite_entry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/composite_entry.py#L1)
    - [`flagmega.runtime.entries.paged_entries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.entries.tensor_entries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L1)
    - [`flagmega.runtime.memory.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1)

??? note "src/flagmega/runtime/entries/paged_entries.py"

    [`src/flagmega/runtime/entries/paged_entries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L1)

    Paged-attention layer and model invocation signatures.

    **Classes**

    - [`_RaggedDecodeState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L32) · Bases `PagedAttentionState`
        - Fields `positions: Any`, `logits_indices: Any`
        - [`advance(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L36) · C901 1
    - [`PagedAttentionEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L45)
        - [`__init__(self, artifact, manifest, ir_module, kernel, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L46) · C901 1
        - [`state_config(self) -> PagedAttentionStateConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L51) · C901 1
        - [`create_state(self) -> PagedAttentionState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L54) · C901 2
        - [`_validate_inputs(self, input_ids, state: PagedAttentionState, *, dynamic_values: bool=True, additional_tokens: int=0, expected_tokens: int=1) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L70) · C901 8
        - [`_advance_ragged(state, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L109) · C901 2
        - [`_entry_buffer_values(self, input_ids, state: PagedAttentionState, outputs_by_value: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L114) · C901 8
    - [`PagedAttentionLayerEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L170) · Bases `PagedAttentionEntry` · Friendly adapter for an entry returning one tensor and updated state.
        - Fields `result_kind = 'tensor_state'`
        - [`run_cli_steps(self, step_inputs: Sequence[Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L175) · C901 3
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L186) · C901 1
        - [`prepare(self, input_ids, state: PagedAttentionState, *, output=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L192) · C901 2
        - [`run_into(self, output, input_ids, state: PagedAttentionState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L207) · C901 1
        - [`_run_into(self, output, input_ids, state, *, stream, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L210) · C901 1
        - [`run(self, input_ids, state: PagedAttentionState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L230) · C901 1
    - [`PagedAttentionModelEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L238) · Bases `PagedAttentionEntry` · Friendly adapter for logits/token outputs and an updated cache state.
        - Fields `result_kind = 'logits_token_state'`
        - [`_hidden_output(self, outputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L243) · C901 2 · Return (name, type) for the optional bfloat16 hidden output, or None.
        - [`run_cli_steps(self, step_inputs: Sequence[Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L250) · C901 4
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L270) · C901 2
        - [`prepare(self, input_ids, state: PagedAttentionState, *, logits=None, next_token=None, hidden=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L285) · C901 5
        - [`run_into(self, logits, next_token, input_ids, state: PagedAttentionState, *, hidden=None, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L321) · C901 1
        - [`_run_into(self, logits, next_token, input_ids, state, *, hidden, stream, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L333) · C901 3
        - [`run(self, input_ids, state: PagedAttentionState, *, hidden=None, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L364) · C901 1
    - [`PagedAttentionPrefillEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L375) · Bases `PagedAttentionEntry` · Friendly adapter for a fixed-size token chunk returning last-token logits.
        - Fields `result_kind = 'logits_state'`
        - [`num_tokens(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L385) · C901 1
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L392) · C901 1
        - [`_check(self, input_ids, state, logits, *, dynamic_values: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L397) · C901 1
        - [`prepare(self, input_ids, state: PagedAttentionState, *, logits=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L404) · C901 2
        - [`run_into(self, logits, input_ids, state: PagedAttentionState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L416) · C901 1
        - [`run(self, input_ids, state: PagedAttentionState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L424) · C901 1

    **Functions and methods**

    - [`_serialize_paged_cli_state(state: PagedAttentionState) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/paged_entries.py#L160) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.states.entry_configs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1)
    - [`flagmega.runtime.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)

??? note "src/flagmega/runtime/entries/shape_unification.py"

    [`src/flagmega/runtime/entries/shape_unification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L1)

    Bind free shape symbols before evaluating derived external extents.

    **Functions and methods**

    - [`resolve_runtime_dims(shapes, tensors, bounds)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L12) · C901 13 · Validate observed tensor metadata and unify every direct DimVar axis.
    - [`evaluate_external_shape(edge, shape, bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L53) · C901 3
    - [`external_strides(strides, lanes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L64) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/entries/tensor_abi.py"

    [`src/flagmega/runtime/entries/tensor_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

    Tensor allocation, validation, and device lookup for generated packages.

    **Functions and methods**

    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L17) · C901 2
    - [`_runtime_chip_index(chip_count: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L25) · C901 4 · Resolve the row-major chip index used by chip-local rdata segments.
    - [`_fixed_shape(value_type: TensorType, name: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L42) · C901 2
    - [`_bind_ref_buffers(ref_type: RefType, buffers: tuple[str, ...], values_by_field: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L48) · C901 3
    - [`_named_tensor_outputs(ir_module) -> dict[str, TensorType]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L69) · C901 4
    - [`_single_tensor_output(ir_module) -> tuple[str, TensorType]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L85) · C901 2
    - [`_output_by_dtype(outputs: Mapping[str, TensorType], dtype: DType) -> tuple[str, TensorType]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L94) · C901 2
    - [`_allocate_tensor(torch, value_type: TensorType, device: str, *, zero: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L110) · C901 1
    - [`_validate_ir_tensor(name: str, value, value_type: TensorType, device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L119) · C901 3
    - [`_runtime_tensor_shape(value_type: TensorType, name: str) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L142) · C901 2
    - [`_torch_dtype(torch, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L149) · C901 2
    - [`_resolve_runtime_device(torch, device: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L165) · C901 2
    - [`_device_core_count(torch, device: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L171) · C901 4
    - [`_validate_artifact_device(torch, device: str, target: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L189) · C901 1
    - [`_typed_byte_view(storage, offset: int, nbytes: int, dtype: object, shape: tuple[int, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L194) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)

??? note "src/flagmega/runtime/entries/tensor_descriptor.py"

    [`src/flagmega/runtime/entries/tensor_descriptor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L1)

    Validated, reusable host tensor descriptors for TMA kernels.

    **Classes**

    - [`TensorDescriptorCache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L13) · Materialize single descriptors and device tensor-map tables.
        - Fields `descriptor_alignment_bytes = 16`, `tensor_map_alignment_bytes = 128`, `maximum_block_elements = 1048576`, `_single_fields = frozenset({'kind', 'name', 'source', 'offset_bytes', 'dtype', 'shape', 'strides', 'block_shape', 'source_shape_axes', 'padding'})`, `_table_fields = frozenset({'kind', 'name', 'source', 'dtype', 'block_shape', 'padding', 'swizzle_mode', 'entry_size_bytes', 'entries'})`, `_table_entry_fields = frozenset({'offset_bytes', 'shape', 'strides', 'source_shape_axes'})`, `_table_entry_view_fields = _table_entry_fields | {'source', 'block_shape', 'swizzle_mode'}`, `_host_dtype = {'uint8': 0, 'uint16': 1, 'uint32': 2, 'int32': 3, 'uint64': 4, 'int64': 5, 'float16': 6, 'float32': 7, 'float64': 8, 'bfloat16': 9, 'float8_e4m3fn': 0, 'float8e4m3fn': 0, 'float8_e5m2': 0, 'float8e5m2': 0}`
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L54) · C901 1
        - [`clear(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L57) · C901 1
        - [`validate_specs(cls, specs: Sequence[Mapping[str, Any]], *, source_names: Sequence[str] | None=None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L61) · C901 14 · Validate the serialized descriptor ABI without materializing CUDA state.
        - [`materialize_many(self, kernel_name: str, specs: Sequence[Mapping[str, Any]], sources: Mapping[str, Any]) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L128) · C901 6
        - [`_materialize_device(self, slot, storage, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L160) · C901 1
        - [`_materialize_single(self, slot, storage, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L173) · C901 2
        - [`_materialize_table(self, slot, storage, spec, sources=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L210) · C901 14
        - [`_prepare_base(self, slot, storage, *, offset_bytes, dtype, shape, strides, block_shape, padding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L332) · C901 13
        - [`_resolve_shape(slot, storage, static_shape, source_shape_axes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L408) · C901 7

    **Functions and methods**

    - [`_require_exact_fields(value, expected, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L438) · C901 2
    - [`_validate_device_encoding(spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L447) · C901 5
    - [`_torch_dtype(dtype: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L471) · C901 3
    - [`_dtype_item_size(dtype: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L503) · C901 1
    - [`_view_typed_buffer(storage, offset_bytes: int, size_bytes: int, dtype: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L509) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.hal.nvidia.tensor_map`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L1)

??? note "src/flagmega/runtime/entries/tensor_entries.py"

    [`src/flagmega/runtime/entries/tensor_entries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L1)

    Friendly tensor and recurrent invocation signatures.

    **Classes**

    - [`SingleTensorEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L23) · Convenience adapter for any tensor-only entry with one tensor result.
        - Fields `result_kind = 'tensor'`
        - [`__init__(self, artifact, manifest, ir_module, kernel, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L34) · C901 2
        - [`prepare_arguments(self) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L49) · C901 1 · One slot per entry tensor parameter; the adapter owns the output.
        - [`create_outputs(self, *inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L60) · C901 2
        - [`prepare(self, *inputs, output=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L73) · C901 3
        - [`run_into(self, output, *inputs, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L82) · C901 1
        - [`_run_into(self, output, inputs, *, stream, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L85) · C901 2
        - [`run(self, *inputs, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L94) · C901 1
        - [`_validate_inputs(self, inputs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L99) · C901 4
        - [`_entry_buffer_values(self, inputs, output) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L115) · C901 4
    - [`GatedDeltaNetEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L135) · State-friendly runtime adapter; generated code remains model-neutral.
        - Fields `result_kind = 'tensor_state'`
        - [`__init__(self, artifact, manifest, ir_module, kernel, **kwargs) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L138) · C901 1
        - [`run_cli_steps(self, step_inputs: Sequence[Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L144) · C901 2
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L157) · C901 1
        - [`create_state(self) -> GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L163) · C901 2
        - [`prepare(self, input_ids, state: GatedDeltaNetState, *, output=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L175) · C901 2
        - [`run_into(self, output, input_ids, state: GatedDeltaNetState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L189) · C901 1
        - [`_run_into(self, output, input_ids, state, *, stream, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L192) · C901 1
        - [`run(self, input_ids, state: GatedDeltaNetState, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L202) · C901 1
        - [`_entry_buffer_values(self, input_ids, state, *, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L209) · C901 5
        - [`_validate_state(self, input_ids, state) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_entries.py#L248) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.states.entry_configs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1)
    - [`flagmega.runtime.states.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1)

??? note "src/flagmega/runtime/hal/__init__.py"

    [`src/flagmega/runtime/hal/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)

    Device HALs for shipped runtime targets.

    **Functions and methods**

    - [`builtin_device_hals() -> tuple[DeviceHal, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L16) · C901 1
    - [`builtin_device_hal(target: str) -> DeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L26) · C901 1

    **Internal imports**

    - [`flagmega.runtime.hal.amd.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1)
    - [`flagmega.runtime.hal.ascend.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)
    - [`flagmega.runtime.hal.cpu.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L1)
    - [`flagmega.runtime.hal.enflame.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L1)
    - [`flagmega.runtime.hal.iluvatar.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L1)
    - [`flagmega.runtime.hal.nvidia.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L1)
    - [`flagmega.runtime.hal.spacemit.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L1)

??? note "src/flagmega/runtime/hal/amd/__init__.py"

    [`src/flagmega/runtime/hal/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/__init__.py#L1)

    Device HAL for amd.

    **Internal imports**

    - [`flagmega.runtime.hal.amd.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1)

??? note "src/flagmega/runtime/hal/amd/hal.py"

    [`src/flagmega/runtime/hal/amd/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1)

    Grid-barrier launch admission for AMD RDNA megakernels.

    **Classes**

    - [`RdnaLaunchAdmission`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L50)
        - Fields `blocks: int`, `wgps: int`, `hip_blocks_per_wgp: int`, `resident_blocks_per_wgp: int`, `ordinary_launch: bool`
        - [`report(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L58) · C901 1
    - [`AmdDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L129) · Bases `BaseDeviceHal`
        - Fields `platform = 'amd'`, `shared_memory_limits = {'amd-gfx1100': 65536, 'amd-gfx1151': 65536, 'amd-gfx1201': 65536}`
        - [`supports_target(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L133) · C901 1
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L136) · C901 3
        - [`build_resource_contract(self, codegen, target, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L151) · C901 1
        - [`compilation_knobs(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L157) · C901 2 · Process-wide compiler knobs to hold while compiling a megakernel.

    **Functions and methods**

    - [`exclusive_device_declared() -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L43) · C901 1
    - [`_hip_occupancy(function: int, threads: int, shared_bytes: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L69) · C901 2
    - [`rdna_resident_launch(compiled, grid, device, *, occupancy=_hip_occupancy, exclusive_device=None) -> RdnaLaunchAdmission | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L81) · C901 7 · Admission for a cooperative-grid kernel on an RDNA device, or None elsewhere.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/hal/amd/launch.py"

    [`src/flagmega/runtime/hal/amd/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/launch.py#L1)

    Compatibility exports for the HIP launch admission API.

    **Internal imports**

    - [`flagmega.runtime.hal.amd.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/amd/hal.py#L1)

??? note "src/flagmega/runtime/hal/ascend/__init__.py"

    [`src/flagmega/runtime/hal/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/__init__.py#L1)

    Device HAL for ascend.

    **Internal imports**

    - [`flagmega.runtime.hal.ascend.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L1)

??? note "src/flagmega/runtime/hal/ascend/hal.py"

    [`src/flagmega/runtime/hal/ascend/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L1)

    Ascend device validation and NPU compilation options.

    **Classes**

    - [`AscendDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L12) · Bases `BaseDeviceHal`
        - Fields `platform = 'ascend'`, `shared_memory_limits = {'ascend-910': 192 * 1024}`
        - [`supports_target(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L16) · C901 1
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L19) · C901 5
        - [`query_device_properties(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L34) · C901 1
        - [`build_resource_contract(self, codegen, target, *, requires_grid_wide_sync=False, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L43) · C901 2
        - [`compilation_options(self, contract, target, *, num_stages=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L49) · C901 1
        - [`triton_program_grid(self, grid, partition, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L54) · C901 2
        - [`triton_program_options(self, module, target, device, spec, grid, contract, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L62) · C901 6

    **Functions and methods**

    - [`verify_ascend_compile_options(declared, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/ascend/hal.py#L87) · C901 3

    **Internal imports**

    - [`flagmega.abi.platforms.ascend.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/hal/base.py"

    [`src/flagmega/runtime/hal/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

    Runtime device properties and the hardware abstraction contract.

    **Classes**

    - [`DeviceProperties`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L15)
        - Fields `platform: str`, `device_index: int`, `sm_count: int`, `warp_size: int`, `compute_capability: tuple[int, int] | None`, `max_shared_memory_bytes: int`, `max_threads_per_sm: int`, `max_blocks_per_sm: int`, `joint_warpgroup_warps: int = 4`
    - [`DeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L29) · Bases `Protocol`
        - Fields `platform: str`
        - [`supports_target(self, target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L32) · C901 1
        - [`prepare_process_environment(self, target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L33) · C901 1
        - [`query_device_properties(self, device: Any, target: str) -> DeviceProperties`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L34) · C901 1
        - [`validate_device(self, torch: Any, device: Any, target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L35) · C901 1
        - [`validate_artifact_storage(self, manifest: Mapping[str, object], target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L36) · C901 1
        - [`build_resource_contract(self, codegen: Mapping[str, object], target: str, *, capability_snapshot: Mapping[str, object] | None=None, requires_grid_wide_sync: bool=False, device: Any=None, diagnostic_resources: Any=None) -> ResourceContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L37) · C901 1
        - [`compilation_options(self, contract: ResourceContract, target: str, *, floating_point_contract: str | None=None, num_stages: int | None=None, launch_pdl: bool | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L43) · C901 1
        - [`supports_triton_step_graph(self, device: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L48) · C901 1
        - [`minimum_workspace_bytes(self, codegen: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L49) · C901 1
        - [`triton_program_context(self, module: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L50) · C901 1
        - [`triton_program_grid(self, grid: tuple, partition: Mapping, device: Any) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L51) · C901 1
        - [`triton_program_options(self, module: Any, target: str, device: Any, spec: Mapping, grid: tuple, contract: ResourceContract, context: Any) -> tuple[ResourceContract, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L52) · C901 1
        - [`verify_triton_program_resources(self, spec: Mapping, instance: Any, context: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L54) · C901 1
        - [`compilation_knobs(self, target: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L55) · C901 1
        - [`verify_joint_dag_device(self, device: Any, target: str) -> DeviceProperties`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L56) · C901 1
        - [`configure_joint_shared_carveout(self, prepared: Any, required_bytes: int, physical_capacity: int) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L57) · C901 1
    - [`BaseDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L62)
        - Fields `platform = ''`, `shared_memory_limits: Mapping[str, int] = {}`, `warp_size = 32`
        - [`supports_target(self, target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L67) · C901 1
        - [`prepare_process_environment(self, target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L70) · C901 1
        - [`shared_memory_capacity(self, target, snapshot=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L73) · C901 2
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L79) · C901 3
        - [`validate_artifact_storage(self, manifest, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L86) · C901 1 · Validate artifact dtype storage requirements against the platform.
        - [`query_device_properties(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L90) · C901 1
        - [`build_resource_contract(self, codegen, target, *, capability_snapshot=None, requires_grid_wide_sync=False, device=None, diagnostic_resources=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L104) · C901 2
        - [`compilation_options(self, contract, target, *, floating_point_contract=None, num_stages=None, launch_pdl=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L114) · C901 5
        - [`supports_triton_step_graph(self, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L127) · C901 1
        - [`minimum_workspace_bytes(self, codegen: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L130) · C901 1 · Return the device-specific minimum for private trace workspace.
        - [`triton_program_context(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L134) · C901 1
        - [`triton_program_grid(self, grid, partition, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L137) · C901 1
        - [`triton_program_options(self, module, target, device, spec, grid, contract, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L140) · C901 4
        - [`verify_triton_program_resources(self, spec, instance, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L156) · C901 1
        - [`compilation_knobs(self, target: str) -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L160) · C901 1
        - [`verify_joint_dag_device(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L163) · C901 1
        - [`configure_joint_shared_carveout(self, prepared, required_bytes, physical_capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L166) · C901 1 · Request a device cache preference covering the joint DAG frontier.

    **Internal imports**

    - [`flagmega.abi.memory.resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/resources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/hal/cpu/__init__.py"

    [`src/flagmega/runtime/hal/cpu/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/__init__.py#L1)

    Device HAL for the cpu-aarch64 host target.

    **Internal imports**

    - [`flagmega.runtime.hal.cpu.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L1)

??? note "src/flagmega/runtime/hal/cpu/hal.py"

    [`src/flagmega/runtime/hal/cpu/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L1)

    CPU host device validation for the cpu-aarch64 native package.

    **Classes**

    - [`CpuDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L17) · Bases `BaseDeviceHal`
        - Fields `platform = 'cpu'`
        - [`supports_target(self, target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L20) · C901 1
        - [`prepare_process_environment(self, target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L23) · C901 1
        - [`validate_device(self, torch, device, target) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L26) · C901 3
        - [`minimum_workspace_bytes(self, codegen) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/cpu/hal.py#L36) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/hal/enflame/__init__.py"

    [`src/flagmega/runtime/hal/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/__init__.py#L1)

??? note "src/flagmega/runtime/hal/enflame/hal.py"

    [`src/flagmega/runtime/hal/enflame/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L1)

    Enflame GCU400 device validation and cooperative launch contract.

    **Classes**

    - [`EnflameDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L34) · Bases `BaseDeviceHal`
        - Fields `platform = 'enflame'`, `shared_memory_limits = {'enflame-gcu400': _SHARED_BYTES_PER_SIP}`, `warp_size = 1`
        - [`supports_target(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L39) · C901 1
        - [`prepare_process_environment(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L42) · C901 2
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L59) · C901 6
        - [`validate_artifact_storage(self, manifest, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L78) · C901 2 · Reject torch_gcu's narrowing mode for GCU artifacts before execution.
        - [`query_device_properties(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L83) · C901 1
        - [`verify_joint_dag_device(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L98) · C901 5
        - [`build_resource_contract(self, codegen, target, *, capability_snapshot=None, requires_grid_wide_sync=False, device=None, diagnostic_resources=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L120) · C901 4

    **Functions and methods**

    - [`_enflame_sip_count(torch, index: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L20) · C901 2 · Usable SIPs on one GCU card (full card 4x6=24, cut-down 2x6=12).
    - [`_device_index(torch, device) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/enflame/hal.py#L29) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/hal/iluvatar/__init__.py"

    [`src/flagmega/runtime/hal/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/__init__.py#L1)

    Device HAL for iluvatar.

    **Internal imports**

    - [`flagmega.runtime.hal.iluvatar.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L1)

??? note "src/flagmega/runtime/hal/iluvatar/hal.py"

    [`src/flagmega/runtime/hal/iluvatar/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L1)

    COREX device validation and resident launch contract.

    **Classes**

    - [`IluvatarDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L14) · Bases `BaseDeviceHal`
        - Fields `platform = 'iluvatar'`, `shared_memory_limits = {'iluvatar-bi-v150': 131072, 'iluvatar-mr100': 131072}`, `warp_size = 64`
        - [`prepare_process_environment(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L19) · C901 1
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L25) · C901 5
        - [`build_resource_contract(self, codegen, target, *, requires_grid_wide_sync=False, device=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/iluvatar/hal.py#L37) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/__init__.py"

    [`src/flagmega/runtime/hal/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/__init__.py#L1)

    Device HAL for nvidia.

    **Internal imports**

    - [`flagmega.runtime.hal.nvidia.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/async_submit.py"

    [`src/flagmega/runtime/hal/nvidia/async_submit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)

    Submit CUDA work to an explicit stream from a current device context.

    **Classes**

    - [`CudaAsyncSubmit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L12)
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L13) · C901 2
        - [`check(result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L31) · C901 2
        - [`instantiate(self, graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L35) · C901 1
    - [`CudaGraphExec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L39)
        - [`__init__(self, graph, driver)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L40) · C901 1
        - [`handle(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L50) · C901 1
        - [`launch(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L53) · C901 1

    **Functions and methods**

    - [`cuda_async_submit()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L58) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/direct_cubin.py"

    [`src/flagmega/runtime/hal/nvidia/direct_cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L1)

    Direct CUDA Driver API (libcuda.so.1) cubin loader and launcher without Triton.

    **Classes**

    - [`_CULaunchAttributeValue`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L55) · Bases `ctypes.Union`
        - Fields `_fields_ = (('raw', ctypes.c_uint64 * 8), ('i32', ctypes.c_int), ('cluster_dim', ctypes.c_uint32 * 3))`
    - [`_CULaunchAttribute`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L63) · Bases `ctypes.Structure`
        - Fields `_fields_ = (('id', ctypes.c_int), ('_pad', ctypes.c_uint32), ('value', _CULaunchAttributeValue))`
    - [`_CULaunchConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L71) · Bases `ctypes.Structure`
        - Fields `_fields_ = (('gridDimX', ctypes.c_uint32), ('gridDimY', ctypes.c_uint32), ('gridDimZ', ctypes.c_uint32), ('blockDimX', ctypes.c_uint32), ('blockDimY', ctypes.c_uint32), ('blockDimZ', ctypes.c_uint32), ('sharedMemBytes', ctypes.c_uint32), ('hStream', ctypes.c_void_p), ('attrs', ctypes.POINTER(_CULaunchAttribute)), ('numAttrs', ctypes.c_uint32))`
    - [`DirectCudaDriver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L144) · Minimal libcuda.so.1 binding for loading and launching cubins without Triton.
        - [`__init__(self, library: Any | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L147) · C901 3
        - [`_bind_symbols(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L160) · C901 2
        - [`_error_text(self, code: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L224) · C901 3
        - [`_check(self, status: int, op: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L231) · C901 2
        - [`ensure_context(self, device_index: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L235) · C901 2
        - [`load_binary(self, cubin_bytes: bytes, entry_name: str, *, cubin_sha256: str, shared: int, device_index: int, non_portable_cluster: bool=False) -> tuple[int, int, int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L246) · C901 3
        - [`_load_function(self, module, entry_name, shared, device_index, non_portable_cluster)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L273) · C901 3
        - [`launch_ex(self, config: _CULaunchConfig, func_handle: int, param_ptrs: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L331) · C901 1
    - [`DirectCudaLaunchSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L360) · Pre-allocated parameter buffer and CUlaunchConfig bound to one PreparedKernel.
        - [`__init__(self, driver: DirectCudaDriver, func_handle: int, metadata: SimpleNamespace, params: Sequence[tuple[int, str]], arguments: Sequence[object], dynamic_indices: Sequence[int], global_scratch: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L363) · C901 9
        - [`launch(self, arguments: Sequence[object], grid: tuple[int, int, int], stream_ptr: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L449) · C901 4
    - [`DirectCudaCompiledKernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L469) · PreparedKernel-compatible cubin handle backed directly by libcuda.so.1.
        - Fields `is_direct_cubin = True`
        - [`__init__(self, *, cubin_bytes: bytes, cubin_sha256: str, metadata: Mapping[str, Any], params: Sequence[tuple[int, str]], pointer_alignments: Mapping[int, int], device_index: int=0, driver: DirectCudaDriver | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L474) · C901 1
        - [`_ensure_loaded(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L500) · C901 2
        - [`run(self) -> DirectCudaCompiledKernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L520) · C901 1 · Materialize CUmodule/CUfunction and resource counters (matches Triton CompiledKernel).
        - [`bind_session(self, arguments: Sequence[object], dynamic_indices: Sequence[int], global_scratch: Any) -> DirectCudaLaunchSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L525) · C901 1

    **Functions and methods**

    - [`supports_direct_param_types(params: Sequence[tuple[int, str]]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L86) · C901 3 · Return True when every kernel parameter type is supported by the direct launcher.
    - [`direct_integer_parameter_fits(ty: str, value: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L95) · C901 1
    - [`_extract_device_ptr(value: object) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L100) · C901 4
    - [`_encode_scalar(ty: str, value: object) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L113) · C901 6
    - [`_make_slot(ty: str, value: object) -> ctypes._SimpleCData`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L128) · C901 3
    - [`_update_slot(slot: ctypes._SimpleCData, ty: str, value: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L137) · C901 2
    - [`default_cuda_driver() -> DirectCudaDriver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L342) · C901 2
    - [`_build_metadata_namespace(raw: Mapping[str, Any]) -> SimpleNamespace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/direct_cubin.py#L350) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/function_config.py"

    [`src/flagmega/runtime/hal/nvidia/function_config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/function_config.py#L1)

    Consistent shared/L1 preferences for jointly resident SM90 programs.

    **Functions and methods**

    - [`configure_joint_shared_carveout(prepared, required_bytes, physical_capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/function_config.py#L12) · C901 5 · Request enough shared capacity for the admitted simultaneous programs.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/hal.py"

    [`src/flagmega/runtime/hal/nvidia/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L1)

    NVIDIA device validation and Triton compilation bounds.

    **Classes**

    - [`NvidiaDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L15) · Bases `BaseDeviceHal`
        - Fields `platform = 'nvidia'`, `compute_capabilities = {'nvidia-sm89': (8, 9), 'nvidia-sm90': (9, 0), 'nvidia-sm120': (12, 0)}`, `shared_memory_limits = {'nvidia-sm89': 101376, 'nvidia-sm90': 227328, 'nvidia-sm120': SM120_MAX_SHARED_MEMORY_BYTES}`
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L22) · C901 2
        - [`verify_joint_dag_device(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L29) · C901 3
        - [`configure_joint_shared_carveout(self, prepared, required_bytes, physical_capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L38) · C901 1
        - [`build_resource_contract(self, codegen, target, *, capability_snapshot=None, requires_grid_wide_sync=False, device=None, diagnostic_resources=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L43) · C901 2
        - [`compilation_options(self, contract, target, *, floating_point_contract=None, num_stages=None, launch_pdl=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L53) · C901 7
        - [`supports_triton_step_graph(self, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L78) · C901 1
        - [`minimum_workspace_bytes(self, codegen: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L81) · C901 1
        - [`triton_program_context(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L84) · C901 1
        - [`_program_residency(self, module, target, spec, grid, contract, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L96) · C901 11
        - [`triton_program_options(self, module, target, device, spec, grid, contract, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L168) · C901 18
        - [`_is_whole_head_gdn(self, module, target, spec)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L238) · C901 6
        - [`_direct_cubin_active() -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L252) · C901 1
        - [`verify_triton_program_resources(self, spec, instance, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/hal.py#L258) · C901 3

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.warp_per_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_per_row.py#L1)
    - [`flagmega.abi.formats.iq4_xs_q8_1.warp_row`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/warp_row.py#L1)
    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_dispatch.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)
    - [`flagmega.runtime.hal.nvidia.function_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/function_config.py#L1)
    - [`flagmega.runtime.hal.nvidia.residency`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/launch.py"

    [`src/flagmega/runtime/hal/nvidia/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/launch.py#L1)

    Compatibility API for target-specific compilation controls.

    **Functions and methods**

    - [`compilation_options(contract, target='nvidia-sm90', **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/launch.py#L8) · C901 1
    - [`compilation_knobs(target='nvidia-sm90')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/launch.py#L12) · C901 1

    **Internal imports**

    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/residency.py"

    [`src/flagmega/runtime/hal/nvidia/residency.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L1)

    Residency and compile-option checks for native quantized programs.

    **Functions and methods**

    - [`four_row_calls(ir_module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L30) · C901 1
    - [`residency_contract(module, spec, target, grid, contract, v2_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L36) · C901 9
    - [`register_limit(spec, contract)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L89) · C901 2
    - [`apply_program_compile_options(module, spec, target, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L102) · C901 11
    - [`verify_prepared_residency(spec, instance)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L175) · C901 4
    - [`needs_trace_workspace(codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/residency.py#L190) · C901 1

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.abi.memory.residency_contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/residency_contracts.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.runtime.hal.nvidia.function_config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/function_config.py#L1)

??? note "src/flagmega/runtime/hal/nvidia/tensor_map.py"

    [`src/flagmega/runtime/hal/nvidia/tensor_map.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L1)

    NVIDIA host tensor-map encoding independent of Triton driver API version.

    **Functions and methods**

    - [`encode_tma_descriptor_for_driver(driver_utils, global_address: int, swizzle: int, item_size: int, host_dtype: int, block_shape: Sequence[int], shape: Sequence[int], strides: Sequence[int], padding: int) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L18) · C901 4 · Encode through either generation of FlagTree's descriptor API.
    - [`encode_tma_descriptor(global_address: int, swizzle: int, item_size: int, host_dtype: int, block_shape: Sequence[int], shape: Sequence[int], strides: Sequence[int], padding: int) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L66) · C901 6 · Return the 128-byte CUDA tensor-map encoding for one tensor view.
    - [`_cuda_library()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L137) · C901 2
    - [`_cuda_encode_tiled()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L148) · C901 2
    - [`_cuda_error_text(code: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/tensor_map.py#L173) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/hal/spacemit/__init__.py"

    [`src/flagmega/runtime/hal/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/__init__.py#L1)

    SpacemiT CPU device HAL.

    **Internal imports**

    - [`flagmega.runtime.hal.spacemit.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L1)

??? note "src/flagmega/runtime/hal/spacemit/hal.py"

    [`src/flagmega/runtime/hal/spacemit/hal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L1)

    SpacemiT K3 CPU device validation and host execution contract.

    **Classes**

    - [`SpacemitDeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L13) · Bases `BaseDeviceHal`
        - Fields `platform = 'spacemit'`, `shared_memory_limits = {'spacemit-k3': 0}`, `warp_size = 1`
        - [`prepare_process_environment(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L18) · C901 3
        - [`validate_device(self, torch, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L31) · C901 4
        - [`query_device_properties(self, device, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L45) · C901 1
        - [`supports_triton_step_graph(self, device) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/spacemit/hal.py#L57) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/runtime/memory/__init__.py"

    [`src/flagmega/runtime/memory/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/__init__.py#L1)

??? note "src/flagmega/runtime/memory/cuda_vmm.py"

    [`src/flagmega/runtime/memory/cuda_vmm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L1)

    CUDA Driver Virtual Memory Management (VMM) arenas for fixed-VA KV caches and tail remapping.

    **Classes**

    - [`_CUmemLocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L25) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('type', ctypes.c_int), ('id', ctypes.c_int)]`
    - [`_CUmemAllocationProp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L29) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('type', ctypes.c_int), ('requestedHandleTypes', ctypes.c_int), ('location', _CUmemLocation), ('win32HandleMetaData', ctypes.c_void_p), ('allocFlags_compressionType', ctypes.c_ubyte), ('allocFlags_gpuDirectRDMACapable', ctypes.c_ubyte), ('allocFlags_usage', ctypes.c_ushort), ('allocFlags_reserved', ctypes.c_ubyte * 4)]`
    - [`_CUmemAccessDesc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L42) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('location', _CUmemLocation), ('flags', ctypes.c_int)]`
    - [`_DLDevice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L46) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('device_type', ctypes.c_int), ('device_id', ctypes.c_int)]`
    - [`_DLDataType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L50) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('code', ctypes.c_uint8), ('bits', ctypes.c_uint8), ('lanes', ctypes.c_uint16)]`
    - [`_DLTensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L54) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('data', ctypes.c_void_p), ('device', _DLDevice), ('ndim', ctypes.c_int), ('dtype', _DLDataType), ('shape', ctypes.POINTER(ctypes.c_int64)), ('strides', ctypes.POINTER(ctypes.c_int64)), ('byte_offset', ctypes.c_uint64)]`
    - [`_DLManagedTensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L69) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('dl_tensor', _DLTensor), ('manager_ctx', ctypes.c_void_p), ('deleter', _DL_DELETER)]`
    - [`VmmBuffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L198) · Fixed-VA CUDA VMM byte buffer whose physical backing grows/shrinks without changing data_ptr.
        - [`__init__(self, device_index: int, max_bytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L201) · C901 2
        - [`has_borrowed_pages(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L225) · C901 1
        - [`borrowed_page_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L229) · C901 1
        - [`pages_needed_for(self, needed_bytes: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L232) · C901 2
        - [`grow_to(self, needed_bytes: int, *, borrow_pages: Callable[[int], list[tuple[int, int]]] | None=None, zero_new: bool=True) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L238) · C901 11 · Map physical pages up to ``needed_bytes`` while keeping ``va`` and ``tensor.data_ptr()`` fixed.
        - [`shrink_to(self, target_bytes: int, *, return_page: Callable[[int, int], None] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L289) · C901 5 · Unmap pages above ``target_bytes`` and return/release their physical handles.
        - [`zero_mapped(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L312) · C901 2 · Zero only the currently mapped physical prefix without touching unmapped VA.
        - [`close(self, *, return_page: Callable[[int, int], None] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L318) · C901 5
        - [`__del__(self, _is_finalizing=sys.is_finalizing) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L334) · C901 2
    - [`VmmResidentArena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L341) · VMM-backed resident expert arena whose tail 2 MiB pages can be zero-copy lent to KV caches.
        - [`__init__(self, device_index: int, alloc_bytes: int, core_bytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L344) · C901 5
        - [`lent_page_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L400) · C901 1
        - [`page_byte_range(self, page_index: int) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L403) · C901 1
        - [`peek_high_pages(self, count: int) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L407) · C901 2 · Return the page indices of the top ``count`` currently mapped tail pages.
        - [`lend_pages(self, page_indices: list[int]) -> list[tuple[int, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L416) · C901 4 · Unmap selected tail pages from VA_resident and return (page_index, handle) for zero-copy remap.
        - [`reclaim_page(self, page_index: int, handle: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L430) · C901 4 · Remap a returned physical page handle back into its original resident_base tail slot.
        - [`lowest_lent_byte_offset(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L446) · C901 3
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L452) · C901 5
        - [`__del__(self, _is_finalizing=sys.is_finalizing) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L471) · C901 2

    **Functions and methods**

    - [`_dlpack_deleter(ptr: int, _owners=_DLPACK_OWNERS) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L81) · C901 2
    - [`_cuda_driver()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L92) · C901 2
    - [`_check(status: int, operation: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L120) · C901 2
    - [`_alloc_prop(device_index: int) -> _CUmemAllocationProp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L125) · C901 1
    - [`_access_desc(device_index: int) -> _CUmemAccessDesc`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L133) · C901 1
    - [`_align_up(value: int, alignment: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L138) · C901 1
    - [`_ensure_cuda_initialized() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L142) · C901 2
    - [`vmm_supported(device_index: int=0) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L148) · C901 4 · Return whether CUDA Driver VMM is supported on the given CUDA device.
    - [`vmm_granularity(device_index: int=0) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L163) · C901 2 · Return the minimum VMM allocation granularity in bytes (typically 2 MiB).
    - [`wrap_cuda_pointer_as_u8_tensor(ptr: int, nbytes: int, device_index: int, owner: object)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L178) · C901 1 · Wrap a reserved CUDA device address range as a zero-copy uint8 torch.Tensor.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/memory/expert_cache.py"

    [`src/flagmega/runtime/memory/expert_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)

    Layout of the runtime-only suffix of an NVFP4 expert offset table.

    **Classes**

    - [`TailBorrowController`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L296) · Borrow tail VRAM from resident_base for prefill scratch and VMM zero-copy KV pages.
        - [`__init__(self, resident_tensor, expert_offsets_tensor, mapping, slot_bytes, reclaim_plan, *, vmm_arena=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L299) · C901 1
        - [`max_borrow_bytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L328) · C901 1
        - [`available_workspace_bytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L332) · C901 2
        - [`active_borrowed_slots(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L339) · C901 1
        - [`has_vmm(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L343) · C901 1
        - [`kv_pages_lent(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L347) · C901 1
        - [`_slot_floor_for_byte(self, byte_offset: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L350) · C901 3
        - [`placeholder_workspace(self, workspace_nbytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L356) · C901 2 · Return the fixed, aligned tail view at the start of the reclaimable zone.
        - [`_range_indices(self, start, end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L367) · C901 2
        - [`_evict_range(self, start: int, end: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L377) · C901 2
        - [`_reattach_range(self, start: int, end: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L387) · C901 2
        - [`bind_clock_cache(self, layout, descriptors, sources, profile_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L397) · C901 1 · Remember which host weights can refill a dynamic core slot at reset.
        - [`_restore_clock_slots(self, start, end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L418) · C901 6 · Move reclaimed experts home and repopulate any duplicate core slots.
        - [`_copy_range_async(self, start: int, end: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L451) · C901 3
        - [`borrow_kv_pages(self, count: int) -> list[tuple[int, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L460) · C901 8 · Evict coldest high-end tail experts and zero-copy lend their 2 MiB VMM physical handles.
        - [`return_kv_page(self, page_index: int, handle: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L494) · C901 2 · Remap a returned 2 MiB physical handle back into resident_base tail VA.
        - [`finish_kv_return(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L499) · C901 4 · Restore expert weights from pinned shadow RAM into reclaimed high-end tail pages.
        - [`borrow_workspace(self, workspace_nbytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L519) · C901 4 · Borrow the fixed low-end tail slots for one prefill invocation.
        - [`_copy_workspace_batches(self, end, route_counts=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L540) · C901 6
        - [`workspace_capture_guard(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L568) · C901 1 · Keep restore submissions outside CUDA graph capture.
        - [`release_workspace_async(self, *, wait_stream=None, route_counts=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L572) · C901 5 · Start returning workspace experts on a copy stream, warmest first.
        - [`_stop_workspace_worker(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L595) · C901 3
        - [`_take_completed_workspace_slots(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L606) · C901 2
        - [`poll_workspace_restore(self, *, stream=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L613) · C901 4 · Publish contiguous ranges whose copies have finished on the restore stream.
        - [`workspace_restore_pending(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L632) · C901 1
        - [`finish_workspace_restore(self, *, stream=None, keep_evicted_below: int=0, restore_clock: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L635) · C901 7 · Stop the worker and restore only slots outside a potential new loan.
        - [`restore_all(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L666) · C901 2 · Restore all evicted workspace and reclaimed KV tail slots back into resident_base.
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L678) · C901 2 · Release any owned VMM resident arena.

    **Functions and methods**

    - [`extend_resident_experts(layout, tables, layers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L18) · C901 7 · Append selected cold slots to the device tier, keeping cold file addresses.
    - [`_profile_ranks(path, num_layers, num_experts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L53) · C901 6 · Return {(layer, expert): rank} (0 = hottest) from a v1 expert profile, or None.
    - [`_ordered_coldest_eligible(layout, descriptors, layer_resident, protected, profile_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L74) · C901 7 · Return eligible (layer, expert, old_abs_off) sorted globally coldest-first.
    - [`_select_promoted_cold_experts(layout, descriptors, pairs, promote_slots, profile_path, requested)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L104) · C901 8 · Select up to promote_slots hottest cold experts grouped by layer.
    - [`repack_resident_for_kv_borrowing(layout, tables, *, trim_slots, reclaim_slots, cold_bytes, promote_slots=0, dynamic_slots=None, victim_layers=None, profile_path=None, extra_resident_experts=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L129) · C901 15 · Repack resident experts into &#91;hot core | reclaimable tail&#93; + pinned shadows.
    - [`_coalesced_shadow_runs(entries, slot_bytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L273) · C901 3 · Merge contiguous (dst_abs, shadow_off) tail slots into bulk H2D spans.
    - [`_contiguous_slot_ranges(indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L284) · C901 5
    - [`cache_tables(layout, offsets, resident_address, cold_bytes, *, extended_descriptors=None, dynamic_slots=None, victim_layers=None, shadow_base=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L687) · C901 13 · Return the amended table, metadata, and resident-to-host shadow copies.
    - [`cold_slot_sources(layout, offsets, descriptors)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L751) · C901 1 · Cache the backing slot of every expert that can be cold, including cache victims.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/memory/host_row_helpers.py"

    [`src/flagmega/runtime/memory/host_row_helpers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L1)

    Host row file I/O, mmap residency, and packed verify gather helpers.

    **Classes**

    - [`_HostRowFile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L18)
        - [`__init__(self, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L19) · C901 1
        - [`_open_fd(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L24) · C901 3
        - [`advise_willneed(self, offset, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L33) · C901 3
        - [`read(self, offset, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L43) · C901 3
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L52) · C901 2
    - [`_PackedRowGather`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L82)
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L83) · C901 1
        - [`copy(self, source, indices, destination, selected=slice(None))`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L86) · C901 6
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L113) · C901 2
    - [`_PackedVerifyRows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L120)
        - Fields `layout: tuple`, `hosts: tuple`, `upload: Any`, `packed: Any`, `decoded: Any`, `ids: Any`, `rows: tuple`, `decode_bindings: tuple`, `unpack: Any`
    - [`_NativeVerifyRowGather`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L132) · Bind read-only table addresses and hash metadata once per runtime.
        - [`__init__(self, gather, ple, embedding, shards, submit=None, submit_chain=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L135) · C901 2
        - [`bind(cls, gather, ple, embedding, submit=None, submit_chain=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L160) · C901 3
        - [`copy_and_launch(self, tokens, context, host, staging, event, stream, graph, *, sequence=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L175) · C901 3
        - [`copy(self, tokens, context, host, layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L191) · C901 2

    **Functions and methods**

    - [`_populate_lookup_mapping(mapping)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L59) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.hal.nvidia.async_submit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)

??? note "src/flagmega/runtime/memory/host_staging.py"

    [`src/flagmega/runtime/memory/host_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1)

    Stateful batch-one decode with artifact-backed host lookup tables.

    **Classes**

    - [`ArtifactHostLookupTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L122) · Gather packed rows into a reusable CPU tensor.
        - Fields `_CACHE_ROWS = 65536`
        - [`__init__(self, sources, descriptor, *, eos, heads_per_ngram, external=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L127) · C901 3
        - [`_fp8_table(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L163) · C901 4 · Return the rows and scaled values of a table with one FP8 shard, one scale and FP32 output.
        - [`device_table(self, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L180) · C901 3 · The FP8 rows and their values on ``device``, read once; None unless this is an FP8 table.
        - [`device_rows(self, token, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L198) · C901 1
        - [`_map_source(self, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L202) · C901 3
        - [`gather(self, token, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L215) · C901 1
        - [`gather_into(self, token, context, out_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L219) · C901 1 · Copy mapped rows into an existing writable byte buffer.
        - [`gather_rows_into(self, rows, out_bytes, *, prefetched=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L227) · C901 5 · Copy pre-resolved row indices into an existing writable byte buffer.
        - [`_read_ahead(self, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L245) · C901 5 · Start the disk reads of all rows together; touching them in turn would wait for each one.
        - [`gather_batch_into(self, tokens, context, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L262) · C901 1
        - [`gather_packed_batch_into(self, tokens, context, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L265) · C901 1
        - [`packed_token_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L269) · C901 1
        - [`_gather_batch(self, tokens, context, output, *, packed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L272) · C901 6
        - [`_gather_mapped_batch(self, indices, destination, *, sorted_unique=False, packed=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L305) · C901 10
        - [`_decode_q8_batch(self, shard, source, local, destination, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L339) · C901 5
        - [`_decode_q8_chunks(self, source, local, destination, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L360) · C901 4
        - [`_decode_batch_shard(self, shard, packed, local, size, output_width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L386) · C901 2
        - [`_row_location(self, row)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L399) · C901 1
        - [`_prefetch_shard_rows(self, shard, local_rows, *, sorted_rows=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L405) · C901 5
        - [`_prefetch_locations(self, locations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L428) · C901 8
        - [`resolve_rows(self, token, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L456) · C901 2 · Resolve n-gram row indices once and check cache without blocking on syscalls.
        - [`is_cached(self, token, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L467) · C901 2
        - [`_decode_native_packed(self, packed, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L477) · C901 4
        - [`_gather_native_rows(self, rows, out_bytes, *, prefetched=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L490) · C901 7
        - [`_gather_native_batch(self, indices, destination)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L515) · C901 5
        - [`_gather_q8_rows(self, rows, out_bytes, *, prefetched=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L537) · C901 7
        - [`_read_row(self, row)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L562) · C901 3
        - [`_read(self, span, relative, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L575) · C901 5
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L591) · C901 5
    - [`ArtifactHostTokenEmbedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L610) · Keep the vocabulary in host memory and stage one decoded row per step.
        - Fields `_CACHE_ROWS = 4096`
        - [`__init__(self, path, descriptor, vocab_size, *, pin_memory)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L615) · C901 6
        - [`gather_into(self, token, context, out_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L661) · C901 5
        - [`bind_native_dequant(self, dequant)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L680) · C901 1
        - [`native_draft_row_table(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L685) · C901 2
        - [`gather_anchor_into(self, token, out_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L691) · C901 3
        - [`packed_token_bytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L704) · C901 1
        - [`gather_packed_batch_into(self, tokens, context, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L707) · C901 2
        - [`gather_batch_into(self, tokens, context, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L714) · C901 8
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L744) · C901 4
    - [`ExternalHostTokenEmbedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L760) · Decode only the requested Q8_0 rows, using bounded reads from SSD.
        - Fields `_CACHE_ROWS = 4096`
        - [`__init__(self, path, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L765) · C901 1
        - [`gather_into(self, token, context, out_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L774) · C901 5
        - [`gather_batch_into(self, tokens, context, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L795) · C901 11
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L838) · C901 1
    - [`HostStagedPrefix`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L844) · Non-paged state for one retained prefix of the live KV allocation.
        - Fields `length: int`, `convolution: Any`, `recurrent: Any`, `history: tuple[Any, ...]`, `context: tuple[int, ...]`
    - [`HostStagedDecodeState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L855)
        - Fields `gdn: GatedDeltaNetState`, `paged: object`, `index: object`, `history: tuple`, `next_history: tuple`, `context: list[int]`, `length: int = 0`, `rows: tuple = ()`, `pinned_rows: tuple = ()`, `pinned_bytes: tuple = ()`, `graph_input_ids: object = None`, `graph_next_token: object = None`, `staging_complete: object = None`, `row_slab: object = None`, `pinned_row_slab: object = None`, `slab_rows: tuple = ()`, `slab_row_pointers: tuple = ()`, `pinned_next_token: object = None`, `staged_token: tuple | None = None`, `staged_token_value: int | None = None`, `binding_template: dict = field(default_factory=dict, repr=False)`, `reference_values: tuple = field(default=(), repr=False)`, `prefill_staging: tuple | None = field(default=None, repr=False)`, `packed_q8_staging: Any = field(default=None, repr=False)`, `alternate_staging: tuple | None = field(default=None, repr=False)`, `token_states: tuple = ()`, `gdn_updates: object = None`, `history_steps: tuple = ()`, `step_context: tuple = ((), ())`, `kept_rows: object = None`, `gate_padding: object = None`, `kept_tokens: int | None = None`, `hidden_streams: object = None`, `dflash_taps: object = None`, `use_alternate_staging: bool = False`, `vmm_paged: object = field(default=None, repr=False)`, `vmm_index: object = field(default=None, repr=False)`, `vmm_initial_bytes: tuple[int, int] = (0, 0)`, `kv_mapped_tokens: int = 0`, `dflash_outputs: tuple = ()`, `history_swapped: bool = False`, `verify_buffers: object = field(default=None, repr=False)`, `verify_transactions: dict = field(default_factory=dict, repr=False)`, `verify_trace: object = field(default=None, repr=False)`
        - [`close(self, *, return_page=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L901) · C901 3 · Release any owned VMM KV buffers and drop tensor references.
    - [`HostStagedDecodeEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L931)
        - Fields `result_kind = 'host_staged_logits_token_state'`, `_staging_device: bool = True`
        - [`__init__(self, artifact, manifest, ir_module, kernel, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L935) · C901 3
        - [`load(self, device='cuda:0', *, shared_rdata=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L958) · C901 1
        - [`_load_bucket_pools(self, device, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L963) · C901 1
        - [`_load_host_tables(self, load_pools)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L967) · C901 10
        - [`create_state(self, *, shared_state=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1023) · C901 18
        - [`_compute_kv_mapped_tokens(self, state) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1182) · C901 2
        - [`_dflash_taps(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1191) · C901 1 · 1 when the verify step also returns the DFlash2 taps (its last output), else 0.
        - [`_call_shape(self, table)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1196) · C901 1
        - [`ensure_kv_capacity(self, state, needed_tokens: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1200) · C901 11 · Map additional physical VMM pages into fixed-VA KV caches without changing data_ptr or graphs.
        - [`snapshot_prefix(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1247) · C901 1
        - [`restore_prefix(self, state, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1256) · C901 5 · Restore recurrent state while retaining the valid rows of the live KV caches.
        - [`reset_state(self, state, *, preserve_graphs=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1274) · C901 13 · Restore the initial decode state using the existing fixed-VA device buffers.
        - [`run_cli_steps(self, step_inputs: Sequence[Any], *, owner=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1322) · C901 4
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1357) · C901 1
        - [`_validate_step(self, input_ids, state, logits, next_token, *, token_value=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1363) · C901 8
        - [`_token_version(tensor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1394) · C901 2
        - [`read_next_token(self, token, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1399) · C901 4 · Return the completed host-visible token from a decode step.
        - [`_prepare_io_guard(self, input_ids, logits, next_token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1412) · C901 1
        - [`_tensor_guard(values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1416) · C901 2
        - [`_reference_tensors(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1427) · C901 1
        - [`_state_reference_values(state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1437) · C901 2
        - [`_binding_values(self, input_ids, state, logits, next_token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1445) · C901 12
        - [`keep_tokens(self, state, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1489) · C901 3 · Let the next prefill chunk store the state after its first ``count`` tokens; the rest is padding.
        - [`rollback(self, state, accepted)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1503) · C901 7 · After a verify step, keep only its first ``accepted`` tokens (1 &lt;= accepted &lt;= T).
        - [`materialize(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1528) · C901 2 · Apply the last verify step's kept updates, so that other modules can continue from ``state``.
        - [`_auto_device_ngram_table(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1533) · C901 6 · Auto-enable GPU-resident FP8 n-gram tables on large-memory HIP devices (e.g. 64+ GiB APUs).
        - [`_device_tables(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1564) · C901 4 · FP8 n-gram tables held on device (explicit FLAGMEGA_DEVICE_NGRAM_TABLE=1, or auto on 64+ GiB HIP).
        - [`_stage_rows_on_device(self, token, state, tables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1576) · C901 4
        - [`_prefill_arguments(self, runtime, input_ids, rows, logits, next_token, state, *, dflash_outputs=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1612) · C901 7
        - [`_prefill_layout(self, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1638) · C901 2
        - [`_ensure_prefill_staging(self, state, capacity, *, slots=2, device_slab=None, shared_device=False, extent=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1652) · C901 9
        - [`_packed_prefill_staging_nbytes(self, capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1693) · C901 2
        - [`_prefill_packed_q8(self, descriptor, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1698) · C901 1
        - [`_prefill_rows_host(self, tokens, context, state, capacity, slot=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1702) · C901 2
        - [`_gather_prefill_rows(self, tokens, context, host, *, layout=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1709) · C901 3
        - [`_prefill_rows_commit(self, views, extent, state, slot=0, *, host_source=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1723) · C901 6
        - [`_commit_packed_prefill_rows(self, host, device, views, ids, rows, packed, staging)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1746) · C901 5
        - [`_create_packed_verify_rows(self, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1767) · C901 8
        - [`_bind_native_host_rows(self, embedding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1813) · C901 5
        - [`_upload_packed_verify_rows(self, tokens, context, staging, slot, transaction)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1834) · C901 6
        - [`_verify_rows_commit(self, views, state, slot, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1864) · C901 4
        - [`_prefill_rows(self, tokens, context, state, capacity, *, fresh_host=False, host_slot=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1876) · C901 6
        - [`_stage_rows(self, token, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1902) · C901 9
        - [`_copy_rows(self, state, staging)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1928) · C901 5
        - [`prepare(self, input_ids, state, *, logits=None, next_token=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1944) · C901 4
        - [`_can_use_cuda_graph(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1970) · C901 1
        - [`_clear_cuda_graphs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1982) · C901 2
        - [`_clear_step_graphs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1988) · C901 1
        - [`_ple_buffer_sets(nodes, slow_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1993) · C901 6
        - [`_defer_ple_pre_projection(ir_module, specs, first_idx, slow_calls, readonly_buffers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2012) · C901 8
        - [`_compute_ple_split_index(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2039) · C901 10 · Partition decode kernels into (pre_ple, post_ple) so Layer 0 overlaps PLE I/O.
        - [`_replay_entry(self, key, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2101) · C901 2
        - [`_stage_subset(self, token, state, indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2108) · C901 2
        - [`_launch_host_bank_graph(self, input_ids, state, logits, next_token, token, *, capture_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2113) · C901 18
        - [`_replay_step(self, input_ids, state, logits, next_token, staging) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2209) · C901 14
        - [`run_into(self, logits, next_token, input_ids, state, *, stream=None, capture_graph=True, token_value=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2286) · C901 1
        - [`_run_into(self, logits, next_token, input_ids, state, *, stream, capture_graph, token_value=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2292) · C901 11
        - [`run(self, input_ids, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2334) · C901 1
        - [`_release_resources(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2339) · C901 5

    **Functions and methods**

    - [`packed_prefill_staging_nbytes(descriptor, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L76) · C901 1
    - [`ngram_rows(token, context, *, eos, multipliers, sizes, offsets, heads_per_ngram)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L86) · C901 2 · Return global row numbers using signed int64 hash arithmetic and EOS padding.
    - [`ngram_rows_batch(tokens, context, *, eos, multipliers, sizes, offsets, heads_per_ngram)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L104) · C901 2 · Vectorize independent token hashes while preserving sequential EOS boundaries.
    - [`bank_graph_split_boundaries(specs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L920) · C901 3 · Yield launch indices that can start a graph without an open fork.
    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L2359) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1)
    - [`flagmega.artifacts.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.host_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/host_fp8.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.backends.triton.q8_dequant_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/q8_dequant_runtime.py#L1)
    - [`flagmega.runtime.backends.triton.verify_state_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.lifecycle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1)
    - [`flagmega.runtime.entries.entry_adapters`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_adapters.py#L1)
    - [`flagmega.runtime.entries.entry_selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/entry_selection.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.hal.nvidia.async_submit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)
    - [`flagmega.runtime.memory.cuda_vmm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L1)
    - [`flagmega.runtime.memory.host_row_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_row_helpers.py#L1)
    - [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)
    - [`flagmega.runtime.states.composite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1)
    - [`flagmega.runtime.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)
    - [`flagmega.runtime.states.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1)

??? note "src/flagmega/runtime/memory/mapped_readonly.py"

    [`src/flagmega/runtime/memory/mapped_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L1)

    One device copy of the leading weights of several compiled programs.

    **Classes**

    - [`_Location`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L39) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('type', ctypes.c_int), ('id', ctypes.c_int)]`
    - [`_AllocationProperties`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L43) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('type', ctypes.c_int), ('handle_type', ctypes.c_int), ('location', _Location), ('win32_handle', ctypes.c_void_p), ('compression', ctypes.c_ubyte), ('gpu_direct_rdma', ctypes.c_ubyte), ('usage', ctypes.c_ushort), ('reserved', ctypes.c_ubyte * 4)]`
    - [`_AccessDescriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L49) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('location', _Location), ('flags', ctypes.c_int)]`
    - [`_VirtualMemory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L53) · The few HIP virtual-memory calls this pool needs.
        - [`__init__(self, ordinal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L56) · C901 1
        - [`_call(self, name, *arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L66) · C901 2
        - [`allocate(self, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L71) · C901 1
        - [`map(self, parts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L77) · C901 4 · Map (handle, nbytes) parts back to back; return the address.
        - [`unmap(self, address, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L99) · C901 1
        - [`release(self, handle)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L103) · C901 1
    - [`MappedReadonlyPool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L107) · Bases `SharedReadonlyPool` · Weights that several programs on one AMD device share by mapping.
        - [`__init__(self, artifacts, *, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L115) · C901 4
        - [`from_split_serve(cls, leading_nbytes: int, *, device) -> MappedReadonlyPool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L138) · C901 3 · Create a HIP virtual-memory pool for a split leading+tail C++ serve bundle.
        - [`_stream_file_into(self, path: Path, dst, nbytes: int, *, verify_sha256: str | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L162) · C901 10
        - [`_bind_split_images(self, leading_path: Path, leading_nbytes: int, leading_sha256: str | None, tail_path: Path, tail_nbytes: int, tail_sha256: str | None, *, device, expected_nbytes: int, verify_digests: bool=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L196) · C901 7
        - [`_bind_verified(self, root, index, module, *, chip, device, expected_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L243) · C901 13
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L300) · C901 9 · Free the memory. No program loaded from this pool may run afterwards.

    **Functions and methods**

    - [`common_leading_bytes(indices) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L28) · C901 3 · Length of the leading run of entries that every index places alike. Their bytes are compared when bound.

    **Internal imports**

    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.memory.shared_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1)

??? note "src/flagmega/runtime/memory/shared_readonly.py"

    [`src/flagmega/runtime/memory/shared_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1)

    Content-proved readonly sharing between separately compiled model phases.

    **Classes**

    - [`SharedReadonlyPool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L61) · One device allocation whose occupied intervals have immutable proofs.
        - [`__init__(self, nbytes, *, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L69) · C901 2
        - [`_from_artifact_tensor(cls, artifact, tensor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L80) · C901 1 · Retain the verified image mapped once by a v3 artifact's anchor.
        - [`_bind_artifact_tensor(self, artifact, device, expected_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L87) · C901 3
        - [`_bind_verified(self, root, index, module, *, chip, device, expected_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L96) · C901 10

    **Functions and methods**

    - [`readonly_fingerprints(root, index, module, *, chip=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L18) · C901 6 · Identity of each entry's bytes, independent of its destination offset.

    **Internal imports**

    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.memory.source_rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L1)

??? note "src/flagmega/runtime/memory/source_rdata.py"

    [`src/flagmega/runtime/memory/source_rdata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L1)

    Load source-composed rdata directly into the unchanged dense device ABI.

    **Classes**

    - [`_ReadonlyRegistrationUnsupportedError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L109) · Bases `ArtifactError`
    - [`_RegisteredFile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L113) · Read-only file pages mapped into CUDA, with explicit pin lifetime.
        - [`__init__(self, path, offset=0, nbytes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L115) · C901 6
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L160) · C901 3
    - [`_MappedBankPointer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L170) · Triton pointer protocol for registered host memory's device alias.
        - [`__init__(self, owner, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L173) · C901 1
        - [`nbytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L178) · C901 1
        - [`host_address(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L182) · C901 2
        - [`data_ptr(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L187) · C901 2
    - [`_PinnedBankArena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L226) · Private CUDA-mapped allocation, published once after a verified fill.
        - [`__init__(self, path, nbytes, digest, *, shadow_nbytes=0, verify_hash=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L229) · C901 5
        - [`write(self, offset, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L263) · C901 1
        - [`view(self, offset, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L266) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L269) · C901 3

    **Functions and methods**

    - [`_contiguous_source_copy(program, layouts, sources, destination_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L25) · C901 5 · Prove a complete byte copy, without inspecting source payloads.
    - [`_copy_source_bytes(pool, source, source_offset, destination, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L68) · C901 2 · Keep the file view alive through each bounded, synchronous H2D copy.
    - [`byte_addresses(program, shape, maps, start, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L76) · C901 5 · Bounded CPU reference for the same byte-address map used on CUDA.
    - [`_copy_verified_image(path, nbytes, digest, write, *, verify_hash=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L193) · C901 5
    - [`_stream_into_memoryview(path, nbytes, digest, target_mv, *, verify_hash=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L210) · C901 5
    - [`_verify_bank_addresses(bank, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L278) · C901 5
    - [`_maybe_repack_for_kv_borrowing(bank, tables, resident_bytes, free, other_roots, *, dynamic_cache, promotions, kv_reserve_bytes, headroom_bytes, dynamic_slots, victim_layers, profile_path, extra_resident_experts=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L298) · C901 5
    - [`_adjust_victims_for_resident(layout, offsets, victim_layers, dynamic_slots, profile_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L329) · C901 6 · Ensure every dynamic-cache victim names a currently resident expert.
    - [`_apply_extra_resident_experts(bank, tables, resident_bytes, resident_ranges, free, other_roots, *, dynamic_cache, extra_resident_experts, kv_reserve_bytes, headroom_bytes, dynamic_slots, victim_layers, profile_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L361) · C901 6
    - [`load_expert_bank(artifact, descriptor, bank, *, device, dynamic_cache=False, extra_resident_experts=None, dynamic_slots=None, victim_layers=None, kv_reserve_bytes=0, headroom_bytes=640 * 1024 * 1024, profile_path=None, verify_images=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L389) · C901 18 · Materialize the verified roots and transfer their mapping owner on success.
    - [`_load_mapped_bank_root(path, cold_bytes, dtype, asset, mapping, unwind, *, verify_hash=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L532) · C901 8
    - [`_load_resident_bank_root(torch, value, mapping, path, resident_bytes, digest, resident_ranges, promotions, shadows, shadow_starts, slot_bytes, *, trimmed_copies=(), verify_hash=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L553) · C901 18
    - [`_selected_physical_chunks(chunks, ranges)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L637) · C901 9 · Intersect verified writer chunks with every selected owner component.
    - [`load_source_rdata(root, index, module, *, chip, device, pool=None, buffer_ids=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L662) · C901 13 · Read only physical chunks; fuse virtual views with the required H2D copy.
    - [`_prefer_host_source_gather(root: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L724) · C901 2
    - [`_materialize_program_via_host_gather(torch, np, pool, root, index, program, layouts) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L732) · C901 5 · Gather non-contiguous source rdata on CPU and copy to device without Triton.
    - [`_materialize_device_sources(torch, target, programs, buffers, chip, index, size, pool, source_view, np, root)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L751) · C901 12
    - [`_copy_packed_source_chunks(shared, buffer_ids, index, selected, buffers, chip, pool, host, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L856) · C901 5

    **Internal imports**

    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.runtime.memory.cuda_vmm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/cuda_vmm.py#L1)
    - [`flagmega.runtime.memory.expert_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/expert_cache.py#L1)
    - [`flagmega.runtime.memory.source_rdata_kernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L1)
    - [`flagmega.runtime.memory.source_rdata_windows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L1)

??? note "src/flagmega/runtime/memory/source_rdata_kernel.py"

    [`src/flagmega/runtime/memory/source_rdata_kernel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L1)

    The byte-preserving layout transfer for mapped readonly source files.

    **Functions and methods**

    - [`_map_axis(coord, Parameters, owner, PARAMS: tl.constexpr, AXIS: tl.constexpr, BEGIN: tl.constexpr, END: tl.constexpr, STAGE_BLOCKS: tl.constexpr, STAGE_SHARDS: tl.constexpr, STAGE_CAPACITIES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L9) · C901 3
    - [`_apply_transform(flat, BEGIN: tl.constexpr, END: tl.constexpr, DIMS: tl.constexpr, OUTPUT_STRIDES: tl.constexpr, SOURCE_STRIDES: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L23) · C901 2
    - [`gather_source_bytes(Output, Sources, Prefix, Offsets, Parameters, Start, Count, SHAPE: tl.constexpr, GLOBAL_SHAPE: tl.constexpr, LOCAL_STRIDES: tl.constexpr, GLOBAL_STRIDES: tl.constexpr, STAGE_COUNTS: tl.constexpr, STAGE_BEGIN: tl.constexpr, STAGE_BLOCKS: tl.constexpr, STAGE_SHARDS: tl.constexpr, STAGE_CAPACITIES: tl.constexpr, TRANSFORM_BEGIN: tl.constexpr, TRANSFORM_END: tl.constexpr, TRANSFORM_DIMS: tl.constexpr, TRANSFORM_OUTPUT_STRIDES: tl.constexpr, TRANSFORM_SOURCE_STRIDES: tl.constexpr, PARAMS: tl.constexpr, CONCAT: tl.constexpr, AXIS: tl.constexpr, OPERANDS: tl.constexpr, UNIFORM: tl.constexpr, SEARCH_STEPS: tl.constexpr, TRAILING: tl.constexpr, COMPONENT_NBYTES: tl.constexpr, BLOCK: tl.constexpr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_kernel.py#L32) · C901 6

??? note "src/flagmega/runtime/memory/source_rdata_windows.py"

    [`src/flagmega/runtime/memory/source_rdata_windows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L1)

    Bound the lifetime and size of readonly host registrations by byte geometry.

    **Classes**

    - [`SourceWindow`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L12)
        - Fields `source: int`, `begin: int`, `end: int`
    - [`SourceTransfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L19)
        - Fields `owner_begin: int`, `owner_end: int`, `start: int`, `count: int`, `windows: tuple[SourceWindow, ...]`, `window_indices: tuple[tuple[int | None, ...], ...]`

    **Functions and methods**

    - [`_digit_bounds(low, high, stride, capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L29) · C901 2 · Conservative coordinate interval for a row-major flat interval.
    - [`_flat_bounds(program, shape, maps, start, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L37) · C901 7
    - [`_operand_bounds(program, shape, maps, start, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L64) · C901 5
    - [`_windows(rows, sources, page)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L94) · C901 8
    - [`source_transfers(program, layouts, sources, *, budget, page=mmap.PAGESIZE)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L117) · C901 6 · Partition owners/byte intervals until all simultaneously pinned pages fit.
    - [`_map_coordinate(coord, index, block, shards, capacity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata_windows.py#L156) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/memory/state_storage.py"

    [`src/flagmega/runtime/memory/state_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/state_storage.py#L1)

    Dense Torch storage for a persistent tensor's planned external buffer.

    **Functions and methods**

    - [`tensor_state_storage_type(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/state_storage.py#L13) · C901 7 · Preserve component order instead of allocating the logical global shape.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/runtime/native_rt.py"

    [`src/flagmega/runtime/native_rt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L1)

    FlagMega's runtime C API (runtime/native/flagmega_rt.h) from Python.

    **Classes**

    - [`_Program`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L20) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('rows', ctypes.c_int), ('cost', ctypes.c_double)]`
    - [`_Chunk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L24) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('program', ctypes.c_int), ('valid', ctypes.c_int64)]`

    **Functions and methods**

    - [`library()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L29) · C901 3
    - [`kv_set_length(length, block_size, block_table)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L48) · C901 2 · The paged KV cache's position fields after `length` tokens: (seq_lens, slot_mapping) (fmr_kv_set_length).
    - [`plan_prefill(n, room, programs, decode_cost=0.0, *, measured=False, padding=False, logits=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/native_rt.py#L58) · C901 2 · The calls that run n tokens from an empty prefix with `room` free KV cells: &#91;(program size or None for a

??? note "src/flagmega/runtime/ple_gguf.py"

    [`src/flagmega/runtime/ple_gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L1)

    Host-side lazy GGUF Per-Layer Embedding (PLE) n-gram lookup.

    **Classes**

    - [`PleGgufHostTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L261) · Lazy byte-range reader for large GGUF `per_layer_token_embd.weight` tables.
        - [`__init__(self, metadata: Mapping[str, object], *, path: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L264) · C901 9
        - [`_gather_mmap_rows(self, idx: np.ndarray) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L323) · C901 6
        - [`_read_rows_raw(self, row_ids: Sequence[int]) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L350) · C901 9
        - [`gather_tokens(self, tokens: Sequence[int], history: Sequence[int], *, pad_to: int | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L391) · C901 7 · Gather `&#91;T_out, embed_dim&#93;` FP32 PLE rows for a decode token or prefill chunk.
        - [`gather_decode(self, token: int, history: Sequence[int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L435) · C901 1
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L438) · C901 4
        - [`__enter__(self) -> PleGgufHostTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L452) · C901 1
        - [`__exit__(self, *_exc) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L455) · C901 1
    - [`TokenEmbedGgufHostTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L459) · Lazy byte-range reader for GGUF `token_embd.weight` (~0.5 GiB saved from MCDM dmabuf).
        - [`__init__(self, metadata: Mapping[str, object], *, path: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L462) · C901 5
        - [`gather_tokens(self, tokens: Sequence[int], *, pad_to: int | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L491) · C901 11 · Gather `&#91;T_out, hidden_size&#93;` FP32 embeddings for a decode token or prefill chunk.
        - [`gather_decode(self, token: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L537) · C901 1
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L540) · C901 3
        - [`__enter__(self) -> TokenEmbedGgufHostTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L549) · C901 1
        - [`__exit__(self, *_exc) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L552) · C901 1

    **Functions and methods**

    - [`_win32_prefetch_rows(base_addr: int, idx: np.ndarray, row_nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L43) · C901 4 · Batch-issue concurrent NVMe page faults for mmap rows via Win32 PrefetchVirtualMemory.
    - [`ngram_rows(token: int, context: Sequence[int], *, eos: int, multipliers: Sequence[int], sizes: Sequence[int], offsets: Sequence[int], heads_per_ngram: int) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L60) · C901 5 · Compute global PLE table row indices using hashed n-gram rolling context.
    - [`dequantize_q5_0_bytes(raw: bytes, num_rows: int, row_dim: int) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L94) · C901 2 · Vectorized bit-exact Q5_0 dequantization matching ggml dequantize_row_q5_0.
    - [`dequantize_q8_0_bytes(raw: bytes, num_rows: int, row_dim: int) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L115) · C901 2 · Vectorized bit-exact Q8_0 dequantization.
    - [`dequantize_q4_k_bytes(raw: bytes, num_rows: int, row_dim: int) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L126) · C901 3 · Vectorized bit-exact Q4_K dequantization matching ggml dequantize_row_q4_K.
    - [`_row_bytes(quant_type: str, row_dim: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L155) · C901 6
    - [`_load_dequant_dll()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L173) · C901 10
    - [`_system_ram_gb() -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L203) · C901 4
    - [`_dequantize_rows(raw: bytes | np.ndarray, num_rows: int, row_dim: int, quant_type: str) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L227) · C901 11

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/profiling/__init__.py"

    [`src/flagmega/runtime/profiling/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/__init__.py#L1)

??? note "src/flagmega/runtime/profiling/diagnostic_resources.py"

    [`src/flagmega/runtime/profiling/diagnostic_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L1)

    Immutable reviewed diagnostic resource identities, separate from timing policy.

    **Classes**

    - [`DiagnosticResourceContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L157) · Strict input constructed from reviewed resource data and root provenance.
        - Fields `_payload: str`
        - [`from_data(cls, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L163) · C901 1
        - [`bind(self, artifact, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L168) · C901 13
    - [`BoundDiagnosticResourceContract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L304)
        - Fields `_payload: str`, `artifact: str`, `_pins: tuple[str, ...]`, `_seal: object`
        - [`verify_artifact(self, artifact, manifest, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L310) · C901 3
        - [`for_entry(self, symbol)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L317) · C901 3

    **Functions and methods**

    - [`_canonical(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L47) · C901 2
    - [`_validate(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L55) · C901 12
    - [`_validate_entry_resource_inventory(entries)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L92) · C901 12
    - [`_verify_provenance(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L122) · C901 9
    - [`_verify_trace_pins(data, trace, root, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L227) · C901 7
    - [`_verify_native_entry_pins(data, launch_specs, records, codegen, root, trace, census, pins)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/diagnostic_resources.py#L252) · C901 11

    **Internal imports**

    - [`flagmega.abi.diagnostics.diagnostic_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/diagnostic_resources.py#L1)
    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/profiling/graph_trace.py"

    [`src/flagmega/runtime/profiling/graph_trace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L1)

    Device timestamps at every program boundary of one decode step.

    **Classes**

    - [`GraphTraceError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L38) · Bases `RuntimeError` · The recorder cannot produce a trace that means anything.
    - [`GraphTrace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L42) · Time every prepared launch of one step on the injected device clock.
        - [`__init__(self, clock: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L45) · C901 1
        - [`__enter__(self) -> GraphTrace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L55) · C901 7
        - [`__exit__(self, *exc: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L100) · C901 3
        - [`begin_step(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L112) · C901 2
        - [`end_step(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L118) · C901 2
        - [`document(self, *, artifact: Mapping[str, Any], device: Mapping[str, Any], created_at: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L128) · C901 9 · The last completed step as a ``flagmega.graph-trace/v1`` document.
    - [`TorchEventClock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L192) · Device timestamps from PyTorch event pairs.
        - [`__init__(self, torch: Any, device: Any=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L200) · C901 1
        - [`_npu_resolution_ns(self, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L210) · C901 6
        - [`record(self, stream: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L236) · C901 1
        - [`elapsed_ns(self, anchor: Any, event: Any) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L241) · C901 1
        - [`synchronize(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L244) · C901 1

    **Functions and methods**

    - [`normalize_trace(document: Any, *, error_cls: type[Exception]=GraphTraceError) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L249) · C901 4 · Validate a ``flagmega.graph-trace/v1`` document and return it canonical.

    **Internal imports**

    - [`flagmega.runtime.backends.cpp.library`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/library.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.programs.cpp_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L1)

??? note "src/flagmega/runtime/profiling/operator_profile.py"

    [`src/flagmega/runtime/profiling/operator_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L1)

    Eager diagnostic lifetime and durable acknowledgement; no CUDA import.

    **Classes**

    - [`ProfileSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L118)
        - [`__init__(self, contract, *, grid=None, block_threads=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L119) · C901 3
        - [`reserve(self, stream, *, pointer, capacity, capturing=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L143) · C901 6
        - [`complete(self, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L161) · C901 6
        - [`fail(self, error, *, raw=None, stage='unknown', failure_sink=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L177) · C901 4
        - [`capture(self, enqueue, synchronize, copy_raw, *, failure_sink=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L197) · C901 8
        - [`_check_ack(self, ack, *, failed=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L226) · C901 11
        - [`consume(self, epoch, ack)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L252) · C901 2
        - [`safe_release(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L261) · C901 1

    **Functions and methods**

    - [`digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L14) · C901 1
    - [`loaded_identity(artifact, manifest, library)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L17) · C901 6
    - [`_validate_v2_contract(contract, *, grid=None, block_threads=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L41) · C901 10
    - [`_validate_profile_inventory(contract, events, ctas)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/operator_profile.py#L82) · C901 11

??? note "src/flagmega/runtime/profiling/profile_clock.py"

    [`src/flagmega/runtime/profiling/profile_clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/profile_clock.py#L1)

    A22 bounded integer checksum oracle and predeclared clock fit; no device jobs.

    **Functions and methods**

    - [`checksum(iterations, seed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/profile_clock.py#L10) · C901 4
    - [`fit_clock(samples, *, data_origin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/profile_clock.py#L23) · C901 9

??? note "src/flagmega/runtime/profiling/workspace_diagnostics.py"

    [`src/flagmega/runtime/profiling/workspace_diagnostics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L1)

    Typed, model-independent views over bufferized runtime memory pools.

    **Classes**

    - [`WorkspaceViewSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L23) · One logical buffer resolved to an entry-pool byte interval.
        - Fields `key: str`, `function: str`, `call_path: tuple[str, ...]`, `buffer: str`, `memory_space: str`, `byte_offset: int`, `byte_size: int`, `scalar_dtype: DType`, `shape: tuple[int, ...]`, `strides: tuple[int, ...]`, `live_start: int | None`, `live_end: int | None`

    **Functions and methods**

    - [`workspace_view_specs(plan: BufferPlan, *, entry: str) -> tuple[WorkspaceViewSpec, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L44) · C901 1 · Resolve the plan's default workspace through nested call frames.
    - [`memory_pool_view_specs(plan: BufferPlan, *, entry: str, memory_space: str, role: str | None=None) -> tuple[WorkspaceViewSpec, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L56) · C901 15 · Resolve one function-scoped SAT pool through nested call frames.
    - [`materialize_workspace_views(workspace, specs: tuple[WorkspaceViewSpec, ...], *, clone: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L181) · C901 1 · Compatibility wrapper for a single physical workspace scope.
    - [`materialize_memory_pool_views(pool, specs: tuple[WorkspaceViewSpec, ...], *, scope_count: int=1, scope_nbytes: int | None=None, clone: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L192) · C901 11 · Create typed views over every physical scope of one runtime pool.
    - [`_scalar_type(dtype) -> tuple[DType, tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L258) · C901 3
    - [`_dense_strides(shape: tuple[int, ...]) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L268) · C901 2
    - [`_view_byte_size(shape: tuple[int, ...], strides: tuple[int, ...], itemsize: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L277) · C901 3
    - [`_torch_dtype(torch, dtype: DType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L293) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/runtime/programs/__init__.py"

    [`src/flagmega/runtime/programs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/__init__.py#L1)

??? note "src/flagmega/runtime/programs/call_graph_runtime.py"

    [`src/flagmega/runtime/programs/call_graph_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1)

    Shared call-graph storage, validation, and execution lifecycle.

    **Classes**

    - [`_CapturedCallGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L242) · Bases `NamedTuple`
        - Fields `graph: object`, `bindings: tuple[object, ...]`, `stream: object`, `pre_graph: object = None`, `post_graph: object = None`, `native_graph: object = None`
    - [`BaseCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L251) · Bases `RuntimeModule` · Own the validated call ABI, runtime allocations, and invocation lifecycle.
        - Fields `_counter_slots = 0`, `_counter_argument_names = ()`, `_counter_values = None`, `_function_offset_affine = ()`, `_trust_verified = False`
        - [`__init__(self, artifact: Path, manifest: dict[str, object], ir_module, *, hal: DeviceHal | None=None, package_descriptor=None, trust_verified: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L260) · C901 17
        - [`prepared(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L448) · C901 1
        - [`external_arguments(self) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L452) · C901 1
        - [`bind_inputs(self, inputs: Mapping[str, object]) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L455) · C901 8 · Expand named entry tensors and bound state objects into the flat input ABI.
        - [`prepare_arguments(self) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L483) · C901 1 · The caller-owned values ``prepare`` takes positionally, in order.
        - [`load(self, device: str='cuda:0', *, shared_rdata=None, workspace=None) -> BaseCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L494) · C901 2 · Load weights and scratch, optionally binding caller-owned invocation scratch.
        - [`load_with_shared_rdata(self, device, shared_rdata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L504) · C901 1
        - [`captured_graph_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L508) · C901 1
        - [`memory_pool(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L511) · C901 1 · Return the bound device byte view for a published runtime pool.
        - [`_load_bucket_pools(self, device, *, shared_rdata, workspace_pools, graph_stream=None, shared_expert_bank=None, graph_pool=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L516) · C901 1
        - [`_structured_bank_external_writes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L523) · C901 1
        - [`_load(self, device, *, shared_rdata, workspace=None, workspace_pools=None, shared_expert_bank=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L539) · C901 4
        - [`_load_pools(self, device, shared_rdata, workspace, workspace_pools, shared_expert_bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L561) · C901 17
        - [`_load_bank_pools(self, device, shared_expert_bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L672) · C901 6
        - [`_allocate_bound_pool(self, storage, workspace, packet_lut, torch, device, nbytes, pools, name, shared_rdata, persistent, window_storage, q8_extension, zeroed_spaces, zeroed_role, pool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L718) · C901 14
        - [`prepare(self, *external_arguments) -> BaseCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L793) · C901 1
        - [`run_into(self, *external_arguments, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L797) · C901 3
        - [`diagnostic_workspace(self, *, clone: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L804) · C901 1 · Return views over the default lifetime pool (compatibility API).
        - [`diagnostic_memory_pools(self, *, clone: bool=False) -> dict[str, dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L818) · C901 4 · Return typed current-value views for every runtime lifetime pool.
        - [`_prepare_bound(self, values_by_buffer: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L868) · C901 1
        - [`_launch_bound(self, values_by_buffer: Mapping[str, object], *, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L871) · C901 1
        - [`_launch_bound_eager(self, values_by_buffer: Mapping[str, object], *, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L881) · C901 1
        - [`_external_values(self, values_by_buffer: Mapping[str, object]) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L884) · C901 3
        - [`_prepare_external(self, external_arguments: tuple[object, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L898) · C901 7
        - [`_launch_external_eager(self, external_arguments: tuple[object, ...], *, stream=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L936) · C901 2
        - [`_launch_external(self, external_arguments: tuple[object, ...], *, stream=None, capture_graph=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L944) · C901 4
        - [`_enqueue_bank_eager(self, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L960) · C901 3
        - [`_step_graph_key(torch, stream, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L970) · C901 4
        - [`_step_graph_enabled(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L983) · C901 1
        - [`_bank_graph_key(self, torch, stream, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L986) · C901 2
        - [`_bank_graph_capacity(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L993) · C901 1
        - [`_workspace_capture_guard(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L997) · C901 1
        - [`_replay_bank_step_graph(self, arguments) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1001) · C901 7
        - [`_replay_bank_graph_entry(self, key, entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1052) · C901 3
        - [`_prebound_bank_graph(self, arguments, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1062) · C901 2
        - [`_replay_prebound_bank_graph(self, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1071) · C901 3
        - [`_prebound_native_verify_graph(self, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1083) · C901 3 · Borrow the executable of a captured single-graph verification.
        - [`_replay_cached_bank_graph(self, key, graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1100) · C901 2
        - [`_clear_step_graphs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1108) · C901 4
        - [`_replay_step_graph(self, arguments, stream) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1122) · C901 11
        - [`_enqueue_external(self, external_arguments: tuple[object, ...], *, stream=None, dynamic_descriptors=None, kernel_indices=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1184) · C901 8
        - [`_sync_function_offset_tables(self, runtime_dims) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1216) · C901 6
        - [`_bank_submission(self, stream, *, skip_idle_wait=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1232) · C901 7
        - [`_bank_step_context(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1254) · C901 1
        - [`capture_expert_bank(self, *external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1257) · C901 4 · Capture a prepared bank invocation and retain all referenced addresses.
        - [`close(self, *, synchronize=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1277) · C901 2
        - [`_materialize_dynamic_tensor_descriptors(self, external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1284) · C901 2
        - [`_materialize_tensor_descriptors(self, external_arguments: tuple[object, ...], *, descriptor_specs: tuple[Mapping[str, object], ...] | None=None) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1291) · C901 2
        - [`_resolve_runtime_dims(self, bound_tensors_by_arg) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1311) · C901 1
        - [`_runtime_dims_for_arguments(self, external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1319) · C901 2
        - [`_validate_external_arguments(self, external_arguments: tuple[object, ...]) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1327) · C901 14
        - [`_load_split_serve_rdata(self, torch, device: str, expected_nbytes: int, rdata_desc: Mapping, shared_rdata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1375) · C901 7
        - [`_load_rdata(self, torch, device: str, expected_nbytes: int, *, shared_rdata=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1421) · C901 17
        - [`_map_readonly_file(self, torch, path: Path, *, offset: int, nbytes: int, device, total_nbytes: int | None=None, entries=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1507) · C901 2
        - [`_release_resources(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1534) · C901 8
        - [`_allocate_device_window(self, torch, device: str, nbytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1598) · C901 3 · Allocate one runtime pool as this process' FlagCX symmetric window.
        - [`_initialize_device_context(self, torch, device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1622) · C901 3 · Create the static FlagCX context required by chip/node lowering.
        - [`_device_hal(self) -> DeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1652) · C901 1
        - [`_capability_snapshot(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1657) · C901 2
        - [`run(self, *external_arguments, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1663) · C901 5 · For dynamic entries, allocate and return the outputs when given inputs alone.
        - [`_allocate_runtime_output(self, name, dims)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1683) · C901 2
        - [`_prepare_runtime_arguments(self, external_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1693) · C901 11
        - [`_prepare_backend(self, external_arguments) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1744) · C901 1
        - [`_launch_prepared(self, external_arguments, *, stream=None, dynamic_descriptors=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1747) · C901 1
        - [`_can_capture_backend(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1750) · C901 1
        - [`_release_backend(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1753) · C901 1
        - [`_has_readonly_device_layout(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1756) · C901 1
        - [`_transform_readonly_pool(self, pool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1759) · C901 1
        - [`bind_frozen_native(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1762) · C901 1
        - [`bind_diagnostic_resources(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1765) · C901 1
        - [`_bind_frozen_native(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1768) · C901 1
        - [`_bind_diagnostic_resources(self, context) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1771) · C901 1
    - [`_ExpertBankCapture`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1798) · A CUDA graph whose address lifetime is subordinate to its bank context.
        - [`__init__(self, owner, graph, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1801) · C901 1
        - [`replay(self, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1806) · C901 2
        - [`_reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1814) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1819) · C901 2

    **Functions and methods**

    - [`_map_readonly_rdata(torch, path, nbytes, offset, segment_nbytes, entries=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L48) · C901 4 · Map one verified rdata image read-only instead of copying it into RSS.
    - [`_copy_rdata_to_anonymous_huge_pages(image, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L78) · C901 6 · Experimental (FLAGMEGA_RDATA_ANON_THP=1): serve rdata from 2 MiB pages.
    - [`_rdata_memory_policy_from_env()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L122) · C901 2 · Per-tensor rdata memory policy selected by comma-separated name substrings.
    - [`_rdata_memory_actions(entries, policy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L142) · C901 7 · Pure selection of ``(kind, buffer, offset, nbytes)`` treatments per tensor.
    - [`_apply_rdata_memory_policy(mapping, entries, *, image_fd=None, policy=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L173) · C901 12 · Apply the selected per-tensor residency / huge-page policy to a mapping.
    - [`_stream_readonly_image(torch, path, offset: int, nbytes: int, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1776) · C901 3 · Copy a file segment to the device through one pinned buffer.

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.persistent_window`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/persistent_window.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.lifecycle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1)
    - [`flagmega.runtime.core.scalar`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/scalar.py#L1)
    - [`flagmega.runtime.entries.shape_unification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.entries.tensor_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_descriptor.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)
    - [`flagmega.runtime.hal.nvidia.async_submit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)
    - [`flagmega.runtime.memory.mapped_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L1)
    - [`flagmega.runtime.memory.shared_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1)
    - [`flagmega.runtime.memory.source_rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L1)
    - [`flagmega.runtime.profiling.workspace_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L1)
    - [`flagmega.runtime.programs.function_offsets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L1)

??? note "src/flagmega/runtime/programs/cpp_bundle_runtime.py"

    [`src/flagmega/runtime/programs/cpp_bundle_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L1)

    Multi-program C++ serve runtime sharing leading weights via MappedReadonlyPool.

    **Classes**

    - [`HostStagedCppBundleRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L18) · Coordinate a T=1 C++ decode runtime and fixed-T C++ prefill chunk runtimes.
        - Fields `result_kind = 'host_staged_logits_token_state'`
        - [`__init__(self, artifact: Path, manifest: Mapping[str, Any], decode_module: Any, programs: Sequence[tuple[int, Any]], *, leading_nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L23) · C901 2
        - [`_register_history_base(self, state: Any) -> tuple[tuple[Any, ...], tuple[Any, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L50) · C901 5
        - [`_history_base_for(self, state: Any) -> tuple[tuple[Any, ...], tuple[Any, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L74) · C901 2
        - [`device(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L81) · C901 1
        - [`_capacity(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L85) · C901 1
        - [`resource_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L89) · C901 1
        - [`captured_graph_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L93) · C901 1
        - [`_share_device_ngram_tables(self, device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L96) · C901 5
        - [`load(self, device: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L106) · C901 5
        - [`create_state(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L133) · C901 1
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L138) · C901 1
        - [`prepare(self, input_ids, state, *, logits=None, next_token=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L141) · C901 1
        - [`run_into(self, logits, next_token, input_ids, state, *, stream=None, capture_graph=True, token_value=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L146) · C901 1
        - [`read_next_token(self, token, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L152) · C901 1
        - [`_get_prefill_binding(self, chunk_size: int, prefill_rt: Any, state: Any)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L155) · C901 3
        - [`prefill_into(self, logits, next_token, tokens: Sequence[int], state, *, capture_graph: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L180) · C901 18
        - [`reset_state(self, state, *, preserve_graphs: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L268) · C901 3
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_bundle_runtime.py#L276) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.memory.mapped_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/mapped_readonly.py#L1)

??? note "src/flagmega/runtime/programs/cpp_programs.py"

    [`src/flagmega/runtime/programs/cpp_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L1)

    Verified native serial programs, typed binding, admission and frame lifetime.

    **Classes**

    - [`ProgramTrace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L42) · Bases `ctypes.Structure`
        - Fields `_fields_ = [('buffer', ctypes.c_uint64), ('capacity', ctypes.c_uint64), ('epoch', ctypes.c_uint64), ('entry_id', ctypes.c_uint32), ('invocation', ctypes.c_uint32)]`
    - [`CppProgramLibrary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L56)
        - [`__init__(self, path, manifest, *, library_sha256, source_path, source_sha256, library=None, profile=None, counter_epoch_plan=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L57) · C901 15
        - [`invalidate(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L152) · C901 1
        - [`prepare(self, *, device, capturing=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L156) · C901 6
        - [`_admit(self, entry, r, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L178) · C901 3
        - [`launch(self, entry, slots, stream, *, device, scratch=0, scratch_bytes=0, trace=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L193) · C901 6
        - [`validate_counter_epoch_plan(self, cells, rows, *, device, scratch, scratch_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L218) · C901 5 · CPU-only preflight, also used before controlled capture prefixes.
        - [`launch_counter_epoch_plan(self, cells, rows, result, stream, *, device, scratch, scratch_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L235) · C901 3
    - [`CounterEpochLaunchError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L248) · Bases `RuntimeContractError`
        - [`__init__(self, status, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L249) · C901 1
    - [`CppProgramFrame`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L322) · Runtime-owned typed cells/scratch retained until declared completion.
        - [`__init__(self, library, roots, *, device, scratch=0, scratch_bytes=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L329) · C901 2
        - [`bind(self, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L349) · C901 5
        - [`configure_trace(self, pointer, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L365) · C901 2
        - [`enqueue(self, stream, *, capturing=False, trace_epoch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L372) · C901 8
        - [`complete(self, wait, *, graph_released=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L404) · C901 2 · Called only outside capture with the owned execution's completion wait.
        - [`require_releasable(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L413) · C901 2
    - [`CppCounterEpochFrame`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L425) · Runtime-owned normal plan, with atomic bind/submission and owned graphs.
        - [`__init__(self, library, roots, *, device, scratch, scratch_bytes, keepalive)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L432) · C901 4
        - [`_exclusive(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L467) · C901 3
        - [`_healthy(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L477) · C901 2
        - [`_own_stream(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L483) · C901 3
        - [`_hold(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L490) · C901 1
        - [`_drop_hold_if_complete(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L494) · C901 4
        - [`_bind(self, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L510) · C901 6
        - [`_submit(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L527) · C901 2
        - [`submit(self, roots, stream, *, capturing=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L537) · C901 2
        - [`capture(self, roots, stream, torch, *, before=None, after=None, keepalive=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L548) · C901 9 · Capture original prefix, complete plan, and feedback on the owned stream.
        - [`_quarantine_cleanup_failure(self, error, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L590) · C901 3
        - [`synchronize(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L601) · C901 4 · Use the actual owned stream; callers cannot certify completion.
        - [`retire_graphs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L615) · C901 5 · Wait for all replays, then actually reset graphs, including failed capture.
        - [`require_releasable(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L638) · C901 2
        - [`release(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L645) · C901 2
    - [`_CppCounterEpochGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L657) · Only this wrapper's replay is supported; no public raw graph escape.
        - [`__init__(self, frame, graph, keepalive=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L659) · C901 1
        - [`replay(self, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L663) · C901 5
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L685) · C901 3

    **Functions and methods**

    - [`_hash_file(path, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L47) · C901 2
    - [`_pointer(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L254) · C901 3
    - [`bind_slots(bindings, roots, signature, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/cpp_programs.py#L264) · C901 16

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.native.program_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.counter_epoch_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/counter_epoch_plan.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/runtime/programs/dflash2_drafter.py"

    [`src/flagmega/runtime/programs/dflash2_drafter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L1)

    Single-sequence DFlash2 block drafter for NVIDIA SM120.

    **Classes**

    - [`DFlash2DraftPrefix`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L35)
        - Fields `keys: torch.Tensor`, `values: torch.Tensor`, `bounds: torch.Tensor`, `selector: tuple[torch.Tensor, ...]`, `minimum: int`, `end: int | None`, `vocabulary: tuple[int, ...]`, `next_slot: int`
    - [`DFlash2VocabMap`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L46) · Keep the base columns stable and admit unique out-of-base context IDs in FIFO order.
        - [`__init__(self, base_ids, *, vocab_size=VOCAB_SIZE, context_slots=CONTEXT_ROWS, prompt_tail=768)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L49) · C901 3
        - [`from_file(cls, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L63) · C901 2
        - [`ids(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L71) · C901 1
        - [`_validate(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L74) · C901 2
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L78) · C901 1
        - [`note_prompt(self, ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L83) · C901 10
        - [`_note_prompt_array(self, prompt)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L111) · C901 6
        - [`note_token(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L136) · C901 2
        - [`_rollback(self, changes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L148) · C901 3
    - [`DFlash2DrafterRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L244) · Own one committed sequence, reusable workspaces, and one captured draft graph.
        - [`load(cls, dflash2_dir, target_embed_fn_or_table, target_head_weights, draft_vocab_path=None, device='cuda:0', *, host_embedding=None, native_submission=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L255) · C901 7
        - [`__init__(self, device, vocab, embed, head, *, host_embedding=None, native_submission=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L286) · C901 2
        - [`_load_weights(self, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L319) · C901 8
        - [`_allocate(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L374) · C901 11
        - [`_publish_rows(self, changes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L461) · C901 2
        - [`_stream(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L484) · C901 3
        - [`_publish_context(self, changes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L491) · C901 5
        - [`note_prompt(self, ids, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L514) · C901 2 · Admit the latest unlisted prompt tokens and upload their rows.
        - [`note_token(self, token: int, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L526) · C901 2 · Admit one recent token and upload its head and selector rows.
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L539) · C901 2 · Clear committed coverage and dynamic vocabulary while preserving graph addresses.
        - [`snapshot_prefix(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L554) · C901 1
        - [`_prefix_selector_buffers(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L563) · C901 1
        - [`restore_prefix(self, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L572) · C901 2
        - [`_mma(self, x, weight, out, *, scales=None, tile=(16, 32, 32), wide=False, packed=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L586) · C901 1
        - [`_bf16_m8(self, x, weight, out, *, base=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L595) · C901 1
        - [`_q8(self, x, weight, out, *, swiglu=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L604) · C901 6
        - [`_commit_rows(self, taps, start_pos, tile, *, device_position=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L628) · C901 4
        - [`_commit_pass(self, taps, start_pos, min_pos, *, graph_stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L651) · C901 7
        - [`bind_verify_taps(self, taps)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L685) · C901 3 · Bind the session's stable BF16 tap output directly to the commit graph.
        - [`_replay_verify_commit(self, binding, start_pos, min_pos, tile, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L701) · C901 4
        - [`commit_taps(self, taps_bf16_or_fp32: torch.Tensor, start_pos: int, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L727) · C901 4 · Commit consecutive tap rows. Overwriting a retained prefix truncates its suffix.
        - [`commit_after(self, event, taps_bf16_or_fp32: torch.Tensor, start_pos: int, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L752) · C901 8 · Queue a tap commit behind a producer event on the dedicated commit stream.
        - [`_convolution_input(self, layer, side, *, normalized=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L791) · C901 2
        - [`_convolution_output(self, base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L796) · C901 1
        - [`_convolution_output_norm(self, base, norm, out, *, skip_anchor=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L802) · C901 1
        - [`_draft_pass(self, anchor, pos, out, confidence=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L808) · C901 4
        - [`_capture(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L853) · C901 2
        - [`has_native_draft(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L868) · C901 1
        - [`draft_device(self, anchor_dev_i32, pos_dev_i32, out_draft_dev_i32, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L872) · C901 7 · Replay the captured draft with device I/O.
        - [`stage_anchor(self, token, gather_into=None, *, gather_row_into=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L903) · C901 9 · Stage the accepted anchor while the target commits its own state.
        - [`draft(self, anchor_token_id: int, pos: int, *, stream=None, on_queued=None, defer_anchor=False) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L945) · C901 1 · Return seven greedy token IDs and admit the anchor into the vocabulary.
        - [`draft_with_confidence(self, anchor_token_id: int, pos: int, *, stream=None, on_queued=None, defer_anchor=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L951) · C901 1 · Return seven greedy token IDs and their top-16 selector probabilities.
        - [`_draft(self, anchor_token_id, pos, stream, on_queued, defer_anchor, *, with_confidence)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L956) · C901 7
        - [`_queue_draft(self, anchor, position, active)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L985) · C901 6

    **Functions and methods**

    - [`_kernels()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L157) · C901 1
    - [`_release_commit_words(event, _words)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L168) · C901 1
    - [`_row_int8(weight, device, *, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L174) · C901 3 · Symmetric INT8 with one scale per row or per group of 32 values.
    - [`_check_config(config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L201) · C901 4

    **Internal imports**

    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.dyn_conv2`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/dyn_conv2.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.gemm_m8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/gemm_m8.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.ring_attn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/ring_attn.py#L1)
    - [`flagmega.runtime.backends.triton.kernels.nvidia.sm120.dflash2.selector`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/kernels/nvidia/sm120/dflash2/selector.py#L1)
    - [`flagmega.runtime.hal.nvidia.async_submit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)

??? note "src/flagmega/runtime/programs/dflash2_speculative.py"

    [`src/flagmega/runtime/programs/dflash2_speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L1)

    Host-visible greedy generation with adaptive speculative verification.

    **Classes**

    - [`DFlash2SpeculativeSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L41) · Couple one target state to one drafter ring and reusable output buffers.
        - Fields `method = 'dflash2'`
        - [`load(cls, target_runtime, checkpoint, *, draft_vocab_path=None, target_head_path=None, max_context=4096)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L47) · C901 5 · Load the drafter using the target model's BF16 head and staged embeddings.
        - [`__init__(self, target_runtime, drafter_runtime, *, max_context=4096)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L73) · C901 5
        - [`reset(self, state, *, preserve_graphs=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L104) · C901 2
        - [`supports_length(self, prompt_length, output_length)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L110) · C901 1
        - [`warmup(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L115) · C901 2 · Prepare verification widths without carrying the warmup state into a request.
        - [`_prefill(self, prompt_tokens, state, *, require_logits=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L126) · C901 4
        - [`_stage_anchor(self, anchor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L150) · C901 4
        - [`_draft_with_pending_commit(self, draft, anchor, position, pending, state, observation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L157) · C901 6
        - [`prefill(self, prompt_tokens, state) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L180) · C901 1
        - [`generate(self, prompt_tokens, state, *, gen_len=128, check_logits=None, after_prefill=None, warmup_windows=False, on_token=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L185) · C901 2 · Generate verified tokens. An on_token callback may return true to stop.
        - [`_generate(self, prompt_tokens, state, gen_len, check_logits, after_prefill, warmup_windows, on_token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L196) · C901 18

    **Functions and methods**

    - [`longest_greedy_prefix(draft, verified)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L25) · C901 3 · Count consecutive proposals that agree with the target predictions.
    - [`_emit_verified_tokens(tokens, on_token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L33) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.programs.dflash2_drafter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_drafter.py#L1)
    - [`flagmega.runtime.programs.draft_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L1)

??? note "src/flagmega/runtime/programs/draft_policy.py"

    [`src/flagmega/runtime/programs/draft_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L1)

    Choose a speculative window using observed acceptance and round costs.

    **Classes**

    - [`DraftPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L17) · Estimate conditional acceptance from reached draft positions.
        - Fields `_SCALE_ALPHA = 0.2`, `_BASE_ALPHA = 0.15`, `_PRIOR_WEIGHT = 1.5`, `_STALE_ROUNDS = 64`, `_SPIKE_RATIO = 1.35`, `_ZERO_MISS_SLOPE = 0.05`
        - [`__init__(self, *, max_width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L27) · C901 2
        - [`on_new_request(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L42) · C901 1 · Reset acceptance calibration while retaining the measured width costs.
        - [`on_context_change(self, length, off_card_fraction, *, cpu_cold_enabled=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L47) · C901 3
        - [`_slope(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L62) · C901 2
        - [`_shape(self, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L68) · C901 1
        - [`seed_cost(self, width, elapsed_ms)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L71) · C901 4 · Record a steady-state warmup launch at this width.
        - [`_fresh(self, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L85) · C901 1
        - [`base(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L89) · C901 6
        - [`cost_ms(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L119) · C901 1
        - [`probability(self, confidence)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L123) · C901 1
        - [`choose(self, confidences, limit)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L127) · C901 4
        - [`observe(self, confidences, accepted, elapsed_ms)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L144) · C901 6

    **Functions and methods**

    - [`adaptive_window_enabled(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L12) · C901 1

??? note "src/flagmega/runtime/programs/function_offsets.py"

    [`src/flagmega/runtime/programs/function_offsets.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L1)

    Validate and own the immutable data for compact kernel-function calls.

    **Functions and methods**

    - [`validate_function_offset_tables(raw, *, existing_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L10) · C901 7
    - [`materialize_function_offset_tables(torch, specs, *, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L41) · C901 1 · Create tables before registering any FlagCX symmetric window.
    - [`materialize_function_offset_affine(torch, specs, *, device)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L52) · C901 3 · Materialize immutable (base, stride, symbol) triples for affine offset tables.
    - [`verify_function_offset_source(kernel, specs, *, existing_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/function_offsets.py#L67) · C901 4 · Bind launch metadata to the literal in the verified generated source.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

??? note "src/flagmega/runtime/programs/kernel_programs.py"

    [`src/flagmega/runtime/programs/kernel_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L1)

    Bind imported entry functions to the verified physical program ABI.

    **Functions and methods**

    - [`verified_kernel_programs(codegen, kernels, module, *, package=None, allow_launch_options=True, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L14) · C901 10
    - [`_launch_error(codegen, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L50) · C901 3
    - [`_verify_shared_entries(codegen, launches, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L59) · C901 6
    - [`verified_option_programs(codegen, kernels, module, *, package=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L78) · C901 1

    **Internal imports**

    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.abi.programs.shared_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L1)
    - [`flagmega.abi.programs.validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/programs/multi_bucket_runtime.py"

    [`src/flagmega/runtime/programs/multi_bucket_runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1)

    Dispatch compact runtime tensors over one readonly image and scratch arena.

    **Classes**

    - [`MultiBucketCallGraphRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L45) · Bases `RuntimeModule` · Own and serialize execution of bucket runtimes on a common device arena.
        - [`__init__(self, artifact, manifest, ir_module, abi, buckets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L48) · C901 1
        - [`bucket_ids(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L83) · C901 1
        - [`shared_rdata_nbytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L87) · C901 1
        - [`shared_workspace_nbytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L91) · C901 1
        - [`prepare_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L95) · C901 1
        - [`resource_report(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L99) · C901 1
        - [`bucket_runtime(self, bucket_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L102) · C901 1 · Inspect a child. Submit work through this runtime to order shared scratch.
        - [`load(self, device='cuda:0')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L106) · C901 12
        - [`_should_borrow_prefill_workspace(self, torch, device) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L197) · C901 6
        - [`_prefill_staging_slot_nbytes(self, tokens: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L218) · C901 3
        - [`_prefill_staging_nbytes(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L234) · C901 1
        - [`_bucket_metadata(self, bucket)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L240) · C901 4
        - [`_prefill_auxiliary_specs(self, tokens, *, bucket=None, external_taps=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L254) · C901 2
        - [`_prefill_tap_rows(self, tokens, bucket)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L265) · C901 1
        - [`_prefill_auxiliary_nbytes(self, tokens, *, bucket=None, external_taps=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L269) · C901 1
        - [`_build_prefill_borrow_plans(self) -> dict[str, dict[str, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L273) · C901 4
        - [`_workspace_nbytes_for(self, bucket_id: str, tokens: int | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L306) · C901 4
        - [`_dynamic_prefill_borrow_plan(self, bucket_id: str, tokens: int, *, external_taps=False) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L323) · C901 5
        - [`_workspace_pool_views(self, bucket_id: str, slab, *, tokens: int | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L360) · C901 4
        - [`select_bucket(self, runtime_dims) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L377) · C901 3
        - [`_infer_dims(self, arguments, indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L386) · C901 2
        - [`bucket_for_inputs(self, *inputs) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L392) · C901 1
        - [`_allocate_output(self, index, dims)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L395) · C901 1
        - [`_arguments_with_outputs(self, inputs, dims)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L404) · C901 3
        - [`run(self, *inputs, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L417) · C901 1
        - [`run_into(self, *arguments, stream=None, cuda_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L422) · C901 1
        - [`_submit(self, bucket_id, arguments, *, dims=None, stream=None, cuda_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L426) · C901 10
        - [`close(self, *, synchronize=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L465) · C901 3
        - [`_release_resources(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L473) · C901 2
    - [`HostStagedMultiBucketRuntime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L483) · Bases `MultiBucketCallGraphRuntime` · Stage a causal prompt and hand the same state to the decode graph.
        - Fields `result_kind = 'host_staged_logits_token_state'`
        - [`__init__(self, artifact, manifest, ir_module, abi, buckets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L488) · C901 8
        - [`create_state(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L554) · C901 1
        - [`create_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L557) · C901 1
        - [`run_cli_steps(self, step_inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L560) · C901 1
        - [`has_dflash2_verify(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L564) · C901 1
        - [`supports_adaptive_verify(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L568) · C901 1
        - [`cpu_cold_enabled(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L572) · C901 1
        - [`off_card_expert_fraction(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L577) · C901 2
        - [`bind_verify_head(self, head, compute_logits=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L588) · C901 1 · Bind the SM120 head launcher to this artifact's shared readonly image.
        - [`_get_helper_cubin_bundle(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L593) · C901 2
        - [`_release_resources(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L601) · C901 2
        - [`verify_head_weights(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L611) · C901 4 · View the DP4A head codes and scales in the shared readonly allocation.
        - [`context_capacity(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L635) · C901 1
        - [`gather_token_embeddings(self, tokens, *, out=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L638) · C901 1 · Read selected host-backed token embeddings as BF16 rows.
        - [`gather_token_embedding_into(self, token, destination)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L648) · C901 2 · Copy one host token embedding into a writable byte view.
        - [`native_draft_submission(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L655) · C901 1
        - [`prefix_checkpoint_interval(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L660) · C901 1 · Bound replay while using the same prefill partition on cold and cached requests.
        - [`prefill_checkpoint_block_sizes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L666) · C901 2
        - [`snapshot_prefix(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L676) · C901 1
        - [`restore_prefix(self, state, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L682) · C901 1
        - [`reset_state(self, state, *, preserve_graphs=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L688) · C901 5
        - [`read_next_token(self, token, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L705) · C901 1
        - [`_host_submission(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L709) · C901 4
        - [`prepare(self, input_ids, state, *, logits=None, next_token=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L731) · C901 2
        - [`run_into(self, logits, next_token, input_ids, state, *, stream=None, capture_graph=True, token_value=None, require_logits=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L740) · C901 5
        - [`_prefill_chunks(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L766) · C901 4
        - [`_prefill_chunk_size(self, count, tail_borrow, *, direct_taps)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L778) · C901 5
        - [`_direct_prefill_taps(self, count, taps, *, chunk=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L793) · C901 2
        - [`_borrow_prefill_slabs(self, tail_borrow, chunks, peak_chunk, direct_taps, resources)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L800) · C901 8
        - [`prefill_into(self, logits, next_token, prompt_tokens, state, *, dflash_taps_out=None, require_logits=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L842) · C901 12 · Prefill state and predict the next token, optionally omitting logits when taps are requested.
        - [`_release_prefill_workspace(self, tail_borrow)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L922) · C901 1
        - [`_restore_verify_workspace(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L929) · C901 3
        - [`_prefill_via_verify(self, logits, next_token, tokens, state, *, dflash_taps_out=None, require_logits=False, capture_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L945) · C901 8
        - [`_prefill_chunk(self, logits, next_token, chunk, ids, rows, state, context_size, *, auxiliary_slab=None, direct_taps=None, require_logits=True, warmup_prompt_tokens=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1002) · C901 5
        - [`_prefill_auxiliaries(self, size, *, bucket=None, storage=None, direct_taps=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1032) · C901 3
        - [`_validate_taps(self, taps, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1047) · C901 2
        - [`_require_committed(self, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1053) · C901 3
        - [`_flush_verify_gdn(state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1062) · C901 2
        - [`_verify_transaction(self, runtime, logits, state, active_tokens=LEGACY_VERIFY_TOKENS)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1070) · C901 4
        - [`_verify_input_ids(self, draft_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1089) · C901 5
        - [`verify_into(self, logits, next_tokens_8, dflash_taps_8, draft_ids_8, state, *, preseed_ids=None, on_taps=None, host_result=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1105) · C901 14 · Verify a window of input IDs, including its anchor, into caller-owned outputs.
        - [`_verify_graph_references(self, state, transaction, staging)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1161) · C901 1
        - [`_submit_cached_verify(self, runtime, state, transaction, taps, output, host_result, slot)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1167) · C901 5
        - [`_submit_verify(self, runtime, state, transaction, ids, rows, taps, *, capture_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1198) · C901 6
        - [`_run_verify_head(self, transaction, ids, hidden, output, preseed_ids, *, host_output=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1226) · C901 8
        - [`_commit_verify_prefix(state, n_keep, *, lazy_gdn=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1253) · C901 1
        - [`commit_verify(self, n_keep, accepted_tokens, state, *, stream=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L1263) · C901 5 · Advance the live state through the verified input prefix.

    **Functions and methods**

    - [`_allocate_aligned_bytes(torch, nbytes: int, device: str, alignment: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/multi_bucket_runtime.py#L37) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.backends.triton.verify_state_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/verify_state_runtime.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.lifecycle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/lifecycle.py#L1)
    - [`flagmega.runtime.entries.shape_unification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/shape_unification.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.memory.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1)
    - [`flagmega.runtime.memory.shared_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/shared_readonly.py#L1)
    - [`flagmega.runtime.programs.draft_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/draft_policy.py#L1)
    - [`flagmega.runtime.programs.verify_transaction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L1)

??? note "src/flagmega/runtime/programs/program_arguments.py"

    [`src/flagmega/runtime/programs/program_arguments.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L1)

    No-copy per-invocation projection into a shared GPU function ABI.

    **Classes**

    - [`_OffsetPointer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L8) · Keep a Triton pointer's backing allocation alive across rebasing.
        - Fields `__slots__ = ('_base', '_offset', 'dtype')`
        - [`__init__(self, base, offset, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L13) · C901 1
        - [`data_ptr(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L18) · C901 1
        - [`host_address(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L22) · C901 1
        - [`nbytes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L26) · C901 1
    - [`BoundProgram`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L78) · Own scratch per invocation while sharing the compiled specialization.
        - Fields `sequence_kind = None`
        - [`__init__(self, prepared, bindings, dynamic_indices, root_dynamic_indices, *, static_roots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L83) · C901 1
        - [`for_sequence(self, entry, pools)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L91) · C901 4 · Reproject only the mutable roots selected by the compiler for this entry.
        - [`launch_sequence(self, *args, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L109) · C901 1
        - [`__getattr__(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L112) · C901 1
        - [`launch(self, *arguments, stream=None, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L115) · C901 2

    **Functions and methods**

    - [`_project_pointer(value, offset, dtype, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L31) · C901 6
    - [`project_arguments(bindings, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_arguments.py#L49) · C901 8

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/programs/program_dag.py"

    [`src/flagmega/runtime/programs/program_dag.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L1)

    Fixed fork/join execution with per-program scratch and resource admission.

    **Classes**

    - [`ProgramDAG`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L88)
        - [`__init__(self, specs, prepared, *, device, target, hal=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L89) · C901 5
        - [`_verify_external_aliases(self, arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L130) · C901 6
        - [`launch(self, external_arguments, descriptors, *, stream=None, grids=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L143) · C901 9

    **Functions and methods**

    - [`_architecture_name(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L21) · C901 1
    - [`verify_joint_resources(specs, prepared, sm_count, *, target='nvidia-sm90', max_threads_per_sm=2048, max_blocks_per_sm=32, warp_size=32, warpgroup_warps=4, cta_shared_overhead_bytes=1024)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_dag.py#L26) · C901 8 · Bound each SM resource over the actual dependency/stream frontiers.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)
    - [`flagmega.runtime.programs.program_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_resources.py#L1)

??? note "src/flagmega/runtime/programs/program_resources.py"

    [`src/flagmega/runtime/programs/program_resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_resources.py#L1)

    Exact weighted concurrency bounds over a program execution partial order.

    **Functions and methods**

    - [`maximum_antichain_weight(ancestors, weights)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/program_resources.py#L8) · C901 17 · Return the largest summed weight of mutually unordered programs.

??? note "src/flagmega/runtime/programs/speculative.py"

    [`src/flagmega/runtime/programs/speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L1)

    Greedy prefix acceptance for transactional batched verification backends.

    **Classes**

    - [`SpeculativeStep`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L15)
        - Fields `tokens: tuple[int, ...]`, `accepted: int`, `drafted: int`, `verified_rows: int`

    **Functions and methods**

    - [`longest_greedy_prefix(drafted, verified)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L22) · C901 4 · verified&#91;i&#93; predicts the next token after input row i.
    - [`speculative_step(target, draft, pending_token, *, k=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/speculative.py#L32) · C901 7 · Consume one pending token, return an accepted prefix plus correction.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/runtime/programs/verify_transaction.py"

    [`src/flagmega/runtime/programs/verify_transaction.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L1)

    Reusable launch buffers and events for one verification width.

    **Classes**

    - [`VerifyTransaction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L12) · Hold stable graph addresses and order the verify and commit streams.
        - [`__init__(self, outputs, logits, packed_q8_bytes, *, external_head, tokens=LEGACY_VERIFY_TOKENS, graph_pool=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L15) · C901 1
        - [`next_staging_slot(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L43) · C901 1
        - [`cached_graph(self, phase, bindings, stream, *, mode=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L48) · C901 4
        - [`replay(self, phase, bindings, launch, *, mode=None, stable_bindings=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L61) · C901 5
        - [`seed_buffer(self, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L91) · C901 2
        - [`wait_for_commit(self, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/verify_transaction.py#L98) · C901 2

    **Internal imports**

    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)
    - [`flagmega.runtime.hal.nvidia.async_submit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/nvidia/async_submit.py#L1)

??? note "src/flagmega/runtime/states/__init__.py"

    [`src/flagmega/runtime/states/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/__init__.py#L1)

    Tensor state exports for runtime callers.

    **Internal imports**

    - [`flagmega.ir.schemas.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/dsa_indexer.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime.states.composite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1)
    - [`flagmega.runtime.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/dsa_indexer.py#L1)
    - [`flagmega.runtime.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/gdn.py#L1)
    - [`flagmega.runtime.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1)
    - [`flagmega.runtime.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)
    - [`flagmega.runtime.states.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1)

??? note "src/flagmega/runtime/states/composite.py"

    [`src/flagmega/runtime/states/composite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L1)

    Composite decode state and its physical tensor bindings.

    **Classes**

    - [`CompositeModelState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L18) · Persistent state composed from first-class KDA and paged-cache objects.
        - Fields `kda: KdaState`, `paged: PagedAttentionState`, `next_kda: KdaState`, `dsa: DsaIndexerState | None = None`
        - [`tensor_states(self) -> dict[object, tuple[object, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L27) · C901 1 · Compatibility view; new callers should use ``state.kda``.
        - [`next_tensor_states(self) -> dict[object, tuple[object, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L35) · C901 1 · Compatibility view; new callers should use ``state.next_kda``.

    **Functions and methods**

    - [`_materialized_state_type(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L46) · C901 4
    - [`_dsa_state_values(state: DsaIndexerState) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L56) · C901 1
    - [`_dsa_state_config_from_entry(ir_module, value_id) -> DsaIndexerStateConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L60) · C901 3
    - [`_paged_state_values(state: PagedAttentionState) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/composite.py#L74) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/dsa_indexer.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.runtime.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/dsa_indexer.py#L1)
    - [`flagmega.runtime.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1)
    - [`flagmega.runtime.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)

??? note "src/flagmega/runtime/states/dsa_indexer.py"

    [`src/flagmega/runtime/states/dsa_indexer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/dsa_indexer.py#L1)

    Runtime dsa indexer state exports.

    **Internal imports**

    - [`flagmega.abi.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L1)

??? note "src/flagmega/runtime/states/entry_configs.py"

    [`src/flagmega/runtime/states/entry_configs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L1)

    Derive recurrent and cache configurations from typed entry signatures.

    **Functions and methods**

    - [`_gdn_state_config_from_entry(ir_module) -> GatedDeltaNetStateConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L20) · C901 9
    - [`_paged_state_config_from_entry(ir_module) -> PagedAttentionStateConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/entry_configs.py#L80) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime.entries.tensor_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/entries/tensor_abi.py#L1)

??? note "src/flagmega/runtime/states/gdn.py"

    [`src/flagmega/runtime/states/gdn.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/gdn.py#L1)

    Runtime gdn state exports.

    **Internal imports**

    - [`flagmega.abi.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1)

??? note "src/flagmega/runtime/states/kda.py"

    [`src/flagmega/runtime/states/kda.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1)

    Runtime kda state exports.

    **Internal imports**

    - [`flagmega.abi.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L1)

??? note "src/flagmega/runtime/states/paged_attention.py"

    [`src/flagmega/runtime/states/paged_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/paged_attention.py#L1)

    Runtime paged attention state exports.

    **Internal imports**

    - [`flagmega.abi.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)

??? note "src/flagmega/runtime/states/recurrent.py"

    [`src/flagmega/runtime/states/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L1)

    Recurrent state containers and constructors for runtime entry interfaces.

    **Classes**

    - [`GatedDeltaNetState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/recurrent.py#L15)
        - Fields `convolution: object`, `recurrent: object`

    **Internal imports**

    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/kda.py#L1)
    - [`flagmega.runtime.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/gdn.py#L1)
    - [`flagmega.runtime.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/states/kda.py#L1)
