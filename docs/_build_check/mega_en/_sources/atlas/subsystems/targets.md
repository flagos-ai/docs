# Targets (L4)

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
  n6["flagmega.targets"]
  n7["flagmega.targets.amd"]
  n8["flagmega.targets.amd.capability"]
  n9["flagmega.targets.amd.gfx1100"]
  n10["flagmega.targets.amd.gfx1151"]
  n11["flagmega.targets.amd.gfx1201"]
  n12["flagmega.targets.amd.machine"]
  n13["flagmega.targets.ascend"]
  n14["flagmega.targets.ascend.c220"]
  n15["flagmega.targets.ascend.capability"]
  n16["flagmega.targets.ascend.machine"]
  n17["flagmega.targets.core"]
  n18["flagmega.targets.core.base"]
  n19["flagmega.targets.core.execution_programs"]
  n20["flagmega.targets.core.geometry"]
  n21["flagmega.targets.core.machine"]
  n22["flagmega.targets.core.package"]
  n23["flagmega.targets.core.selection"]
  n24["flagmega.targets.core.topology"]
  n25["flagmega.targets.cpu"]
  n26["flagmega.targets.cpu.aarch64"]
  n27["flagmega.targets.enflame"]
  n28["flagmega.targets.enflame.capability"]
  n29["flagmega.targets.enflame.gcu400"]
  n30["flagmega.targets.enflame.machine"]
  n31["flagmega.targets.espressif"]
  n32["flagmega.targets.espressif.esp32p4"]
  n33["flagmega.targets.ftt"]
  n34["flagmega.targets.ftt.ftt"]
  n35["flagmega.targets.ftt.options"]
  n36["flagmega.targets.ftt.pyftt"]
  n37["flagmega.targets.ftt.pyftt_split"]
  n38["flagmega.targets.ftt.triton_policies"]
  n39["flagmega.targets.hexagon"]
  n40["flagmega.targets.hexagon.capability"]
  n41["flagmega.targets.hexagon.machine"]
  n42["flagmega.targets.hexagon.target"]
  n43["flagmega.targets.hexagon.v73"]
  n44["flagmega.targets.hexagon.v81"]
  n45["flagmega.targets.iluvatar"]
  n46["flagmega.targets.iluvatar.bi_v150"]
  n47["flagmega.targets.iluvatar.capability"]
  n48["flagmega.targets.iluvatar.machine"]
  n49["flagmega.targets.iluvatar.mr100"]
  n50["flagmega.targets.nvidia"]
  n51["flagmega.targets.nvidia.capability"]
  n52["flagmega.targets.nvidia.distributed_providers"]
  n53["flagmega.targets.nvidia.launch"]
  n54["flagmega.targets.nvidia.machine"]
  n55["flagmega.targets.nvidia.memory"]
  n56["flagmega.targets.nvidia.package"]
  n57["flagmega.targets.nvidia.shared_layout"]
  n58["flagmega.targets.nvidia.sm120"]
  n59["flagmega.targets.nvidia.sm89"]
  n60["flagmega.targets.nvidia.sm90"]
  n61["flagmega.targets.nvidia.verifier"]
  n62["flagmega.targets.nvidia.workspaces"]
  n63["flagmega.targets.spacemit"]
  n64["flagmega.targets.spacemit.k3"]
  n5 -->|3| n6
  n5 -->|1| n24
  n5 -->|1| n36
  n6 -->|1| n18
  n7 -->|1| n8
  n7 -->|1| n12
  n8 -->|1| n0
  n9 -->|1| n1
  n9 -->|1| n12
  n9 -->|1| n35
  n9 -->|1| n36
  n10 -->|1| n1
  n10 -->|1| n12
  n10 -->|1| n35
  n10 -->|1| n36
  n11 -->|1| n1
  n11 -->|1| n12
  n11 -->|1| n35
  n11 -->|1| n36
  n12 -->|1| n0
  n12 -->|3| n1
  n12 -->|4| n3
  n12 -->|1| n4
  n12 -->|1| n8
  n12 -->|1| n23
  n12 -->|1| n24
  n12 -->|1| n35
  n12 -->|1| n53
  n12 -->|1| n55
  n12 -->|1| n56
  n12 -->|1| n57
  n12 -->|1| n61
  n12 -->|1| n62
  n13 -->|1| n15
  n13 -->|1| n16
  n14 -->|2| n1
  n14 -->|5| n3
  n14 -->|1| n13
  n14 -->|1| n24
  n14 -->|1| n35
  n14 -->|1| n36
  n14 -->|1| n58
  n15 -->|1| n0
  n16 -->|1| n0
  n16 -->|3| n1
  n16 -->|1| n2
  n16 -->|2| n3
  n16 -->|1| n15
  n16 -->|1| n23
  n16 -->|1| n24
  n16 -->|1| n35
  n16 -->|1| n55
  n16 -->|1| n56
  n16 -->|1| n57
  n16 -->|1| n61
  n16 -->|1| n62
  n18 -->|1| n1
  n18 -->|1| n6
  n19 -->|1| n0
  n19 -->|7| n1
  n19 -->|6| n2
  n19 -->|2| n4
  n20 -->|1| n0
  n20 -->|1| n1
  n20 -->|1| n3
  n20 -->|1| n23
  n20 -->|1| n35
  n20 -->|1| n53
  n20 -->|1| n55
  n20 -->|1| n56
  n20 -->|1| n61
  n20 -->|1| n62
  n21 -->|2| n1
  n21 -->|1| n24
  n21 -->|1| n35
  n22 -->|1| n0
  n22 -->|3| n2
  n23 -->|1| n0
  n23 -->|2| n1
  n24 -->|1| n0
  n24 -->|2| n1
  n24 -->|1| n2
  n24 -->|1| n3
  n26 -->|1| n0
  n26 -->|2| n1
  n26 -->|1| n2
  n26 -->|1| n20
  n26 -->|1| n35
  n26 -->|1| n36
  n26 -->|1| n46
  n26 -->|1| n48
  n27 -->|1| n28
  n27 -->|1| n29
  n27 -->|1| n30
  n28 -->|1| n0
  n29 -->|1| n1
  n29 -->|1| n28
  n29 -->|1| n30
  n29 -->|1| n35
  n29 -->|1| n36
  n30 -->|2| n1
  n30 -->|1| n3
  n30 -->|1| n28
  n30 -->|1| n35
  n30 -->|1| n53
  n30 -->|1| n54
  n30 -->|1| n57
  n32 -->|2| n0
  n32 -->|2| n1
  n32 -->|3| n3
  n32 -->|1| n22
  n32 -->|1| n23
  n32 -->|1| n35
  n32 -->|1| n36
  n34 -->|1| n0
  n34 -->|3| n1
  n34 -->|1| n2
  n34 -->|13| n3
  n34 -->|2| n4
  n34 -->|1| n35
  n34 -->|1| n38
  n35 -->|1| n0
  n35 -->|1| n1
  n36 -->|1| n1
  n36 -->|3| n3
  n36 -->|3| n4
  n36 -->|1| n19
  n36 -->|1| n21
  n36 -->|1| n34
  n36 -->|1| n35
  n36 -->|1| n37
  n37 -->|1| n1
  n37 -->|1| n3
  n38 -->|1| n1
  n38 -->|3| n3
  n39 -->|1| n40
  n39 -->|1| n41
  n39 -->|1| n42
  n40 -->|1| n0
  n41 -->|1| n0
  n41 -->|2| n1
  n41 -->|2| n3
  n41 -->|1| n4
  n41 -->|1| n23
  n41 -->|1| n35
  n41 -->|1| n40
  n41 -->|1| n53
  n41 -->|1| n55
  n41 -->|1| n56
  n41 -->|1| n57
  n41 -->|1| n61
  n41 -->|1| n62
  n42 -->|1| n0
  n42 -->|1| n35
  n42 -->|1| n36
  n42 -->|1| n40
  n42 -->|1| n41
  n43 -->|1| n39
  n44 -->|1| n39
  n45 -->|1| n46
  n45 -->|1| n47
  n45 -->|1| n48
  n46 -->|5| n1
  n46 -->|1| n35
  n46 -->|1| n36
  n46 -->|1| n47
  n46 -->|1| n48
  n47 -->|1| n0
  n48 -->|1| n1
  n48 -->|1| n3
  n48 -->|1| n20
  n48 -->|1| n35
  n48 -->|1| n46
  n48 -->|1| n47
  n48 -->|1| n57
  n49 -->|1| n46
  n49 -->|1| n47
  n49 -->|1| n48
  n50 -->|1| n51
  n50 -->|1| n53
  n50 -->|1| n54
  n50 -->|1| n55
  n50 -->|1| n56
  n50 -->|1| n61
  n50 -->|1| n62
  n51 -->|1| n0
  n52 -->|1| n0
  n52 -->|1| n1
  n52 -->|2| n3
  n52 -->|1| n4
  n53 -->|1| n0
  n54 -->|2| n1
  n54 -->|1| n20
  n54 -->|1| n24
  n54 -->|1| n35
  n54 -->|1| n51
  n54 -->|1| n57
  n55 -->|1| n1
  n55 -->|1| n3
  n55 -->|1| n51
  n56 -->|1| n22
  n57 -->|1| n4
  n58 -->|3| n0
  n58 -->|21| n1
  n58 -->|7| n2
  n58 -->|10| n3
  n58 -->|4| n4
  n58 -->|1| n24
  n58 -->|1| n36
  n58 -->|1| n51
  n58 -->|1| n52
  n58 -->|1| n54
  n59 -->|1| n1
  n59 -->|1| n24
  n59 -->|1| n35
  n59 -->|1| n36
  n59 -->|1| n50
  n59 -->|1| n54
  n60 -->|2| n0
  n60 -->|12| n1
  n60 -->|3| n2
  n60 -->|11| n3
  n60 -->|1| n4
  n60 -->|1| n24
  n60 -->|1| n35
  n60 -->|1| n36
  n60 -->|1| n38
  n60 -->|1| n50
  n60 -->|1| n52
  n60 -->|1| n54
  n60 -->|1| n58
  n61 -->|1| n0
  n61 -->|3| n1
  n61 -->|1| n2
  n61 -->|3| n3
  n61 -->|1| n35
  n61 -->|1| n51
  n61 -->|1| n56
  n62 -->|2| n1
  n64 -->|2| n0
  n64 -->|7| n1
  n64 -->|1| n2
  n64 -->|4| n3
  n64 -->|1| n4
  n64 -->|1| n22
  n64 -->|1| n23
  n64 -->|1| n35
  n64 -->|1| n36
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_FttTarget["FttTarget"]
  C0_FttTarget : +name
  C0_FttTarget : +policy_version
  C0_FttTarget : +codegen_platform
  C0_FttTarget : +codegen_architecture
  C0_FttTarget : +specializes_buckets_before_fusion
  C0_FttTarget : +supports_symbolic_checkpoints
  C0_FttTarget : +pre_post_ops_rules()
  C0_FttTarget : +implementation_catalog()
  C0_FttTarget : +execution_domain_policy()
  C0_FttTarget : +prepare_pre_vectorize()
  C0_FttTarget : +prepare_distribution_domains()
  C0_FttTarget : +prepare_before_hoist()
  C0_FttTarget : +pack_sibling_projections()
  C0_FttTarget : +form_dsa_attention()
  C0_FttTarget : +fuse_shared_expert_and_inject()
  C0_FttTarget : +iq4_q8_preparation_policy()
  C0_FttTarget : +run_extension_stage()
  C0_FttTarget : +prepare_pre_tir_proposal()
  C0_FttTarget : +prepare_constant_cse()
  C0_FttTarget : +fuse_target_distributed_ops()
  C0_FttTarget : +canonicalize_tir_weights()
  C0_FttTarget : +plan_execution_programs()
  C0_FttTarget : +with_bufferize_opt_level()
  C0_FttTarget : +propose_vectorization()
  C0_FttTarget : +apply_vectorization()
  C0_FttTarget : +register_auto_vectorize_rules()
  C0_FttTarget : +register_pack_propagation_rules()
  C0_FttTarget : +distributed_placements()
  C0_FttTarget : +register_auto_distributed_candidate_providers()
  C0_FttTarget : +distributed_reshard_realization_policy()
  C0_FttTarget : +distributed_reshard_cost_model()
  C0_FttTarget : +distributed_operation_cost_model()
  C0_FttTarget : +auto_distribute()
  C0_FttTarget : +propose_distribution()
  C0_FttTarget : +apply_distribution()
  C0_FttTarget : +propose_packing()
  C0_FttTarget : +apply_packing()
  C0_FttTarget : +register_post_auto_packing_passes()
  C0_FttTarget : +register_post_decompose_passes()
  C0_FttTarget : +register_pre_vectorize_passes()
  C0_FttTarget : +register_post_auto_distributed_passes()
  C0_FttTarget : +register_pre_tir_proposal_passes()
  C0_FttTarget : +register_package_planning_passes()
  C0_FttTarget : +register_pre_bufferization_passes()
  C0_FttTarget : +register_post_synchronization_passes()
  C0_FttTarget : +propose_tir()
  C0_FttTarget : +lower_to_tir()
  C0_FttTarget : +launch_geometry_candidates()
  C0_FttTarget : +propose_microkernels()
  C0_FttTarget : +plan_storage_alignments()
  C0_FttTarget : +select_microkernels()
  C0_FttTarget : +plan_launch()
  C0_FttTarget : +plan_codegen_package()
  C0_FttTarget : +bufferize()
  C0_FttTarget : +plan_function_memory()
  C0_FttTarget : +plan_memory_synchronization()
  C0_FttTarget : +add_default_selections()
  C0_FttTarget : +verify()
  class C1_FttTargetMachine["FttTargetMachine"]
  C1_FttTargetMachine : +name
  C1_FttTargetMachine : +policy_version
  C1_FttTargetMachine : +codegen_platform
  C1_FttTargetMachine : +codegen_architecture
  C1_FttTargetMachine : +capability
  C1_FttTargetMachine : +topology
  C1_FttTargetMachine : +default_ftt_options()
  C1_FttTargetMachine : +triton_implementation_model()
  C1_FttTargetMachine : +bufferization_options()
  C1_FttTargetMachine : +distributed_reshard_cost_model()
  C1_FttTargetMachine : +distributed_operation_cost_model()
  C1_FttTargetMachine : +selection_policy()
  C1_FttTargetMachine : +annotate_workspaces()
  C1_FttTargetMachine : +plan_launch()
  C1_FttTargetMachine : +plan_codegen_package()
  C1_FttTargetMachine : +verify()
  class C2_CandidateCapability["CandidateCapability"]
  C2_CandidateCapability : +supports()
  class C3_FttTargetOptions["FttTargetOptions"]
  C3_FttTargetOptions : +placements
  C3_FttTargetOptions : +vector_lane_bytes
  C3_FttTargetOptions : +vector_max_axes
  C3_FttTargetOptions : +packing_vector_bytes
  C3_FttTargetOptions : +packing_k_pack
  C3_FttTargetOptions : +to_data()
  C3_FttTargetOptions : +from_data()
  class C4_FttExecutionDomainPolicy["FttExecutionDomainPolicy"]
  C4_FttExecutionDomainPolicy : +target
  C4_FttExecutionDomainPolicy : +supports_ordinary_dense_decode()
  C4_FttExecutionDomainPolicy : +supports_ordinary_decode()
  C4_FttExecutionDomainPolicy : +prepare_ordinary_decode_graph()
  class C5_IluvatarBiV150Capability["IluvatarBiV150Capability"]
  C5_IluvatarBiV150Capability : +schema
  C5_IluvatarBiV150Capability : +compute_capability
  C5_IluvatarBiV150Capability : +warp_size
  C5_IluvatarBiV150Capability : +max_threads_per_block
  C5_IluvatarBiV150Capability : +max_threads_per_sm
  C5_IluvatarBiV150Capability : +max_registers_per_sm
  C5_IluvatarBiV150Capability : +features()
  C5_IluvatarBiV150Capability : +missing()
  C5_IluvatarBiV150Capability : +supports()
  C5_IluvatarBiV150Capability : +to_data()
  C5_IluvatarBiV150Capability : +to_snapshot()
  C5_IluvatarBiV150Capability : +from_data()
  class C6_Sm90Capability["Sm90Capability"]
  C6_Sm90Capability : +compute_major
  C6_Sm90Capability : +schema
  C6_Sm90Capability : +supported_program_compile_options
  C6_Sm90Capability : +compute_capability
  C6_Sm90Capability : +warp_size
  C6_Sm90Capability : +max_threads_per_block
  C6_Sm90Capability : +supports_program_compile_option()
  C6_Sm90Capability : +features()
  C6_Sm90Capability : +missing()
  C6_Sm90Capability : +supports()
  C6_Sm90Capability : +to_data()
  C6_Sm90Capability : +to_snapshot()
  C6_Sm90Capability : +from_data()
  class C7__AmdRdnaMachine["_AmdRdnaMachine"]
  C7__AmdRdnaMachine : +codegen_platform
  C7__AmdRdnaMachine : +forms_interleaved_projection
  C7__AmdRdnaMachine : +_COOPERATIVE_MAX_WARPS
  C7__AmdRdnaMachine : +_RDNA_PARAMETERS
  C7__AmdRdnaMachine : +roofline_topology()
  C7__AmdRdnaMachine : +default_ftt_options()
  C7__AmdRdnaMachine : +paged_attention_split_plan()
  C7__AmdRdnaMachine : +distributed_reshard_realization_policy()
  C7__AmdRdnaMachine : +pre_vectorization_rewrite()
  C7__AmdRdnaMachine : +triton_implementation_model()
  C7__AmdRdnaMachine : +bufferization_options()
  C7__AmdRdnaMachine : +distributed_reshard_cost_model()
  C7__AmdRdnaMachine : +distributed_operation_cost_model()
  C7__AmdRdnaMachine : +selection_policy()
  C7__AmdRdnaMachine : +annotate_workspaces()
  C7__AmdRdnaMachine : +plan_launch()
  C7__AmdRdnaMachine : +plan_codegen_package()
  C7__AmdRdnaMachine : +verify()
  class C8_FttGeometryMachine["FttGeometryMachine"]
  C8_FttGeometryMachine : +forms_interleaved_projection
  C8_FttGeometryMachine : +bufferization_options()
  C8_FttGeometryMachine : +distributed_reshard_cost_model()
  C8_FttGeometryMachine : +selection_policy()
  C8_FttGeometryMachine : +annotate_workspaces()
  C8_FttGeometryMachine : +plan_launch()
  C8_FttGeometryMachine : +plan_codegen_package()
  C8_FttGeometryMachine : +verify()
  class C9_CapabilitySelectionPolicy["CapabilitySelectionPolicy"]
  C9_CapabilitySelectionPolicy : +policy_identity
  C9_CapabilitySelectionPolicy : +choose_default()
  C9_CapabilitySelectionPolicy : +add_defaults()
  class C10_PyFttTarget["PyFttTarget"]
  C10_PyFttTarget : +backend_name
  C10_PyFttTarget : +pre_post_ops_rules()
  C10_PyFttTarget : +register_package_planning_passes()
  C10_PyFttTarget : +plan_execution_programs()
  C10_PyFttTarget : +propose_vectorization()
  C10_PyFttTarget : +verify()
  C10_PyFttTarget : +register_post_auto_packing_passes()
  class C11_HexagonTarget["HexagonTarget"]
  C11_HexagonTarget : +default_capability
  C11_HexagonTarget : +entry_parameter_pack_views
  C11_HexagonTarget : +combines_add_norm_stats
  C11_HexagonTarget : +implementation_catalog()
  class C12_IluvatarBiV150Target["IluvatarBiV150Target"]
  C12_IluvatarBiV150Target : +machine_type
  C12_IluvatarBiV150Target : +name
  C12_IluvatarBiV150Target : +policy_version
  C12_IluvatarBiV150Target : +prepare_distribution_domains()
  C12_IluvatarBiV150Target : +single_cta_diagnostic()
  class C13__IluvatarTargetConfiguration["_IluvatarTargetConfiguration"]
  C13__IluvatarTargetConfiguration : +with_config()
  C13__IluvatarTargetConfiguration : +with_placement()
  C13__IluvatarTargetConfiguration : +for_profile()
  class C14_IluvatarBiV150Machine["IluvatarBiV150Machine"]
  C14_IluvatarBiV150Machine : +capability_type
  C14_IluvatarBiV150Machine : +name
  C14_IluvatarBiV150Machine : +policy_version
  C14_IluvatarBiV150Machine : +codegen_platform
  C14_IluvatarBiV150Machine : +codegen_architecture
  C14_IluvatarBiV150Machine : +triton_implementation_model()
  C14_IluvatarBiV150Machine : +default_ftt_options()
  C14_IluvatarBiV150Machine : +distributed_operation_cost_model()
  C14_IluvatarBiV150Machine : +memory_synchronization_protocol()
  class C15_NvidiaSm90Machine["NvidiaSm90Machine"]
  C15_NvidiaSm90Machine : +name
  C15_NvidiaSm90Machine : +policy_version
  C15_NvidiaSm90Machine : +codegen_platform
  C15_NvidiaSm90Machine : +codegen_architecture
  C15_NvidiaSm90Machine : +default_ftt_options()
  C15_NvidiaSm90Machine : +triton_implementation_model()
  C15_NvidiaSm90Machine : +memory_synchronization_protocol()
  C15_NvidiaSm90Machine : +distributed_operation_cost_model()
  class C16_AmdCapability["AmdCapability"]
  C16_AmdCapability : +gfx_arch
  C16_AmdCapability : +warp_size
  C16_AmdCapability : +max_threads_per_block
  C16_AmdCapability : +max_threads_per_sm
  C16_AmdCapability : +max_registers_per_sm
  C16_AmdCapability : +max_shared_memory_bytes
  C16_AmdCapability : +package_profile()
  C16_AmdCapability : +features()
  C16_AmdCapability : +missing()
  C16_AmdCapability : +supports()
  C16_AmdCapability : +to_data()
  C16_AmdCapability : +to_snapshot()
  C16_AmdCapability : +from_data()
  class C17_Ascend910Capability["Ascend910Capability"]
  C17_Ascend910Capability : +schema
  C17_Ascend910Capability : +supports_planar_q4
  C17_Ascend910Capability : +arch
  C17_Ascend910Capability : +cube_core_num
  C17_Ascend910Capability : +vector_core_num
  C17_Ascend910Capability : +warp_size
  C17_Ascend910Capability : +package_profile()
  C17_Ascend910Capability : +features()
  C17_Ascend910Capability : +missing()
  C17_Ascend910Capability : +supports()
  C17_Ascend910Capability : +to_data()
  C17_Ascend910Capability : +to_snapshot()
  C17_Ascend910Capability : +from_data()
  class C18_DeviceTopologyProfile["DeviceTopologyProfile"]
  C18_DeviceTopologyProfile : +profile_id
  C18_DeviceTopologyProfile : +sm_count
  C18_DeviceTopologyProfile : +l2_cache_bytes
  C18_DeviceTopologyProfile : +dram_bandwidth_gbps
  C18_DeviceTopologyProfile : +clock_mhz
  C18_DeviceTopologyProfile : +warpgroup_warps
  C18_DeviceTopologyProfile : +to_data()
  C18_DeviceTopologyProfile : +from_data()
  class C19_CpuAarch64Capability["CpuAarch64Capability"]
  C19_CpuAarch64Capability : +compute_capability
  C19_CpuAarch64Capability : +warp_size
  C19_CpuAarch64Capability : +max_threads_per_block
  C19_CpuAarch64Capability : +max_threads_per_sm
  C19_CpuAarch64Capability : +max_registers_per_sm
  C19_CpuAarch64Capability : +max_shared_memory_bytes
  C19_CpuAarch64Capability : +package_profile()
  C19_CpuAarch64Capability : +features()
  C19_CpuAarch64Capability : +missing()
  C19_CpuAarch64Capability : +supports()
  C19_CpuAarch64Capability : +to_data()
  C19_CpuAarch64Capability : +from_data()
  class C20_EnflameGcu400Capability["EnflameGcu400Capability"]
  C20_EnflameGcu400Capability : +schema
  C20_EnflameGcu400Capability : +package_profile
  C20_EnflameGcu400Capability : +compute_capability
  C20_EnflameGcu400Capability : +clusters
  C20_EnflameGcu400Capability : +sips_per_cluster
  C20_EnflameGcu400Capability : +warp_size
  C20_EnflameGcu400Capability : +sip_count()
  C20_EnflameGcu400Capability : +features()
  C20_EnflameGcu400Capability : +missing()
  C20_EnflameGcu400Capability : +supports()
  C20_EnflameGcu400Capability : +to_data()
  C20_EnflameGcu400Capability : +to_snapshot()
  C20_EnflameGcu400Capability : +from_data()
  class C21_EspressifEsp32p4Capability["EspressifEsp32p4Capability"]
  C21_EspressifEsp32p4Capability : +package_profile
  C21_EspressifEsp32p4Capability : +warp_size
  C21_EspressifEsp32p4Capability : +max_threads_per_block
  C21_EspressifEsp32p4Capability : +max_shared_memory_bytes
  C21_EspressifEsp32p4Capability : +max_registers_per_sm
  C21_EspressifEsp32p4Capability : +to_snapshot()
  C21_EspressifEsp32p4Capability : +features()
  C21_EspressifEsp32p4Capability : +supports()
  class C22_PyFttTargetOptions["PyFttTargetOptions"]
  C22_PyFttTargetOptions : +block_cyclic_block_bytes
  C22_PyFttTargetOptions : +to_data()
  C22_PyFttTargetOptions : +from_ftt_options()
  C22_PyFttTargetOptions : +from_data()
  class C23_HexagonCapability["HexagonCapability"]
  C23_HexagonCapability : +arch
  C23_HexagonCapability : +max_shared_memory_bytes
  C23_HexagonCapability : +hvx_vector_bytes
  C23_HexagonCapability : +hmx_input_formats
  C23_HexagonCapability : +warp_size
  C23_HexagonCapability : +max_threads_per_block
  C23_HexagonCapability : +target_name()
  C23_HexagonCapability : +package_profile()
  C23_HexagonCapability : +features()
  C23_HexagonCapability : +missing()
  C23_HexagonCapability : +supports()
  C23_HexagonCapability : +to_data()
  C23_HexagonCapability : +from_data()
  class C24_IluvatarTargetConfig["IluvatarTargetConfig"]
  C24_IluvatarTargetConfig : +qkv_pipeline_stages
  C24_IluvatarTargetConfig : +qkv_block_n
  C24_IluvatarTargetConfig : +enable_qkv_pipeline
  C24_IluvatarTargetConfig : +from_env_or_defaults()
  class C25_Sm89Capability["Sm89Capability"]
  C25_Sm89Capability : +compute_capability
  C25_Sm89Capability : +warp_size
  C25_Sm89Capability : +max_threads_per_block
  C25_Sm89Capability : +max_threads_per_sm
  C25_Sm89Capability : +max_registers_per_sm
  C25_Sm89Capability : +max_shared_memory_bytes
  C25_Sm89Capability : +features()
  C25_Sm89Capability : +missing()
  C25_Sm89Capability : +supports()
  C25_Sm89Capability : +to_data()
  C25_Sm89Capability : +to_snapshot()
  C25_Sm89Capability : +from_data()
  class C26_Sm120Capability["Sm120Capability"]
  C26_Sm120Capability : +compute_major
  C26_Sm120Capability : +supported_program_compile_options
  C26_Sm120Capability : +schema
  C26_Sm120Capability : +compute_capability
  C26_Sm120Capability : +max_threads_per_sm
  C26_Sm120Capability : +max_shared_memory_bytes
  class C27_SpacemitK3Capability["SpacemitK3Capability"]
  C27_SpacemitK3Capability : +package_profile
  C27_SpacemitK3Capability : +warp_size
  C27_SpacemitK3Capability : +max_threads_per_block
  C27_SpacemitK3Capability : +max_shared_memory_bytes
  C27_SpacemitK3Capability : +max_registers_per_sm
  C27_SpacemitK3Capability : +to_snapshot()
  C27_SpacemitK3Capability : +features()
  C27_SpacemitK3Capability : +supports()
  class C28_AmdGfx1100Target["AmdGfx1100Target"]
  C28_AmdGfx1100Target : +name
  C28_AmdGfx1100Target : +policy_version
  C28_AmdGfx1100Target : +codegen_platform
  C28_AmdGfx1100Target : +codegen_architecture
  C28_AmdGfx1100Target : +with_placement()
  class C29_AmdGfx1151Target["AmdGfx1151Target"]
  C29_AmdGfx1151Target : +name
  C29_AmdGfx1151Target : +policy_version
  C29_AmdGfx1151Target : +codegen_platform
  C29_AmdGfx1151Target : +codegen_architecture
  C29_AmdGfx1151Target : +implementation_catalog()
  C29_AmdGfx1151Target : +register_post_decompose_passes()
  C29_AmdGfx1151Target : +with_placement()
  class C30_AmdGfx1201Target["AmdGfx1201Target"]
  C30_AmdGfx1201Target : +name
  C30_AmdGfx1201Target : +policy_version
  C30_AmdGfx1201Target : +codegen_platform
  C30_AmdGfx1201Target : +codegen_architecture
  C30_AmdGfx1201Target : +with_placement()
  class C31_AmdGfx1100Machine["AmdGfx1100Machine"]
  class C32_AmdGfx1151Machine["AmdGfx1151Machine"]
  C32_AmdGfx1151Machine : +supports_rms_norm_rope
  C32_AmdGfx1151Machine : +distributed_split_candidate_provider()
  C32_AmdGfx1151Machine : +bufferization_options()
  C32_AmdGfx1151Machine : +triton_implementation_model()
  class C33_AmdGfx1201Machine["AmdGfx1201Machine"]
  class C34_Ascend910Target["Ascend910Target"]
  C34_Ascend910Target : +name
  C34_Ascend910Target : +policy_version
  C34_Ascend910Target : +codegen_platform
  C34_Ascend910Target : +codegen_architecture
  C34_Ascend910Target : +ordinary_decode
  C34_Ascend910Target : +with_placement()
  C34_Ascend910Target : +with_topology()
  C34_Ascend910Target : +propose_distribution()
  C34_Ascend910Target : +auto_distribute()
  C34_Ascend910Target : +form_dsa_attention()
  C34_Ascend910Target : +pack_sibling_projections()
  C34_Ascend910Target : +register_post_decompose_passes()
  C34_Ascend910Target : +fuse_shared_expert_and_inject()
  C34_Ascend910Target : +canonicalize_tir_weights()
  C34_Ascend910Target : +fuse_target_distributed_ops()
  class C35_AscendSelectionPolicy["AscendSelectionPolicy"]
  C35_AscendSelectionPolicy : +choose_default()
  C0_FttTarget <|-- C10_PyFttTarget
  C10_PyFttTarget <|-- C11_HexagonTarget
  C13__IluvatarTargetConfiguration <|-- C12_IluvatarBiV150Target
  C10_PyFttTarget <|-- C12_IluvatarBiV150Target
  C8_FttGeometryMachine <|-- C14_IluvatarBiV150Machine
  C8_FttGeometryMachine <|-- C15_NvidiaSm90Machine
  C3_FttTargetOptions <|-- C22_PyFttTargetOptions
  C6_Sm90Capability <|-- C26_Sm120Capability
  C10_PyFttTarget <|-- C28_AmdGfx1100Target
  C10_PyFttTarget <|-- C29_AmdGfx1151Target
  C10_PyFttTarget <|-- C30_AmdGfx1201Target
  C7__AmdRdnaMachine <|-- C31_AmdGfx1100Machine
  C7__AmdRdnaMachine <|-- C32_AmdGfx1151Machine
  C7__AmdRdnaMachine <|-- C33_AmdGfx1201Machine
  C10_PyFttTarget <|-- C34_Ascend910Target
  C9_CapabilitySelectionPolicy <|-- C35_AscendSelectionPolicy
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/targets/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1) | `flagmega.targets` | 176 | 0 | 2 | 4 | 1 | 3 |
| [`src/flagmega/targets/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/__init__.py#L1) | `flagmega.targets.amd` | 21 | 0 | 0 | 0 | 2 | 0 |
| [`src/flagmega/targets/amd/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L1) | `flagmega.targets.amd.capability` | 150 | 1 | 11 | 2 | 1 | 7 |
| [`src/flagmega/targets/amd/gfx1100/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/__init__.py#L1) | `flagmega.targets.amd.gfx1100` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/amd/gfx1100/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/target.py#L1) | `flagmega.targets.amd.gfx1100` | 46 | 1 | 2 | 0 | 4 | 2 |
| [`src/flagmega/targets/amd/gfx1151/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/__init__.py#L1) | `flagmega.targets.amd.gfx1151` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/targets/amd/gfx1151/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L1) | `flagmega.targets.amd.gfx1151` | 55 | 1 | 4 | 1 | 4 | 2 |
| [`src/flagmega/targets/amd/gfx1201/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/__init__.py#L1) | `flagmega.targets.amd.gfx1201` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/amd/gfx1201/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/target.py#L1) | `flagmega.targets.amd.gfx1201` | 46 | 1 | 2 | 0 | 4 | 2 |
| [`src/flagmega/targets/amd/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1) | `flagmega.targets.amd.machine` | 328 | 5 | 23 | 4 | 19 | 6 |
| [`src/flagmega/targets/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/__init__.py#L1) | `flagmega.targets.ascend` | 8 | 0 | 0 | 1 | 2 | 0 |
| [`src/flagmega/targets/ascend/c220/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/__init__.py#L1) | `flagmega.targets.ascend.c220` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/ascend/c220/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L1) | `flagmega.targets.ascend.c220` | 114 | 1 | 12 | 0 | 12 | 2 |
| [`src/flagmega/targets/ascend/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L1) | `flagmega.targets.ascend.capability` | 74 | 1 | 8 | 2 | 1 | 8 |
| [`src/flagmega/targets/ascend/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L1) | `flagmega.targets.ascend.machine` | 273 | 2 | 17 | 1 | 16 | 16 |
| [`src/flagmega/targets/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/__init__.py#L1) | `flagmega.targets.core` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/core/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L1) | `flagmega.targets.core.base` | 34 | 0 | 3 | 1 | 2 | 2 |
| [`src/flagmega/targets/core/execution_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L1) | `flagmega.targets.core.execution_programs` | 645 | 0 | 15 | 1 | 16 | 18 |
| [`src/flagmega/targets/core/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L1) | `flagmega.targets.core.geometry` | 135 | 1 | 7 | 3 | 10 | 3 |
| [`src/flagmega/targets/core/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L1) | `flagmega.targets.core.machine` | 67 | 1 | 10 | 1 | 4 | 1 |
| [`src/flagmega/targets/core/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L1) | `flagmega.targets.core.package` | 142 | 0 | 1 | 3 | 4 | 14 |
| [`src/flagmega/targets/core/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1) | `flagmega.targets.core.selection` | 112 | 2 | 3 | 6 | 3 | 5 |
| [`src/flagmega/targets/core/topology.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1) | `flagmega.targets.core.topology` | 327 | 1 | 12 | 9 | 5 | 10 |
| [`src/flagmega/targets/cpu/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/__init__.py#L1) | `flagmega.targets.cpu` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/cpu/aarch64/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/__init__.py#L1) | `flagmega.targets.cpu.aarch64` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/cpu/aarch64/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L1) | `flagmega.targets.cpu.aarch64` | 374 | 3 | 20 | 0 | 9 | 7 |
| [`src/flagmega/targets/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/__init__.py#L1) | `flagmega.targets.enflame` | 9 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/targets/enflame/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L1) | `flagmega.targets.enflame.capability` | 181 | 1 | 8 | 3 | 1 | 7 |
| [`src/flagmega/targets/enflame/gcu400/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/__init__.py#L1) | `flagmega.targets.enflame.gcu400` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/enflame/gcu400/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L1) | `flagmega.targets.enflame.gcu400` | 49 | 1 | 2 | 1 | 5 | 2 |
| [`src/flagmega/targets/enflame/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L1) | `flagmega.targets.enflame.machine` | 159 | 1 | 7 | 2 | 8 | 6 |
| [`src/flagmega/targets/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/__init__.py#L1) | `flagmega.targets.espressif` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/espressif/esp32p4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/__init__.py#L1) | `flagmega.targets.espressif.esp32p4` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/espressif/esp32p4/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L1) | `flagmega.targets.espressif.esp32p4` | 24 | 1 | 3 | 1 | 0 | 1 |
| [`src/flagmega/targets/espressif/esp32p4/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L1) | `flagmega.targets.espressif.esp32p4` | 67 | 1 | 11 | 1 | 10 | 4 |
| [`src/flagmega/targets/espressif/esp32p4/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L1) | `flagmega.targets.espressif.esp32p4` | 30 | 1 | 3 | 0 | 3 | 2 |
| [`src/flagmega/targets/ftt/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/__init__.py#L1) | `flagmega.targets.ftt` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/ftt/ftt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L1) | `flagmega.targets.ftt.ftt` | 445 | 1 | 56 | 1 | 22 | 14 |
| [`src/flagmega/targets/ftt/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1) | `flagmega.targets.ftt.options` | 135 | 2 | 7 | 23 | 2 | 6 |
| [`src/flagmega/targets/ftt/pyftt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1) | `flagmega.targets.ftt.pyftt` | 168 | 1 | 8 | 14 | 12 | 2 |
| [`src/flagmega/targets/ftt/pyftt_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L1) | `flagmega.targets.ftt.pyftt_split` | 79 | 1 | 6 | 1 | 2 | 6 |
| [`src/flagmega/targets/ftt/triton_policies.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L1) | `flagmega.targets.ftt.triton_policies` | 60 | 1 | 4 | 2 | 4 | 5 |
| [`src/flagmega/targets/hexagon/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/__init__.py#L1) | `flagmega.targets.hexagon` | 17 | 0 | 0 | 2 | 3 | 0 |
| [`src/flagmega/targets/hexagon/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L1) | `flagmega.targets.hexagon.capability` | 97 | 1 | 8 | 3 | 1 | 4 |
| [`src/flagmega/targets/hexagon/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L1) | `flagmega.targets.hexagon.machine` | 143 | 2 | 13 | 2 | 15 | 3 |
| [`src/flagmega/targets/hexagon/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L1) | `flagmega.targets.hexagon.target` | 46 | 1 | 2 | 1 | 5 | 2 |
| [`src/flagmega/targets/hexagon/v73/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/__init__.py#L1) | `flagmega.targets.hexagon.v73` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/targets/hexagon/v73/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/target.py#L1) | `flagmega.targets.hexagon.v73` | 14 | 1 | 0 | 1 | 1 | 0 |
| [`src/flagmega/targets/hexagon/v81/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/__init__.py#L1) | `flagmega.targets.hexagon.v81` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/targets/hexagon/v81/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/target.py#L1) | `flagmega.targets.hexagon.v81` | 14 | 1 | 0 | 1 | 1 | 0 |
| [`src/flagmega/targets/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/__init__.py#L1) | `flagmega.targets.iluvatar` | 9 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/targets/iluvatar/bi_v150/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/__init__.py#L1) | `flagmega.targets.iluvatar.bi_v150` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/iluvatar/bi_v150/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1) | `flagmega.targets.iluvatar.bi_v150` | 137 | 2 | 8 | 4 | 9 | 13 |
| [`src/flagmega/targets/iluvatar/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1) | `flagmega.targets.iluvatar.capability` | 114 | 1 | 7 | 4 | 1 | 7 |
| [`src/flagmega/targets/iluvatar/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1) | `flagmega.targets.iluvatar.machine` | 120 | 2 | 8 | 4 | 7 | 4 |
| [`src/flagmega/targets/iluvatar/mr100/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/__init__.py#L1) | `flagmega.targets.iluvatar.mr100` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/iluvatar/mr100/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/target.py#L1) | `flagmega.targets.iluvatar.mr100` | 23 | 3 | 0 | 0 | 3 | 0 |
| [`src/flagmega/targets/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/__init__.py#L1) | `flagmega.targets.nvidia` | 25 | 0 | 0 | 2 | 7 | 0 |
| [`src/flagmega/targets/nvidia/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1) | `flagmega.targets.nvidia.capability` | 260 | 2 | 15 | 5 | 1 | 7 |
| [`src/flagmega/targets/nvidia/distributed_providers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L1) | `flagmega.targets.nvidia.distributed_providers` | 72 | 3 | 6 | 2 | 5 | 3 |
| [`src/flagmega/targets/nvidia/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1) | `flagmega.targets.nvidia.launch` | 39 | 0 | 1 | 5 | 1 | 7 |
| [`src/flagmega/targets/nvidia/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1) | `flagmega.targets.nvidia.machine` | 114 | 2 | 7 | 5 | 7 | 3 |
| [`src/flagmega/targets/nvidia/memory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1) | `flagmega.targets.nvidia.memory` | 48 | 0 | 1 | 5 | 3 | 1 |
| [`src/flagmega/targets/nvidia/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1) | `flagmega.targets.nvidia.package` | 22 | 0 | 2 | 6 | 1 | 2 |
| [`src/flagmega/targets/nvidia/shared_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1) | `flagmega.targets.nvidia.shared_layout` | 20 | 0 | 0 | 6 | 1 | 0 |
| [`src/flagmega/targets/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/__init__.py#L1) | `flagmega.targets.nvidia.sm120` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/nvidia/sm120/decode_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/decode_policy.py#L1) | `flagmega.targets.nvidia.sm120` | 13 | 0 | 1 | 1 | 2 | 1 |
| [`src/flagmega/targets/nvidia/sm120/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/__init__.py#L1) | `flagmega.targets.nvidia.sm120` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L1) | `flagmega.targets.nvidia.sm120` | 115 | 0 | 4 | 1 | 5 | 17 |
| [`src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L1) | `flagmega.targets.nvidia.sm120` | 141 | 0 | 5 | 1 | 4 | 18 |
| [`src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L1) | `flagmega.targets.nvidia.sm120` | 284 | 0 | 10 | 2 | 9 | 15 |
| [`src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py#L1) | `flagmega.targets.nvidia.sm120` | 23 | 0 | 1 | 2 | 3 | 5 |
| [`src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L1) | `flagmega.targets.nvidia.sm120` | 159 | 0 | 4 | 1 | 6 | 17 |
| [`src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L1) | `flagmega.targets.nvidia.sm120` | 101 | 1 | 6 | 1 | 5 | 5 |
| [`src/flagmega/targets/nvidia/sm120/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L1) | `flagmega.targets.nvidia.sm120` | 301 | 3 | 19 | 0 | 23 | 8 |
| [`src/flagmega/targets/nvidia/sm89/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/__init__.py#L1) | `flagmega.targets.nvidia.sm89` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/nvidia/sm89/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L1) | `flagmega.targets.nvidia.sm89` | 76 | 1 | 3 | 0 | 6 | 2 |
| [`src/flagmega/targets/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/__init__.py#L1) | `flagmega.targets.nvidia.sm90` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/nvidia/sm90/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/__init__.py#L1) | `flagmega.targets.nvidia.sm90` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L1) | `flagmega.targets.nvidia.sm90` | 206 | 0 | 10 | 1 | 4 | 15 |
| [`src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L1) | `flagmega.targets.nvidia.sm90` | 161 | 0 | 5 | 1 | 3 | 18 |
| [`src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py#L1) | `flagmega.targets.nvidia.sm90` | 39 | 0 | 1 | 1 | 4 | 4 |
| [`src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L1) | `flagmega.targets.nvidia.sm90` | 224 | 2 | 7 | 0 | 8 | 17 |
| [`src/flagmega/targets/nvidia/sm90/pdl_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L1) | `flagmega.targets.nvidia.sm90` | 149 | 1 | 5 | 1 | 8 | 18 |
| [`src/flagmega/targets/nvidia/sm90/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L1) | `flagmega.targets.nvidia.sm90` | 231 | 1 | 14 | 0 | 14 | 6 |
| [`src/flagmega/targets/nvidia/verifier.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1) | `flagmega.targets.nvidia.verifier` | 504 | 0 | 11 | 5 | 11 | 16 |
| [`src/flagmega/targets/nvidia/workspaces.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1) | `flagmega.targets.nvidia.workspaces` | 19 | 0 | 1 | 5 | 2 | 1 |
| [`src/flagmega/targets/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/__init__.py#L1) | `flagmega.targets.spacemit` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/__init__.py#L1) | `flagmega.targets.spacemit.k3` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/targets/spacemit/k3/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L1) | `flagmega.targets.spacemit.k3` | 24 | 1 | 3 | 1 | 0 | 1 |
| [`src/flagmega/targets/spacemit/k3/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L1) | `flagmega.targets.spacemit.k3` | 67 | 1 | 11 | 1 | 10 | 4 |
| [`src/flagmega/targets/spacemit/k3/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/__init__.py#L1) | `flagmega.targets.spacemit.k3` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/targets/spacemit/k3/passes/pack_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L1) | `flagmega.targets.spacemit.k3` | 462 | 1 | 22 | 2 | 7 | 10 |
| [`src/flagmega/targets/spacemit/k3/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L1) | `flagmega.targets.spacemit.k3` | 44 | 1 | 5 | 0 | 5 | 2 |

## Module inventory

??? note "src/flagmega/targets/__init__.py"

    [`src/flagmega/targets/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1)

    FlagMega target registry.

    **Functions and methods**

    - [`_register_builtin_targets() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L97) · C901 3
    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L108) · C901 2

    **Internal imports**

    - [`flagmega.targets.core.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L1)

??? note "src/flagmega/targets/amd/__init__.py"

    [`src/flagmega/targets/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/__init__.py#L1)

    AMD RDNA FlagMega target machine package (FlagMega-on-Radeon).

    **Internal imports**

    - [`flagmega.targets.amd.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L1)
    - [`flagmega.targets.amd.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1)

??? note "src/flagmega/targets/amd/capability.py"

    [`src/flagmega/targets/amd/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L1)

    Typed AMD RDNA machine capabilities used by selection and verification.

    **Classes**

    - [`AmdCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L20)
        - Fields `gfx_arch: str = 'gfx1100'`, `warp_size: int = 32`, `max_threads_per_block: int = 1024`, `max_threads_per_sm: int = 2048`, `max_registers_per_sm: int = 65536`, `max_shared_memory_bytes: int = 65536`, `supports_wmma: bool = True`, `supports_fp8: bool = False`, `supports_fp8_mma: bool = False`, `supports_async_copy: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = False`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L39) · C901 7
        - [`package_profile(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L71) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L78) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L95) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L99) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L102) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L122) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> AmdCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L126) · C901 2

    **Functions and methods**

    - [`gfx1100_capability() -> AmdCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L135) · C901 1 · Radeon PRO W7900 — RDNA3, wave32, 64 KB LDS, WMMA (no FP8 matrix).
    - [`gfx1151_capability() -> AmdCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L140) · C901 1 · Radeon 8060S (Ryzen AI Max+ 395 / Strix Halo) — RDNA3.5, wave32, 64 KB LDS, WMMA.
    - [`gfx1201_capability() -> AmdCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L145) · C901 1 · Radeon AI PRO R9700 — RDNA4, wave32, 64 KB LDS, WMMA + FP8.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/amd/gfx1100/__init__.py"

    [`src/flagmega/targets/amd/gfx1100/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/__init__.py#L1)

??? note "src/flagmega/targets/amd/gfx1100/target.py"

    [`src/flagmega/targets/amd/gfx1100/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/target.py#L1)

    PyFTT target facade for an AMD RDNA3 (gfx1100 / W7900) machine.

    **Classes**

    - [`AmdGfx1100Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/target.py#L15) · Bases `PyFttTarget`
        - Fields `name = 'amd-gfx1100'`, `policy_version = 'pyftt-amd-gfx1100/v0'`, `codegen_platform = 'amd'`, `codegen_architecture = 'gfx1100'`
        - [`__init__(self, capability=None, *, options: FttTargetOptions | None=None, triton_implementation_model=None, **policies) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/target.py#L21) · C901 1
        - [`with_placement(self, placement: Placement) -> AmdGfx1100Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1100/target.py#L34) · C901 2 · Return the same RDNA policy with one explicit block placement.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.amd.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/targets/amd/gfx1151/__init__.py"

    [`src/flagmega/targets/amd/gfx1151/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/__init__.py#L1)

    AMD gfx1151 (RDNA 3.5 / Strix Halo) target package.

    **Internal imports**

    - [`flagmega.targets.amd.gfx1151.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L1)

??? note "src/flagmega/targets/amd/gfx1151/target.py"

    [`src/flagmega/targets/amd/gfx1151/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L1)

    PyFTT target facade for an AMD RDNA3.5 (gfx1151 / Radeon 8060S) machine.

    **Classes**

    - [`AmdGfx1151Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L15) · Bases `PyFttTarget`
        - Fields `name = 'amd-gfx1151'`, `policy_version = 'pyftt-amd-gfx1151/v0'`, `codegen_platform = 'amd'`, `codegen_architecture = 'gfx1151'`
        - [`__init__(self, capability=None, *, options: FttTargetOptions | None=None, triton_implementation_model=None, **policies) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L21) · C901 1
        - [`implementation_catalog(self, backend_name: str | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L34) · C901 2
        - [`register_post_decompose_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L40) · C901 1
        - [`with_placement(self, placement: Placement) -> AmdGfx1151Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1151/target.py#L47) · C901 2 · Return the same RDNA policy with one explicit block placement.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.amd.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/targets/amd/gfx1201/__init__.py"

    [`src/flagmega/targets/amd/gfx1201/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/__init__.py#L1)

??? note "src/flagmega/targets/amd/gfx1201/target.py"

    [`src/flagmega/targets/amd/gfx1201/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/target.py#L1)

    PyFTT target facade for an AMD RDNA4 (gfx1201 / R9700) machine.

    **Classes**

    - [`AmdGfx1201Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/target.py#L15) · Bases `PyFttTarget`
        - Fields `name = 'amd-gfx1201'`, `policy_version = 'pyftt-amd-gfx1201/v0'`, `codegen_platform = 'amd'`, `codegen_architecture = 'gfx1201'`
        - [`__init__(self, capability=None, *, options: FttTargetOptions | None=None, triton_implementation_model=None, **policies) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/target.py#L21) · C901 1
        - [`with_placement(self, placement: Placement) -> AmdGfx1201Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/gfx1201/target.py#L34) · C901 2 · Return the same RDNA policy with one explicit block placement.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.amd.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/targets/amd/machine.py"

    [`src/flagmega/targets/amd/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L1)

    AMD RDNA physical target-machine profile (FlagMega-on-Radeon T0).

    **Classes**

    - [`_AmdRdnaMachine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L52) · Physical services for an RDNA device, independent of FTT graph rules.
        - Fields `codegen_platform = 'amd'`, `forms_interleaved_projection = False`, `_COOPERATIVE_MAX_WARPS = 4`, `_RDNA_PARAMETERS = {'tir.gdn_recurrent.persistent': {'tile_state': (128, 16)}}`
        - [`__init__(self, capability: AmdCapability, *, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L60) · C901 2
        - [`roofline_topology(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L70) · C901 3
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L79) · C901 1
        - [`paged_attention_split_plan(self, module, placements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L93) · C901 4 · Split decode attention context on the smallest axis that keeps heads sharded.
        - [`distributed_reshard_realization_policy(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L131) · C901 1
        - [`pre_vectorization_rewrite(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L136) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L141) · C901 6
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L188) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L191) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L198) · C901 1
        - [`selection_policy(self, options: FttTargetOptions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L219) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L223) · C901 1
        - [`plan_launch(self, module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L228) · C901 1
        - [`plan_codegen_package(self, module, kernel_nodes, options: FttTargetOptions) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L231) · C901 1
        - [`verify(self, module: IRModule, *, target_name: str, target_backend: str, policy_version: str, target_options: FttTargetOptions, implementation_model) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L234) · C901 3
    - [`AmdGfx1100Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L281) · Bases `_AmdRdnaMachine`
        - [`__init__(self, capability: AmdCapability | None=None, *, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L282) · C901 1
    - [`_Gfx1151SplitCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L286) · Wrap the target split provider to keep multi-token activation rows whole on gfx1151.
        - Fields `keep_multi_token_rows_whole = True`
        - [`__init__(self, base) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L291) · C901 1
        - [`get_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L295) · C901 1
    - [`AmdGfx1151Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L299) · Bases `_AmdRdnaMachine`
        - Fields `supports_rms_norm_rope = False`
        - [`__init__(self, capability: AmdCapability | None=None, *, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L303) · C901 1
        - [`distributed_split_candidate_provider(self, options, base_provider)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L306) · C901 1
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L310) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L315) · C901 2
    - [`AmdGfx1201Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L323) · Bases `_AmdRdnaMachine`
        - [`__init__(self, capability: AmdCapability | None=None, *, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/machine.py#L324) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.dialects.ftt.rules.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.graph.norm.form_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L1)
    - [`flagmega.targets.amd.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/amd/capability.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)
    - [`flagmega.targets.nvidia.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)
    - [`flagmega.targets.nvidia.verifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)
    - [`flagmega.targets.nvidia.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

??? note "src/flagmega/targets/ascend/__init__.py"

    [`src/flagmega/targets/ascend/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/__init__.py#L1)

    Ascend target machine and capability policies.

    **Internal imports**

    - [`flagmega.targets.ascend.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L1)
    - [`flagmega.targets.ascend.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L1)

??? note "src/flagmega/targets/ascend/c220/__init__.py"

    [`src/flagmega/targets/ascend/c220/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/__init__.py#L1)

??? note "src/flagmega/targets/ascend/c220/target.py"

    [`src/flagmega/targets/ascend/c220/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L1)

    PyFTT facade for Ascend 910 machines.

    **Classes**

    - [`Ascend910Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L15) · Bases `PyFttTarget`
        - Fields `name = 'ascend-910'`, `policy_version = 'pyftt-ascend-910/v1'`, `codegen_platform = 'ascend'`, `codegen_architecture = 'c220'`, `ordinary_decode = True`
        - [`__init__(self, capability: Ascend910Capability | None=None, *, topology: DeviceTopologyProfile | str | None=None, options: FttTargetOptions | None=None, triton_implementation_model=None, **policies) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L22) · C901 1
        - [`with_placement(self, placement: Placement) -> 'Ascend910Target'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L34) · C901 2
        - [`with_topology(self, topology: DeviceTopologyProfile | str) -> 'Ascend910Target'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L39) · C901 1
        - [`_ordinary_domains(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L42) · C901 1
        - [`propose_distribution(self, module, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L55) · C901 1
        - [`auto_distribute(self, module, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L58) · C901 1
        - [`form_dsa_attention(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L61) · C901 2
        - [`pack_sibling_projections(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L72) · C901 2
        - [`register_post_decompose_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L79) · C901 2
        - [`fuse_shared_expert_and_inject(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L91) · C901 2
        - [`canonicalize_tir_weights(self, module, *, final=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L101) · C901 2
        - [`fuse_target_distributed_ops(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/c220/target.py#L111) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.passes.graph.attention.form_dsa_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L1)
    - [`flagmega.passes.graph.matmul.pack_sibling_projections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L1)
    - [`flagmega.passes.graph.residual.fuse_shared_expert_and_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_planar_q4_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_planar_routed_q4_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L1)
    - [`flagmega.targets.ascend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/__init__.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.fuse_norm_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L1)

??? note "src/flagmega/targets/ascend/capability.py"

    [`src/flagmega/targets/ascend/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L1)

    Instruction capabilities and resource limits of an Ascend 910 die.

    **Classes**

    - [`Ascend910Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L13)
        - Fields `schema: ClassVar[str] = 'flagmega.ascend-910-capability/v1'`, `supports_planar_q4: ClassVar[bool] = True`, `arch: str = 'c220'`, `cube_core_num: int = 24`, `vector_core_num: int = 48`, `warp_size: int = 32`, `max_threads_per_block: int = 1024`, `max_threads_per_sm: int = 2048`, `max_registers_per_sm: int = 65536`, `max_shared_memory_bytes: int = 192 * 1024`, `supports_fp8: bool = False`, `supports_fp8_mma: bool = False`, `supports_async_copy: bool = False`, `supports_tma: bool = False`, `supports_warp_specialize: bool = False`, `supports_mma_v3: bool = False`, `supports_cooperative_grid: bool = False`, `supports_grid_sync: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L34) · C901 8
        - [`package_profile(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L50) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L54) · C901 1
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L58) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L61) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L64) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L67) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> 'Ascend910Capability'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L71) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/ascend/machine.py"

    [`src/flagmega/targets/ascend/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L1)

    Physical machine policies for Ascend 910 Triton compilation.

    **Classes**

    - [`AscendSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L36) · Bases `CapabilitySelectionPolicy`
        - [`__init__(self, vector_cores: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L37) · C901 1
        - [`choose_default(self, module, point, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L40) · C901 5
    - [`Ascend910Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L91)
        - Fields `name = 'ascend-910'`, `policy_version = 'ascend-910-machine/v1'`, `codegen_platform = 'ascend'`, `codegen_architecture = 'c220'`, `forms_interleaved_projection = True`
        - [`__init__(self, capability=None, *, topology=None, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L98) · C901 4
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L110) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L116) · C901 1
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L119) · C901 1
        - [`memory_synchronization_protocol(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L122) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L125) · C901 1
        - [`distributed_reshard_realization_policy(self) -> SameChipParameterViewReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L128) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L131) · C901 1
        - [`selection_policy(self, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L138) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L141) · C901 16
        - [`plan_launch(self, module, kernel_nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L246) · C901 1
        - [`plan_codegen_package(self, module, kernel_nodes, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L249) · C901 1
        - [`verify(self, module, *, target_name, target_backend, policy_version, target_options, implementation_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L252) · C901 3

    **Functions and methods**

    - [`_ascend_f16_projection_parameters(value_type, result_type, cores)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L58) · C901 4
    - [`ascend_triton_implementation_model(capability: Ascend910Capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/machine.py#L87) · C901 1

    **Internal imports**

    - [`flagmega.abi.platforms.ascend.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/ascend/geometry.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.targets.ascend.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ascend/capability.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)
    - [`flagmega.targets.nvidia.verifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)
    - [`flagmega.targets.nvidia.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

??? note "src/flagmega/targets/core/__init__.py"

    [`src/flagmega/targets/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/__init__.py#L1)

??? note "src/flagmega/targets/core/base.py"

    [`src/flagmega/targets/core/base.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L1)

    Target protocol and explicit registry.

    **Functions and methods**

    - [`register_target(target: Target) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L14) · C901 2
    - [`get_target(name: str) -> Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L20) · C901 2
    - [`target_names() -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/base.py#L30) · C901 1

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.targets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1)

??? note "src/flagmega/targets/core/execution_programs.py"

    [`src/flagmega/targets/core/execution_programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L1)

    Form execution programs from edited IR, before allocation and scheduling.

    **Functions and methods**

    - [`_tile_one_owner_programs(module, target, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L31) · C901 18 · Cut independent task programs before memory planning.
    - [`_tiled_calls_for_request(request, calls, tasks, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L130) · C901 2
    - [`_has_nonserial_dependencies(requests)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L146) · C901 1
    - [`_plan_one_owner_kernels(kernels, kernel_dispatch_for_call, module, catalog, q8_requested, capability, topology, tasks, vectorized)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L154) · C901 6
    - [`_finish_structured_owner_programs(structured, program_execution_type, metadata, replacements, invocation_type, phased, programs, module, function_execution_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L183) · C901 5
    - [`_region_members(module, node, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L215) · C901 3
    - [`_execution_policy(module, node, default)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L226) · C901 17
    - [`_isolated_native(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L307) · C901 1
    - [`_has_tiled_weight_only_gemv(module, members)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L327) · C901 5
    - [`_root_unit(module, node, kernels, default, function_name=None, *, structured=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L354) · C901 6
    - [`_merge_ascend_siblings(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L383) · C901 12 · Pair adjacent independent calls before the buffer planner assigns storage.
    - [`plan_execution_programs(module, target, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L441) · C901 18 · Keep legacy uniform search, applying explicit execution edits as cuts.
    - [`_finish_program_plan_metadata(programs, kernels, module, ordinary_decode, sm90_pdl, launch, ordinary, isolated, data, program_execution_type, functions, structured)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L547) · C901 7
    - [`_group_program_emitter(placement, isolated, target, module, programs, sm90_pdl, invocation_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L590) · C901 5
    - [`_extend_program_group(unit, ordinary, isolated, target, name, module, isolate_calls, group, steps, emit_group)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L625) · C901 5

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.platforms.nvidia.sm120.projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/platforms/nvidia/sm120/projection.py#L1)
    - [`flagmega.abi.programs.composition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/composition.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.abi.programs.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/routed_experts.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm120.ops.gdn_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/gdn_programs.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm120.ops.norm_q8_symbols`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm120/ops/norm_q8_symbols.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.launch_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_geometry.py#L1)
    - [`flagmega.ir.schemas.program_execution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_execution.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_dispatch.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/targets/core/geometry.py"

    [`src/flagmega/targets/core/geometry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L1)

    Vendor-neutral FTT geometry services shared by SM90-derived machines.

    **Classes**

    - [`FttGeometryMachine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L28) · Geometry-driven physical services shared by SM90-derived target machines.
        - Fields `forms_interleaved_projection = True`
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L44) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L48) · C901 1
        - [`selection_policy(self, options: FttTargetOptions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L55) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L59) · C901 1
        - [`plan_launch(self, module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L69) · C901 1
        - [`plan_codegen_package(self, module, kernel_nodes, options: FttTargetOptions) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L73) · C901 1
        - [`verify(self, module: IRModule, *, target_name: str, target_backend: str, policy_version: str, target_options: FttTargetOptions, implementation_model) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L87) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)
    - [`flagmega.targets.nvidia.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)
    - [`flagmega.targets.nvidia.verifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)
    - [`flagmega.targets.nvidia.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

??? note "src/flagmega/targets/core/machine.py"

    [`src/flagmega/targets/core/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L1)

    Physical-machine boundary for FTT backends.

    **Classes**

    - [`FttTargetMachine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L22) · Bases `TargetMachine`, `Protocol` · Services supplied by one physical target-machine profile.
        - Fields `name: str`, `policy_version: str`, `codegen_platform: str`, `codegen_architecture: str`, `capability: object`, `topology: DeviceTopologyProfile`
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L32) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L34) · C901 1
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L36) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L38) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L40) · C901 1
        - [`selection_policy(self, options: FttTargetOptions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L42) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L44) · C901 1
        - [`plan_launch(self, module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L46) · C901 1
        - [`plan_codegen_package(self, module, kernel_nodes, options: FttTargetOptions) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L48) · C901 1
        - [`verify(self, module: IRModule, *, target_name: str, target_backend: str, policy_version: str, target_options: FttTargetOptions, implementation_model) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L55) · C901 1

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)

??? note "src/flagmega/targets/core/package.py"

    [`src/flagmega/targets/core/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L1)

    Model-independent Call graph package planning for selected TIR call graphs.

    **Functions and methods**

    - [`plan_call_graph_package(module, kernel_nodes, profile, capability) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L16) · C901 14 · Freeze the selected kernel-call closure without interpreting a model.

    **Internal imports**

    - [`flagmega.abi.package.distributed_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/distributed_abi.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.programs.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/launch.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/core/selection.py"

    [`src/flagmega/targets/core/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)

    Target-independent capability filtering and selection provenance.

    **Classes**

    - [`CandidateCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L17) · Bases `Protocol`
        - [`supports(self, requirements) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L18) · C901 1
    - [`CapabilitySelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L21)
        - Fields `policy_identity: str | None = None`
        - [`choose_default(self, module: IRModule, point: SelectionPoint, candidates) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L24) · C901 1 · Choose among already capability-filtered candidates.
        - [`add_defaults(self, module: IRModule, points: tuple[SelectionPoint, ...], rationale: str, *, capability: CandidateCapability, target_name: str, policy_version: str) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L44) · C901 5

    **Internal imports**

    - [`flagmega.contracts.requirements`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/requirements.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/targets/core/topology.py"

    [`src/flagmega/targets/core/topology.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)

    Device resources and scheduling costs independent of instruction legality.

    **Classes**

    - [`DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L24)
        - Fields `profile_id: str`, `sm_count: int`, `l2_cache_bytes: int`, `dram_bandwidth_gbps: float`, `clock_mhz: int`, `warpgroup_warps: int = 4`, `simt_fma_per_sm_cycle: int = 64`, `grid_sync_cycles: int = 2200`, `ordinary_launch_cycles: int = 2800`, `tensor_core_mac_per_sm_cycle: int = 2048`, `dp4a_mac_per_sm_cycle: int = 256`, `inter_chip_bandwidth_gbps: float = 200.0`, `inter_chip_collective_latency_cycles: int = 8000`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L39) · C901 7
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L56) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L60) · C901 2

    **Functions and methods**

    - [`topology_preset_names() -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L111) · C901 1 · Return sorted registered DeviceTopologyProfile preset IDs.
    - [`detect_device_topology(*, device: int | str | None=None, target_name: str | None=None, expected_platform: str | None=None, expected_compute_capability: tuple[int, int] | None=None, default_profile: DeviceTopologyProfile | None=None) -> DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L116) · C901 10 · Resolve a preset or fill in a profile from live device properties.
    - [`_detect_ascend_topology(device, target_name, default_profile) -> DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L169) · C901 8
    - [`detect_device_topology_for_target(target, *, device: int | str | None=None) -> DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L199) · C901 1
    - [`resolve_device_topology(spec_or_profile: DeviceTopologyProfile | str | None, *, default: DeviceTopologyProfile | str=H800_SXM_132SM, expected_platform: str | None=None) -> DeviceTopologyProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L211) · C901 4
    - [`default_cooperative_placement(topology: DeviceTopologyProfile) -> Placement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L230) · C901 2
    - [`_reconfigure_topology_target(target, topology: DeviceTopologyProfile | str, *, placement: Placement | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L241) · C901 3
    - [`_rebind_tir_selection_policy(target, configured)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L268) · C901 1
    - [`cost_model_from_topology(topology: DeviceTopologyProfile, *, resident_ctas_per_sm: int=1) -> DistributedOperationCostModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L275) · C901 2

    **Internal imports**

    - [`flagmega.abi.programs.shared_pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_pipeline.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)

??? note "src/flagmega/targets/cpu/__init__.py"

    [`src/flagmega/targets/cpu/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/__init__.py#L1)

??? note "src/flagmega/targets/cpu/aarch64/__init__.py"

    [`src/flagmega/targets/cpu/aarch64/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/__init__.py#L1)

??? note "src/flagmega/targets/cpu/aarch64/target.py"

    [`src/flagmega/targets/cpu/aarch64/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L1)

    CPU (aarch64 host) physical target for FlagMega.

    **Classes**

    - [`CpuAarch64Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L81) · A single cache-coherent host process seen as one emulated device.
        - Fields `compute_capability: tuple[int, int] = (7, 1)`, `warp_size: int = 64`, `max_threads_per_block: int = 4096`, `max_threads_per_sm: int = 8192`, `max_registers_per_sm: int = 262144`, `max_shared_memory_bytes: int = 131072`, `supports_fp8_mma: bool = False`, `supports_fp8: bool = True`, `supports_async_copy: bool = True`, `supports_flat_sme_count_wait: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = True`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L106) · C901 7
        - [`package_profile(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L125) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L129) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L144) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L147) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L150) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> CpuAarch64Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L171) · C901 2
    - [`CpuAarch64Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L193) · Bases `FttGeometryMachine` · One emulated device: a cache-coherent host process.
        - Fields `name = 'cpu-aarch64'`, `policy_version = 'cpu-aarch64-machine/v1'`, `codegen_platform = 'cpu'`, `codegen_architecture = 'cpu'`
        - [`__init__(self, capability: CpuAarch64Capability | None=None, *, implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L208) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L213) · C901 1
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L216) · C901 1
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L229) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L246) · C901 1
        - [`memory_synchronization_protocol(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L252) · C901 1
    - [`CpuAarch64Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L259) · Bases `PyFttTarget` · FlagMega PyFTT target selecting portable kernels for a host C++ build.
        - Fields `name = 'cpu-aarch64'`, `policy_version = 'pyftt-cpu-aarch64/v1'`, `default_execution_policy = DEFAULT_CPU_EXECUTION_POLICY`, `post_boundary_pack_to_bitcast = True`
        - [`__init__(self, capability: CpuAarch64Capability | None=None, *, options: FttTargetOptions | None=None, triton_implementation_model=None, execution_policy: str | None=None, worker_count: int | None=None, weight_quantization: str | None=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L273) · C901 5
        - [`_resolve_policy(policy: str, worker_count: int | None) -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L307) · C901 2
        - [`with_execution_policy(self, policy: str, *, worker_count: int | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L312) · C901 1
        - [`with_weight_quantization(self, quantization: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L329) · C901 1
        - [`execution_metadata(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L346) · C901 1
        - [`verify(self, module) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L354) · C901 5

    **Functions and methods**

    - [`cpu_triton_implementation_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/cpu/aarch64/target.py#L37) · C901 1 · The COREX catalog, which this emulation mirrors.

    **Internal imports**

    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.core.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.iluvatar.bi_v150.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1)
    - [`flagmega.targets.iluvatar.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/targets/enflame/__init__.py"

    [`src/flagmega/targets/enflame/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/__init__.py#L1)

    Enflame GCU400 target machine and capability policies.

    **Internal imports**

    - [`flagmega.targets.enflame.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L1)
    - [`flagmega.targets.enflame.gcu400.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L1)
    - [`flagmega.targets.enflame.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L1)

??? note "src/flagmega/targets/enflame/capability.py"

    [`src/flagmega/targets/enflame/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L1)

    Physical capabilities of one Enflame GCU400 device.

    **Classes**

    - [`EnflameGcu400Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L20) · Physical capabilities of one Enflame GCU400 device.
        - Fields `schema: ClassVar[str] = 'flagmega.enflame-gcu400-capability/v1'`, `package_profile: ClassVar[str] = 'enflame_gcu400'`, `compute_capability: tuple[int, int] = (4, 0)`, `clusters: int = 4`, `sips_per_cluster: int = 6`, `warp_size: int = 1`, `max_threads_per_block: int = 8`, `max_threads_per_sm: int = 8`, `max_registers_per_sm: int = _REGISTERS_PER_SIP`, `max_shared_memory_bytes: int = _SHARED_BYTES_PER_SIP`, `supports_fp8: bool = True`, `supports_fp8_mma: bool = False`, `supports_async_copy: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = False`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = False`, `supports_gcu_gemm: bool = True`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L71) · C901 7
        - [`sip_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L106) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L110) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L126) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L129) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L132) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L154) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> EnflameGcu400Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L158) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/enflame/gcu400/__init__.py"

    [`src/flagmega/targets/enflame/gcu400/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/__init__.py#L1)

??? note "src/flagmega/targets/enflame/gcu400/target.py"

    [`src/flagmega/targets/enflame/gcu400/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L1)

    PyFTT target facade for an Enflame GCU400 machine.

    **Classes**

    - [`EnflameGcu400Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L16) · Bases `PyFttTarget` · FlagMega PyFTT target selecting GCU400-compatible Triton kernels.
        - Fields `name = 'enflame-gcu400'`, `policy_version = 'pyftt-enflame-gcu400/v1'`
        - [`__init__(self, capability: EnflameGcu400Capability | None=None, *, options: FttTargetOptions | None=None, triton_implementation_model=None, **policies)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L22) · C901 1
        - [`with_placement(self, placement: Placement) -> EnflameGcu400Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/gcu400/target.py#L42) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.enflame.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L1)
    - [`flagmega.targets.enflame.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/targets/enflame/machine.py"

    [`src/flagmega/targets/enflame/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L1)

    Enflame GCU400 physical machine policy.

    **Classes**

    - [`EnflameGcu400Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L72) · Bases `NvidiaSm90Machine` · Physical services shared with Triton templates, tuned for one GCU400.
        - Fields `name = 'enflame-gcu400'`, `policy_version = 'enflame-gcu400-machine/v1'`, `codegen_platform = 'enflame'`, `codegen_architecture = 'gcu400'`
        - [`__init__(self, capability: EnflameGcu400Capability | None=None, *, implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L80) · C901 2
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L93) · C901 1
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L106) · C901 1
        - [`plan_launch(self, module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L127) · C901 1 · SM90's planner returns eight warps for warp-specialized entries.
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L141) · C901 1

    **Functions and methods**

    - [`_cap_enflame_warps(implementation)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L22) · C901 3 · Return ``implementation`` within the GCU400 warp budget, or ``None``.
    - [`restrict_enflame_model(model, *, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/machine.py#L43) · C901 6 · Apply GCU400 capability and launch invariants to any implementation model.

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.targets.enflame.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/enflame/capability.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)
    - [`flagmega.targets.nvidia.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)

??? note "src/flagmega/targets/espressif/__init__.py"

    [`src/flagmega/targets/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/__init__.py#L1)

??? note "src/flagmega/targets/espressif/esp32p4/__init__.py"

    [`src/flagmega/targets/espressif/esp32p4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/__init__.py#L1)

??? note "src/flagmega/targets/espressif/esp32p4/capability.py"

    [`src/flagmega/targets/espressif/esp32p4/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L1)

    Single-hart ESP32-P4 Linux execution geometry.

    **Classes**

    - [`EspressifEsp32p4Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L9)
        - Fields `package_profile: str = 'espressif_esp32p4'`, `warp_size: int = 1`, `max_threads_per_block: int = 1`, `max_shared_memory_bytes: int = 0`, `max_registers_per_sm: int = 0`
        - [`to_snapshot(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L16) · C901 1
        - [`features(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L20) · C901 1
        - [`supports(self, requirements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L23) · C901 1

??? note "src/flagmega/targets/espressif/esp32p4/machine.py"

    [`src/flagmega/targets/espressif/esp32p4/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L1)

    Scalar FTT policies for one ESP32-P4 Linux hart.

    **Classes**

    - [`EspressifEsp32p4Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L17)
        - Fields `name = 'espressif-esp32p4'`, `policy_version = 'espressif-esp32p4-machine/v1'`, `codegen_platform = 'espressif'`, `codegen_architecture = 'esp32p4'`
        - [`__init__(self, capability=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L23) · C901 1
        - [`default_ftt_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L26) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L29) · C901 2
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L34) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L37) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L40) · C901 1
        - [`selection_policy(self, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L43) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L46) · C901 1
        - [`plan_launch(self, module, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L49) · C901 1
        - [`plan_codegen_package(self, module, kernels, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L52) · C901 1
        - [`verify(self, module, *, target_name, target_backend, policy_version, target_options, implementation_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L55) · C901 4

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.tir.bufferize.plan_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1)
    - [`flagmega.targets.core.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.espressif.esp32p4.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/capability.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)

??? note "src/flagmega/targets/espressif/esp32p4/target.py"

    [`src/flagmega/targets/espressif/esp32p4/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L1)

    ESP32-P4 baseline target and graph policy.

    **Classes**

    - [`EspressifEsp32p4Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L10) · Bases `PyFttTarget`
        - Fields `name = 'espressif-esp32p4'`, `policy_version = 'espressif-esp32p4-ftt/v1'`
        - [`__init__(self, capability=None, *, options=None, codegen_backend=None, bufferize_opt_level=None, triton_implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L14) · C901 2
        - [`implementation_catalog(self, backend_name=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L24) · C901 2
        - [`pre_post_ops_rules(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/target.py#L29) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.targets.espressif.esp32p4.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/espressif/esp32p4/machine.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/targets/ftt/__init__.py"

    [`src/flagmega/targets/ftt/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/__init__.py#L1)

??? note "src/flagmega/targets/ftt/ftt.py"

    [`src/flagmega/targets/ftt/ftt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L1)

    Backend-independent FTT target composition.

    **Classes**

    - [`FttTarget`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L26) · Bases `ABC` · Shared FTT policy facade parameterized by a concrete target machine.
        - Fields `name: str`, `policy_version: str`, `codegen_platform: str`, `codegen_architecture: str`, `specializes_buckets_before_fusion: bool = False`, `supports_symbolic_checkpoints = True`
        - [`pre_post_ops_rules(self) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L35) · C901 1 · Backend overrides register only implemented kernel boundaries.
        - [`__init__(self, capability, options: FttTargetOptions, *, launch_planner, package_planner, packing_policy, vectorization_policy, distribution_policy, reshard_cost_model, operation_cost_model, selection_policy, bufferization_policy, tir_selection_policy, tir_lowering_policy, microkernel_selection_policy, triton_implementation_model=None, codegen_backend: str | None=None, bufferize_opt_level: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L39) · C901 5
        - [`implementation_catalog(self, backend_name: str | None=None) -> ImplementationCatalog | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L100) · C901 2
        - [`execution_domain_policy(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L108) · C901 1
        - [`prepare_pre_vectorize(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L113) · C901 1
        - [`prepare_distribution_domains(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L116) · C901 1
        - [`prepare_before_hoist(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L121) · C901 2
        - [`pack_sibling_projections(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L128) · C901 1
        - [`form_dsa_attention(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L131) · C901 1
        - [`fuse_shared_expert_and_inject(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L134) · C901 1
        - [`iq4_q8_preparation_policy(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L137) · C901 1
        - [`run_extension_stage(self, name, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L142) · C901 1
        - [`_supports_hc_pre_cofusion(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L170) · C901 1
        - [`prepare_pre_tir_proposal(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L176) · C901 3
        - [`prepare_constant_cse(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L189) · C901 1
        - [`fuse_target_distributed_ops(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L192) · C901 1
        - [`canonicalize_tir_weights(self, module, *, final=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L197) · C901 1
        - [`plan_execution_programs(self, module, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L200) · C901 1
        - [`with_bufferize_opt_level(self, level: str) -> FttTarget`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L203) · C901 1 · Configure one compiler without mutating the registered target.
        - [`propose_vectorization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L210) · C901 1
        - [`apply_vectorization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L213) · C901 1
        - [`register_auto_vectorize_rules(self, registry: VectorizeRuleRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L216) · C901 1
        - [`register_pack_propagation_rules(self, registry: VectorizeRuleRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L219) · C901 1
        - [`distributed_placements(self, module: IRModule) -> tuple[Placement, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L222) · C901 1
        - [`register_auto_distributed_candidate_providers(self, registry: DistributedCandidateProviderRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L225) · C901 1
        - [`distributed_reshard_realization_policy(self) -> DistributedReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L231) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L234) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L237) · C901 1
        - [`auto_distribute(self, module: IRModule, *, locked_constant_chip_sbps=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L240) · C901 1
        - [`propose_distribution(self, module: IRModule, *, locked_constant_chip_sbps=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L247) · C901 1
        - [`apply_distribution(self, module: IRModule, *, locked_constant_chip_sbps=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L250) · C901 1
        - [`propose_packing(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L253) · C901 1
        - [`apply_packing(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L256) · C901 1
        - [`register_post_auto_packing_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L259) · C901 1 · Register backend-level graph passes that run after ABI threading.
        - [`register_post_decompose_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L268) · C901 1
        - [`register_pre_vectorize_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L271) · C901 1
        - [`register_post_auto_distributed_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L274) · C901 1
        - [`register_pre_tir_proposal_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L277) · C901 2
        - [`register_package_planning_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L281) · C901 1
        - [`register_pre_bufferization_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L284) · C901 1
        - [`register_post_synchronization_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L287) · C901 1
        - [`propose_tir(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L290) · C901 1
        - [`lower_to_tir(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L293) · C901 1
        - [`launch_geometry_candidates(self, module: IRModule, node, candidates, default_candidate: str) -> tuple[LaunchGeometry, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L296) · C901 14 · Offer target-proven execution variants for one selected kernel.
        - [`propose_microkernels(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L365) · C901 1
        - [`plan_storage_alignments(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L368) · C901 1
        - [`select_microkernels(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L374) · C901 1
        - [`plan_launch(self, module: IRModule, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L377) · C901 1
        - [`plan_codegen_package(self, module: IRModule, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L380) · C901 1
        - [`bufferize(self, module: IRModule, *, pinned_readonly_plan=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L392) · C901 1
        - [`plan_function_memory(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L395) · C901 1
        - [`plan_memory_synchronization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L398) · C901 1
        - [`add_default_selections(self, module: IRModule, points: tuple[SelectionPoint, ...], rationale: str, *, policy_version: str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L401) · C901 1
        - [`verify(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L419) · C901 1 · Verify concrete-machine legality and serialized target identity.

    **Functions and methods**

    - [`_declared_launch_values(declared: Mapping, name: str) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L423) · C901 2
    - [`_launch_cta_caps(recipe: TaskLaunchRecipe) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L430) · C901 4 · Smaller caps down to 1/16 of the reviewed grid, then the full domain.

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.dialects.ftt.passes.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/passes/decompose_paged_attention.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.passes.distributed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/__init__.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.pass_driver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L1)
    - [`flagmega.passes.graph.matmul.form_dense_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L1)
    - [`flagmega.passes.graph.matmul.form_interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_interleaved_projection.py#L1)
    - [`flagmega.passes.graph.moe.form_router_staged_topk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_router_staged_topk.py#L1)
    - [`flagmega.passes.graph.quantized.insert_iq4_xs_q8_1_preparation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L1)
    - [`flagmega.passes.graph.recurrent.form_parallel_ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L1)
    - [`flagmega.passes.graph.residual.form_hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L1)
    - [`flagmega.passes.graph.residual.form_hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_distributed_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L1)
    - [`flagmega.passes.tir.lowering.plan_storage_alignments`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_storage_alignments.py#L1)
    - [`flagmega.passes.vectorize.auto_vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.triton_policies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L1)

??? note "src/flagmega/targets/ftt/options.py"

    [`src/flagmega/targets/ftt/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)

    Backend-independent FTT rule and topology options.

    **Classes**

    - [`FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L15) · Parameters consumed by FTT rules, never inferred from a vendor name.
        - Fields `placements: tuple[Placement, ...]`, `vector_lane_bytes: int`, `vector_max_axes: int`, `packing_vector_bytes: int`, `packing_k_pack: int`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L24) · C901 4
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L38) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L49) · C901 6
    - [`PyFttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L82) · Bases `FttTargetOptions` · PyFTT physical-distribution options, independent of a vendor machine.
        - Fields `block_cyclic_block_bytes: int = 128`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L87) · C901 2
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L93) · C901 1
        - [`from_ftt_options(cls, options: FttTargetOptions, *, block_cyclic_block_bytes: int=128) -> PyFttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L102) · C901 2
        - [`from_data(cls, data: Mapping[str, object]) -> PyFttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L120) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/targets/ftt/pyftt.py"

    [`src/flagmega/targets/ftt/pyftt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

    PyFTT/Triton backend composition over a replaceable target machine.

    **Classes**

    - [`PyFttTarget`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L26) · Bases `FttTarget`
        - Fields `backend_name = 'pyftt'`
        - [`pre_post_ops_rules(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L28) · C901 1
        - [`__init__(self, machine: FttTargetMachine, *, target_name: str | None=None, policy_version: str | None=None, options: FttTargetOptions | None=None, vectorization_policy=None, distribution_policy=None, selection_policy=None, bufferization_policy=None, packing_policy=None, tir_selection_policy=None, tir_lowering_policy=None, microkernel_selection_policy=None, triton_implementation_model=None, codegen_backend=None, bufferize_opt_level=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L39) · C901 2
        - [`_configured_policies(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L122) · C901 1
        - [`register_package_planning_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L136) · C901 1
        - [`plan_execution_programs(self, module, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L139) · C901 1
        - [`propose_vectorization(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L144) · C901 1
        - [`verify(self, module) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L148) · C901 1
        - [`register_post_auto_packing_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L158) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.dialects.ftt.rules.decompose_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/decompose_paged_attention.py#L1)
    - [`flagmega.dialects.ftt.rules.promote_packing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1)
    - [`flagmega.dialects.ftt.rules.vectorize.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/policy.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1)
    - [`flagmega.passes.tir.bufferize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1)
    - [`flagmega.targets.core.execution_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/execution_programs.py#L1)
    - [`flagmega.targets.core.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/machine.py#L1)
    - [`flagmega.targets.ftt.ftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/ftt.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt_split`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L1)

??? note "src/flagmega/targets/ftt/pyftt_split.py"

    [`src/flagmega/targets/ftt/pyftt_split.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L1)

    PyFTT block-cyclic split candidates, independent of a vendor machine.

    **Classes**

    - [`PyFttDistributedSplitCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L11) · Propose block-cyclic splits for the physical mesh.
        - [`__init__(self, block_bytes: int=128) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L14) · C901 2
        - [`identity(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L20) · C901 1
        - [`get_candidates(self, context: DistributedSplitCandidateContext) -> tuple[SBPSplit, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L23) · C901 6

    **Functions and methods**

    - [`_group_physical_levels(context: DistributedSplitCandidateContext) -> tuple[tuple[str, tuple[int, ...]], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L57) · C901 3
    - [`_highest_power_of_two_at_most(value: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L68) · C901 1
    - [`_product(values) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt_split.py#L72) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.search.split_candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1)

??? note "src/flagmega/targets/ftt/triton_policies.py"

    [`src/flagmega/targets/ftt/triton_policies.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L1)

    Graph admission policies backed by the selected implementation catalog.

    **Classes**

    - [`FttExecutionDomainPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L18)
        - Fields `target: Target`
        - [`supports_ordinary_dense_decode(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L21) · C901 1
        - [`supports_ordinary_decode(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L24) · C901 1
        - [`prepare_ordinary_decode_graph(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L27) · C901 1

    **Functions and methods**

    - [`fuse_routed_expert_banks(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L31) · C901 5

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.passes.distributed.search.independent_task_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L1)
    - [`flagmega.passes.graph.moe.form_routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L1)
    - [`flagmega.passes.graph.moe.form_routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L1)

??? note "src/flagmega/targets/hexagon/__init__.py"

    [`src/flagmega/targets/hexagon/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/__init__.py#L1)

    Qualcomm Hexagon (cDSP) machine profiles and the target base they share.

    **Internal imports**

    - [`flagmega.targets.hexagon.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L1)
    - [`flagmega.targets.hexagon.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L1)
    - [`flagmega.targets.hexagon.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L1)

??? note "src/flagmega/targets/hexagon/capability.py"

    [`src/flagmega/targets/hexagon/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L1)

    Per-architecture facts of a Hexagon cDSP.

    **Classes**

    - [`HexagonCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L21) · What the compiler may assume about one cDSP architecture.
        - Fields `arch: str`, `max_shared_memory_bytes: int = 8 << 20`, `hvx_vector_bytes: int = 128`, `hmx_input_formats: tuple[str, ...] = ('fp16', 'u8xint8')`, `warp_size: int = 1`, `max_threads_per_block: int = 1024`, `max_threads_per_sm: int = 1024`, `max_registers_per_sm: int = 32`, `supports_cooperative_grid: bool = True`, `supports_grid_sync: bool = True`, `supports_fp8: bool = False`, `supports_fp8_mma: bool = False`, `supports_async_copy: bool = False`, `supports_tma: bool = False`, `supports_warp_specialize: bool = False`, `supports_mma_v3: bool = False`, `supports_wmma: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L49) · C901 4
        - [`target_name(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L60) · C901 1
        - [`package_profile(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L64) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L68) · C901 1
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L72) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L75) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L78) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> HexagonCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L86) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/hexagon/machine.py"

    [`src/flagmega/targets/hexagon/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L1)

    Physical machine policies shared by every Hexagon cDSP target.

    **Classes**

    - [`HexagonPackingPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L44) · Bases `FttPackingPolicy` · Dense projections keep their logical layout: no template reads a k-major
        - [`candidate_points(self, module, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L48) · C901 1
    - [`HexagonMachine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L57) · Physical services of one cDSP, parameterized by its capability.
        - Fields `codegen_platform = 'hexagon'`, `forms_parallel_ple = False`
        - [`__init__(self, capability: HexagonCapability, *, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L64) · C901 2
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L73) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L78) · C901 3
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L85) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L91) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L98) · C901 1
        - [`selection_policy(self, options: FttTargetOptions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L115) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L119) · C901 1
        - [`plan_launch(self, module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L122) · C901 1
        - [`plan_codegen_package(self, module, kernel_nodes, options: FttTargetOptions) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L125) · C901 1
        - [`verify(self, module: IRModule, *, target_name: str, target_backend: str, policy_version: str, target_options: FttTargetOptions, implementation_model) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L128) · C901 3

    **Functions and methods**

    - [`hexagon_implementation_model(capability: HexagonCapability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L39) · C901 1 · The portable catalog restricted to what the C++ (FTT) backend renders here.

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.dialects.ftt.rules.promote_packing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/promote_packing.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.hexagon.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L1)
    - [`flagmega.targets.nvidia.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)
    - [`flagmega.targets.nvidia.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)
    - [`flagmega.targets.nvidia.verifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)
    - [`flagmega.targets.nvidia.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

??? note "src/flagmega/targets/hexagon/target.py"

    [`src/flagmega/targets/hexagon/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L1)

    PyFTT facade shared by the Hexagon targets.

    **Classes**

    - [`HexagonTarget`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L14) · Bases `PyFttTarget` · Subclasses name one ``HexagonCapability`` as ``default_capability``.
        - Fields `default_capability: HexagonCapability`, `entry_parameter_pack_views = True`, `combines_add_norm_stats = False`
        - [`__init__(self, capability: HexagonCapability | None=None, *, options: FttTargetOptions | None=None, codegen_backend: str | None=None, triton_implementation_model=None, packing_policy=None, **policies) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L24) · C901 2
        - [`implementation_catalog(self, backend_name=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/target.py#L40) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.hexagon.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/capability.py#L1)
    - [`flagmega.targets.hexagon.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/machine.py#L1)

??? note "src/flagmega/targets/hexagon/v73/__init__.py"

    [`src/flagmega/targets/hexagon/v73/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/__init__.py#L1)

    Qualcomm Hexagon v73 target package.

    **Internal imports**

    - [`flagmega.targets.hexagon.v73.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/target.py#L1)

??? note "src/flagmega/targets/hexagon/v73/target.py"

    [`src/flagmega/targets/hexagon/v73/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/target.py#L1)

    PyFTT target facade for the Hexagon v73 (QCS9075, QCS8550) cDSP.

    **Classes**

    - [`HexagonV73Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v73/target.py#L8) · Bases `HexagonTarget`
        - Fields `name = 'hexagon-v73'`, `policy_version = 'pyftt-hexagon-v73/v1'`, `default_capability = HEXAGON_V73`

    **Internal imports**

    - [`flagmega.targets.hexagon`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/__init__.py#L1)

??? note "src/flagmega/targets/hexagon/v81/__init__.py"

    [`src/flagmega/targets/hexagon/v81/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/__init__.py#L1)

    Qualcomm Hexagon v81 target package.

    **Internal imports**

    - [`flagmega.targets.hexagon.v81.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/target.py#L1)

??? note "src/flagmega/targets/hexagon/v81/target.py"

    [`src/flagmega/targets/hexagon/v81/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/target.py#L1)

    PyFTT target facade for the Hexagon v81 (Snapdragon X2 Elite) cDSP.

    **Classes**

    - [`HexagonV81Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/v81/target.py#L8) · Bases `HexagonTarget`
        - Fields `name = 'hexagon-v81'`, `policy_version = 'pyftt-hexagon-v81/v1'`, `default_capability = HEXAGON_V81`

    **Internal imports**

    - [`flagmega.targets.hexagon`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/hexagon/__init__.py#L1)

??? note "src/flagmega/targets/iluvatar/__init__.py"

    [`src/flagmega/targets/iluvatar/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/__init__.py#L1)

    Iluvatar target machine and capability policies.

    **Internal imports**

    - [`flagmega.targets.iluvatar.bi_v150.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1)
    - [`flagmega.targets.iluvatar.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1)
    - [`flagmega.targets.iluvatar.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1)

??? note "src/flagmega/targets/iluvatar/bi_v150/__init__.py"

    [`src/flagmega/targets/iluvatar/bi_v150/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/__init__.py#L1)

??? note "src/flagmega/targets/iluvatar/bi_v150/target.py"

    [`src/flagmega/targets/iluvatar/bi_v150/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1)

    Iluvatar BI-V150 compiler target.

    **Classes**

    - [`_IluvatarTargetConfiguration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L25)
        - [`with_config(self, config: IluvatarTargetConfig)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L26) · C901 1
        - [`with_placement(self, placement: Placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L29) · C901 1
        - [`_with_config_and_options(self, config, options, *, rebind_distribution=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L33) · C901 2
        - [`for_profile(self, profile: ModuleProfile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L54) · C901 2
    - [`IluvatarBiV150Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L61) · Bases `_IluvatarTargetConfiguration`, `PyFttTarget` · FlagMega PyFTT target selecting COREX-compatible Triton kernels.
        - Fields `machine_type = IluvatarBiV150Machine`, `name = 'iluvatar-bi-v150'`, `policy_version = 'pyftt-iluvatar-bi-v150/v1'`
        - [`prepare_distribution_domains(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L68) · C901 13
        - [`single_cta_diagnostic(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L117) · C901 1
        - [`__init__(self, capability: IluvatarBiV150Capability | None=None, *, options: FttTargetOptions | None=None, config: IluvatarTargetConfig | None=None, triton_implementation_model=None, module_profile: ModuleProfile | None=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L124) · C901 2

    **Functions and methods**

    - [`iluvatar_triton_implementation_model(*, config: IluvatarTargetConfig | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L20) · C901 1

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.iluvatar.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1)
    - [`flagmega.targets.iluvatar.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1)

??? note "src/flagmega/targets/iluvatar/capability.py"

    [`src/flagmega/targets/iluvatar/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1)

    Iluvatar BI-V150 capability profile.

    **Classes**

    - [`IluvatarBiV150Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L14) · The capabilities exposed by the BI-V150 COREX compiler/runtime.
        - Fields `schema = 'flagmega.iluvatar-bi-v150-capability/v1'`, `compute_capability: tuple[int, int] = (7, 1)`, `warp_size: int = 64`, `max_threads_per_block: int = 4096`, `max_threads_per_sm: int = 8192`, `max_registers_per_sm: int = 262144`, `max_shared_memory_bytes: int = 131072`, `supports_fp8_mma: bool = False`, `supports_fp8: bool = True`, `supports_async_copy: bool = True`, `supports_flat_sme_count_wait: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = True`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L34) · C901 7
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L52) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L67) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L70) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L73) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L92) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> IluvatarBiV150Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L96) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/iluvatar/machine.py"

    [`src/flagmega/targets/iluvatar/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1)

    Iluvatar BI-V150 machine policy.

    **Classes**

    - [`IluvatarTargetConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L18) · QKV implementation geometry and preference for one BI-V150 compile.
        - Fields `qkv_pipeline_stages: int = 2`, `qkv_block_n: int = 32`, `enable_qkv_pipeline: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L25) · C901 4
        - [`from_env_or_defaults(cls, env: Mapping[str, str] | None=None) -> IluvatarTargetConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L37) · C901 1
    - [`IluvatarBiV150Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L74) · Bases `FttGeometryMachine` · Physical services shared with Triton templates, tuned for one BI-V150.
        - Fields `capability_type = IluvatarBiV150Capability`, `name = 'iluvatar-bi-v150'`, `policy_version = 'iluvatar-bi-v150-machine/v1'`, `codegen_platform = 'iluvatar'`, `codegen_architecture = 'bi_v150'`
        - [`__init__(self, capability: IluvatarBiV150Capability | None=None, *, config: IluvatarTargetConfig | None=None, implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L83) · C901 2
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L94) · C901 1
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L104) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L113) · C901 1
        - [`memory_synchronization_protocol(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L116) · C901 1

    **Functions and methods**

    - [`bi_v150_cost_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L46) · C901 1 · BI-V150 distributed operation cost shared by the Iluvatar and CPU machines.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.targets.core.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.iluvatar.bi_v150.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1)
    - [`flagmega.targets.iluvatar.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)

??? note "src/flagmega/targets/iluvatar/mr100/__init__.py"

    [`src/flagmega/targets/iluvatar/mr100/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/__init__.py#L1)

    Iluvatar MR100 compiler target.

??? note "src/flagmega/targets/iluvatar/mr100/target.py"

    [`src/flagmega/targets/iluvatar/mr100/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/target.py#L1)

    MR100 target using the shared CoreX kernel implementations.

    **Classes**

    - [`IluvatarMr100Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/target.py#L10) · Bases `IluvatarBiV150Capability`
        - Fields `schema = 'flagmega.iluvatar-mr100-capability/v1'`
    - [`IluvatarMr100Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/target.py#L14) · Bases `IluvatarBiV150Machine`
        - Fields `capability_type = IluvatarMr100Capability`, `name = 'iluvatar-mr100'`, `policy_version = 'iluvatar-mr100-machine/v1'`
    - [`IluvatarMr100Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/mr100/target.py#L20) · Bases `IluvatarBiV150Target`
        - Fields `machine_type = IluvatarMr100Machine`, `name = 'iluvatar-mr100'`, `policy_version = 'pyftt-iluvatar-mr100/v1'`

    **Internal imports**

    - [`flagmega.targets.iluvatar.bi_v150.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/bi_v150/target.py#L1)
    - [`flagmega.targets.iluvatar.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/capability.py#L1)
    - [`flagmega.targets.iluvatar.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/iluvatar/machine.py#L1)

??? note "src/flagmega/targets/nvidia/__init__.py"

    [`src/flagmega/targets/nvidia/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/__init__.py#L1)

    **Internal imports**

    - [`flagmega.targets.nvidia.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)
    - [`flagmega.targets.nvidia.launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)
    - [`flagmega.targets.nvidia.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)
    - [`flagmega.targets.nvidia.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)
    - [`flagmega.targets.nvidia.verifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)
    - [`flagmega.targets.nvidia.workspaces`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

??? note "src/flagmega/targets/nvidia/capability.py"

    [`src/flagmega/targets/nvidia/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)

    Typed NVIDIA SM90 machine capabilities used by selection and verification.

    **Classes**

    - [`Sm90Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L15)
        - Fields `compute_major: ClassVar[int] = 9`, `schema: ClassVar[str] = 'flagmega.nvidia-sm90-capability/v1'`, `supported_program_compile_options: ClassVar[frozenset[str]] = frozenset({'maxnreg', 'launch_pdl'})`, `compute_capability: tuple[int, int] = (9, 0)`, `warp_size: int = 32`, `max_threads_per_block: int = 1024`, `max_threads_per_sm: int = 2048`, `max_registers_per_sm: int = 65536`, `max_shared_memory_bytes: int = 227328`, `supports_fp8_mma: bool = True`, `supports_async_copy: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = True`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = True`, `supports_wmma: bool = True`, `supports_pdl: bool = True`
        - [`supports_program_compile_option(self, name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L36) · C901 3
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L45) · C901 7
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L79) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L99) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L103) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L106) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L126) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> Sm90Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L130) · C901 2
    - [`Sm89Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L153) · Ada (sm_89, e.g. RTX 4090) machine capability.
        - Fields `compute_capability: tuple[int, int] = (8, 9)`, `warp_size: int = 32`, `max_threads_per_block: int = 1024`, `max_threads_per_sm: int = 1536`, `max_registers_per_sm: int = 65536`, `max_shared_memory_bytes: int = 101376`, `supports_fp8_mma: bool = False`, `supports_async_copy: bool = True`, `supports_cooperative_grid: bool = True`, `supports_tma: bool = False`, `supports_warp_specialize: bool = True`, `supports_grid_sync: bool = True`, `supports_mma_v3: bool = False`, `supports_wmma: bool = True`, `supports_pdl: bool = False`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L177) · C901 6
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L205) · C901 3
        - [`missing(self, requirements: Iterable[object]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L222) · C901 1
        - [`supports(self, requirements: Iterable[object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L225) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L228) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L248) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> Sm89Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L252) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/nvidia/distributed_providers.py"

    [`src/flagmega/targets/nvidia/distributed_providers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L1)

    Distribution policies for native NVIDIA decode candidates.

    **Classes**

    - [`RopeKvCacheGqaDecodeDistribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L12) · Bases `BroadcastCandidateProvider`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L13) · C901 1
    - [`RmsQkvProjDistribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L19) · Bases `BroadcastCandidateProvider`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L20) · C901 2
    - [`GqaDecodeDistribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L28) · Bases `BroadcastCandidateProvider`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L29) · C901 1

    **Functions and methods**

    - [`register_warp_row_distribution(registry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L35) · C901 3 · Use the existing complete, single-chip ownership for the opt-in nodes.
    - [`gqa_decode_distributed_provider()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L67) · C901 1
    - [`gdn_fused_q8_distributed_provider()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L71) · C901 1

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.providers.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/targets/nvidia/launch.py"

    [`src/flagmega/targets/nvidia/launch.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L1)

    SM90 entry launch policy over selected Triton implementations.

    **Functions and methods**

    - [`sm90_launch_parameters(module, kernel_nodes) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/launch.py#L8) · C901 7 · Resolve target-owned entry resources without leaking them into lowering.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/targets/nvidia/machine.py"

    [`src/flagmega/targets/nvidia/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)

    NVIDIA SM90 physical target-machine profile.

    **Classes**

    - [`NvidiaSm90Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L29) · Bases `FttGeometryMachine` · Physical services for an SM90 device, independent of FTT graph rules.
        - Fields `name = 'nvidia-sm90'`, `policy_version = 'nvidia-sm90-machine/v4'`, `codegen_platform = 'nvidia'`, `codegen_architecture = 'sm90'`
        - [`__init__(self, capability: Sm90Capability | None=None, *, topology: DeviceTopologyProfile | str | None=None, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L37) · C901 2
        - [`default_ftt_options(self) -> FttTargetOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L50) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L61) · C901 1
        - [`memory_synchronization_protocol(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L67) · C901 3
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L85) · C901 1
    - [`NvidiaSm89Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L89) · Bases `NvidiaSm90Machine` · Ada (sm_89) physical services -- reuses every SM90 graph service with an
        - Fields `name = 'nvidia-sm89'`, `policy_version = 'nvidia-sm89-machine/v4'`, `codegen_platform = 'nvidia'`, `codegen_architecture = 'sm89'`
        - [`__init__(self, capability=None, *, topology: DeviceTopologyProfile | str | None=None, implementation_model=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L98) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L107) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.ir.bufferization.synchronization_protocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/synchronization_protocol.py#L1)
    - [`flagmega.targets.core.geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/geometry.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)
    - [`flagmega.targets.nvidia.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)

??? note "src/flagmega/targets/nvidia/memory.py"

    [`src/flagmega/targets/nvidia/memory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L1)

    SM90 memory-space contract for physical bufferization.

    **Functions and methods**

    - [`sm90_bufferization_options(capability: Sm90Capability) -> BufferizationOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/memory.py#L16) · C901 1

    **Internal imports**

    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1)
    - [`flagmega.targets.nvidia.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)

??? note "src/flagmega/targets/nvidia/package.py"

    [`src/flagmega/targets/nvidia/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)

    NVIDIA package profile for the shared call graph planner.

    **Functions and methods**

    - [`_package_profile(capability) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L8) · C901 2
    - [`sm90_codegen_package_plan(module, kernel_nodes, capability, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L18) · C901 1

    **Internal imports**

    - [`flagmega.targets.core.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L1)

??? note "src/flagmega/targets/nvidia/shared_layout.py"

    [`src/flagmega/targets/nvidia/shared_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/shared_layout.py#L1)

    NVIDIA Shared storage contracts, separate from graph rules and SAT.

    **Internal imports**

    - [`flagmega.dialects.hardware.nvidia.sm90.ops.shared_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/shared_layout.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/__init__.py"

    [`src/flagmega/targets/nvidia/sm120/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/__init__.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/decode_policy.py"

    [`src/flagmega/targets/nvidia/sm120/decode_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/decode_policy.py#L1)

    Decode geometry contracts used at import and target selection.

    **Functions and methods**

    - [`supports_sm120_ordinary_decode(module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/decode_policy.py#L11) · C901 1 · Identify imported decode geometries eligible for SM120 ordinary programs.

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/__init__.py"

    [`src/flagmega/targets/nvidia/sm120/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/__init__.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py"

    [`src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L1)

    Fuse a short static GDN state update with its sole Q8_1 preparation.

    **Functions and methods**

    - [`_item(node, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L21) · C901 1
    - [`fuse_sm120_gdn_q8(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L25) · C901 6
    - [`_match_gdn_q8_producers(module, nodes, users, positions, defaults, replacements, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L46) · C901 17
    - [`_compatible_recurrent(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L110) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py"

    [`src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L1)

    Form the checked SM120 decode attention region before vectorization.

    **Functions and methods**

    - [`fuse_sm120_gqa_decode(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L16) · C901 2
    - [`_match_sm120_gqa_producers(module, nodes, positions, users, replacements, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L31) · C901 18
    - [`_verify_sm120_gqa_geometry(state, query, cosine, rounding, q_rope, k_rope, attn)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L97) · C901 5
    - [`_cache_update(node, kind, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L122) · C901 1
    - [`_rms_rope_inputs(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L127) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py"

    [`src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L1)

    Fuse single-owner BF16 RMS normalization into Q8_1 preparation.

    **Functions and methods**

    - [`activation_rows(ir_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L22) · C901 2
    - [`_positive_zero_bias(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L29) · C901 5
    - [`_residual_combine(value, stats, users, nodes, positions, norm)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L43) · C901 3
    - [`_replace_nodes(module, replacements, removed=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L57) · C901 1
    - [`_combine_residual_norm_stats(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L69) · C901 13
    - [`_single_bitcast(node, consumer, users, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L140) · C901 2
    - [`_dual_norm_branch(branch, concat, module, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L146) · C901 4
    - [`_fuse_dual_rms_norm_q8(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L170) · C901 8
    - [`fuse_sm120_norm_q8(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L201) · C901 15
    - [`_prune_norm_fusion(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L273) · C901 3

    **Internal imports**

    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.norm_q8_types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/norm_q8_types.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py"

    [`src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py#L1)

    Choose the Q8 graph rewrite using target implementation contracts.

    **Functions and methods**

    - [`prepare_iq4_q8(module, catalog, *, ordinary_decode=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py#L10) · C901 5

    **Internal imports**

    - [`flagmega.passes.graph.quantized.insert_iq4_xs_q8_1_preparation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.fuse_gdn_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gdn_q8.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.fuse_gqa_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_gqa_decode.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py"

    [`src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L1)

    **Functions and methods**

    - [`_is_broadcast(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L15) · C901 2
    - [`_without_candidate(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L21) · C901 1
    - [`lower_sm120_nvfp4(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L25) · C901 17 · Pack static weights and share one dynamic quantization per SSA value.
    - [`_plan_nvfp4_activation_quantization(projections, nodes, exposed_tuples, producers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L143) · C901 6

    **Internal imports**

    - [`flagmega.dialects.quantized.nvfp4.ops.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py"

    [`src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L1)

    Prepack constant four-stream projection weights before outlining recipes.

    **Classes**

    - [`_ConstantWeightPacks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L27)
        - [`__init__(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L28) · C901 3
        - [`bind(self, node, weight, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L42) · C901 5
        - [`pack(self, consumer, weight, scale)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L63) · C901 3
        - [`apply(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L79) · C901 3

    **Functions and methods**

    - [`_projections(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L15) · C901 4
    - [`prepare_int8_weights(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L93) · C901 4

    **Internal imports**

    - [`flagmega.abi.programs.prefill_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefill_projection.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/targets/nvidia/sm120/target.py"

    [`src/flagmega/targets/nvidia/sm120/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L1)

    SM120 profile for RTX 5060 Ti native quantized kernels.

    **Classes**

    - [`Sm120Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L24) · Bases `Sm90Capability`
        - Fields `compute_major: ClassVar[int] = 12`, `supported_program_compile_options: ClassVar[frozenset[str]] = Sm90Capability.supported_program_compile_options | {'enable_static_shared', 'num_stages'}`, `schema: ClassVar[str] = 'flagmega.nvidia-sm120-capability/v1'`, `compute_capability: tuple[int, int] = (12, 0)`, `max_threads_per_sm: int = 1536`, `max_shared_memory_bytes: int = 101376`, `supports_tma: bool = True`, `supports_warp_specialize: bool = True`, `supports_mma_v3: bool = False`
    - [`NvidiaSm120Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L41) · Bases `NvidiaSm90Machine` · Reuse portable NVIDIA services with SM120 resource limits.
        - Fields `name = 'nvidia-sm120'`, `policy_version = 'nvidia-sm120-machine/v1'`, `codegen_architecture = 'sm120'`
        - [`__init__(self, capability=None, *, topology: DeviceTopologyProfile | str | None=None, implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L48) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L58) · C901 2
    - [`NvidiaSm120Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L65) · Bases `PyFttTarget`
        - Fields `name = 'nvidia-sm120'`, `policy_version = 'pyftt-nvidia-sm120/v1'`, `codegen_platform = 'nvidia'`, `codegen_architecture = 'sm120'`
        - [`__init__(self, capability=None, *, topology: DeviceTopologyProfile | str | None=None, options=None, module_profile=None, explicit_placement=None, ordinary_decode=None, enable_iq4_q8_preparation=None, **policies)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L71) · C901 3
        - [`for_profile(self, profile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L119) · C901 1
        - [`_decode_configuration(profile, machine)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L129) · C901 2
        - [`register_post_decompose_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L151) · C901 3
        - [`form_dsa_attention(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L162) · C901 1
        - [`lower_to_tir(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L167) · C901 4
        - [`fuse_shared_expert_and_inject(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L188) · C901 6
        - [`register_pre_vectorize_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L221) · C901 2
        - [`register_post_auto_distributed_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L226) · C901 2
        - [`prepare_pre_vectorize(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L231) · C901 3
        - [`prepare_constant_cse(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L243) · C901 1
        - [`fuse_target_distributed_ops(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L248) · C901 1
        - [`iq4_q8_preparation_policy(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L254) · C901 1
        - [`register_auto_distributed_candidate_providers(self, registry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L259) · C901 8
        - [`launch_geometry_candidates(self, module, node, candidates, default_candidate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L286) · C901 1
        - [`with_placement(self, placement: Placement) -> 'NvidiaSm120Target'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L294) · C901 2 · Reconfigure distribution before proposal, retaining installed kernels.
        - [`with_topology(self, topology: DeviceTopologyProfile | str) -> 'NvidiaSm120Target'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/target.py#L300) · C901 1

    **Internal imports**

    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.dialects.quantized.iq4_xs_q8_1.ops.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/iq4_xs_q8_1/ops/common.py#L1)
    - [`flagmega.dialects.quantized.nvfp4.ops.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/quantized/nvfp4/ops/layout.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.passes.distributed.providers.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1)
    - [`flagmega.passes.graph.attention.form_dsa_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L1)
    - [`flagmega.passes.graph.moe.plan_expert_gather`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/plan_expert_gather.py#L1)
    - [`flagmega.passes.graph.residual.fuse_shared_expert_and_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L1)
    - [`flagmega.passes.graph.residual.rewrite_prefill_projections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L1)
    - [`flagmega.passes.graph.residual.rewrite_prefill_streams`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L1)
    - [`flagmega.passes.graph.tensor.prepare_image_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/prepare_image_primitives.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.nvidia.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)
    - [`flagmega.targets.nvidia.distributed_providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L1)
    - [`flagmega.targets.nvidia.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)
    - [`flagmega.targets.nvidia.sm120.decode_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/decode_policy.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.fuse_norm_q8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/fuse_norm_q8.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.insert_iq4_xs_q8_1_preparation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.lower_nvfp4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/lower_nvfp4.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.prepare_int8_projection_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/prepare_int8_projection_weights.py#L1)

??? note "src/flagmega/targets/nvidia/sm89/__init__.py"

    [`src/flagmega/targets/nvidia/sm89/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/__init__.py#L1)

??? note "src/flagmega/targets/nvidia/sm89/target.py"

    [`src/flagmega/targets/nvidia/sm89/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L1)

    PyFTT facade for an NVIDIA Ada (sm_89, e.g. RTX 4090) machine.

    **Classes**

    - [`NvidiaSm89Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L23) · Bases `PyFttTarget`
        - Fields `name = 'nvidia-sm89'`, `policy_version = 'pyftt-nvidia-sm89/v31'`, `codegen_platform = 'nvidia'`, `codegen_architecture = 'sm89'`
        - [`__init__(self, capability: Sm89Capability | None=None, *, topology: DeviceTopologyProfile | str | None=None, options: FttTargetOptions | None=None, vectorization_policy=None, distribution_policy=None, selection_policy=None, bufferization_policy=None, packing_policy=None, tir_selection_policy=None, tir_lowering_policy=None, microkernel_selection_policy=None, triton_implementation_model=None, codegen_backend=None, bufferize_opt_level=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L29) · C901 1
        - [`with_placement(self, placement: Placement) -> NvidiaSm89Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L70) · C901 2
        - [`with_topology(self, topology: DeviceTopologyProfile | str) -> NvidiaSm89Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm89/target.py#L75) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.nvidia`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/__init__.py#L1)
    - [`flagmega.targets.nvidia.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/__init__.py"

    [`src/flagmega/targets/nvidia/sm90/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/__init__.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/passes/__init__.py"

    [`src/flagmega/targets/nvidia/sm90/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/__init__.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py"

    [`src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L1)

    Form the ordinary single-owner SM90 backend projection patterns.

    **Functions and methods**

    - [`_shape(node, dtype=DType.BFLOAT16)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L14) · C901 2
    - [`_decode_projection(value, weight)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L23) · C901 1
    - [`_row_matmul(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L29) · C901 1
    - [`_rms_inputs(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L37) · C901 6
    - [`_fused(op, node, inputs, attrs, *, node_id=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L61) · C901 1
    - [`_immutable_inputs(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L67) · C901 5 · Find weights and external parameters safe to read before dependency wait.
    - [`_producer(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L87) · C901 3
    - [`_can_prefetch_residual(value, residual, parameters, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L97) · C901 6
    - [`form_sm90_pdl_backend(module: IRModule, *, force: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L115) · C901 15
    - [`_match_sm90_lm_head_argmax(nodes, node, replacements, module, removable, immutable, reserved, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L171) · C901 9

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.serde.print_symbols`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/serde/print_symbols.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py"

    [`src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L1)

    Form the Hopper BF16 decode front end before distribution and packing.

    **Functions and methods**

    - [`_project(source, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L15) · C901 7
    - [`_update_for(node, kind, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L47) · C901 1
    - [`_projection_chain(node, index, nodes, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L52) · C901 3
    - [`_fuse_projection(module, inputs, k_update, users, positions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L62) · C901 5
    - [`form_sm90_pdl_frontend(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L90) · C901 18

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py"

    [`src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py#L1)

    Hopper distributed kernel fusions.

    **Functions and methods**

    - [`fuse_sm90_distributed_ops(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py#L13) · C901 4

    **Internal imports**

    - [`flagmega.dialects.hardware.nvidia.sm90.ops.dense_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/dense_projection.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_distributed_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_partial_rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_rms_packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py"

    [`src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L1)

    GU-only semantic rewrite and scoped distribution providers.

    **Classes**

    - [`_SplitGluDistributionProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L15) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset((SplitKDenseGluProjection.op_name, SplitKDenseGluEpilogue.op_name))`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L20) · C901 2
    - [`SplitKDenseGluDistributionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L35) · Add only the two explicit ops; preserve the supplied distribution policy.
        - [`__init__(self, base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L37) · C901 1
        - [`__getattr__(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L40) · C901 1
        - [`identity(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L44) · C901 1
        - [`register_candidate_providers(self, registry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L47) · C901 1

    **Functions and methods**

    - [`split_k_dense_glu_policy(target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L52) · C901 2
    - [`rewrite_split_k_dense_glu(module, *, node_id='decode_layer_mlp_gate_up')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/split_k_dense_glu.py#L58) · C901 17 · Replace one packed GU, lifting its paired readonly weight to every call.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.functions.eliminate_unused_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1)
    - [`flagmega.passes.functions.outline_stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/pdl_policy.py"

    [`src/flagmega/targets/nvidia/sm90/pdl_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L1)

    NVIDIA SM90 ordinary decode eligibility.

    **Classes**

    - [`Sm90PdlExecutionDomainPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L135) · Bases `FttExecutionDomainPolicy`
        - [`supports_ordinary_decode(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L136) · C901 1
        - [`prepare_ordinary_decode_graph(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L139) · C901 3

    **Functions and methods**

    - [`supports_sm90_pdl_ordinary_decode(module, target) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L12) · C901 18 · Select single-device, batch-one BF16 decode for Hopper PDL.
    - [`_supports_phased_sm90_projections(formed, direct_qkv_input)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L106) · C901 6
    - [`_supports_sm90_pre_rotated(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L119) · C901 4

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.passes.distributed.search.independent_task_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L1)
    - [`flagmega.targets.ftt.triton_policies`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/triton_policies.py#L1)
    - [`flagmega.targets.nvidia.sm90.passes.form_pdl_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_backend.py#L1)
    - [`flagmega.targets.nvidia.sm90.passes.form_pdl_frontend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/form_pdl_frontend.py#L1)

??? note "src/flagmega/targets/nvidia/sm90/target.py"

    [`src/flagmega/targets/nvidia/sm90/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L1)

    Compatibility facade for PyFTT configured with an SM90 machine.

    **Classes**

    - [`NvidiaSm90Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L23) · Bases `PyFttTarget` · Legacy target spelling; graph policies are owned by :class:`PyFttTarget`.
        - Fields `name = 'nvidia-sm90'`, `policy_version = 'pyftt-nvidia-sm90/v31'`, `codegen_platform = 'nvidia'`, `codegen_architecture = 'sm90'`
        - [`__init__(self, capability: Sm90Capability | None=None, *, topology: DeviceTopologyProfile | str | None=None, options: FttTargetOptions | None=None, vectorization_policy=None, distribution_policy=None, selection_policy=None, bufferization_policy=None, packing_policy=None, tir_selection_policy=None, tir_lowering_policy=None, microkernel_selection_policy=None, triton_implementation_model=None, codegen_backend=None, bufferize_opt_level=None, module_profile=None, explicit_placement=None, sm90_pdl_ordinary_decode=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L31) · C901 2
        - [`_pdl_selection_policy(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L90) · C901 1
        - [`for_profile(self, profile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L93) · C901 1
        - [`execution_domain_policy(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L101) · C901 2
        - [`register_pre_vectorize_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L108) · C901 2
        - [`fuse_target_distributed_ops(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L113) · C901 2
        - [`fuse_shared_expert_and_inject(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L120) · C901 1
        - [`iq4_q8_preparation_policy(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L125) · C901 1
        - [`_annotate_pdl_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L130) · C901 6
        - [`register_auto_distributed_candidate_providers(self, registry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L173) · C901 1
        - [`form_dsa_attention(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L187) · C901 2
        - [`register_post_decompose_passes(self, registry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L197) · C901 3
        - [`with_placement(self, placement: Placement) -> NvidiaSm90Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L211) · C901 2 · Return the same SM90 policy with one explicit physical placement.
        - [`with_topology(self, topology: DeviceTopologyProfile | str) -> NvidiaSm90Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/target.py#L230) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.providers.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1)
    - [`flagmega.passes.graph.attention.form_dsa_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L1)
    - [`flagmega.passes.graph.residual.fuse_shared_expert_and_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.nvidia`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/__init__.py#L1)
    - [`flagmega.targets.nvidia.distributed_providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/distributed_providers.py#L1)
    - [`flagmega.targets.nvidia.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/machine.py#L1)
    - [`flagmega.targets.nvidia.sm120.passes.insert_iq4_xs_q8_1_preparation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm120/passes/insert_iq4_xs_q8_1_preparation.py#L1)
    - [`flagmega.targets.nvidia.sm90.passes.fuse_distributed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/passes/fuse_distributed.py#L1)
    - [`flagmega.targets.nvidia.sm90.pdl_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/sm90/pdl_policy.py#L1)

??? note "src/flagmega/targets/nvidia/verifier.py"

    [`src/flagmega/targets/nvidia/verifier.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L1)

    Independent SM90 legality verifier for candidate and physical target IR.

    **Functions and methods**

    - [`candidate_requirements(candidate) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L32) · C901 1
    - [`verify_sm90_module(module: IRModule, capability, *, target_name: str, policy_version: str, target_options: FttTargetOptions, implementation_model: ImplementationCatalog) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L36) · C901 16
    - [`_verify_sm90_target_snapshot(module, target_name, policy_version, target_options, implementation_model, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L180) · C901 8
    - [`_verify_sm90_primitive_contracts(module, implementation_model, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L236) · C901 9
    - [`_verify_sm90_selected_launches(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L295) · C901 6
    - [`_verify_sm90_bufferized_runtime(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L324) · C901 6
    - [`_pipeline_execution_functions(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L352) · C901 6
    - [`_verify_candidate(candidate, capability: Sm90Capability, stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L383) · C901 2
    - [`_verify_implementation_candidate(candidate, implementation_model: ImplementationCatalog, stage: str, *, embedded_identity: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L392) · C901 5
    - [`_implementation_mismatches(value, implementation, *, embedded_identity: bool=True) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L438) · C901 11
    - [`_requirements(value) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/verifier.py#L498) · C901 2

    **Internal imports**

    - [`flagmega.abi.programs.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_dispatch.py#L1)
    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.passes.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1)
    - [`flagmega.passes.tir.lowering.lower_transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.nvidia.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/capability.py#L1)
    - [`flagmega.targets.nvidia.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/package.py#L1)

??? note "src/flagmega/targets/nvidia/workspaces.py"

    [`src/flagmega/targets/nvidia/workspaces.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L1)

    SM90 selected-kernel workspace ABI policy.

    **Functions and methods**

    - [`attach_workspace_requirements(node: Node, candidates: tuple[Candidate, ...], module: IRModule, *, mesh_hierarchy: tuple[int, ...], topology=None) -> tuple[Candidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/nvidia/workspaces.py#L9) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/targets/spacemit/__init__.py"

    [`src/flagmega/targets/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/__init__.py#L1)

??? note "src/flagmega/targets/spacemit/k3/__init__.py"

    [`src/flagmega/targets/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/__init__.py#L1)

??? note "src/flagmega/targets/spacemit/k3/capability.py"

    [`src/flagmega/targets/spacemit/k3/capability.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L1)

    Single-hart SpacemiT K3 CPU execution geometry.

    **Classes**

    - [`SpacemitK3Capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L9)
        - Fields `package_profile: str = 'spacemit_k3'`, `warp_size: int = 1`, `max_threads_per_block: int = 1`, `max_shared_memory_bytes: int = 0`, `max_registers_per_sm: int = 0`
        - [`to_snapshot(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L16) · C901 1
        - [`features(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L20) · C901 1
        - [`supports(self, requirements)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L23) · C901 1

??? note "src/flagmega/targets/spacemit/k3/machine.py"

    [`src/flagmega/targets/spacemit/k3/machine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L1)

    Scalar FTT policies for one SpacemiT K3 CPU owner.

    **Classes**

    - [`SpacemitK3Machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L17)
        - Fields `name = 'spacemit-k3'`, `policy_version = 'spacemit-k3-machine/v1'`, `codegen_platform = 'spacemit'`, `codegen_architecture = 'k3'`
        - [`__init__(self, capability=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L23) · C901 1
        - [`default_ftt_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L26) · C901 1
        - [`triton_implementation_model(self, supplied=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L29) · C901 2
        - [`bufferization_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L34) · C901 1
        - [`distributed_operation_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L37) · C901 1
        - [`distributed_reshard_cost_model(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L40) · C901 1
        - [`selection_policy(self, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L43) · C901 1
        - [`annotate_workspaces(self, node, candidates, module, *, mesh_hierarchy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L46) · C901 1
        - [`plan_launch(self, module, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L49) · C901 1
        - [`plan_codegen_package(self, module, kernels, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L52) · C901 1
        - [`verify(self, module, *, target_name, target_backend, policy_version, target_options, implementation_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L55) · C901 4

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.tir.bufferize.plan_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1)
    - [`flagmega.targets.core.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/package.py#L1)
    - [`flagmega.targets.core.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/selection.py#L1)
    - [`flagmega.targets.ftt.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/options.py#L1)
    - [`flagmega.targets.spacemit.k3.capability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/capability.py#L1)

??? note "src/flagmega/targets/spacemit/k3/passes/__init__.py"

    [`src/flagmega/targets/spacemit/k3/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/__init__.py#L1)

    SpacemiT K3 target-specific IR passes.

    **Internal imports**

    - [`flagmega.targets.spacemit.k3.passes.pack_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L1)

??? note "src/flagmega/targets/spacemit/k3/passes/pack_weights.py"

    [`src/flagmega/targets/spacemit/k3/passes/pack_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L1)

    Lower eligible SpacemiT K3 constant weights to compile-time packed panels.

    **Classes**

    - [`_K3Packer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L199)
        - [`__init__(self, module: IRModule, constant_ids: set[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L200) · C901 3
        - [`fresh(self, prefix: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L214) · C901 2
        - [`emit_pack(self, src: Node, panel_kind: str) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L222) · C901 2
        - [`_try_block_scaled_matmul(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L231) · C901 5
        - [`_try_routed_gate_up(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L266) · C901 3
        - [`_try_routed_down(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L289) · C901 3
        - [`_try_matmul(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L312) · C901 6
        - [`_try_gdn_conv(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L350) · C901 3
        - [`_try_reduce_sum_gemv(self, node: Node) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L374) · C901 10 · Lower fixed-M=1 broadcast-mul-reduce_sum GEMV over constant BF16 weights to packed_matmul.
        - [`run(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L426) · C901 4

    **Functions and methods**

    - [`_is_broadcast(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L31) · C901 1
    - [`_calls_by_callee(module: IRModule) -> dict[str, list[Node]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L35) · C901 3
    - [`_weight_keys_for_value(value_id: str, module: IRModule, calls_by_callee: dict[str, list[Node]]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L43) · C901 5
    - [`_is_token_embedding(value_id: str, module: IRModule, calls_by_callee: dict[str, list[Node]]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L70) · C901 1
    - [`_bf16_cast_source(node: Node, node_map: dict[str, Node]) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L74) · C901 4
    - [`_make_node(identity: str, op: str, inputs: tuple[Node, ...], attrs: dict[str, object], metadata: dict[str, object] | None=None) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L87) · C901 1
    - [`_strip_candidate_metadata(node: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L101) · C901 1
    - [`_is_eligible_matmul_user(user: Node, param_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L105) · C901 1
    - [`_uniform_bf16_call_sources(invocations: list[Node], idx: int, node_map: dict[str, Node])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L116) · C901 5
    - [`_collect_bf16_cast_params(module: IRModule, constant_ids: set[str])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L131) · C901 9
    - [`_unlift_bf16_cast_parameters(module: IRModule, constant_ids: set[str]) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L159) · C901 9
    - [`pack_k3_weights(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L456) · C901 2 · Rewrite constant K3 weights into ``spacemit_k3.pack_panel`` + packed consumer ops.

    **Internal imports**

    - [`flagmega.dialects.hardware.spacemit.k3.ops.pack_panel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/spacemit/k3/ops/pack_panel.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/targets/spacemit/k3/target.py"

    [`src/flagmega/targets/spacemit/k3/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L1)

    SpacemiT K3 baseline target and graph policy.

    **Classes**

    - [`SpacemitK3Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L11) · Bases `PyFttTarget`
        - Fields `name = 'spacemit-k3'`, `policy_version = 'spacemit-k3-ftt/v1'`, `specializes_buckets_before_fusion = True`
        - [`__init__(self, capability=None, *, options=None, codegen_backend=None, bufferize_opt_level=None, triton_implementation_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L16) · C901 2
        - [`implementation_catalog(self, backend_name=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L27) · C901 2
        - [`plan_execution_programs(self, module, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L32) · C901 2
        - [`pre_post_ops_rules(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L38) · C901 1
        - [`prepare_constant_cse(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/target.py#L41) · C901 1

    **Internal imports**

    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)
    - [`flagmega.targets.spacemit.k3.machine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/machine.py#L1)
    - [`flagmega.targets.spacemit.k3.passes.pack_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/spacemit/k3/passes/pack_weights.py#L1)
