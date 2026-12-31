# Pattern matching and contracts (L1)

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
  n7["flagmega.contracts"]
  n8["flagmega.contracts.codegen"]
  n9["flagmega.contracts.evaluator"]
  n10["flagmega.contracts.ftt_rules"]
  n11["flagmega.contracts.pass_api"]
  n12["flagmega.contracts.requirements"]
  n13["flagmega.contracts.runtime"]
  n14["flagmega.contracts.target"]
  n15["flagmega.contracts.tir_backend"]
  n16["flagmega.pattern_match"]
  n17["flagmega.pattern_match.call_pattern"]
  n18["flagmega.pattern_match.const_pattern"]
  n19["flagmega.pattern_match.functional"]
  n20["flagmega.pattern_match.matcher"]
  n21["flagmega.pattern_match.op_pattern"]
  n22["flagmega.pattern_match.options"]
  n23["flagmega.pattern_match.or_pattern"]
  n24["flagmega.pattern_match.pattern"]
  n25["flagmega.pattern_match.result"]
  n26["flagmega.pattern_match.unary_chain_pattern"]
  n27["flagmega.pattern_match.var_pattern"]
  n28["flagmega.pattern_match.vargs_pattern"]
  n1 -->|1| n9
  n2 -->|1| n9
  n2 -->|25| n16
  n2 -->|2| n17
  n2 -->|1| n21
  n2 -->|2| n23
  n2 -->|1| n24
  n2 -->|1| n25
  n2 -->|2| n26
  n2 -->|1| n28
  n3 -->|1| n8
  n3 -->|7| n10
  n3 -->|1| n14
  n4 -->|9| n8
  n4 -->|1| n10
  n4 -->|2| n12
  n4 -->|7| n14
  n4 -->|15| n15
  n4 -->|8| n16
  n5 -->|1| n13
  n6 -->|3| n8
  n6 -->|1| n10
  n6 -->|1| n13
  n6 -->|3| n14
  n6 -->|1| n15
  n6 -->|1| n17
  n6 -->|1| n19
  n8 -->|2| n1
  n9 -->|1| n1
  n14 -->|6| n1
  n14 -->|1| n11
  n15 -->|1| n1
  n15 -->|1| n14
  n16 -->|1| n17
  n16 -->|1| n18
  n16 -->|1| n19
  n16 -->|1| n20
  n16 -->|1| n21
  n16 -->|1| n22
  n16 -->|1| n23
  n16 -->|1| n24
  n16 -->|1| n25
  n16 -->|1| n26
  n16 -->|1| n27
  n16 -->|1| n28
  n17 -->|1| n1
  n17 -->|1| n21
  n17 -->|1| n24
  n17 -->|1| n28
  n18 -->|2| n1
  n18 -->|1| n24
  n19 -->|3| n1
  n19 -->|1| n17
  n19 -->|1| n21
  n19 -->|1| n23
  n19 -->|1| n24
  n19 -->|1| n28
  n20 -->|1| n0
  n20 -->|2| n1
  n20 -->|1| n17
  n20 -->|1| n21
  n20 -->|1| n22
  n20 -->|1| n23
  n20 -->|1| n24
  n20 -->|1| n25
  n20 -->|1| n26
  n20 -->|1| n28
  n21 -->|1| n1
  n21 -->|1| n24
  n22 -->|1| n1
  n22 -->|1| n24
  n23 -->|1| n1
  n23 -->|1| n24
  n24 -->|2| n1
  n24 -->|1| n23
  n25 -->|1| n24
  n26 -->|1| n24
  n27 -->|2| n1
  n27 -->|1| n24
  n28 -->|1| n1
  n28 -->|1| n24
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_ArtifactModuleVerifier["ArtifactModuleVerifier"]
  C0_ArtifactModuleVerifier : +verify_artifact_module()
  class C1_ArtifactRefreshValidator["ArtifactRefreshValidator"]
  C1_ArtifactRefreshValidator : +validate_refresh()
  class C2_CodegenBackend["CodegenBackend"]
  C2_CodegenBackend : +name
  C2_CodegenBackend : +package_kind
  C2_CodegenBackend : +source_section_kind
  C2_CodegenBackend : +validate_options()
  C2_CodegenBackend : +supports_expert_bank()
  C2_CodegenBackend : +plan_package()
  C2_CodegenBackend : +render_artifact()
  C2_CodegenBackend : +required_sections()
  C2_CodegenBackend : +verify_manifest_codegen()
  C2_CodegenBackend : +refresh_artifact()
  C2_CodegenBackend : +dump_schedules()
  class C3_ExecutionPackageBackend["ExecutionPackageBackend"]
  C3_ExecutionPackageBackend : +describe_package_abi()
  class C4_EvaluateDispatcher["EvaluateDispatcher"]
  C4_EvaluateDispatcher : +evaluate_op()
  C4_EvaluateDispatcher : +evaluate_fusion()
  C4_EvaluateDispatcher : +evaluate_fused_op()
  C4_EvaluateDispatcher : +supports_op()
  class C5_EvaluateProvider["EvaluateProvider"]
  C5_EvaluateProvider : +op_names()
  C5_EvaluateProvider : +evaluate()
  class C6_PipelinePassRegistryProtocol["PipelinePassRegistryProtocol"]
  C6_PipelinePassRegistryProtocol : +add()
  C6_PipelinePassRegistryProtocol : +passes()
  class C7_StageRegistryProtocol["StageRegistryProtocol"]
  C7_StageRegistryProtocol : +register()
  C7_StageRegistryProtocol : +get()
  C7_StageRegistryProtocol : +names()
  class C8_ImplementationCatalog["ImplementationCatalog"]
  C8_ImplementationCatalog : +name()
  C8_ImplementationCatalog : +backend_name()
  C8_ImplementationCatalog : +implementations()
  C8_ImplementationCatalog : +find()
  C8_ImplementationCatalog : +implementation()
  class C9_Target["Target"]
  C9_Target : +name
  C9_Target : +policy_version
  C9_Target : +codegen_platform
  C9_Target : +codegen_architecture
  C9_Target : +machine
  C9_Target : +capability
  C9_Target : +implementation_catalog()
  C9_Target : +supports_symbolic_checkpoints()
  C9_Target : +specializes_buckets_before_fusion()
  C9_Target : +execution_domain_policy()
  C9_Target : +register_post_decompose_passes()
  C9_Target : +register_pre_vectorize_passes()
  C9_Target : +register_post_auto_distributed_passes()
  C9_Target : +register_pre_tir_proposal_passes()
  C9_Target : +register_package_planning_passes()
  C9_Target : +run_extension_stage()
  C9_Target : +prepare_distribution_domains()
  C9_Target : +prepare_before_hoist()
  C9_Target : +prepare_pre_vectorize()
  C9_Target : +prepare_constant_cse()
  C9_Target : +prepare_pre_tir_proposal()
  C9_Target : +canonicalize_tir_weights()
  C9_Target : +fuse_target_distributed_ops()
  C9_Target : +plan_execution_programs()
  C9_Target : +pre_post_ops_rules()
  C9_Target : +propose_vectorization()
  C9_Target : +apply_vectorization()
  C9_Target : +register_auto_vectorize_rules()
  C9_Target : +register_pack_propagation_rules()
  C9_Target : +propose_distribution()
  C9_Target : +plan_storage_alignments()
  C9_Target : +apply_distribution()
  C9_Target : +auto_distribute()
  C9_Target : +distributed_placements()
  C9_Target : +register_auto_distributed_candidate_providers()
  C9_Target : +distributed_reshard_realization_policy()
  C9_Target : +distributed_reshard_cost_model()
  C9_Target : +distributed_operation_cost_model()
  C9_Target : +propose_packing()
  C9_Target : +apply_packing()
  C9_Target : +register_post_auto_packing_passes()
  C9_Target : +register_pre_bufferization_passes()
  C9_Target : +register_post_synchronization_passes()
  C9_Target : +propose_tir()
  C9_Target : +lower_to_tir()
  C9_Target : +propose_microkernels()
  C9_Target : +select_microkernels()
  C9_Target : +plan_launch()
  C9_Target : +plan_codegen_package()
  C9_Target : +bufferize()
  C9_Target : +with_bufferize_opt_level()
  C9_Target : +with_placement()
  C9_Target : +with_topology()
  C9_Target : +plan_function_memory()
  C9_Target : +plan_memory_synchronization()
  C9_Target : +add_default_selections()
  C9_Target : +verify()
  class C10_TargetCapability["TargetCapability"]
  C10_TargetCapability : +schema()
  C10_TargetCapability : +max_shared_memory_bytes()
  C10_TargetCapability : +features()
  C10_TargetCapability : +supports()
  C10_TargetCapability : +to_snapshot()
  class C11_TargetExecutionDomainPolicy["TargetExecutionDomainPolicy"]
  C11_TargetExecutionDomainPolicy : +supports_ordinary_decode()
  C11_TargetExecutionDomainPolicy : +prepare_ordinary_decode_graph()
  C11_TargetExecutionDomainPolicy : +supports_ordinary_dense_decode()
  class C12_TargetMachine["TargetMachine"]
  C12_TargetMachine : +name
  C12_TargetMachine : +policy_version
  C12_TargetMachine : +codegen_platform
  C12_TargetMachine : +codegen_architecture
  C12_TargetMachine : +capability
  C12_TargetMachine : +topology
  C12_TargetMachine : +paged_attention_split_plan()
  C12_TargetMachine : +annotate_workspaces()
  class C13_MicrokernelSelectionPolicy["MicrokernelSelectionPolicy"]
  C13_MicrokernelSelectionPolicy : +propose()
  C13_MicrokernelSelectionPolicy : +apply()
  class C14_TirLoweringPolicy["TirLoweringPolicy"]
  C14_TirLoweringPolicy : +lower()
  class C15_TirSelectionPolicy["TirSelectionPolicy"]
  C15_TirSelectionPolicy : +propose()
  class C16_WorkspaceAnnotator["WorkspaceAnnotator"]
  class C17_Pattern["Pattern"]
  C17_Pattern : +__hash__
  C17_Pattern : +match_leaf()
  C17_Pattern : +with_user_count()
  class C18_ArtifactSectionSpec["ArtifactSectionSpec"]
  C18_ArtifactSectionSpec : +name
  C18_ArtifactSectionSpec : +kind
  C18_ArtifactSectionSpec : +relative_path
  C18_ArtifactSectionSpec : +required
  class C19_CodegenRenderRequest["CodegenRenderRequest"]
  C19_CodegenRenderRequest : +module
  C19_CodegenRenderRequest : +destination
  C19_CodegenRenderRequest : +target_name
  C19_CodegenRenderRequest : +capability_snapshot
  C19_CodegenRenderRequest : +backend_options
  C19_CodegenRenderRequest : +dumper
  class C20_FttRuleServices["FttRuleServices"]
  C20_FttRuleServices : +block_scaled_matmul_producer_rule
  C20_FttRuleServices : +decompose_paged_attention_rule
  C20_FttRuleServices : +embedding_producer_rule
  C20_FttRuleServices : +fold_materialized_packed_qkv_parallel_linear_combine_rule
  C20_FttRuleServices : +fuse_gather_reduce_add_norm_apply_rule
  C20_FttRuleServices : +fuse_gather_reduce_norm_apply_rule
  class C21_ModuleProfile["ModuleProfile"]
  C21_ModuleProfile : +scope
  C21_ModuleProfile : +token_dimension
  C21_ModuleProfile : +hidden_size
  C21_ModuleProfile : +layer
  C21_ModuleProfile : +kernel_program_kind
  C21_ModuleProfile : +has_kernel_program_partition
  C21_ModuleProfile : +from_module()
  class C22_TargetBuildContext["TargetBuildContext"]
  C22_TargetBuildContext : +target_name
  C22_TargetBuildContext : +topology
  C22_TargetBuildContext : +placement
  C22_TargetBuildContext : +bufferize_opt_level
  C22_TargetBuildContext : +heterogeneous_protocol
  C22_TargetBuildContext : +codegen_backend
  class C23_TirBackendServices["TirBackendServices"]
  C23_TirBackendServices : +portable_catalog
  C23_TirBackendServices : +ordinary_catalog
  C23_TirBackendServices : +catalogs
  C23_TirBackendServices : +selection
  C23_TirBackendServices : +lowering
  C23_TirBackendServices : +microkernel_selection
  C23_TirBackendServices : +catalog()
  C23_TirBackendServices : +selection_policy()
  C23_TirBackendServices : +launch_geometries()
  class C24__MatchScope["_MatchScope"]
  C24__MatchScope : +matches
  C24__MatchScope : +clone()
  C24__MatchScope : +capture()
  class C25_CallPattern["CallPattern"]
  C25_CallPattern : +match_leaf()
  class C26_ConstPattern["ConstPattern"]
  C26_ConstPattern : +match_leaf()
  class C27_OpPattern["OpPattern"]
  C27_OpPattern : +match_leaf()
  class C28_OrPattern["OrPattern"]
  C28_OrPattern : +match_leaf()
  class C29_ExprPattern["ExprPattern"]
  C29_ExprPattern : +match_leaf()
  class C30_MatchResult["MatchResult"]
  C30_MatchResult : +get_value_or_default()
  C30_MatchResult : +captures()
  class C31_UnaryChainPattern["UnaryChainPattern"]
  class C32_VarPattern["VarPattern"]
  C32_VarPattern : +match_leaf()
  class C33_VArgsPattern["VArgsPattern"]
  C33_VArgsPattern : +patterns_for()
  C33_VArgsPattern : +fields()
  C33_VArgsPattern : +match_leaf()
  C17_Pattern <|-- C25_CallPattern
  C17_Pattern <|-- C26_ConstPattern
  C17_Pattern <|-- C27_OpPattern
  C17_Pattern <|-- C28_OrPattern
  C17_Pattern <|-- C29_ExprPattern
  C17_Pattern <|-- C31_UnaryChainPattern
  C17_Pattern <|-- C32_VarPattern
  C17_Pattern <|-- C33_VArgsPattern
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/contracts/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/__init__.py#L1) | `flagmega.contracts` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/contracts/codegen.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1) | `flagmega.contracts.codegen` | 120 | 6 | 18 | 13 | 2 | 2 |
| [`src/flagmega/contracts/evaluator.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L1) | `flagmega.contracts.evaluator` | 27 | 2 | 6 | 2 | 1 | 1 |
| [`src/flagmega/contracts/ftt_rules.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1) | `flagmega.contracts.ftt_rules` | 45 | 1 | 2 | 9 | 0 | 2 |
| [`src/flagmega/contracts/pass_api.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L1) | `flagmega.contracts.pass_api` | 18 | 2 | 5 | 1 | 0 | 1 |
| [`src/flagmega/contracts/requirements.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/requirements.py#L1) | `flagmega.contracts.requirements` | 9 | 0 | 1 | 2 | 0 | 2 |
| [`src/flagmega/contracts/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L1) | `flagmega.contracts.runtime` | 18 | 0 | 2 | 2 | 0 | 2 |
| [`src/flagmega/contracts/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1) | `flagmega.contracts.target` | 226 | 7 | 67 | 12 | 7 | 1 |
| [`src/flagmega/contracts/tir_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1) | `flagmega.contracts.tir_backend` | 71 | 5 | 10 | 16 | 2 | 2 |
| [`src/flagmega/pattern_match/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1) | `flagmega.pattern_match` | 43 | 0 | 0 | 33 | 12 | 0 |
| [`src/flagmega/pattern_match/call_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1) | `flagmega.pattern_match.call_pattern` | 43 | 1 | 4 | 6 | 4 | 2 |
| [`src/flagmega/pattern_match/const_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L1) | `flagmega.pattern_match.const_pattern` | 57 | 1 | 3 | 1 | 3 | 2 |
| [`src/flagmega/pattern_match/functional.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L1) | `flagmega.pattern_match.functional` | 168 | 3 | 8 | 2 | 8 | 4 |
| [`src/flagmega/pattern_match/matcher.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L1) | `flagmega.pattern_match.matcher` | 242 | 1 | 11 | 1 | 11 | 16 |
| [`src/flagmega/pattern_match/op_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1) | `flagmega.pattern_match.op_pattern` | 51 | 1 | 3 | 5 | 2 | 2 |
| [`src/flagmega/pattern_match/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L1) | `flagmega.pattern_match.options` | 32 | 1 | 4 | 2 | 2 | 3 |
| [`src/flagmega/pattern_match/or_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1) | `flagmega.pattern_match.or_pattern` | 30 | 1 | 3 | 6 | 2 | 3 |
| [`src/flagmega/pattern_match/pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1) | `flagmega.pattern_match.pattern` | 69 | 2 | 7 | 13 | 3 | 2 |
| [`src/flagmega/pattern_match/result.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L1) | `flagmega.pattern_match.result` | 43 | 1 | 6 | 3 | 1 | 4 |
| [`src/flagmega/pattern_match/unary_chain_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1) | `flagmega.pattern_match.unary_chain_pattern` | 22 | 1 | 2 | 4 | 1 | 1 |
| [`src/flagmega/pattern_match/var_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L1) | `flagmega.pattern_match.var_pattern` | 24 | 1 | 3 | 1 | 3 | 1 |
| [`src/flagmega/pattern_match/vargs_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1) | `flagmega.pattern_match.vargs_pattern` | 51 | 1 | 6 | 5 | 2 | 3 |

## Module inventory

??? note "src/flagmega/contracts/__init__.py"

    [`src/flagmega/contracts/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/__init__.py#L1)

    Interfaces implemented by FlagMega engine packages.

??? note "src/flagmega/contracts/codegen.py"

    [`src/flagmega/contracts/codegen.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)

    Code generator interface for compiler hosts and artifact consumers.

    **Classes**

    - [`ArtifactSectionSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L17)
        - Fields `name: str`, `kind: str`, `relative_path: str`, `required: bool = True`
    - [`CodegenRenderRequest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L25)
        - Fields `module: IRModule`, `destination: Path`, `target_name: str`, `capability_snapshot: Mapping[str, object]`, `backend_options: Mapping[str, object]`, `dumper: Any = None`
    - [`CodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L34) · Bases `Protocol`
        - Fields `name: str`, `package_kind: str`, `source_section_kind: str`
        - [`validate_options(self, backend_options: Mapping[str, object], *, target: str, emit_executable: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L39) · C901 1
        - [`supports_expert_bank(self, target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L41) · C901 1
        - [`plan_package(self, module: IRModule, target: Any, kernels: Sequence[Any]) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L42) · C901 1
        - [`render_artifact(self, request: CodegenRenderRequest) -> tuple[dict[str, object], tuple[ArtifactSectionSpec, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L43) · C901 1
        - [`required_sections(self, manifest: Mapping[str, object]) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L46) · C901 1
        - [`verify_manifest_codegen(self, artifact: Path, manifest: Mapping[str, object], sections_by_name: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L47) · C901 1
        - [`refresh_artifact(self, artifact: Path, manifest: Mapping[str, object], module: IRModule, *, dumper: Any=None, kernel_rewrite: Callable[[IRModule], Sequence[KernelDefinition]] | None=None) -> tuple[dict[str, object], tuple[ArtifactSectionSpec, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L49) · C901 1
        - [`dump_schedules(self, module: IRModule, dumper: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L53) · C901 1
    - [`ExecutionPackageBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L56) · Bases `Protocol` · Optional ABI emission for backends that use the shared execution package.
        - [`describe_package_abi(self, module: IRModule) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L59) · C901 1
    - [`ArtifactModuleVerifier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L62) · Bases `Protocol` · Optional verification against the authoritative, already verified IR.
        - [`verify_artifact_module(self, artifact: Path, manifest: Mapping[str, object], module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L65) · C901 1
    - [`ArtifactRefreshValidator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L68) · Bases `Protocol` · Optional refresh admission check before any rewrite or publication.
        - [`validate_refresh(self, manifest: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L71) · C901 1

    **Functions and methods**

    - [`register_codegen_loaders(*, source_package: Callable[[], Any], backend_registry: Callable[[], Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L78) · C901 1
    - [`load_source_package_services() -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L84) · C901 2
    - [`load_codegen_backend_registry() -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L90) · C901 2
    - [`register_capability_snapshot_loader(loader: Callable[[str], Mapping[str, object] | None]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L100) · C901 1
    - [`resolve_capability_snapshot(architecture: str) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L105) · C901 1
    - [`register_native_program_lowerer(lowerer: Callable) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L112) · C901 1
    - [`lower_native_program(module: IRModule, function, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L117) · C901 2

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)

??? note "src/flagmega/contracts/evaluator.py"

    [`src/flagmega/contracts/evaluator.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L1)

    Reference evaluation services used by core IR.

    **Classes**

    - [`EvaluateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L16) · Bases `Protocol`
        - [`op_names(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L18) · C901 1
        - [`evaluate(self, node: Node, arguments: Sequence[Any], context: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L20) · C901 1
    - [`EvaluateDispatcher`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L23) · Bases `Protocol`
        - [`evaluate_op(self, op_name: str, node: Node, arguments: Sequence[Any], context: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L24) · C901 1
        - [`evaluate_fusion(self, fusion: Any, value: Any, context: Any, input_type: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L25) · C901 1
        - [`evaluate_fused_op(self, definition: type, node: Node, arguments: Sequence[Any], context: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L26) · C901 1
        - [`supports_op(self, op_name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L27) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)

??? note "src/flagmega/contracts/ftt_rules.py"

    [`src/flagmega/contracts/ftt_rules.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)

    FTT rule services supplied by the compiler host.

    **Classes**

    - [`FttRuleServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L11)
        - Fields `block_scaled_matmul_producer_rule: Callable`, `decompose_paged_attention_rule: Callable`, `embedding_producer_rule: Callable`, `fold_materialized_packed_qkv_parallel_linear_combine_rule: Callable`, `fuse_gather_reduce_add_norm_apply_rule: Callable`, `fuse_gather_reduce_norm_apply_rule: Callable`, `fuse_gather_reduce_qkv_rope_with_cache_rule: Callable`, `fuse_packed_qkv_cache_front_rule: Callable`, `interleaved_projection_producer_rule: Callable`, `kda_input_projection_input_rule: Callable`, `kda_input_projection_producer_rule: Callable`, `kda_recurrent_producer_rule: Callable`, `lower_add_norm_stats_rule: Callable`, `lower_packed_qkv_parallel_linear_combine_rule: Callable`, `mhc_pre_producer_rule: Callable`, `paged_attention_split_plan: Callable`, `paged_attention_work: Callable`, `reduce_sum_producer_rule: Callable`, `rotary_embedding_producer_rule: Callable`

    **Functions and methods**

    - [`register_ftt_rule_loader(loader: Callable[[], FttRuleServices]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L36) · C901 1
    - [`builtin_ftt_rules() -> FttRuleServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L42) · C901 2

??? note "src/flagmega/contracts/pass_api.py"

    [`src/flagmega/contracts/pass_api.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L1)

    Registration interfaces for compiler extensions.

    **Classes**

    - [`PipelinePassRegistryProtocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L8) · Bases `Protocol`
        - [`add(self, name: str, stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L9) · C901 1
        - [`passes(self) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L12) · C901 1
    - [`StageRegistryProtocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L15) · Bases `Protocol`
        - [`register(self, stage: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L16) · C901 1
        - [`get(self, name: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L17) · C901 1
        - [`names(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L18) · C901 1

??? note "src/flagmega/contracts/requirements.py"

    [`src/flagmega/contracts/requirements.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/requirements.py#L1)

    Target-independent capability filtering and selection provenance.

    **Functions and methods**

    - [`candidate_requirements(candidate) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/requirements.py#L5) · C901 2

??? note "src/flagmega/contracts/runtime.py"

    [`src/flagmega/contracts/runtime.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L1)

    Lazy access to the runtime composition root.

    **Functions and methods**

    - [`register_runtime_host_loader(loader: Callable) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L10) · C901 1
    - [`load_runtime_host()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L15) · C901 2

??? note "src/flagmega/contracts/target.py"

    [`src/flagmega/contracts/target.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)

    Target services consumed by the compiler and generic passes.

    **Classes**

    - [`TargetCapability`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L20) · Bases `Protocol`
        - [`schema(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L22) · C901 1
        - [`max_shared_memory_bytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L24) · C901 1
        - [`features(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L26) · C901 1
        - [`supports(self, requirements: Sequence[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L28) · C901 1
        - [`to_snapshot(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L29) · C901 1
    - [`ImplementationCatalog`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L32) · Bases `Protocol`
        - [`name(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L34) · C901 1
        - [`backend_name(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L36) · C901 1
        - [`implementations(self) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L38) · C901 1
        - [`find(self, family: str, **filters: object) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L40) · C901 1
        - [`implementation(self, impl_id: str) -> Any | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L41) · C901 1
    - [`TargetMachine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L44) · Bases `Protocol`
        - Fields `name: str`, `policy_version: str`, `codegen_platform: str`, `codegen_architecture: str`, `capability: TargetCapability`, `topology: Any`, `forms_interleaved_projection: bool`
        - [`paged_attention_split_plan(self, module: IRModule, domains: tuple[Placement, ...]) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L53) · C901 1
        - [`annotate_workspaces(self, node: Node, candidates: tuple[Any, ...], module: IRModule, *, mesh_hierarchy: Any) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L56) · C901 1
    - [`TargetExecutionDomainPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L60) · Bases `Protocol`
        - [`supports_ordinary_decode(self, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L61) · C901 1
        - [`prepare_ordinary_decode_graph(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L62) · C901 1
        - [`supports_ordinary_dense_decode(self, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L63) · C901 1
    - [`ModuleProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L67)
        - Fields `scope: str | None`, `token_dimension: Dimension | None`, `hidden_size: int | None`, `layer: int | None`, `kernel_program_kind: str | None`, `has_kernel_program_partition: bool`, `ops: frozenset[str]`, `metadata_flags: Mapping[str, object]`, `module: IRModule = field(repr=False, compare=False)`
        - [`from_module(cls, module: IRModule) -> ModuleProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L79) · C901 1
    - [`TargetBuildContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L92)
        - Fields `target_name: str`, `topology: Any = None`, `placement: Placement | None = None`, `bufferize_opt_level: str | None = None`, `heterogeneous_protocol: str | None = None`, `codegen_backend: str | None = None`, `module_profile: ModuleProfile | None = None`, `catalog_provider: Callable[[str, str], ImplementationCatalog | None] | None = None`, `execution_policy: str | None = None`, `worker_count: int | None = None`, `weight_quantization: str | None = None`
    - [`Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L106) · Bases `Protocol`
        - Fields `name: str`, `policy_version: str`, `codegen_platform: str`, `codegen_architecture: str`, `machine: TargetMachine`, `capability: TargetCapability`, `options: Any`
        - [`implementation_catalog(self, backend_name: str | None=None) -> ImplementationCatalog | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L115) · C901 1
        - [`supports_symbolic_checkpoints(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L118) · C901 1
        - [`specializes_buckets_before_fusion(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L121) · C901 1
        - [`execution_domain_policy(self) -> TargetExecutionDomainPolicy | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L124) · C901 1
        - [`register_post_decompose_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L126) · C901 1
        - [`register_pre_vectorize_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L127) · C901 1
        - [`register_post_auto_distributed_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L128) · C901 1
        - [`register_pre_tir_proposal_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L129) · C901 1
        - [`register_package_planning_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L130) · C901 1
        - [`run_extension_stage(self, name: str, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L132) · C901 1
        - [`prepare_distribution_domains(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L133) · C901 1
        - [`prepare_before_hoist(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L134) · C901 1
        - [`prepare_pre_vectorize(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L135) · C901 1
        - [`prepare_constant_cse(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L136) · C901 1
        - [`prepare_pre_tir_proposal(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L137) · C901 1
        - [`canonicalize_tir_weights(self, module: IRModule, *, final: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L138) · C901 1
        - [`fuse_target_distributed_ops(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L139) · C901 1
        - [`plan_execution_programs(self, module: IRModule, kernels: Sequence[Node]) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L140) · C901 1
        - [`pre_post_ops_rules(self) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L142) · C901 1
        - [`propose_vectorization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L144) · C901 1
        - [`apply_vectorization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L146) · C901 1
        - [`register_auto_vectorize_rules(self, registry: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L148) · C901 1
        - [`register_pack_propagation_rules(self, registry: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L150) · C901 1
        - [`propose_distribution(self, module: IRModule, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L152) · C901 1
        - [`plan_storage_alignments(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L157) · C901 1
        - [`apply_distribution(self, module: IRModule, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L159) · C901 1
        - [`auto_distribute(self, module: IRModule, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L164) · C901 1
        - [`distributed_placements(self, module: IRModule) -> tuple[Placement, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L169) · C901 1
        - [`register_auto_distributed_candidate_providers(self, registry: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L171) · C901 1
        - [`distributed_reshard_realization_policy(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L175) · C901 1
        - [`distributed_reshard_cost_model(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L177) · C901 1
        - [`distributed_operation_cost_model(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L179) · C901 1
        - [`propose_packing(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L181) · C901 1
        - [`apply_packing(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L183) · C901 1
        - [`register_post_auto_packing_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L185) · C901 1
        - [`register_pre_bufferization_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L187) · C901 1
        - [`register_post_synchronization_passes(self, registry: PipelinePassRegistryProtocol) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L189) · C901 1
        - [`propose_tir(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L191) · C901 1
        - [`lower_to_tir(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L193) · C901 1
        - [`propose_microkernels(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L195) · C901 1
        - [`select_microkernels(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L197) · C901 1
        - [`plan_launch(self, module: IRModule, kernel_nodes: Sequence[Node]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L199) · C901 1
        - [`plan_codegen_package(self, module: IRModule, kernel_nodes: Sequence[Node]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L201) · C901 1
        - [`bufferize(self, module: IRModule, *, pinned_readonly_plan: PinnedReadonlyPlan | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L203) · C901 1
        - [`with_bufferize_opt_level(self, level: str) -> Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L207) · C901 1
        - [`with_placement(self, placement: Placement) -> Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L209) · C901 1
        - [`with_topology(self, topology: Any) -> Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L211) · C901 1
        - [`plan_function_memory(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L213) · C901 1
        - [`plan_memory_synchronization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L215) · C901 1
        - [`add_default_selections(self, module: IRModule, points: tuple[SelectionPoint, ...], rationale: str, *, policy_version: str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L217) · C901 1
        - [`verify(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L226) · C901 1

    **Internal imports**

    - [`flagmega.contracts.pass_api`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/pass_api.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.types.chip_sharding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/chip_sharding.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/contracts/tir_backend.py"

    [`src/flagmega/contracts/tir_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)

    TIR code generation services used by the built-in target composition.

    **Classes**

    - [`TirSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L15) · Bases `Protocol`
        - [`propose(self, module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L16) · C901 1
    - [`TirLoweringPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L19) · Bases `Protocol`
        - [`lower(self, module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L20) · C901 1
    - [`MicrokernelSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L23) · Bases `Protocol`
        - [`propose(self, module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L24) · C901 1
        - [`apply(self, module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L25) · C901 1
    - [`WorkspaceAnnotator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L28) · Bases `Protocol`
        - [`__call__(self, node: Node, candidates: tuple[Candidate, ...], module: IRModule, *, mesh_hierarchy: tuple[int, ...]) -> tuple[Candidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L29) · C901 1
    - [`TirBackendServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L36)
        - Fields `portable_catalog: Callable[[], ImplementationCatalog]`, `ordinary_catalog: Callable[[], ImplementationCatalog]`, `catalogs: Mapping[str, Callable[..., ImplementationCatalog]]`, `selection: Callable[[WorkspaceAnnotator], TirSelectionPolicy]`, `lowering: Callable[[], TirLoweringPolicy]`, `microkernel_selection: Callable[[], MicrokernelSelectionPolicy]`, `rebind_selection: Callable[[TirSelectionPolicy, WorkspaceAnnotator, WorkspaceAnnotator], TirSelectionPolicy]`, `selection_policies: Mapping[str, Callable[..., TirSelectionPolicy]]`, `geometry_providers: Mapping[str, Callable]`, `annotate_workspaces: Callable`, `fusion_rules: Callable[[], tuple]`
        - [`catalog(self, profile: str, *args, **kwargs) -> ImplementationCatalog`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L50) · C901 1
        - [`selection_policy(self, profile: str, *args, **kwargs) -> TirSelectionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L53) · C901 1
        - [`launch_geometries(self, profile: str, *args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L56) · C901 1

    **Functions and methods**

    - [`register_default_tir_backend(loader: Callable[[], TirBackendServices]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L63) · C901 1
    - [`default_tir_backend() -> TirBackendServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L68) · C901 2

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)

??? note "src/flagmega/pattern_match/__init__.py"

    [`src/flagmega/pattern_match/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)

    nncase-style structural pattern matching for FlagMega expression IR.

    **Internal imports**

    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.const_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L1)
    - [`flagmega.pattern_match.functional`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L1)
    - [`flagmega.pattern_match.matcher`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L1)
    - [`flagmega.pattern_match.op_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)
    - [`flagmega.pattern_match.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
    - [`flagmega.pattern_match.result`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L1)
    - [`flagmega.pattern_match.unary_chain_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1)
    - [`flagmega.pattern_match.var_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L1)
    - [`flagmega.pattern_match.vargs_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

??? note "src/flagmega/pattern_match/call_pattern.py"

    [`src/flagmega/pattern_match/call_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)

    Pattern for a FlagMega call node and its operands.

    **Classes**

    - [`CallPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L13) · Bases `Pattern`
        - [`__init__(self, target: OpPattern, arguments: VArgsPattern, name: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L14) · C901 1
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L24) · C901 1
        - [`__getitem__(self, parameter)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L27) · C901 2 · Address an operand pattern with its declaring ``ParameterInfo``.

    **Functions and methods**

    - [`is_call(target: OpPattern, *arguments: Pattern, name: str | None=None) -> CallPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L35) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.pattern_match.op_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
    - [`flagmega.pattern_match.vargs_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

??? note "src/flagmega/pattern_match/const_pattern.py"

    [`src/flagmega/pattern_match/const_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L1)

    Pattern for scalar constant expressions.

    **Classes**

    - [`ConstPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L14) · Bases `Pattern`
        - [`__init__(self, value: bool | int | float | None=None, *, condition: Callable[[object], bool] | None=None, name: str | None=None, type_pattern: TypePattern | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L15) · C901 2
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L29) · C901 2

    **Functions and methods**

    - [`is_const(value: bool | int | float | None=None, *, condition: Callable[[object], bool] | None=None, name: str | None=None, type_pattern: TypePattern | None=None) -> ConstPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/const_pattern.py#L42) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/functional.py"

    [`src/flagmega/pattern_match/functional.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L1)

    Functional patterns bound from registered op definitions.

    **Classes**

    - [`_math`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L56)
        - [`is_add_commutative(lhs: PatternInput=None, rhs: PatternInput=None, *, target_name: str | None=None, call_name: str | None=None, condition: Condition=None) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L58) · C901 1 · Match add in either operand order, preferring the declared order.
        - [`is_mul_commutative(lhs: PatternInput=None, rhs: PatternInput=None, *, target_name: str | None=None, call_name: str | None=None, condition: Condition=None) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L67) · C901 1 · Match multiply in either operand order, preferring the declared order.
        - [`is_silu_mul(value: PatternInput=None, multiplier: PatternInput=None, *, silu_name: str | None=None, mul_name: str | None=None) -> CallPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L76) · C901 1 · Match a SiLU activation followed by multiplication.
    - [`_tensors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L84)
        - [`is_get_item_at(index: int, value: PatternInput=None, *, call_name: str | None=None) -> CallPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L86) · C901 1 · Match one exact tuple index.
    - [`F`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L91) · Operator and convenience patterns.
        - Fields `math = _math`, `tensors = _tensors`

    **Functions and methods**

    - [`_as_pattern(value: PatternInput, parameter) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L23) · C901 4
    - [`_call_pattern(definition, operands, attributes, target_name, call_name, condition) -> CallPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L33) · C901 2
    - [`_make_op_pattern(definition, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L98) · C901 3
    - [`_bind_op_pattern(definition)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L151) · C901 3

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.functional`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/functional.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.op_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
    - [`flagmega.pattern_match.vargs_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

??? note "src/flagmega/pattern_match/matcher.py"

    [`src/flagmega/pattern_match/matcher.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L1)

    Deterministic data-flow matcher for FlagMega expression IR.

    **Classes**

    - [`_MatchScope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L23)
        - Fields `matches: dict[Pattern, object] = field(default_factory=dict)`
        - [`clone(self) -> _MatchScope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L26) · C901 1
        - [`capture(self, pattern: Pattern, value: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L29) · C901 2

    **Functions and methods**

    - [`try_match_root(node: Node, pattern: Pattern, module: IRModule, options: MatchOptions | None=None) -> MatchResult | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L41) · C901 4 · Match ``pattern`` at exactly ``node`` and return named captures.
    - [`try_match(module: IRModule, pattern: Pattern, options: MatchOptions | None=None) -> MatchResult | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L60) · C901 3 · Find the first match, preferring graph outputs and later nodes.
    - [`find_matches(module: IRModule, pattern: Pattern, options: MatchOptions | None=None) -> tuple[MatchResult, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L74) · C901 1
    - [`_match(node: Node, pattern: Pattern, module: IRModule, scope: _MatchScope, options: MatchOptions) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L88) · C901 16
    - [`_match_call(node: Node, pattern: CallPattern, module: IRModule, scope: _MatchScope, options: MatchOptions) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L142) · C901 10
    - [`_same_value(lhs: object, rhs: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L181) · C901 3
    - [`_user_counts(module: IRModule) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L189) · C901 5
    - [`_cached_user_counts(module: IRModule) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L200) · C901 4 · Compute Users only when a pattern asks, once per immutable snapshot.
    - [`_output_first_nodes(module: IRModule) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/matcher.py#L218) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.op_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)
    - [`flagmega.pattern_match.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
    - [`flagmega.pattern_match.result`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L1)
    - [`flagmega.pattern_match.unary_chain_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1)
    - [`flagmega.pattern_match.vargs_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

??? note "src/flagmega/pattern_match/op_pattern.py"

    [`src/flagmega/pattern_match/op_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)

    Pattern for an operation target and its stored attributes.

    **Classes**

    - [`OpPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L13) · Bases `Pattern`
        - [`__init__(self, op_name: str, condition: Callable[[Node], bool] | None=None, name: str | None=None, *, attributes: Mapping[str, object] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L14) · C901 2
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L32) · C901 1

    **Functions and methods**

    - [`is_op(op_name: str, name: str | None=None, condition: Callable[[Node], bool] | None=None, *, attributes: Mapping[str, object] | None=None) -> OpPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L41) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/options.py"

    [`src/flagmega/pattern_match/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L1)

    State carried across deterministic pattern-match attempts.

    **Classes**

    - [`MatchOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L11)
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L12) · C901 1
        - [`is_suppressed(self, node: Node, pattern: Pattern) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L18) · C901 1
        - [`suppress(self, node: Node, pattern: Pattern) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L21) · C901 1
        - [`inherit(self, source: Node, destination: Node) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/options.py#L24) · C901 3

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/or_pattern.py"

    [`src/flagmega/pattern_match/or_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)

    Ordered alternative pattern.

    **Classes**

    - [`OrPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L11) · Bases `Pattern`
        - [`__init__(self, lhs: Pattern, rhs: Pattern, name: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L12) · C901 1
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L17) · C901 1

    **Functions and methods**

    - [`is_alt(*patterns: Pattern, name: str | None=None) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L21) · C901 3

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/pattern.py"

    [`src/flagmega/pattern_match/pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

    Base graph-pattern protocol.

    **Classes**

    - [`Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L13) · Identity-keyed pattern with optional name and result type predicate.
        - Fields `__hash__ = object.__hash__`
        - [`__init__(self, name: str | None=None, *, type_pattern: TypePattern | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L16) · C901 1
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L21) · C901 1
        - [`__or__(self, other: Pattern) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L24) · C901 2
        - [`with_user_count(self, count: int | None) -> Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L31) · C901 2 · Require an exact number of SSA/function-output users.
    - [`ExprPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L42) · Bases `Pattern` · Wildcard or predicate pattern over any FlagMega node.
        - [`__init__(self, condition: Callable[[Node], bool] | None=None, name: str | None=None, *, type_pattern: TypePattern | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L45) · C901 1
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L56) · C901 1

    **Functions and methods**

    - [`wildcard(name: str | None=None, condition: Callable[[Node], bool] | None=None, *, type_pattern: TypePattern | None=None) -> ExprPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L60) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)

??? note "src/flagmega/pattern_match/result.py"

    [`src/flagmega/pattern_match/result.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L1)

    Immutable match result indexed by pattern identity or capture name.

    **Classes**

    - [`MatchResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L13) · Bases `Mapping[Pattern, object]`
        - [`__init__(self, root: object, matches: Mapping[Pattern, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L14) · C901 4
        - [`__getitem__(self, key: Pattern | str) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L26) · C901 1
        - [`__iter__(self) -> Iterator[Pattern]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L29) · C901 1
        - [`__len__(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L32) · C901 1
        - [`get_value_or_default(self, name: str, default: object=None) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L35) · C901 1
        - [`captures(self) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L39) · C901 1

    **Internal imports**

    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/unary_chain_pattern.py"

    [`src/flagmega/pattern_match/unary_chain_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1)

    A terminal pattern behind zero or more unary steps, with path captures.

    **Classes**

    - [`UnaryChainPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L8) · Bases `Pattern` · Match terminal or step(...step(terminal)); capture outer-to-inner steps.
        - [`__init__(self, terminal: Pattern, step: Pattern, name: str | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L15) · C901 1

    **Functions and methods**

    - [`is_unary_chain(terminal: Pattern, step: Pattern, *, name: str | None=None) -> UnaryChainPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L21) · C901 1

    **Internal imports**

    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/var_pattern.py"

    [`src/flagmega/pattern_match/var_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L1)

    Pattern for function parameters.

    **Classes**

    - [`VarPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L12) · Bases `Pattern`
        - [`__init__(self, name: str | None=None, *, type_pattern: TypePattern | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L13) · C901 1
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L16) · C901 1

    **Functions and methods**

    - [`is_var(name: str | None=None, *, type_pattern: TypePattern | None=None) -> VarPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/var_pattern.py#L20) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)

??? note "src/flagmega/pattern_match/vargs_pattern.py"

    [`src/flagmega/pattern_match/vargs_pattern.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

    Pattern for a fixed or dynamically generated operand list.

    **Classes**

    - [`VArgsPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L15) · Bases `Pattern`
        - [`__init__(self, fields: Sequence[Pattern] | PatternGenerator, name: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L16) · C901 1
        - [`patterns_for(self, nodes: Sequence[Node]) -> tuple[Pattern, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L25) · C901 3
        - [`fields(self) -> tuple[Pattern, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L34) · C901 2
        - [`match_leaf(self, node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L39) · C901 1

    **Functions and methods**

    - [`is_vargs(*patterns: Pattern, name: str | None=None) -> VArgsPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L43) · C901 1
    - [`is_vargs_repeat(pattern_factory: Callable[[], Pattern], name: str | None=None) -> VArgsPattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L47) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
