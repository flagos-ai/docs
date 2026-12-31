# Passes and stages (L3)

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
  n5["flagmega.passes"]
  n6["flagmega.passes.core"]
  n7["flagmega.passes.distributed"]
  n8["flagmega.passes.functions"]
  n9["flagmega.passes.graph"]
  n10["flagmega.passes.tir"]
  n11["flagmega.passes.vectorize"]
  n12["flagmega.selection"]
  n13["flagmega.stages"]
  n3 -->|2| n6
  n3 -->|28| n7
  n3 -->|6| n8
  n3 -->|22| n9
  n3 -->|14| n10
  n3 -->|1| n11
  n4 -->|1| n5
  n4 -->|4| n6
  n4 -->|2| n7
  n4 -->|2| n10
  n4 -->|2| n12
  n4 -->|4| n13
  n5 -->|9| n6
  n5 -->|1| n7
  n5 -->|2| n9
  n5 -->|1| n11
  n6 -->|6| n0
  n6 -->|30| n1
  n6 -->|19| n2
  n6 -->|1| n8
  n6 -->|3| n9
  n7 -->|12| n0
  n7 -->|112| n1
  n7 -->|3| n2
  n7 -->|3| n6
  n7 -->|2| n8
  n7 -->|1| n11
  n8 -->|13| n0
  n8 -->|68| n1
  n8 -->|6| n2
  n8 -->|4| n6
  n8 -->|3| n7
  n8 -->|1| n10
  n8 -->|1| n11
  n9 -->|7| n0
  n9 -->|86| n1
  n9 -->|21| n2
  n9 -->|4| n6
  n9 -->|3| n8
  n9 -->|1| n10
  n10 -->|31| n0
  n10 -->|171| n1
  n10 -->|9| n2
  n10 -->|9| n6
  n10 -->|1| n8
  n11 -->|2| n0
  n11 -->|5| n1
  n11 -->|4| n2
  n11 -->|2| n6
  n12 -->|1| n0
  n12 -->|1| n1
  n13 -->|1| n0
  n13 -->|3| n1
  n13 -->|3| n2
  n13 -->|5| n6
  n13 -->|2| n7
  n13 -->|3| n8
  n13 -->|5| n9
  n13 -->|8| n10
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_TargetPipelineExtension["TargetPipelineExtension"]
  C0_TargetPipelineExtension : +name
  C0_TargetPipelineExtension : +registrar
  C0_TargetPipelineExtension : +fallback
  class C1_Stage["Stage"]
  C1_Stage : +name
  C1_Stage : +input_stage
  C1_Stage : +output_stage
  C1_Stage : +transform
  C1_Stage : +output_dialect
  C1_Stage : +selection_point
  C1_Stage : +accepts()
  C1_Stage : +run()
  class C2_AnalysisProvider["AnalysisProvider"]
  C2_AnalysisProvider : +name
  C2_AnalysisProvider : +analyze()
  class C3_FunctionPass["FunctionPass"]
  C3_FunctionPass : +name
  C3_FunctionPass : +preserves
  C3_FunctionPass : +traversal_order
  C3_FunctionPass : +run_function()
  class C4_ModulePass["ModulePass"]
  C4_ModulePass : +name
  C4_ModulePass : +preserves
  C4_ModulePass : +run()
  class C5__TargetPassRegistrar["_TargetPassRegistrar"]
  class C6_PrimFunctionPass["PrimFunctionPass"]
  C6_PrimFunctionPass : +name
  C6_PrimFunctionPass : +preserves
  C6_PrimFunctionPass : +run_prim_function()
  class C7_DistributedReshardRealizationPolicy["DistributedReshardRealizationPolicy"]
  C7_DistributedReshardRealizationPolicy : +uses_sharded_views_for_constants()
  C7_DistributedReshardRealizationPolicy : +classify()
  class C8_DistributedCandidateProvider["DistributedCandidateProvider"]
  C8_DistributedCandidateProvider : +op_names
  C8_DistributedCandidateProvider : +allows_partial_inputs
  C8_DistributedCandidateProvider : +is_exhaustive
  C8_DistributedCandidateProvider : +get_return_candidate_types()
  C8_DistributedCandidateProvider : +try_get_input_type_tuples()
  C8_DistributedCandidateProvider : +create_candidate_target()
  C8_DistributedCandidateProvider : +create_candidate_attrs()
  C8_DistributedCandidateProvider : +create_candidate()
  class C9_DistributedSplitCandidateProvider["DistributedSplitCandidateProvider"]
  C9_DistributedSplitCandidateProvider : +identity()
  C9_DistributedSplitCandidateProvider : +get_candidates()
  class C10_BufferAllocator["BufferAllocator"]
  C10_BufferAllocator : +name
  C10_BufferAllocator : +allocate()
  class C11_FttDistributedReshardRealizationPolicy["FttDistributedReshardRealizationPolicy"]
  C11_FttDistributedReshardRealizationPolicy : +uses_sharded_views_for_constants()
  C11_FttDistributedReshardRealizationPolicy : +classify()
  C11_FttDistributedReshardRealizationPolicy : +can_alias_constant()
  class C12_PyFttDistributedReshardRealizationPolicy["PyFttDistributedReshardRealizationPolicy"]
  class C13_TypeInferenceCandidateProvider["TypeInferenceCandidateProvider"]
  C13_TypeInferenceCandidateProvider : +allows_partial_inputs
  C13_TypeInferenceCandidateProvider : +is_exhaustive
  C13_TypeInferenceCandidateProvider : +get_return_candidate_types()
  C13_TypeInferenceCandidateProvider : +try_get_input_type_tuples()
  C13_TypeInferenceCandidateProvider : +create_candidate()
  class C14_DistributedCandidateProviderBase["DistributedCandidateProviderBase"]
  C14_DistributedCandidateProviderBase : +get_return_candidate_types()
  C14_DistributedCandidateProviderBase : +try_get_input_type_tuples()
  C14_DistributedCandidateProviderBase : +create_candidate_target()
  C14_DistributedCandidateProviderBase : +create_candidate_attrs()
  C14_DistributedCandidateProviderBase : +create_candidate()
  C14_DistributedCandidateProviderBase : +get_candidates()
  class C15_ArenaAllocator["ArenaAllocator"]
  class C16_AliasSolver["AliasSolver"]
  class C17_BufferLiveness["BufferLiveness"]
  class C18_AnalysisCacheKey["AnalysisCacheKey"]
  C18_AnalysisCacheKey : +name
  C18_AnalysisCacheKey : +semantic_hash
  C18_AnalysisCacheKey : +function
  class C19_ConstantCSEPass["ConstantCSEPass"]
  C19_ConstantCSEPass : +name
  C19_ConstantCSEPass : +preserves
  C19_ConstantCSEPass : +run()
  class C20_ConstnessResult["ConstnessResult"]
  C20_ConstnessResult : +constants
  C20_ConstnessResult : +is_constant()
  class C21_FreezeConstantIslandsPass["FreezeConstantIslandsPass"]
  C21_FreezeConstantIslandsPass : +name
  C21_FreezeConstantIslandsPass : +preserves
  C21_FreezeConstantIslandsPass : +run()
  class C22_RunPassContext["RunPassContext"]
  C22_RunPassContext : +manager_name
  C22_RunPassContext : +pass_name
  C22_RunPassContext : +pass_index
  C22_RunPassContext : +module
  C22_RunPassContext : +analyses
  C22_RunPassContext : +dumper
  C22_RunPassContext : +require_analysis()
  class C23_FunctionalFunctionPass["FunctionalFunctionPass"]
  C23_FunctionalFunctionPass : +name
  C23_FunctionalFunctionPass : +transform
  C23_FunctionalFunctionPass : +traversal_order
  C23_FunctionalFunctionPass : +preserves
  C23_FunctionalFunctionPass : +run_function()
  class C24_FunctionalPass["FunctionalPass"]
  C24_FunctionalPass : +name
  C24_FunctionalPass : +transform
  C24_FunctionalPass : +preserves
  C24_FunctionalPass : +run()
  class C25_PassResult["PassResult"]
  C25_PassResult : +module
  C25_PassResult : +executed
  C25_PassResult : +invalidated_analyses
  C25_PassResult : +executions
  C25_PassResult : +before_dump
  C25_PassResult : +after_dump
  class C26_PipelineGroup["PipelineGroup"]
  C26_PipelineGroup : +name
  C26_PipelineGroup : +active_stages
  C26_PipelineGroup : +output_stage
  C26_PipelineGroup : +passes
  class C27_PipelinePass["PipelinePass"]
  C27_PipelinePass : +name
  C27_PipelinePass : +stage
  class C28_FunctionalPrimFunctionPass["FunctionalPrimFunctionPass"]
  C28_FunctionalPrimFunctionPass : +name
  C28_FunctionalPrimFunctionPass : +transform
  C28_FunctionalPrimFunctionPass : +preserves
  C28_FunctionalPrimFunctionPass : +run_prim_function()
  class C29_DataflowPass["DataflowPass"]
  C29_DataflowPass : +name
  C29_DataflowPass : +rules
  C29_DataflowPass : +max_iterations
  C29_DataflowPass : +remove_unused
  C29_DataflowPass : +preserves
  C29_DataflowPass : +rewrite_constants
  C29_DataflowPass : +run()
  class C30_EGraphConstructPass["EGraphConstructPass"]
  C30_EGraphConstructPass : +session
  C30_EGraphConstructPass : +name
  C30_EGraphConstructPass : +preserves
  C30_EGraphConstructPass : +run()
  class C31_EGraphExtractPass["EGraphExtractPass"]
  C31_EGraphExtractPass : +session
  C31_EGraphExtractPass : +name
  C31_EGraphExtractPass : +preserves
  C31_EGraphExtractPass : +run()
  class C32_EGraphRulesPass["EGraphRulesPass"]
  C32_EGraphRulesPass : +name
  C32_EGraphRulesPass : +rules
  C32_EGraphRulesPass : +cost
  C32_EGraphRulesPass : +cost_model
  C32_EGraphRulesPass : +selector
  C32_EGraphRulesPass : +node_limit
  C32_EGraphRulesPass : +run()
  C32_EGraphRulesPass : +bind()
  class C33_CandidateFusion["CandidateFusion"]
  C33_CandidateFusion : +members
  C33_CandidateFusion : +operation
  C33_CandidateFusion : +operation_cost
  C33_CandidateFusion : +standalone_cost
  C33_CandidateFusion : +invocation_count
  class C34_DistributedOperationCostModel["DistributedOperationCostModel"]
  C34_DistributedOperationCostModel : +block_local_read_bytes_per_cycle
  C34_DistributedOperationCostModel : +block_local_write_bytes_per_cycle
  C34_DistributedOperationCostModel : +block_local_latency_cycles
  C34_DistributedOperationCostModel : +elementwise_elements_per_cycle
  C34_DistributedOperationCostModel : +simt_fma_per_cycle
  C34_DistributedOperationCostModel : +chip_global_read_bytes_per_cycle
  C34_DistributedOperationCostModel : +cost_factors()
  C34_DistributedOperationCostModel : +get_latency()
  class C35_DistributedReshardCostModel["DistributedReshardCostModel"]
  C35_DistributedReshardCostModel : +grid_synchronization_cost
  C35_DistributedReshardCostModel : +operation_cost_model
  C35_DistributedReshardCostModel : +dim_bindings
  C35_DistributedReshardCostModel : +realization_cost()
  C35_DistributedReshardCostModel : +shared_publication_cost()
  C11_FttDistributedReshardRealizationPolicy <|-- C12_PyFttDistributedReshardRealizationPolicy
  C14_DistributedCandidateProviderBase <|-- C13_TypeInferenceCandidateProvider
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/__init__.py#L1) | `flagmega.passes` | 103 | 0 | 0 | 1 | 13 | 0 |
| [`src/flagmega/passes/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/__init__.py#L1) | `flagmega.passes.core` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/core/analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L1) | `flagmega.passes.core` | 106 | 3 | 7 | 3 | 1 | 4 |
| [`src/flagmega/passes/core/bucket_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L1) | `flagmega.passes.core` | 112 | 0 | 3 | 1 | 3 | 11 |
| [`src/flagmega/passes/core/constants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1) | `flagmega.passes.core` | 453 | 4 | 11 | 14 | 5 | 17 |
| [`src/flagmega/passes/core/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1) | `flagmega.passes.core` | 62 | 1 | 4 | 5 | 3 | 2 |
| [`src/flagmega/passes/core/function_pass.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L1) | `flagmega.passes.core` | 59 | 3 | 2 | 2 | 2 | 1 |
| [`src/flagmega/passes/core/g3_adapter_inventory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L1) | `flagmega.passes.core` | 135 | 0 | 4 | 1 | 7 | 12 |
| [`src/flagmega/passes/core/manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L1) | `flagmega.passes.core` | 232 | 4 | 11 | 3 | 10 | 6 |
| [`src/flagmega/passes/core/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L1) | `flagmega.passes.core` | 332 | 5 | 5 | 3 | 0 | 5 |
| [`src/flagmega/passes/core/prim_function_pass.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L1) | `flagmega.passes.core` | 110 | 3 | 5 | 2 | 3 | 6 |
| [`src/flagmega/passes/core/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1) | `flagmega.passes.core` | 116 | 4 | 6 | 14 | 4 | 3 |
| [`src/flagmega/passes/core/shape_bucket.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L1) | `flagmega.passes.core` | 377 | 0 | 9 | 3 | 10 | 13 |
| [`src/flagmega/passes/core/shape_references.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_references.py#L1) | `flagmega.passes.core` | 97 | 0 | 2 | 0 | 7 | 13 |
| [`src/flagmega/passes/core/target_independent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/target_independent.py#L1) | `flagmega.passes.core` | 63 | 0 | 1 | 1 | 14 | 2 |
| [`src/flagmega/passes/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/__init__.py#L1) | `flagmega.passes.distributed` | 106 | 0 | 0 | 2 | 14 | 0 |
| [`src/flagmega/passes/distributed/cost/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/__init__.py#L1) | `flagmega.passes.distributed` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/distributed/cost/fusion_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L1) | `flagmega.passes.distributed` | 175 | 1 | 2 | 1 | 6 | 17 |
| [`src/flagmega/passes/distributed/cost/operation_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1) | `flagmega.passes.distributed` | 244 | 1 | 9 | 11 | 6 | 6 |
| [`src/flagmega/passes/distributed/cost/publication_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L1) | `flagmega.passes.distributed` | 80 | 0 | 3 | 2 | 2 | 8 |
| [`src/flagmega/passes/distributed/cost/reshard_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1) | `flagmega.passes.distributed` | 111 | 1 | 3 | 9 | 5 | 12 |
| [`src/flagmega/passes/distributed/materialize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/__init__.py#L1) | `flagmega.passes.distributed` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/distributed/materialize/call_boundaries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1) | `flagmega.passes.distributed` | 279 | 0 | 15 | 4 | 6 | 11 |
| [`src/flagmega/passes/distributed/materialize/materializer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L1) | `flagmega.passes.distributed` | 512 | 1 | 9 | 2 | 9 | 12 |
| [`src/flagmega/passes/distributed/materialize/realization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1) | `flagmega.passes.distributed` | 288 | 9 | 14 | 13 | 3 | 10 |
| [`src/flagmega/passes/distributed/materialize/realization_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L1) | `flagmega.passes.distributed` | 17 | 1 | 3 | 1 | 0 | 2 |
| [`src/flagmega/passes/distributed/materialize/reshard.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1) | `flagmega.passes.distributed` | 139 | 2 | 4 | 5 | 4 | 13 |
| [`src/flagmega/passes/distributed/materialize/reshard_decomposition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L1) | `flagmega.passes.distributed` | 94 | 0 | 2 | 2 | 1 | 8 |
| [`src/flagmega/passes/distributed/materialize/rotary_layouts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L1) | `flagmega.passes.distributed` | 93 | 0 | 5 | 1 | 4 | 12 |
| [`src/flagmega/passes/distributed/pass_driver.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L1) | `flagmega.passes.distributed` | 204 | 1 | 7 | 3 | 7 | 5 |
| [`src/flagmega/passes/distributed/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1) | `flagmega.passes.distributed` | 1073 | 1 | 18 | 3 | 17 | 17 |
| [`src/flagmega/passes/distributed/providers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/__init__.py#L1) | `flagmega.passes.distributed` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/distributed/providers/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1) | `flagmega.passes.distributed` | 1056 | 8 | 29 | 3 | 12 | 18 |
| [`src/flagmega/passes/distributed/providers/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1) | `flagmega.passes.distributed` | 351 | 1 | 23 | 8 | 7 | 9 |
| [`src/flagmega/passes/distributed/providers/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L1) | `flagmega.passes.distributed` | 49 | 2 | 3 | 1 | 2 | 2 |
| [`src/flagmega/passes/distributed/providers/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L1) | `flagmega.passes.distributed` | 703 | 3 | 10 | 3 | 8 | 12 |
| [`src/flagmega/passes/distributed/providers/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L1) | `flagmega.passes.distributed` | 285 | 8 | 11 | 2 | 14 | 7 |
| [`src/flagmega/passes/distributed/providers/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L1) | `flagmega.passes.distributed` | 486 | 5 | 10 | 3 | 11 | 17 |
| [`src/flagmega/passes/distributed/providers/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L1) | `flagmega.passes.distributed` | 255 | 2 | 5 | 1 | 5 | 6 |
| [`src/flagmega/passes/distributed/providers/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1) | `flagmega.passes.distributed` | 89 | 0 | 0 | 4 | 7 | 0 |
| [`src/flagmega/passes/distributed/providers/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/sampling.py#L1) | `flagmega.passes.distributed` | 53 | 1 | 1 | 1 | 6 | 4 |
| [`src/flagmega/passes/distributed/search/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/__init__.py#L1) | `flagmega.passes.distributed` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/distributed/search/candidate_identity.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1) | `flagmega.passes.distributed` | 117 | 0 | 7 | 9 | 1 | 5 |
| [`src/flagmega/passes/distributed/search/candidates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1) | `flagmega.passes.distributed` | 360 | 6 | 21 | 17 | 5 | 6 |
| [`src/flagmega/passes/distributed/search/independent_task_domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L1) | `flagmega.passes.distributed` | 1033 | 0 | 33 | 3 | 18 | 18 |
| [`src/flagmega/passes/distributed/search/loops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L1) | `flagmega.passes.distributed` | 103 | 0 | 5 | 2 | 4 | 6 |
| [`src/flagmega/passes/distributed/search/propagation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L1) | `flagmega.passes.distributed` | 145 | 0 | 3 | 1 | 5 | 14 |
| [`src/flagmega/passes/distributed/search/proposal_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L1) | `flagmega.passes.distributed` | 62 | 1 | 3 | 2 | 2 | 4 |
| [`src/flagmega/passes/distributed/search/search.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1) | `flagmega.passes.distributed` | 1612 | 4 | 41 | 7 | 27 | 17 |
| [`src/flagmega/passes/distributed/search/search_domains.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L1) | `flagmega.passes.distributed` | 135 | 0 | 3 | 1 | 5 | 14 |
| [`src/flagmega/passes/distributed/search/search_relations.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L1) | `flagmega.passes.distributed` | 194 | 0 | 5 | 1 | 4 | 12 |
| [`src/flagmega/passes/distributed/search/split_candidates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1) | `flagmega.passes.distributed` | 61 | 3 | 4 | 4 | 1 | 2 |
| [`src/flagmega/passes/distributed/search/type_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/type_analysis.py#L1) | `flagmega.passes.distributed` | 39 | 0 | 2 | 1 | 2 | 4 |
| [`src/flagmega/passes/functions/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1) | `flagmega.passes.functions` | 49 | 0 | 0 | 5 | 13 | 0 |
| [`src/flagmega/passes/functions/absorb_bank_transforms.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L1) | `flagmega.passes.functions` | 220 | 0 | 6 | 1 | 5 | 18 |
| [`src/flagmega/passes/functions/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/__init__.py#L1) | `flagmega.passes.functions` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/functions/analysis/equivalent_variants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L1) | `flagmega.passes.functions` | 191 | 0 | 5 | 1 | 2 | 13 |
| [`src/flagmega/passes/functions/analysis/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1) | `flagmega.passes.functions` | 10 | 0 | 0 | 4 | 1 | 0 |
| [`src/flagmega/passes/functions/bind_persistent_state_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/bind_persistent_state_abi.py#L1) | `flagmega.passes.functions` | 150 | 0 | 3 | 0 | 5 | 13 |
| [`src/flagmega/passes/functions/boundary_layout/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/__init__.py#L1) | `flagmega.passes.functions` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/functions/boundary_layout/analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L1) | `flagmega.passes.functions` | 496 | 0 | 9 | 2 | 5 | 13 |
| [`src/flagmega/passes/functions/boundary_layout/iteration.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/iteration.py#L1) | `flagmega.passes.functions` | 36 | 0 | 1 | 2 | 0 | 10 |
| [`src/flagmega/passes/functions/boundary_layout/rewrite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L1) | `flagmega.passes.functions` | 979 | 0 | 14 | 1 | 9 | 14 |
| [`src/flagmega/passes/functions/boundary_layout/verify.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L1) | `flagmega.passes.functions` | 312 | 3 | 12 | 3 | 4 | 14 |
| [`src/flagmega/passes/functions/canonicalize_reduction_rounding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L1) | `flagmega.passes.functions` | 262 | 0 | 9 | 1 | 8 | 17 |
| [`src/flagmega/passes/functions/canonicalize_rotary_output_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_rotary_output_cast.py#L1) | `flagmega.passes.functions` | 78 | 0 | 1 | 1 | 2 | 18 |
| [`src/flagmega/passes/functions/eliminate_unused_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1) | `flagmega.passes.functions` | 62 | 0 | 1 | 4 | 2 | 2 |
| [`src/flagmega/passes/functions/form_function_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L1) | `flagmega.passes.functions` | 226 | 2 | 4 | 2 | 7 | 18 |
| [`src/flagmega/passes/functions/form_vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_vectorized_add_norm_stats.py#L1) | `flagmega.passes.functions` | 64 | 0 | 1 | 0 | 4 | 9 |
| [`src/flagmega/passes/functions/hoist_call_invariants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L1) | `flagmega.passes.functions` | 128 | 0 | 3 | 1 | 2 | 17 |
| [`src/flagmega/passes/functions/lift_constant_expressions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1) | `flagmega.passes.functions` | 182 | 0 | 7 | 6 | 5 | 15 |
| [`src/flagmega/passes/functions/lift_parameter_transforms.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L1) | `flagmega.passes.functions` | 381 | 1 | 8 | 1 | 2 | 11 |
| [`src/flagmega/passes/functions/outline_stages.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L1) | `flagmega.passes.functions` | 373 | 1 | 6 | 2 | 6 | 17 |
| [`src/flagmega/passes/functions/pack_entry_parameter_views.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L1) | `flagmega.passes.functions` | 71 | 1 | 3 | 1 | 4 | 6 |
| [`src/flagmega/passes/functions/propagate_distributed_boundary_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_distributed_boundary_layout.py#L1) | `flagmega.passes.functions` | 114 | 0 | 0 | 1 | 3 | 0 |
| [`src/flagmega/passes/functions/propagate_function_boundary_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1) | `flagmega.passes.functions` | 1273 | 3 | 30 | 2 | 9 | 14 |
| [`src/flagmega/passes/functions/propagate_post_boundary_pack.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L1) | `flagmega.passes.functions` | 166 | 0 | 4 | 1 | 12 | 4 |
| [`src/flagmega/passes/functions/sink_norm_stats_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L1) | `flagmega.passes.functions` | 697 | 5 | 19 | 1 | 3 | 13 |
| [`src/flagmega/passes/functions/thread_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L1) | `flagmega.passes.functions` | 436 | 1 | 12 | 1 | 6 | 14 |
| [`src/flagmega/passes/functions/thread_partial_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L1) | `flagmega.passes.functions` | 254 | 0 | 5 | 0 | 5 | 16 |
| [`src/flagmega/passes/graph/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/attention/form_dsa_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L1) | `flagmega.passes.graph` | 233 | 0 | 8 | 3 | 7 | 12 |
| [`src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py#L1) | `flagmega.passes.graph` | 10 | 0 | 1 | 0 | 2 | 1 |
| [`src/flagmega/passes/graph/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/matmul/combine_packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L1) | `flagmega.passes.graph` | 60 | 0 | 2 | 2 | 3 | 1 |
| [`src/flagmega/passes/graph/matmul/form_dense_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L1) | `flagmega.passes.graph` | 91 | 0 | 3 | 1 | 2 | 17 |
| [`src/flagmega/passes/graph/matmul/form_interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_interleaved_projection.py#L1) | `flagmega.passes.graph` | 103 | 0 | 1 | 2 | 3 | 18 |
| [`src/flagmega/passes/graph/matmul/pack_sibling_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L1) | `flagmega.passes.graph` | 140 | 0 | 5 | 1 | 5 | 15 |
| [`src/flagmega/passes/graph/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/moe/form_dense_routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L1) | `flagmega.passes.graph` | 193 | 0 | 8 | 1 | 6 | 14 |
| [`src/flagmega/passes/graph/moe/form_routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L1) | `flagmega.passes.graph` | 155 | 0 | 7 | 1 | 7 | 8 |
| [`src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L1) | `flagmega.passes.graph` | 140 | 0 | 5 | 1 | 6 | 17 |
| [`src/flagmega/passes/graph/moe/form_router_staged_topk.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_router_staged_topk.py#L1) | `flagmega.passes.graph` | 66 | 0 | 1 | 1 | 9 | 10 |
| [`src/flagmega/passes/graph/moe/plan_expert_gather.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/plan_expert_gather.py#L1) | `flagmega.passes.graph` | 47 | 0 | 1 | 1 | 2 | 10 |
| [`src/flagmega/passes/graph/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/norm/form_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L1) | `flagmega.passes.graph` | 102 | 0 | 4 | 2 | 5 | 8 |
| [`src/flagmega/passes/graph/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L1) | `flagmega.passes.graph` | 179 | 1 | 5 | 2 | 7 | 18 |
| [`src/flagmega/passes/graph/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/recurrent/form_gated_delta_net.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L1) | `flagmega.passes.graph` | 285 | 0 | 4 | 2 | 4 | 13 |
| [`src/flagmega/passes/graph/recurrent/form_parallel_ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L1) | `flagmega.passes.graph` | 340 | 0 | 12 | 2 | 5 | 18 |
| [`src/flagmega/passes/graph/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/__init__.py#L1) | `flagmega.passes.graph` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/residual/form_hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L1) | `flagmega.passes.graph` | 747 | 0 | 20 | 1 | 13 | 18 |
| [`src/flagmega/passes/graph/residual/form_hyper_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L1) | `flagmega.passes.graph` | 203 | 0 | 6 | 3 | 4 | 14 |
| [`src/flagmega/passes/graph/residual/form_token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L1) | `flagmega.passes.graph` | 156 | 0 | 8 | 1 | 5 | 7 |
| [`src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L1) | `flagmega.passes.graph` | 355 | 0 | 17 | 3 | 12 | 14 |
| [`src/flagmega/passes/graph/residual/rewrite_prefill_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L1) | `flagmega.passes.graph` | 330 | 0 | 8 | 2 | 5 | 16 |
| [`src/flagmega/passes/graph/residual/rewrite_prefill_streams.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L1) | `flagmega.passes.graph` | 351 | 0 | 8 | 1 | 3 | 14 |
| [`src/flagmega/passes/graph/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/__init__.py#L1) | `flagmega.passes.graph` | 0 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L1) | `flagmega.passes.graph` | 264 | 0 | 13 | 1 | 5 | 15 |
| [`src/flagmega/passes/graph/tensor/prepare_image_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/prepare_image_primitives.py#L1) | `flagmega.passes.graph` | 89 | 0 | 2 | 1 | 5 | 16 |
| [`src/flagmega/passes/tir/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/__init__.py#L1) | `flagmega.passes.tir` | 93 | 0 | 0 | 2 | 18 | 0 |
| [`src/flagmega/passes/tir/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/__init__.py#L1) | `flagmega.passes.tir` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/tir/analysis/norm_consumer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/norm_consumer.py#L1) | `flagmega.passes.tir` | 8 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/passes/tir/analysis/projection_logits_argmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_logits_argmax.py#L1) | `flagmega.passes.tir` | 10 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/passes/tir/analysis/projection_residual_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_residual_norm.py#L1) | `flagmega.passes.tir` | 23 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/passes/tir/analysis/shared_workspace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/shared_workspace.py#L1) | `flagmega.passes.tir` | 9 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/passes/tir/bufferize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1) | `flagmega.passes.tir` | 37 | 0 | 0 | 4 | 8 | 0 |
| [`src/flagmega/passes/tir/bufferize/allocation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1) | `flagmega.passes.tir` | 132 | 4 | 9 | 8 | 2 | 10 |
| [`src/flagmega/passes/tir/bufferize/allocation_session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L1) | `flagmega.passes.tir` | 45 | 1 | 2 | 2 | 3 | 2 |
| [`src/flagmega/passes/tir/bufferize/allocators/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/__init__.py#L1) | `flagmega.passes.tir` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/tir/bufferize/allocators/affine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L1) | `flagmega.passes.tir` | 359 | 1 | 7 | 1 | 8 | 18 |
| [`src/flagmega/passes/tir/bufferize/allocators/arena.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L1) | `flagmega.passes.tir` | 595 | 1 | 16 | 3 | 13 | 16 |
| [`src/flagmega/passes/tir/bufferize/allocators/first_fit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1) | `flagmega.passes.tir` | 68 | 1 | 2 | 4 | 3 | 5 |
| [`src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L1) | `flagmega.passes.tir` | 124 | 0 | 4 | 2 | 4 | 7 |
| [`src/flagmega/passes/tir/bufferize/allocators/sat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L1) | `flagmega.passes.tir` | 422 | 1 | 12 | 2 | 4 | 14 |
| [`src/flagmega/passes/tir/bufferize/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/__init__.py#L1) | `flagmega.passes.tir` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L1) | `flagmega.passes.tir` | 132 | 2 | 13 | 2 | 3 | 3 |
| [`src/flagmega/passes/tir/bufferize/analysis/alias_solver.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L1) | `flagmega.passes.tir` | 685 | 1 | 15 | 1 | 12 | 14 |
| [`src/flagmega/passes/tir/bufferize/analysis/alignment.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alignment.py#L1) | `flagmega.passes.tir` | 51 | 0 | 0 | 3 | 1 | 0 |
| [`src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py#L1) | `flagmega.passes.tir` | 55 | 0 | 1 | 1 | 3 | 12 |
| [`src/flagmega/passes/tir/bufferize/analysis/barrier_coverage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/barrier_coverage.py#L1) | `flagmega.passes.tir` | 7 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/passes/tir/bufferize/analysis/call_accesses.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_accesses.py#L1) | `flagmega.passes.tir` | 13 | 0 | 0 | 2 | 1 | 0 |
| [`src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L1) | `flagmega.passes.tir` | 153 | 0 | 6 | 1 | 3 | 16 |
| [`src/flagmega/passes/tir/bufferize/analysis/call_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L1) | `flagmega.passes.tir` | 138 | 0 | 3 | 1 | 4 | 15 |
| [`src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L1) | `flagmega.passes.tir` | 72 | 1 | 2 | 1 | 7 | 11 |
| [`src/flagmega/passes/tir/bufferize/analysis/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1) | `flagmega.passes.tir` | 7 | 0 | 0 | 5 | 1 | 0 |
| [`src/flagmega/passes/tir/bufferize/analysis/liveness.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1) | `flagmega.passes.tir` | 481 | 1 | 14 | 4 | 8 | 18 |
| [`src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py#L1) | `flagmega.passes.tir` | 66 | 0 | 1 | 1 | 3 | 10 |
| [`src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L1) | `flagmega.passes.tir` | 91 | 1 | 3 | 1 | 3 | 12 |
| [`src/flagmega/passes/tir/bufferize/plan_builder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1) | `flagmega.passes.tir` | 2203 | 2 | 38 | 3 | 29 | 18 |
| [`src/flagmega/passes/tir/bufferize/planner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/planner.py#L1) | `flagmega.passes.tir` | 42 | 0 | 0 | 3 | 3 | 0 |
| [`src/flagmega/passes/tir/bufferize/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L1) | `flagmega.passes.tir` | 167 | 1 | 8 | 1 | 9 | 6 |
| [`src/flagmega/passes/tir/bufferize/synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1) | `flagmega.passes.tir` | 435 | 2 | 9 | 5 | 11 | 16 |
| [`src/flagmega/passes/tir/bufferize/synchronization_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization_cost.py#L1) | `flagmega.passes.tir` | 55 | 0 | 1 | 1 | 3 | 11 |
| [`src/flagmega/passes/tir/fusion/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/__init__.py#L1) | `flagmega.passes.tir` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/tir/fusion/fuse_attention_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L1) | `flagmega.passes.tir` | 85 | 0 | 2 | 2 | 4 | 13 |
| [`src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L1) | `flagmega.passes.tir` | 458 | 0 | 14 | 2 | 5 | 17 |
| [`src/flagmega/passes/tir/fusion/fuse_distributed_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L1) | `flagmega.passes.tir` | 43 | 0 | 1 | 3 | 6 | 3 |
| [`src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L1) | `flagmega.passes.tir` | 33 | 1 | 2 | 1 | 3 | 1 |
| [`src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L1) | `flagmega.passes.tir` | 29 | 1 | 2 | 1 | 3 | 1 |
| [`src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py#L1) | `flagmega.passes.tir` | 36 | 0 | 1 | 0 | 4 | 2 |
| [`src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py#L1) | `flagmega.passes.tir` | 13 | 0 | 1 | 2 | 1 | 1 |
| [`src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L1) | `flagmega.passes.tir` | 275 | 1 | 7 | 2 | 7 | 18 |
| [`src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py#L1) | `flagmega.passes.tir` | 93 | 0 | 2 | 1 | 8 | 10 |
| [`src/flagmega/passes/tir/fusion/promote_partial_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/promote_partial_matmul.py#L1) | `flagmega.passes.tir` | 118 | 0 | 2 | 1 | 3 | 16 |
| [`src/flagmega/passes/tir/lowering/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/__init__.py#L1) | `flagmega.passes.tir` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L1) | `flagmega.passes.tir` | 367 | 1 | 10 | 2 | 8 | 13 |
| [`src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L1) | `flagmega.passes.tir` | 892 | 5 | 19 | 2 | 8 | 12 |
| [`src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L1) | `flagmega.passes.tir` | 401 | 0 | 12 | 3 | 11 | 12 |
| [`src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L1) | `flagmega.passes.tir` | 194 | 0 | 4 | 1 | 6 | 18 |
| [`src/flagmega/passes/tir/lowering/lower_sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_sparse_experts.py#L1) | `flagmega.passes.tir` | 102 | 0 | 2 | 1 | 8 | 18 |
| [`src/flagmega/passes/tir/lowering/lower_tensor_subspans.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tensor_subspans.py#L1) | `flagmega.passes.tir` | 135 | 0 | 2 | 1 | 9 | 16 |
| [`src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1) | `flagmega.passes.tir` | 919 | 2 | 34 | 4 | 8 | 17 |
| [`src/flagmega/passes/tir/lowering/lower_tuple_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tuple_boxing.py#L1) | `flagmega.passes.tir` | 89 | 0 | 1 | 2 | 1 | 12 |
| [`src/flagmega/passes/tir/lowering/materialize_execution_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L1) | `flagmega.passes.tir` | 526 | 0 | 9 | 2 | 9 | 14 |
| [`src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L1) | `flagmega.passes.tir` | 35 | 1 | 1 | 2 | 2 | 1 |
| [`src/flagmega/passes/tir/lowering/materialize_kernel_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_functions.py#L1) | `flagmega.passes.tir` | 15 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L1) | `flagmega.passes.tir` | 204 | 0 | 4 | 2 | 4 | 10 |
| [`src/flagmega/passes/tir/lowering/plan_function_memory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L1) | `flagmega.passes.tir` | 486 | 0 | 12 | 3 | 5 | 18 |
| [`src/flagmega/passes/tir/lowering/plan_storage_alignments.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_storage_alignments.py#L1) | `flagmega.passes.tir` | 68 | 0 | 1 | 1 | 5 | 10 |
| [`src/flagmega/passes/tir/lowering/route_pipeline_readiness.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/route_pipeline_readiness.py#L1) | `flagmega.passes.tir` | 164 | 0 | 2 | 1 | 4 | 14 |
| [`src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L1) | `flagmega.passes.tir` | 290 | 0 | 9 | 1 | 5 | 11 |
| [`src/flagmega/passes/vectorize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/__init__.py#L1) | `flagmega.passes.vectorize` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/passes/vectorize/auto_vectorize.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L1) | `flagmega.passes.vectorize` | 196 | 1 | 5 | 2 | 8 | 15 |
| [`src/flagmega/passes/vectorize/cast_distribution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/cast_distribution.py#L1) | `flagmega.passes.vectorize` | 64 | 0 | 1 | 0 | 4 | 8 |
| [`src/flagmega/passes/vectorize/contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L1) | `flagmega.passes.vectorize` | 93 | 0 | 3 | 2 | 1 | 3 |
| [`src/flagmega/passes/vectorize/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L1) | `flagmega.passes.vectorize` | 136 | 0 | 4 | 1 | 1 | 12 |
| [`src/flagmega/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L1) | `flagmega.selection` | 140 | 1 | 7 | 2 | 2 | 6 |
| [`src/flagmega/stages.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1) | `flagmega.stages` | 829 | 2 | 45 | 4 | 30 | 3 |

## Module inventory

??? note "src/flagmega/passes/__init__.py"

    [`src/flagmega/passes/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/__init__.py#L1)

    FlagMega pass management namespace.

    **Internal imports**

    - [`flagmega.passes.core.analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)
    - [`flagmega.passes.core.function_pass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L1)
    - [`flagmega.passes.core.manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L1)
    - [`flagmega.passes.core.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L1)
    - [`flagmega.passes.core.prim_function_pass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.core.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L1)
    - [`flagmega.passes.distributed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/__init__.py#L1)
    - [`flagmega.passes.graph.matmul.combine_packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L1)
    - [`flagmega.passes.graph.recurrent.form_gated_delta_net`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L1)
    - [`flagmega.passes.vectorize.auto_vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L1)

??? note "src/flagmega/passes/core/__init__.py"

    [`src/flagmega/passes/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/__init__.py#L1)

??? note "src/flagmega/passes/core/analysis.py"

    [`src/flagmega/passes/core/analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L1)

    Explicit, hash-keyed pass analyses without an IoC container.

    **Classes**

    - [`AnalysisProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L13) · Bases `Protocol`
        - Fields `name: str`
        - [`analyze(self, module: IRModule, function: str | None=None) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L16) · C901 1
    - [`AnalysisCacheKey`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L20)
        - Fields `name: str`, `semantic_hash: str`, `function: str | None`
    - [`AnalysisManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L26) · Own lazy analysis providers and results for one PassManager run.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L34) · C901 1
        - [`cached_names(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L40) · C901 1
        - [`register(self, provider: AnalysisProvider) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L43) · C901 3
        - [`seed(self, name: str, value: object=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L51) · C901 2
        - [`require(self, name: str, module: IRModule, *, function: str | None=None) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L56) · C901 4
        - [`finish_pass(self, *, input_hash: str, output_hash: str, preserves: frozenset[str]) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L79) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/core/bucket_readonly.py"

    [`src/flagmega/passes/core/bucket_readonly.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L1)

    Share readonly assets across independently optimized bucket graphs.

    **Functions and methods**

    - [`_recipe_nodes(recipe, outputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L14) · C901 3
    - [`_signature(node, recipes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L24) · C901 2
    - [`share_bucket_readonly(modules)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L34) · C901 11

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)

??? note "src/flagmega/passes/core/constants.py"

    [`src/flagmega/passes/core/constants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)

    Constness analysis and explicit outlining/inlining of constant recipes.

    **Classes**

    - [`ConstnessResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L44)
        - Fields `constants: frozenset[str]`
        - [`is_constant(self, value: str | Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L47) · C901 1
    - [`ConstnessAnalysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L51) · Derive constness without annotating or mutating the graph.
        - Fields `name = 'constness'`
        - [`analyze(module: IRModule) -> ConstnessResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L57) · C901 5
    - [`ConstantCSEPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L88)
        - Fields `name: str = 'ConstantCSE'`, `preserves: frozenset[str] = frozenset({'types', 'effects', 'shape'})`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L92) · C901 7
    - [`FreezeConstantIslandsPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L133)
        - Fields `name: str = 'FreezeConstantIslands'`, `preserves: frozenset[str] = frozenset({'types', 'effects', 'shape'})`
        - [`run(self, module: IRModule, *, preserve_sharded_views: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L137) · C901 1

    **Functions and methods**

    - [`is_runtime_only(node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L33) · C901 1 · A node marked ``runtime_only`` must stay a runtime op and never be constant-folded.
    - [`freeze_constant_islands(module: IRModule, *, preserve_sharded_views: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L141) · C901 17
    - [`_emit_constant_recipes(components, boundaries, order, component_nodes, recipes, node_map, asset_by_output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L251) · C901 8
    - [`_is_materializable_constant_type(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L297) · C901 2
    - [`thaw_constant_islands(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L307) · C901 13 · Inline closed recipes without restoring their retired decisions.
    - [`_constant_cse_key(node: Node, encoded_attrs: dict[int, str] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L415) · C901 3
    - [`_plain(value: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L431) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.core.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/verify.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)

??? note "src/flagmega/passes/core/context.py"

    [`src/flagmega/passes/core/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)

    RunPassContext scoped to one concrete pass execution.

    **Classes**

    - [`RunPassContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L19)
        - Fields `manager_name: str`, `pass_name: str`, `pass_index: int`, `module: IRModule`, `analyses: AnalysisManager = field(compare=False, repr=False)`, `dumper: Dumper | None = field(default=None, compare=False, repr=False)`, `function: str | None = None`, `properties: Mapping[str, object] = field(default_factory=dict)`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L29) · C901 1
        - [`require_analysis(self, name: str) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L36) · C901 1

    **Functions and methods**

    - [`current_pass_context() -> RunPassContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L46) · C901 2
    - [`pass_context(context: RunPassContext) -> Iterator[RunPassContext]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L54) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L1)

??? note "src/flagmega/passes/core/function_pass.py"

    [`src/flagmega/passes/core/function_pass.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L1)

    Function-scoped pass contracts aligned with nncase PassManager groups.

    **Classes**

    - [`FunctionTraversalOrder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L16) · Bases `str`, `Enum`
        - Fields `MODULE = 'module'`, `CALLEE_FIRST = 'callee_first'`
    - [`FunctionPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L22) · Bases `Protocol`
        - Fields `name: str`, `preserves: frozenset[str]`, `traversal_order: FunctionTraversalOrder`
        - [`run_function(self, function: Function, module: IRModule, context: RunPassContext) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L27) · C901 1
    - [`FunctionalFunctionPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L39)
        - Fields `name: str`, `transform: FunctionTransform`, `traversal_order: FunctionTraversalOrder = FunctionTraversalOrder.MODULE`, `preserves: frozenset[str] = frozenset()`
        - [`run_function(self, function: Function, module: IRModule, context: RunPassContext) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L45) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)

??? note "src/flagmega/passes/core/g3_adapter_inventory.py"

    [`src/flagmega/passes/core/g3_adapter_inventory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L1)

    Typed inventory of representation boundaries at the two early G3 gates.

    **Functions and methods**

    - [`_is_zero_copy_view(module, node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L19) · C901 9 · Whether a Slice is a storage view that `lower_tensor_subspans` can keep.
    - [`g3_adapter_inventory(module, *, checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L54) · C901 12 · Inspect reachable functions/lexical regions and immutable recipe proofs.
    - [`_is_runtime(row) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L119) · C901 1
    - [`check_g3_adapters(module, *, checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L123) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/contracts.py#L1)
    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.ir.ops.tir.buffer_subspan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tir/buffer_subspan.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)

??? note "src/flagmega/passes/core/manager.py"

    [`src/flagmega/passes/core/manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L1)

    Deterministic pass manager with nncase-style pass dump ownership.

    **Classes**

    - [`ModulePass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L22) · Bases `Protocol`
        - Fields `name: str`, `preserves: frozenset[str]`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L26) · C901 1
    - [`FunctionalPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L30)
        - Fields `name: str`, `transform: Callable[[IRModule], IRModule]`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L35) · C901 1
    - [`PassResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L40)
        - Fields `module: IRModule`, `executed: tuple[str, ...]`, `invalidated_analyses: tuple[str, ...]`, `executions: tuple[PassExecution, ...] = ()`, `before_dump: str | None = None`, `after_dump: str | None = None`, `before_functions: tuple[FunctionDump, ...] = ()`, `after_functions: tuple[FunctionDump, ...] = ()`
    - [`PassManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L51)
        - [`__init__(self, name: str='PassManager', *, dumper: Dumper | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L52) · C901 1
        - [`add(self, module_pass: ModulePass) -> PassManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L60) · C901 5
        - [`seed_analysis(self, name: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L86) · C901 1
        - [`register_analysis(self, provider: AnalysisProvider) -> PassManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L89) · C901 2
        - [`run(self, module: IRModule, *, after_pass: Callable[[IRModule], None] | None=None) -> PassResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L95) · C901 6
        - [`_run_function_pass(self, function_pass: FunctionPass, module: IRModule, context: RunPassContext) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L162) · C901 3
        - [`_run_prim_function_pass(self, function_pass: PrimFunctionPass, module: IRModule, context: RunPassContext) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L195) · C901 3
        - [`_close_egraph_group(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L221) · C901 2

    **Functions and methods**

    - [`_path_name(name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L230) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.diagnostics.records`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L1)
    - [`flagmega.egraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/analysis.py#L1)
    - [`flagmega.passes.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)
    - [`flagmega.passes.core.function_pass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/function_pass.py#L1)
    - [`flagmega.passes.core.prim_function_pass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)

??? note "src/flagmega/passes/core/pipeline.py"

    [`src/flagmega/passes/core/pipeline.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L1)

    Top-level FlagMega pipeline containing implemented passes only.

    **Classes**

    - [`_TargetPassRegistrar`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L18) · Bases `Protocol`
        - [`__call__(self, registry: PipelinePassRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L19) · C901 1
    - [`PipelinePass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L23)
        - Fields `name: str`, `stage: str`
    - [`TargetPipelineExtension`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L29) · A target-owned pass-registration point inside a generic pipeline.
        - Fields `name: str`, `registrar: str`, `fallback: PipelinePass | None = None`
    - [`PipelinePassRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L37) · Ordered registry populated by target backends, like nncase IRulesAddable.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L40) · C901 1
        - [`add(self, name: str, stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L43) · C901 3
        - [`passes(self) -> tuple[PipelinePass, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L51) · C901 1
    - [`PipelineGroup`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L56)
        - Fields `name: str`, `active_stages: frozenset[str]`, `output_stage: str`, `passes: tuple[PipelinePass | TargetPipelineExtension, ...]`

    **Functions and methods**

    - [`expand_pipeline_passes(group: PipelineGroup, target) -> tuple[PipelinePass, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L63) · C901 5 · Resolve target extension points without exposing machine names to passes.

??? note "src/flagmega/passes/core/prim_function_pass.py"

    [`src/flagmega/passes/core/prim_function_pass.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L1)

    PrimFunction-scoped pass and nncase-style mutator fixed point.

    **Classes**

    - [`PrimFunctionPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L17) · Bases `Protocol`
        - Fields `name: str`, `preserves: frozenset[str]`
        - [`run_prim_function(self, function: PrimFunction, module: IRModule, context: RunPassContext) -> PrimFunction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L21) · C901 1
    - [`FunctionalPrimFunctionPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L34)
        - Fields `name: str`, `transform: PrimFunctionTransform`, `preserves: frozenset[str] = frozenset()`
        - [`run_prim_function(self, function: PrimFunction, module: IRModule, context: RunPassContext) -> PrimFunction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L39) · C901 1
    - [`PrimFuncPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L48) · Run ordered, freshly-created TIR rewriters until none mutates.
        - [`__init__(self, name: str, *, max_iterations: int=128, preserves: frozenset[str]=frozenset()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L56) · C901 2
        - [`add(self, factory: MutatorFactory) -> PrimFuncPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L70) · C901 2
        - [`run_prim_function(self, function: PrimFunction, module: IRModule, context: RunPassContext) -> PrimFunction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/prim_function_pass.py#L76) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)

??? note "src/flagmega/passes/core/rewriter.py"

    [`src/flagmega/passes/core/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)

    nncase-shaped rewrite passes accepted directly by PassManager.

    **Classes**

    - [`DataflowPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L16)
        - Fields `name: str`, `rules: tuple[RewriteRule, ...]`, `max_iterations: int = 32`, `remove_unused: bool = True`, `preserves: frozenset[str] = frozenset()`, `rewrite_constants: bool = True`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L24) · C901 1
    - [`EGraphRulesPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L34)
        - Fields `name: str`, `rules: tuple[RewriteRule, ...]`, `cost: NodeCost | None = None`, `cost_model: str | None = None`, `selector: AlternativeSelector | None = None`, `node_limit: int = 10000`, `class_limit: int = 5000`, `max_iterations: int = 32`, `preserves: frozenset[str] = frozenset()`, `_session: EGraphSession | None = field(default=None, compare=False, repr=False)`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L46) · C901 3
        - [`bind(self, session: EGraphSession) -> EGraphRulesPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L72) · C901 1
    - [`EGraphConstructPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L77)
        - Fields `session: EGraphSession = field(repr=False, compare=False)`, `name: str = 'EGraphConstructPass'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L82) · C901 1
    - [`EGraphExtractPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L90)
        - Fields `session: EGraphSession = field(repr=False, compare=False)`, `name: str = 'EGraphExtractPass'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L95) · C901 2

    **Functions and methods**

    - [`_dump_graph(prefix: str, graph, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L102) · C901 2

    **Internal imports**

    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.egraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/passes/core/shape_bucket.py"

    [`src/flagmega/passes/core/shape_bucket.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L1)

    Apply shape-bucket interval refinement or legacy static specialization.

    **Functions and methods**

    - [`_bind_value_type(value_type, bindings: Mapping[str, int | Dimension])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L59) · C901 7
    - [`_enabled_declaration(module: IRModule) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L84) · C901 4
    - [`_require_covered_symbols(module: IRModule, bindings: Mapping[str, int | Dimension], range_key: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L99) · C901 2
    - [`_bind_attribute(value: object, bindings: Mapping[str, int | Dimension]) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L109) · C901 5
    - [`_bind_module_types(module: IRModule, bindings: Mapping[str, int | Dimension]) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L121) · C901 7
    - [`_inline_single_token_functions(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L148) · C901 8 · Expose singleton layer IDs to the decode expert-cache scheduler.
    - [`_restore_singleton_expert_stages(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L184) · C901 8 · Recover the existing routed FP32 decode projections at a one-token point.
    - [`refine_shape_bucket(module: IRModule, *, bucket: int | str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L237) · C901 13 · Narrow each symbolic dimension to its selected bucket's inclusive interval.
    - [`bind_shape_buckets(module: IRModule, *, segment: int | str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L306) · C901 8 · Apply interval refinement for v2 or static specialization for v1.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_tensor_views`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_tensor_views.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/passes/core/shape_references.py"

    [`src/flagmega/passes/core/shape_references.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_references.py#L1)

    Explicitly rebind closed shape-only aliases to an equal-geometry value.

    **Functions and methods**

    - [`rebind_shape_only_view_users(module, *, view_id, replacement_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_references.py#L15) · C901 13 · Redirect only schema-declared no-value reads, preserving call effects.
    - [`_shape_view_dependency_resolver(view, order, anchor, moving, active, nodes, allowed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_references.py#L78) · C901 7

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/core/target_independent.py"

    [`src/flagmega/passes/core/target_independent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/target_independent.py#L1)

    Implemented target-independent semantic decompositions.

    **Functions and methods**

    - [`decompose_complex_ops(module: IRModule, *, interleaved_projection: bool=True, rms_norm_rope: bool=True) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/target_independent.py#L31) · C901 2 · Expose independently optimizable semantic stages without target policy.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.graph.matmul.form_interleaved_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_interleaved_projection.py#L1)
    - [`flagmega.passes.graph.recurrent.form_gated_delta_net`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L1)
    - [`flagmega.passes.graph.tensor.fuse_static_tensor_blocks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L1)
    - [`flagmega.rules.neutral`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_cast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_matmul_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_router_input_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_singleton_gather`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py#L1)
    - [`flagmega.rules.neutral.fusion.form_paged_attention_kv_cache_pair`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L1)
    - [`flagmega.rules.neutral.fusion.form_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_concat_sequence_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_norm_stats_input_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py#L1)

??? note "src/flagmega/passes/distributed/__init__.py"

    [`src/flagmega/passes/distributed/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/__init__.py#L1)

    AutoDistributed public pass namespace.

    **Internal imports**

    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.materializer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard_decomposition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L1)
    - [`flagmega.passes.distributed.pass_driver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L1)
    - [`flagmega.passes.distributed.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1)
    - [`flagmega.passes.distributed.providers.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.providers.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L1)
    - [`flagmega.passes.distributed.providers.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/cost/__init__.py"

    [`src/flagmega/passes/distributed/cost/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/__init__.py#L1)

??? note "src/flagmega/passes/distributed/cost/fusion_cost.py"

    [`src/flagmega/passes/distributed/cost/fusion_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L1)

    Joint costs for private candidate regions realized by ordinary graph rules.

    **Classes**

    - [`CandidateFusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L12)
        - Fields `members: tuple[tuple[str, int], ...]`, `operation: str`, `operation_cost: int`, `standalone_cost: int`, `invocation_count: int`

    **Functions and methods**

    - [`candidate_fusions(graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L20) · C901 16 · Use the same typed rewrite legality as post-distribution lowering.
    - [`_expert_candidate_fusions(graph, users, exported)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L96) · C901 17

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)

??? note "src/flagmega/passes/distributed/cost/operation_cost.py"

    [`src/flagmega/passes/distributed/cost/operation_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)

    Hierarchical target aggregation for AutoDistribution operation factors.

    **Classes**

    - [`DistributedOperationCostModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L21) · Map op-local factors to target cycles without owning graph policy.
        - Fields `block_local_read_bytes_per_cycle: int = 1`, `block_local_write_bytes_per_cycle: int = 1`, `block_local_latency_cycles: int = 0`, `elementwise_elements_per_cycle: int = 1`, `simt_fma_per_cycle: int = 1`, `chip_global_read_bytes_per_cycle: int = 1`, `chip_global_write_bytes_per_cycle: int = 1`, `chip_global_latency_cycles: int = 0`, `block_synchronization_cycles: int = 1`, `grid_synchronization_cycles: int = 1`, `physical_sm_count: int = 0`, `resident_ctas_per_sm: int = 1`, `wave_launch_cycles: int = 0`, `identity: str = 'flagmega.target-op-cost.unit/v2'`, `tensor_core_mac_per_cycle: int = 1`, `dp4a_mac_per_cycle: int = 1`, `inter_chip_read_bytes_per_cycle: int = 1`, `inter_chip_write_bytes_per_cycle: int = 1`, `inter_chip_collective_latency_cycles: int = 0`, `dim_bindings: Mapping[str, int] = field(default_factory=lambda: MappingProxyType({}), hash=False)`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L64) · C901 6
        - [`cost_factors(self, definition, inputs, attrs, result_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L105) · C901 5 · Evaluate operation-owned cost formulas on temporary types at the cost point.
        - [`_cost_attribute(self, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L123) · C901 4
        - [`_cost_type(self, value: IRType) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L134) · C901 5
        - [`get_latency(self, factors: OpCostFactors, result_type: IRType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L154) · C901 2

    **Functions and methods**

    - [`_execution_waves(active_blocks: int, model: DistributedOperationCostModel) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L215) · C901 2
    - [`_active_block_count(value: IRType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L222) · C901 3
    - [`_has_physical_block_axis(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L232) · C901 2
    - [`_is_distributed(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L238) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/passes/distributed/cost/publication_cost.py"

    [`src/flagmega/passes/distributed/cost/publication_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L1)

    Share producer completion across read-only views and collective inputs.

    **Functions and methods**

    - [`publication_origin(graph, node_id, path=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L16) · C901 8
    - [`_input_preserves_publication(graph, source_id, required)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L49) · C901 5
    - [`shared_publication(graph, site, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L63) · C901 4 · Return a publication group and its per-invocation cost, or None.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)

??? note "src/flagmega/passes/distributed/cost/reshard_cost.py"

    [`src/flagmega/passes/distributed/cost/reshard_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)

    Physical costs for materializing semantic distributed reshard edges.

    **Classes**

    - [`DistributedReshardCostModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L24) · Map one physical realization to the AutoDistribution objective.
        - Fields `grid_synchronization_cost: int = 2200`, `operation_cost_model: DistributedOperationCostModel | None = None`, `dim_bindings: Mapping[str, int] = field(default_factory=lambda: MappingProxyType({}), hash=False)`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L37) · C901 2
        - [`realization_cost(self, context: DistributedReshardRealizationContext, realization: DistributedReshardRealization) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L45) · C901 12
        - [`shared_publication_cost(self, context, realization) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L83) · C901 5 · The shareable portion of an internal read-only alias edge.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/distributed/boxing.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)

??? note "src/flagmega/passes/distributed/materialize/__init__.py"

    [`src/flagmega/passes/distributed/materialize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/__init__.py#L1)

??? note "src/flagmega/passes/distributed/materialize/call_boundaries.py"

    [`src/flagmega/passes/distributed/materialize/call_boundaries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1)

    Bounded, shared activation ABIs for repeated function calls.

    **Functions and methods**

    - [`eligible_sharded_callees(module, placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L19) · C901 4
    - [`_constant_argument(module, node_id, constant_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L43) · C901 3
    - [`_chip_splits(tensor, placement, split_provider)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L52) · C901 5
    - [`_layouts(default, types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L63) · C901 1
    - [`_carry_pairs(module, function, calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L69) · C901 7
    - [`_priority_layout(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L91) · C901 3
    - [`_bounded_layouts(choices, carry_pairs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L105) · C901 11
    - [`call_boundary_candidates(module, function, calls, buckets, placement, constant_ids, parameter_kinds, split_provider, demands)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L136) · C901 8
    - [`add_call_boundary_candidates(module, buckets, placement, constant_ids, function_parameter_kinds, split_provider)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L180) · C901 11
    - [`call_output_type(module, call_id, candidate, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L221) · C901 2
    - [`call_output_boundary_id(call_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L228) · C901 1
    - [`call_output_edges(module, managed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L232) · C901 3
    - [`call_binding_relations(module, buckets, managed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L238) · C901 4
    - [`call_output_relations(module, buckets, managed, site_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L252) · C901 2
    - [`add_call_solver_constraints(model, candidate_model, graph, domains, variables, site_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L263) · C901 6

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)
    - [`flagmega.passes.functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)

??? note "src/flagmega/passes/distributed/materialize/materializer.py"

    [`src/flagmega/passes/distributed/materialize/materializer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L1)

    Build the expression selected by AutoDistributed CP-SAT.

    **Classes**

    - [`DistributedMaterializer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L41)
        - [`__init__(self, result: SearchResult, *, policy: str, reshard_metadata: Callable[[IRModule, Node, IRType, str], Mapping[str, object]] | None=None, proposal_points: Mapping[str, SelectionPoint] | None=None, proposal_records: Mapping[str, SelectionRecord] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L42) · C901 1
        - [`run(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L62) · C901 12
        - [`_reconcile_function_parameters(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L210) · C901 9 · Materialize one physical ABI shared by every call of a function.
        - [`_fold_reconciled_identity_reshards(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L254) · C901 8 · Remove adapters made redundant by the finalized callee ABI.
        - [`_require_type(self, source: Node, target_type: IRType, consumer: str, input_index: int, plan: DistributedReshardPlan | None, usage_kind: DistributedReshardUsageKind) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L308) · C901 10

    **Functions and methods**

    - [`_type_summary(value: IRType) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L397) · C901 2
    - [`_candidate_layouts(point: SelectionPoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L405) · C901 1
    - [`distribution_selection_buckets(graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L417) · C901 1 · Return the decisions that must survive proposal and application.
    - [`distribution_selection_state(result: SearchResult, *, policy: str, proposal_points: Mapping[str, SelectionPoint] | None=None, proposal_records: Mapping[str, SelectionRecord] | None=None) -> tuple[tuple[SelectionPoint, ...], tuple[SelectionRecord, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L428) · C901 5 · Describe globally solved distribution choices as editable IR state.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.ir.schemas.entry_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/entry_abi.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.passes.distributed.materialize.call_boundaries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/materialize/realization.py"

    [`src/flagmega/passes/distributed/materialize/realization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)

    Target policy for physically realizing a semantic distributed reshard.

    **Classes**

    - [`DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L22) · Bases `str`, `Enum`
        - Fields `BOXING = 'boxing'`, `SHARDED_VIEW = 'sharded_view'`, `UNSUPPORTED = 'unsupported'`
    - [`DistributedReshardSourceKind`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L28) · Bases `str`, `Enum`
        - Fields `CONSTANT = 'constant'`, `INTERNAL = 'internal'`, `FUNCTION_PARAMETER = 'function_parameter'`
    - [`DistributedReshardUsageKind`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L34) · Bases `str`, `Enum`
        - Fields `INTERNAL = 'internal'`, `FUNCTION_BOUNDARY = 'function_boundary'`, `PROGRAM_OUTPUT = 'program_output'`
    - [`DistributedReshardRealizationContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L41)
        - Fields `source_type: IRType`, `target_type: IRType`, `source_kind: DistributedReshardSourceKind`, `usage_kind: DistributedReshardUsageKind`
    - [`DistributedReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L48) · Bases `Protocol`
        - [`uses_sharded_views_for_constants(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L49) · C901 1
        - [`classify(self, context: DistributedReshardRealizationContext) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L51) · C901 1
    - [`FttDistributedReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L57) · Reshard realization shared by FTT targets with unified constant storage.
        - [`__init__(self, *, unified_shared_storage: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L60) · C901 1
        - [`uses_sharded_views_for_constants(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L63) · C901 1
        - [`classify(self, context: DistributedReshardRealizationContext) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L66) · C901 2 · Decide the realization, then reject one it cannot address.
        - [`_classify_realization(self, context: DistributedReshardRealizationContext) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L91) · C901 4
        - [`can_alias_constant(self, context: DistributedReshardRealizationContext) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L105) · C901 3
    - [`PyFttDistributedReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L124) · Bases `FttDistributedReshardRealizationPolicy` · PyFTT alias policy for its persistent unified-memory execution model.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L127) · C901 1
        - [`_classify_realization(self, context: DistributedReshardRealizationContext) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L130) · C901 10
    - [`CanonicalStorageReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L246) · Bases `PyFttDistributedReshardRealizationPolicy` · Compatibility spelling for the former PyFTT-only policy name.
    - [`SameChipParameterViewReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L263) · Bases `PyFttDistributedReshardRealizationPolicy` · FTT realization that also views a function parameter within one chip.
        - [`_classify_realization(self, context: DistributedReshardRealizationContext) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L273) · C901 2

    **Functions and methods**

    - [`reads_unaddressable_peer_instance(context: DistributedReshardRealizationContext) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L187) · C901 2 · Whether this reshard would read a peer chip's copy of opaque storage.
    - [`_contains_partial(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L207) · C901 2
    - [`_is_exclusive_transition(source_type: IRType, target_type: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L213) · C901 2
    - [`_can_materialize_canonical_chip_view(source_type: DistributedType, target_type: DistributedType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L234) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)

??? note "src/flagmega/passes/distributed/materialize/realization_analysis.py"

    [`src/flagmega/passes/distributed/materialize/realization_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L1)

    Share type/ownership proofs within one immutable distribution search.

    **Classes**

    - [`ReshardRealizationAnalysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L6)
        - [`__init__(self, policy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L7) · C901 1
        - [`classify(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L11) · C901 2
        - [`uses_sharded_views_for_constants(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L16) · C901 1

??? note "src/flagmega/passes/distributed/materialize/reshard.py"

    [`src/flagmega/passes/distributed/materialize/reshard.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)

    Bounded reshard-path planner ported from nncase.

    **Classes**

    - [`DistributedReshardPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L17)
        - Fields `step_types: tuple[IRType, ...]`
    - [`DistributedReshardPlanner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L34)
        - Fields `default_max_hops = 3`
        - [`plan(cls, source_type: IRType, target_type: IRType, predicate: Callable[[IRType, IRType], bool]=can_box, max_hops: int=default_max_hops) -> tuple[DistributedReshardPlan, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L38) · C901 13

    **Functions and methods**

    - [`can_box(source_type: IRType, target_type: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L21) · C901 4
    - [`reshard_step_cost(source_type: IRType, target_type: IRType, *, dim_bindings=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L99) · C901 8
    - [`reshard_plan_cost(source_type: IRType, plan: DistributedReshardPlan) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L124) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard_decomposition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L1)

??? note "src/flagmega/passes/distributed/materialize/reshard_decomposition.py"

    [`src/flagmega/passes/distributed/materialize/reshard_decomposition.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L1)

    Target-independent intermediate types for decomposed distributed reshards.

    **Functions and methods**

    - [`get_partial_reduce_scatter_intermediates(source: DistributedType, target: DistributedType) -> tuple[DistributedType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L18) · C901 7 · Port nncase's ``DistributedReshardDecomposition`` exactly at type level.
    - [`_validate_partial_transition(source: DistributedType, target: DistributedType, partial: SBPPartial) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard_decomposition.py#L66) · C901 8

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/distributed/materialize/rotary_layouts.py"

    [`src/flagmega/passes/distributed/materialize/rotary_layouts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L1)

    Lift target splits of rotary groups and paired halves into tensor layouts.

    **Functions and methods**

    - [`rotary_dimension_splits(context, tensor, axis, mesh_axes, rotary_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L15) · C901 12
    - [`coupled_rotary_layouts(context, tensors, head_axis, dim_axis, rotary_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L60) · C901 6 · Avoid a Cartesian product of unrelated Q/K/V dimension assignments.
    - [`rotary_layouts(context, tensor, head_axis, dim_axis, rotary_dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L72) · C901 2
    - [`_mesh_assignments(context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L77) · C901 2
    - [`_layout_options(context, tensor, head_axis, dim_axis, rotary_dim, head_axes, dim_axes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L86) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.rotary_distribution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rotary_distribution.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.distributed.search.split_candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1)

??? note "src/flagmega/passes/distributed/pass_driver.py"

    [`src/flagmega/passes/distributed/pass_driver.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L1)

    nncase-shaped AutoDistributed search/extract/materialize pass.

    **Classes**

    - [`AutoDistributedPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L32)
        - Fields `name = 'AutoDistributed'`, `preserves = frozenset()`
        - [`propose(cls, module: IRModule, target, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L37) · C901 1 · Solve defaults but keep the logical graph editable and unmaterialized.
        - [`_propose_from_graph(module, target, graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L49) · C901 1
        - [`apply(cls, module: IRModule, target, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L84) · C901 2 · Constrain CP-SAT from editable selections and materialize one graph.
        - [`_apply_from_graph(module, target, graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L107) · C901 5
        - [`run(cls, module: IRModule, target, *, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L163) · C901 2 · Standalone default compilation: propose, then apply without a pause.
        - [`_build_graph(module: IRModule, target, *, fixed_selections=None, locked_constant_chip_sbps=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L178) · C901 3

    **Functions and methods**

    - [`extract_constant_chip_sbps(module: IRModule) -> dict[str, ChipShardingSignature]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L23) · C901 1 · Read the chip ownership of each materialized constant asset.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.chip_sharding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/chip_sharding.py#L1)
    - [`flagmega.passes.distributed.materialize.materializer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/materializer.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.proposal_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/policy.py"

    [`src/flagmega/passes/distributed/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1)

    FTT AutoDistribution policy parameterized by target topology.

    **Classes**

    - [`FttDistributionPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L69) · FTT providers and realization over target-supplied physical meshes.
        - [`__init__(self, placements: tuple[Placement, ...], split_candidate_provider=None, reshard_realization_policy: DistributedReshardRealizationPolicy | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L72) · C901 2
        - [`identity(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L91) · C901 1
        - [`placements(self, module: IRModule) -> tuple[Placement, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L103) · C901 1
        - [`register_candidate_providers(self, registry: DistributedCandidateProviderRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L107) · C901 1
        - [`reshard_realization_policy(self) -> DistributedReshardRealizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L246) · C901 1

    **Functions and methods**

    - [`lower_vectorization_contracts(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L250) · C901 1 · Lower typed EGraph layouts to editable semantic schedule contracts.
    - [`_emit_vector_boundary_rewrites(module, native_vector_roots, native_vector_ops, distribution_adapters, node_map, native_dependencies, node_ids, internal, compute_roots, specialized_boundary_computes, large_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L309) · C901 17
    - [`_semantic_unpack_axes(producer, node_map, native_dependencies, native_vector_ops, native_vector_roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L426) · C901 4
    - [`_rewrite_vectorized_nodes(module, internal, distribution_adapters, compute_roots, node_map, prepared_input, prepared_by_id, nodes, specialized_boundary_computes, native_vector_roots, native_vector_ops, native_dependencies, large_model, semantic_input, node_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L441) · C901 13
    - [`_find_native_vector_dependencies(module, native_vector_ops, node_map, native_vector_roots, large_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L579) · C901 12
    - [`_find_vector_compute_roots(module, distribution_adapters, native_dependencies, native_vector_roots, node_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L650) · C901 8
    - [`_find_specialized_vector_boundaries(module, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L678) · C901 6
    - [`_rewrite_partition_adapter(node, compute_roots, internal, node_map, prepared_input, prepared_by_id, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L707) · C901 4
    - [`_rewrite_unmarked_vector_node(large_model, node, compute_roots, nodes, prepared_by_id, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L781) · C901 7
    - [`_rewrite_vector_compute(node, vectorized_from, module, compute_roots, semantic_input, large_model, node_ids, prepared_by_id, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L845) · C901 9
    - [`_recover_semantic_inputs(root: Node, module: IRModule, *, compute_roots: dict[str, str]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L923) · C901 5 · Recover semantic operands from the selected typed-vector expression.
    - [`_referenced_vector_expression(root: Node, module: IRModule) -> Node | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L972) · C901 8 · Follow a selected boundary to its nearest semantic vector expression.
    - [`_peel_vector_operand(value_id: str, module: IRModule, *, compute_roots: dict[str, str], seen: frozenset[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1030) · C901 9

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.ops.nn.tensor.image_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/tensor/image_primitives.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.providers.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.providers.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L1)
    - [`flagmega.passes.distributed.providers.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L1)
    - [`flagmega.passes.distributed.providers.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L1)
    - [`flagmega.passes.distributed.providers.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1)
    - [`flagmega.passes.distributed.providers.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/sampling.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.split_candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1)
    - [`flagmega.passes.vectorize.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L1)

??? note "src/flagmega/passes/distributed/providers/__init__.py"

    [`src/flagmega/passes/distributed/providers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/__init__.py#L1)

??? note "src/flagmega/passes/distributed/providers/attention.py"

    [`src/flagmega/passes/distributed/providers/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1)

    Distribution candidates for embedding and packed QKV operations.

    **Classes**

    - [`EmbeddingCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L59) · Bases `DistributedCandidateProviderBase` · Project a decode embedding's feature layout through the table lookup.
        - Fields `op_names = frozenset({'nn.embedding'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L73) · C901 7
    - [`PackedQKVParallelLinearCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L211) · Bases `DistributedCandidateProviderBase` · Couple Q/K/V K/N policies like nncase's packed-QKV provider.
        - Fields `op_names = frozenset({'ftt.packed_qkv_parallel_linear'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L218) · C901 18
    - [`PackedQKVParallelLinearCombineCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L509) · Bases `DistributedCandidateProviderBase` · Materialize all three Q/K/V partials through one collective boundary.
        - Fields `op_names = frozenset({'ftt.packed_qkv_parallel_linear_combine'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`get_return_candidate_types(self, context, default_return_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L518) · C901 3
        - [`_candidates_for_return(self, context, output_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L525) · C901 3
        - [`try_get_input_type_tuples(self, context, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L537) · C901 1
        - [`create_candidate(self, context, return_type, inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L541) · C901 1
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L545) · C901 2
        - [`_candidate(self, context, input_type, output_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L555) · C901 2
        - [`create_candidate_attrs(self, context: DistributedCandidateContext, return_type: IRType) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L577) · C901 1
    - [`RaggedPagedAttentionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L686) · Bases `TypeInferenceCandidateProvider` · Admit compact ragged batches directly to AutoDistributed.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L689) · C901 1
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L692) · C901 2
    - [`PagedAttentionPartialCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L699) · Bases `TypeInferenceCandidateProvider` · Infer partial-state candidates from available query layouts.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L702) · C901 1
    - [`PagedAttentionCombineCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L706) · Bases `DistributedCandidateProviderBase` · Enumerate legal materialization/reduce-scatter output contracts.
        - Fields `op_names = frozenset({'ftt.paged_attention_combine', 'ftt.paged_attention_gated_combine'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L713) · C901 8
        - [`create_candidate_attrs(self, context: DistributedCandidateContext, return_type: IRType) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L785) · C901 1
    - [`QKVRoPEWithCacheCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L803) · Bases `DistributedCandidateProviderBase` · Couple apply layouts with materialized external normalization statistics.
        - Fields `op_names = frozenset({'nn.qkv_rope_with_cache'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L810) · C901 10
    - [`RoPECandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1043) · Bases `TypeInferenceCandidateProvider`
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1044) · C901 1
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1047) · C901 3

    **Functions and methods**

    - [`_packed_qkv_local_shape_cost(input_type: IRType, output_type: TupleType, local_mac_work: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L149) · C901 2 · Rank equal-work packed QKV plans by their regular local K/N shape.
    - [`_target_qkv_cost(context, candidate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L505) · C901 1
    - [`_packed_qkv_materialized_type(value: IRType) -> TupleType | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L586) · C901 4
    - [`_packed_qkv_combine_cost(input_type: TupleType, output_type: TupleType, grid_synchronization_cost: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L596) · C901 4 · Port nncase's local-state read/write cost for QKV partial reduction.
    - [`_same_tuple_tensors(lhs: IRType, rhs: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L622) · C901 3
    - [`_qkv_tail_types(tails: tuple[IRType, ...], placement: Placement, *, output_policies: tuple[SBP, SBP, SBP], partial: bool) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L633) · C901 5
    - [`_have_coupled_qkv_output_policies(policies: tuple[SBPSplit, SBPSplit, SBPSplit]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L657) · C901 1 · Match nncase's coupling rule without forcing equal block sizes.
    - [`_qkv_rope_input_types(choices, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L905) · C901 4
    - [`_local_bytes(value: IRType, dim_bindings) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L924) · C901 4
    - [`_candidate_input_types(values: tuple[IRType, ...], logical: IRType, context: DistributedCandidateContext, *, distribute: bool) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L936) · C901 4
    - [`_qkv_candidate_input_types(values: tuple[IRType, ...], logical: IRType, context: DistributedCandidateContext, *, head_axis: int) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L953) · C901 14 · Enumerate owner-local head and rotary-dimension layouts for Q/K/V.
    - [`_lift_logical_tensors(value: IRType, context: DistributedCandidateContext) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1024) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.schemas.partial_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/partial_materialization.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.materialize.rotary_layouts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/rotary_layouts.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/core.py"

    [`src/flagmega/passes/distributed/providers/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)

    Shared candidate construction, cost, and mesh helpers.

    **Classes**

    - [`TypeInferenceCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L142) · Bases `DistributedCandidateProviderBase` · Combine forward inference with operation-owned inverse type relations.
        - Fields `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`__init__(self, op_names: frozenset[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L156) · C901 2
        - [`get_return_candidate_types(self, context, default_return_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L162) · C901 3
        - [`_candidates_for_return(self, context, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L169) · C901 1
        - [`try_get_input_type_tuples(self, context, return_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L174) · C901 1
        - [`create_candidate(self, context, return_type, inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L178) · C901 1
        - [`_inverse_candidates(self, context, output_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L183) · C901 3
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L195) · C901 9
        - [`_candidate(self, context, input_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L251) · C901 3

    **Functions and methods**

    - [`_replicated(context: DistributedCandidateContext, cost: int) -> DistributedCandidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L37) · C901 1
    - [`_tensor_bytes(value: IRType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L51) · C901 2
    - [`_ir_type_bytes(value: IRType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L58) · C901 3
    - [`_matmul_work(output: TensorType, value: TensorType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L66) · C901 2
    - [`_mesh_axis_combinations(placement: Placement) -> tuple[tuple[int, ...], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L76) · C901 1 · Match nncase's non-empty placement-axis combination enumeration.
    - [`_shard_count(placement: Placement, hierarchy_axes: tuple[int, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L87) · C901 1
    - [`_can_split(hierarchy_axes: tuple[int, ...], placement: Placement, *tensor_axes: tuple[TensorType, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L91) · C901 1
    - [`_candidate_id(node_id: str, kind: str, hierarchy_axes: tuple[int, ...], placement: Placement) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L100) · C901 2
    - [`_cost_candidate(context, candidate, *, evidence=(), preserve_unit_heuristic=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L112) · C901 3
    - [`_axis_divides(tensor: TensorType, axis: int, divisor: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L137) · C901 1
    - [`_has_partial(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L276) · C901 1
    - [`_candidate_input_types(available: tuple[IRType, ...], logical: IRType, context: DistributedCandidateContext, *, distribute: bool) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L281) · C901 6
    - [`_is_logical_tensor(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L311) · C901 3
    - [`_work_traffic(value: IRType, dim_bindings) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L319) · C901 7 · Return per-block bytes and bytes already aggregated across a chip.
    - [`memory_cost_factors(return_type, input_types, *, dim_bindings=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L340) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.type_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/type_analysis.py#L1)

??? note "src/flagmega/passes/distributed/providers/elementwise.py"

    [`src/flagmega/passes/distributed/providers/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L1)

    Distribution candidates for replicated and binary operations.

    **Classes**

    - [`BroadcastCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L19) · Bases `DistributedCandidateProviderBase` · Explicit generic inference for ops that are legal only when replicated.
        - Fields `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`__init__(self, op_names: frozenset[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L29) · C901 2
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L34) · C901 1
    - [`BinaryCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L42) · Bases `TypeInferenceCandidateProvider`
        - Fields `op_names = frozenset({'math.add', 'math.mul', 'math.vectorized_binary', 'ftt.vectorized_add_norm_stats'})`
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L48) · C901 1

    **Internal imports**

    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/matmul.py"

    [`src/flagmega/passes/distributed/providers/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L1)

    Distribution candidates for matrix products and gated projections.

    **Classes**

    - [`MatMulCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L44) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'math.block_scaled_matmul', 'math.packed_block_scaled_matmul', 'math.packed_dense_matmul', 'math.matmul', 'math.vectorized_matmul'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L55) · C901 12
    - [`MatMulGluCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L491) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.dense_matmul_glu', 'nn.packed_dense_matmul_glu', 'nn.matmul_glu', 'nn.packed_matmul_glu', 'nn.swiglu_block_scaled_matmul'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L502) · C901 7
    - [`PackedMatMulCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L572) · Bases `DistributedCandidateProviderBase` · nncase PackedMatMulDistributedCandidates: align K, preserve M and N.
        - Fields `op_names = frozenset({PackedMatMul.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L584) · C901 7

    **Functions and methods**

    - [`_enumerate_local_matmul_candidates(mesh_interleaved, placement, context, output, output_n_lane, packed_n_lane, scalar_packed, weight, weight_n_axis, output_splits, original_inputs, value, values, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L202) · C901 8
    - [`_enumerate_split_matmul_candidates(node, mesh_interleaved, value, output, placement, context, value_k_axis, packed_k_lane, output_splits, original_inputs, weight, weight_k_axis, weight_n_axis, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L281) · C901 9
    - [`_enumerate_partial_matmul_candidates(mesh_interleaved, value, weight, scalar_packed, placement, context, value_k_axis, node, packed_k_lane, weight_k_axis, original_inputs, output, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L378) · C901 9
    - [`_is_scale_group_aligned_reduction(node, value: TensorType, value_k_axis: int, split: SBPSplit, placement: Placement) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L469) · C901 3 · Apply nncase's legality rule for dynamic block-FP8 K sharding.
    - [`align_rhs_reduction_policy(lhs: DistributedType, rhs: DistributedType) -> DistributedType | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L640) · C901 5 · Pack the LHS logical K policy into RHS units without changing RHS N.
    - [`_operand_layouts(context: DistributedCandidateContext, input_index: int) -> tuple[DistributedType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L668) · C901 7
    - [`_typed_inputs(types: tuple[IRType, ...]) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L699) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/moe.py"

    [`src/flagmega/passes/distributed/providers/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L1)

    nncase sparse expert stage relations over arbitrary target-owned meshes.

    **Classes**

    - [`RoutedBankGateUpCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L83) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({RoutedBankGateUp.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L88) · C901 1
    - [`RoutedBankDownCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L94) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({RoutedBankDown.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L99) · C901 1
    - [`GatedBlockScaledMatMulCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L105) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({GatedBlockScaledMatMul.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L110) · C901 1
    - [`SparseExpertsGateUpCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L116) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({SparseExpertsGateUp.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L121) · C901 4
    - [`SparseExpertsDownCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L156) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({SparseExpertsDown.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L161) · C901 4
    - [`SparseExpertsDispatchCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L196) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({SparseExpertsDispatch.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L201) · C901 3
    - [`PartitionedSparseExpertsDownCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L221) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({PartitionedSparseExpertsDown.op_name})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L226) · C901 3
    - [`SparseExpertsCombineCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L249) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({SparseExpertsCombine.op_name})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L254) · C901 5

    **Functions and methods**

    - [`_axis_policies(context, tensor, axis, sources=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L31) · C901 7
    - [`_candidate(context, definition, tensors, policies, partials=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L46) · C901 1
    - [`_source_tensors(context, definition)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L76) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.partitioned_sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/partitioned_sparse_experts_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_common.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_dispatch.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_gate_up.py#L1)
    - [`flagmega.ir.ops.nn.quantized.gated_block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/gated_block_scaled_matmul.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/norm.py"

    [`src/flagmega/passes/distributed/providers/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L1)

    nncase-shaped distribution candidates for explicit normalization dataflow.

    **Classes**

    - [`NormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L36) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.norm_stats'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L41) · C901 3
    - [`NormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L84) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.norm_apply'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L89) · C901 3
    - [`GatedNormApplyCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L163) · Bases `DistributedCandidateProviderBase` · NormApply's layout rules, plus a gate that shares the input policies.
        - Fields `op_names = frozenset({'nn.gated_norm_apply'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L170) · C901 3
    - [`BindNormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L249) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.bind_norm_stats'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L254) · C901 2
    - [`AddNormStatsCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L283) · Bases `DistributedCandidateProviderBase` · Search partial materialization and both normalization outputs together.
        - Fields `op_names = frozenset({'ftt.add_norm_stats'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L290) · C901 17

    **Functions and methods**

    - [`_typed_node(node_id: str, value_type) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L403) · C901 1
    - [`_candidate_distributed_inputs(context: DistributedCandidateContext, input_index: int, tensor) -> tuple[DistributedType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L407) · C901 12 · Keep producer-specific split units before adding leaf layouts.
    - [`_normalize_axis(axis: int, rank: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L460) · C901 2
    - [`_local_elements(value: DistributedType, dim_bindings) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L467) · C901 1
    - [`_type_local_elements(value: IRType, dim_bindings) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L471) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.gated_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/gated_norm_apply.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.schemas.partial_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/partial_materialization.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/recurrent.py"

    [`src/flagmega/passes/distributed/providers/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L1)

    Distribution candidates for convolution and recurrent state updates.

    **Classes**

    - [`GdnConvolutionCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L46) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.gdn_convolution'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L52) · C901 4
    - [`GdnRecurrentCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L122) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.gdn_recurrent_core'})`, `allows_partial_inputs = True`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L128) · C901 5

    **Functions and methods**

    - [`_passes_token_states(base_inputs: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L29) · C901 4 · Enumerate as without a verify step's refs, then pass those refs through every candidate.
    - [`_gdn_ragged_split_types(context, tensor_axes, hierarchy_axes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L188) · C901 4 · Use only target-owned maps accepted by every channel-coupled tensor.
    - [`_gdn_direct_partial_candidates(context: DistributedCandidateContext, *, tensor_axis: int, materialized_return: IRType, base_inputs: tuple[IRType, ...], source_input_index: int, reason: str) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L210) · C901 6 · Reuse legal upstream Sum-partial values, matching nncase's providers.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/providers/registry.py"

    [`src/flagmega/passes/distributed/providers/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/registry.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.passes.distributed.providers.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/attention.py#L1)
    - [`flagmega.passes.distributed.providers.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/core.py#L1)
    - [`flagmega.passes.distributed.providers.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/elementwise.py#L1)
    - [`flagmega.passes.distributed.providers.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/matmul.py#L1)
    - [`flagmega.passes.distributed.providers.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/moe.py#L1)
    - [`flagmega.passes.distributed.providers.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/norm.py#L1)
    - [`flagmega.passes.distributed.providers.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/recurrent.py#L1)

??? note "src/flagmega/passes/distributed/providers/sampling.py"

    [`src/flagmega/passes/distributed/providers/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/sampling.py#L1)

    Collective argmax candidates from producer and target-owned leaf layouts.

    **Classes**

    - [`GreedySampleCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/sampling.py#L13) · Bases `DistributedCandidateProviderBase`
        - Fields `op_names = frozenset({'nn.greedy_sample'})`, `allows_partial_inputs = False`, `is_exhaustive = True`
        - [`_enumerate_candidates(self, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/providers/sampling.py#L18) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.sampling.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/sampling/greedy_sample.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/search/__init__.py"

    [`src/flagmega/passes/distributed/search/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/__init__.py#L1)

??? note "src/flagmega/passes/distributed/search/candidate_identity.py"

    [`src/flagmega/passes/distributed/search/candidate_identity.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)

    Stable, readable identities for AutoDistribution layout relations.

    **Functions and methods**

    - [`distributed_candidate_id(node_id: str, family: str, return_type: IRType, input_types: tuple[IRType, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L24) · C901 1 · Name a candidate by its type relation, never its enumeration ordinal.
    - [`layout_signature(value: IRType) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L49) · C901 5
    - [`_sbp_signature(value) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L68) · C901 5
    - [`_stage_signature(stage) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L84) · C901 3
    - [`_placements(value: IRType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L99) · C901 4
    - [`_placement_signature(value) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L107) · C901 1
    - [`_safe(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L112) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/distributed/search/candidates.py"

    [`src/flagmega/passes/distributed/search/candidates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

    Candidate contracts mirroring nncase AutoDistributed providers.

    **Classes**

    - [`DistributedCandidateContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L34) · One immutable source/layout/policy snapshot for provider enumeration.
        - Fields `module: IRModule`, `source_call: Node`, `placement: Placement`, `available_input_types: tuple[tuple[IRType, ...], ...]`, `split_candidate_provider: DistributedSplitCandidateProvider = field(default_factory=ContiguousDistributedSplitCandidateProvider)`, `reshard_cost_model: DistributedReshardCostModel = field(default_factory=DistributedReshardCostModel)`, `operation_cost_model: DistributedOperationCostModel = field(default_factory=DistributedOperationCostModel)`, `type_inference_memo: dict = field(default_factory=dict, compare=False, repr=False)`, `_candidate_snapshots: dict[int | tuple[int, IRType], tuple[object, tuple[DistributedCandidate, ...]]] = field(default_factory=dict, init=False, repr=False, compare=False)`
        - [`split_candidates(self, tensor: TensorType, tensor_axis: int, hierarchy_axes: tuple[int, ...], *, purpose: str='generic', is_weight: bool=False) -> tuple[SBPSplit, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L61) · C901 6
        - [`leaf_candidate_types(self, tensor: TensorType) -> tuple[DistributedType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L127) · C901 1 · Enumerate target-owned leaf SBPs through this policy snapshot.
    - [`DistributedCandidateTuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L139)
        - Fields `input_types: tuple[IRType, ...]`, `reason: str | None = None`
    - [`DistributedCandidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L145)
        - Fields `id: str`, `return_type: IRType`, `input_types: tuple[IRType, ...]`, `operation_cost: int`, `reason: str`, `target_op: str | None = None`, `objective_kind: str = 'heuristic'`, `objective_model: str = 'flagmega.distributed-work/v1'`, `objective_evidence: tuple[str, ...] = ()`, `target_attrs: Mapping[str, object] | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L157) · C901 6
    - [`DistributedCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L179) · Bases `Protocol`
        - Fields `op_names: frozenset[str]`, `allows_partial_inputs: bool`, `is_exhaustive: bool`
        - [`get_return_candidate_types(self, context: DistributedCandidateContext, default_return_types: Sequence[IRType]) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L184) · C901 1
        - [`try_get_input_type_tuples(self, context: DistributedCandidateContext, return_type: IRType) -> tuple[DistributedCandidateTuple, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L190) · C901 1
        - [`create_candidate_target(self, context: DistributedCandidateContext, return_type: IRType) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L196) · C901 1
        - [`create_candidate_attrs(self, context: DistributedCandidateContext, return_type: IRType) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L202) · C901 1
        - [`create_candidate(self, context: DistributedCandidateContext, return_type: IRType, inputs: DistributedCandidateTuple) -> DistributedCandidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L208) · C901 1
    - [`DistributedCandidateProviderBase`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L216) · Handwritten provider base with nncase's three-part public contract.
        - [`_enumerate_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L226) · C901 1
        - [`get_return_candidate_types(self, context: DistributedCandidateContext, default_return_types: Sequence[IRType]) -> tuple[IRType, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L232) · C901 3
        - [`try_get_input_type_tuples(self, context: DistributedCandidateContext, return_type: IRType) -> tuple[DistributedCandidateTuple, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L244) · C901 1
        - [`create_candidate_target(self, context: DistributedCandidateContext, return_type: IRType) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L256) · C901 1
        - [`create_candidate_attrs(self, context: DistributedCandidateContext, return_type: IRType) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L264) · C901 1
        - [`create_candidate(self, context: DistributedCandidateContext, return_type: IRType, inputs: DistributedCandidateTuple) -> DistributedCandidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L272) · C901 1
        - [`get_candidates(self, context: DistributedCandidateContext) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L291) · C901 3 · Enumerate once for all queries in the nncase provider protocol.
    - [`DistributedCandidateProviderRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L320) · Explicit target-owned provider registry; no IoC or assembly scanning.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L323) · C901 1
        - [`split_candidate_provider(self) -> DistributedSplitCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L330) · C901 1
        - [`set_split_candidate_provider(self, provider: DistributedSplitCandidateProvider) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L333) · C901 1
        - [`add(self, provider: DistributedCandidateProvider) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L339) · C901 3
        - [`try_get(self, op_name: str) -> DistributedCandidateProvider | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L345) · C901 1
        - [`op_names(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L349) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.split_candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1)

??? note "src/flagmega/passes/distributed/search/independent_task_domain.py"

    [`src/flagmega/passes/distributed/search/independent_task_domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L1)

    Choose one buffer owner for kernels that launch independent CTA tasks.

    **Functions and methods**

    - [`_row_task_mode(attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L64) · C901 1 · Return whether the activation form has a row-task kernel for this weight encoding.
    - [`_ordinary(node, *, dynamic: bool=False, axes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L95) · C901 1
    - [`_task_domain_beats_cooperative(weight_bytes, rows, tile_n, sm_waves, topology, cost_model, *, connected=False, isolated=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L101) · C901 3
    - [`_matrix_extents(value_type, *, known_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L118) · C901 2
    - [`_row_task_tile(implementation, node, rows, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L127) · C901 17
    - [`_is_isolated_between_non_persistent(node, fixed_non_persistent_ids, consumers, exposed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L166) · C901 1
    - [`_select_row_tasks(node, module, implementations, topology, cost_model, sm_waves, *, connected=False, isolated=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L173) · C901 6
    - [`_scalar_elements(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L215) · C901 3
    - [`_qsa_domains(module, row_impls, catalog)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L225) · C901 17 · Find short projection tails ending at the indexer or its attention cache.
    - [`_zero_barrier(impl)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L300) · C901 1
    - [`_dense_task_legal(node, module, implementations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L306) · C901 3
    - [`_dense_task_geometry_legal(lhs, rhs, result, transpose_b, tokens, implementations, *, logical_kn=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L318) · C901 5
    - [`_is_transposed_qkv_weight(weight)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L344) · C901 1
    - [`_qkv_tasks_legal(node, module, implementations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L348) · C901 2
    - [`supports_ordinary_dense_decode(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L366) · C901 14 · Require a legal zero-barrier implementation across the decode graph.
    - [`_decode_launch_count(compute)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L426) · C901 1
    - [`_packable_bf16_weights(node, module, n_lane, k_lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L431) · C901 7
    - [`_decode_step_work(module, sm_count, *, tma_packing)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L450) · C901 5 · Account for each reachable function body at its actual call sites.
    - [`_decode_function_work(module, body, sm_count, tma_packing)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L486) · C901 2
    - [`ordinary_decode_is_profitable(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L504) · C901 6
    - [`prepare_ordinary_decode(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L537) · C901 1 · Apply the target's execution-domain policy before vectorization.
    - [`lower_ordinary_decode(module, *, admit)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L543) · C901 8 · Normalize an ordinary decode graph after the target admits its domain.
    - [`_ple_domains(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L596) · C901 7 · Follow the small PLE branches without crossing into the model backbone.
    - [`_ragged_task_domain(node, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L618) · C901 5
    - [`_prefill_task_domain(node, module, *, verify=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L638) · C901 10
    - [`_is_amd_prefill_task(node, module: IRModule, head_tasks: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L671) · C901 17
    - [`_mark_amd_prefill_tasks(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L762) · C901 2
    - [`_topology_free_prefill(module, catalog)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L772) · C901 3
    - [`_annotate_standalone_tasks(module, prefill, batched_q6_k, prefill_tasks, verify_tiles)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L790) · C901 5
    - [`_ordinary_hc_nodes(module: IRModule, catalog, cost_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L817) · C901 1
    - [`apply_independent_task_domains(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L831) · C901 14
    - [`_adjacent_hc_domain_predicate(module, is_ordinary_hc, consumers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L942) · C901 4
    - [`_independent_task_assignment(ordinary, dense_decode, ple_ordinary, qsa_ordinary, warp_gemv, cost_model, dense_gemv, single_row_routing, module, whole_heads, attention_impls, row_impls, adjacent_ordinary, fixed_non_persistent_ids, consumers, exposed, topology, sm_waves)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L955) · C901 18

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.formats.split_product`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/split_product.py#L1)
    - [`flagmega.ir.fusion.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/contracts.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/distributed/search/loops.py"

    [`src/flagmega/passes/distributed/search/loops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L1)

    Loop interface choices and exact SSA binding/backedge relations.

    **Functions and methods**

    - [`loop_candidates(module, node, placement, available, split_provider)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L14) · C901 4
    - [`add_binding_candidates(module, buckets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L36) · C901 6 · Bound variables share the selected loop interface, including captures.
    - [`loop_edges(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L56) · C901 5 · Yield targets the shared iter parameter, separately from DAG inputs.
    - [`binding_relations(module, buckets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L70) · C901 5
    - [`add_solver_constraints(model, candidate_model, graph, domains, variables, site_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L84) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)

??? note "src/flagmega/passes/distributed/search/propagation.py"

    [`src/flagmega/passes/distributed/search/propagation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L1)

    Monotone producer-layout and consumer-demand closure before CP-SAT.

    **Functions and methods**

    - [`complete_candidate_relations(module, buckets, placement, registry, reshard_cost_model, operation_cost_model, type_inference_memo)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L17) · C901 14
    - [`_initialize_layout_demands(module, users, by_id, demand, function_output_type, placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L89) · C901 7
    - [`_expand_candidate_relations(provider, placement, module, node, available, registry, reshard_cost_model, operation_cost_model, type_inference_memo, _provider_candidates, requested, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L101) · C901 8

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/search/proposal_analysis.py"

    [`src/flagmega/passes/distributed/search/proposal_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L1)

    Proposal graph lifetime is owned by the ordinary pass analysis manager.

    **Classes**

    - [`ProposalAnalysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L14)
        - Fields `module: IRModule`, `graph: object`, `target: object`, `policy_identity: str`, `constant_locks: dict | None = None`
        - [`rebind(self, module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L21) · C901 4

    **Functions and methods**

    - [`remember_proposal(module, graph, target, constant_locks=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L39) · C901 2
    - [`proposal_graph(module, target, constant_locks=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L49) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/context.py#L1)

??? note "src/flagmega/passes/distributed/search/search.py"

    [`src/flagmega/passes/distributed/search/search.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

    CP-SAT candidate graph and extractor for AutoDistributed.

    **Classes**

    - [`CandidateBucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L61)
        - Fields `node_id: str`, `candidates: tuple[DistributedCandidate, ...]`, `executable: bool`
    - [`ReshardSite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L68)
        - Fields `producer_id: str`, `producer_index: int`, `consumer_id: str`, `consumer_index: int | None`, `input_index: int`, `target_type: IRType`, `plans: tuple[DistributedReshardPlan, ...]`, `usage: str`, `invocation_count: int`, `edge_kind: str = 'input'`
        - [`key(self) -> tuple[str, str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L81) · C901 1
        - [`indexed_key(self) -> tuple[str, int, str, int | None, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L87) · C901 1
        - [`id(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L92) · C901 1
    - [`SearchGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L101)
        - Fields `module: IRModule`, `placement: Placement`, `buckets: tuple[CandidateBucket, ...]`, `reshard_sites: tuple[ReshardSite, ...]`, `realization_policy: DistributedReshardRealizationPolicy`, `invocation_counts: Mapping[str, int]`, `constant_ids: frozenset[str] = frozenset()`, `reshard_cost_model: DistributedReshardCostModel = DistributedReshardCostModel()`, `operation_cost_model: DistributedOperationCostModel = DistributedOperationCostModel()`, `construction_fixed_selections: tuple[tuple[str, str], ...] = ()`, `_realized_costs: dict = field(default_factory=dict, init=False, compare=False, repr=False)`, `_publication_origins: dict = field(default_factory=dict, init=False, compare=False, repr=False)`
        - [`bucket_map(self) -> dict[str, CandidateBucket]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L121) · C901 1
        - [`sharded_callees(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L125) · C901 1
        - [`fusions(self) -> tuple[CandidateFusion, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L130) · C901 1
        - [`realization_analysis(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L134) · C901 1
    - [`SearchResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L139)
        - Fields `graph: SearchGraph`, `selected: Mapping[str, DistributedCandidate]`, `selected_reshards: Mapping[tuple[str, str, int], DistributedReshardPlan]`, `objective: int`, `status: str`, `fusions: tuple[CandidateFusion, ...] = ()`

    **Functions and methods**

    - [`_interface_type(value, placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L148) · C901 4 · Keep declared ownership; give logical tensor leaves the broadcast default.
    - [`_broadcast_bank_ref(value, placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L159) · C901 2 · Broadcast the tensors a parameter-bank handle carries.
    - [`build_search_graph(module: IRModule, placement: Placement, registry: DistributedCandidateProviderRegistry, realization_policy: DistributedReshardRealizationPolicy, reshard_cost_model: DistributedReshardCostModel | None=None, operation_cost_model: DistributedOperationCostModel | None=None, *, fixed_selections: Mapping[str, str] | None=None, locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None=None) -> SearchGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L178) · C901 8 · Build the full candidate surface and adapters allowed by hard choices.
    - [`_lock_constant_candidates(module, buckets, locks)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L317) · C901 5
    - [`_node_distribution_candidates(node, module, placement, available, registry, input_candidates, function_parameter_kinds, node_placement, reshard_cost_model, operation_cost_model, type_inference_memo)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L340) · C901 15
    - [`_collect_operand_reshard_sites(module, bucket_map, domains, reshard_plans, realization_policy, sites, node_invocations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L491) · C901 10
    - [`_collect_boundary_reshard_sites(module, bucket_map, domains, reshard_plans, realization_policy, sites, node_invocations, call_output_edges, sharded_callees, call_output_type, function_invocations, is_region, placement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L542) · C901 17
    - [`_infer_function_parameter_kinds(module: IRModule) -> dict[str, tuple[ParameterKind, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L628) · C901 13 · Infer nncase ParameterKind at reusable-function boundaries.
    - [`solve_search_graph(graph: SearchGraph, *, fixed_selections: Mapping[str, str] | None=None, dump_subdirectory: str | None=None) -> SearchResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L690) · C901 7
    - [`_build_candidate_variables(graph, domains, bucket_map, model, cp_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L841) · C901 8
    - [`_build_candidate_objective(graph, domains, variables, model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L877) · C901 13
    - [`_add_operand_objective(graph, bucket_map, domains, variables, producers_by_return_type, reshard_producers, model, candidate_model, plan_variables, publications, objective_terms, objective_weights, simplicity_weights)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L957) · C901 10
    - [`_add_abi_solver_constraints(model, candidate_model, graph, domains, variables, site_map, bucket_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1010) · C901 8
    - [`_bind_solver_objective(objective_weights, simplicity_weights, primary_scale, objective_terms, objective_coefficients, model, graph, candidate_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1034) · C901 3
    - [`_realize_selected_plans(graph, selected_indexes, solver, plan_variables, independent_paths, runtime_invocations, selected, fusion_variables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1069) · C901 9
    - [`_solve_distribution_model(cp_model, model, graph: SearchGraph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1109) · C901 7 · Extract a distribution plan, or explain why no plan exists.
    - [`_require_cp_sat_int64(value: int, description: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1206) · C901 2 · Reject an objective that OR-Tools cannot represent exactly.
    - [`_candidate_distribution_complexity(candidate: DistributedCandidate) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1217) · C901 1 · Count non-contiguous split stages in one candidate's storage ABI.
    - [`_type_distribution_complexity(value: IRType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1226) · C901 3
    - [`graph_dot(graph: SearchGraph, selected: Mapping[str, DistributedCandidate] | None=None, selected_reshards: Mapping[tuple[str, str, int], DistributedReshardPlan] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1240) · C901 17
    - [`_dump_search(result: SearchResult) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1328) · C901 7
    - [`_reshard_plans(source: IRType, target: IRType, policy: DistributedReshardRealizationPolicy, source_kind: DistributedReshardSourceKind, usage_kind: DistributedReshardUsageKind) -> tuple[DistributedReshardPlan, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1411) · C901 4
    - [`_realized_reshard_plan_cost(graph: SearchGraph, site: ReshardSite, source_type: IRType, plan: DistributedReshardPlan) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1435) · C901 3 · Cost the physical realization selected for every reshard edge.
    - [`_provider_candidates(provider: DistributedCandidateProvider, context: DistributedCandidateContext, default_type: IRType, demanded_types=()) -> tuple[DistributedCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1490) · C901 9
    - [`_contains_partial(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1523) · C901 3
    - [`source_kind_for_node(node) -> DistributedReshardSourceKind`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1531) · C901 3
    - [`function_boundary_id(function_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1539) · C901 1
    - [`function_output_type(module: IRModule, function_name: str, output_id: str, placement: Placement) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1543) · C901 1 · Return the boundary type demanded after AutoDistributed.
    - [`_plan_text(plan: DistributedReshardPlan) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1560) · C901 1
    - [`_type_text(value: IRType) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1564) · C901 3
    - [`_dot(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1572) · C901 1
    - [`_load_cp_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1576) · C901 2
    - [`_positive_env_float(name: str, default: float) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1585) · C901 2
    - [`_positive_env_int(name: str, default: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1593) · C901 2

    **Internal imports**

    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.types.chip_sharding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/chip_sharding.py#L1)
    - [`flagmega.ir.types.dim_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_cost.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.distributed.cost.fusion_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/fusion_cost.py#L1)
    - [`flagmega.passes.distributed.cost.operation_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/operation_cost.py#L1)
    - [`flagmega.passes.distributed.cost.publication_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L1)
    - [`flagmega.passes.distributed.cost.reshard_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/reshard_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.call_boundaries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.distributed.materialize.realization_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization_analysis.py#L1)
    - [`flagmega.passes.distributed.materialize.reshard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/reshard.py#L1)
    - [`flagmega.passes.distributed.search.candidate_identity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidate_identity.py#L1)
    - [`flagmega.passes.distributed.search.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/candidates.py#L1)
    - [`flagmega.passes.distributed.search.loops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L1)
    - [`flagmega.passes.distributed.search.propagation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/propagation.py#L1)
    - [`flagmega.passes.distributed.search.search_domains`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L1)
    - [`flagmega.passes.distributed.search.search_relations`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L1)
    - [`flagmega.passes.functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)

??? note "src/flagmega/passes/distributed/search/search_domains.py"

    [`src/flagmega/passes/distributed/search/search_domains.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L1)

    Exact compatibility propagation before allocating CP-SAT variables.

    **Functions and methods**

    - [`fixed_candidate_domains(buckets, fixed_selections, *, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L15) · C901 4 · Validate hard choices before constructing their adapter relations.
    - [`propagate_domains(graph, fixed_selections, site_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L31) · C901 14
    - [`_propagate_compatibility_queue(pending, queued, domains, graph, neighbors)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_domains.py#L118) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.passes.distributed.materialize.call_boundaries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1)
    - [`flagmega.passes.distributed.search.loops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/loops.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/search/search_relations.py"

    [`src/flagmega/passes/distributed/search/search_relations.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L1)

    Exact factorization of CP-SAT adapter relations and path costs.

    **Functions and methods**

    - [`_relation_classes(indexes, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L12) · C901 3
    - [`add_reshard_relations(model, graph, domains, variables)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L23) · C901 12 · Factor identical relation rows/columns while retaining candidate choices.
    - [`_build_reshard_path_choices(sites, graph, producer_id, estimates, _realized_reshard_plan_cost, _require_cp_sat_int64, choices, groups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L129) · C901 8
    - [`_complete_zero_cost_reshard_pairs(output, function_output_type, graph, consumer_id, producer_id, domains, matrix, producer_bucket, edge, input_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L156) · C901 9
    - [`_constrain_operand_reshards(producers, consumers, matrix, producer_classes, output, consumer_classes, groups, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search_relations.py#L185) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.distributed.cost.publication_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/cost/publication_cost.py#L1)
    - [`flagmega.passes.distributed.materialize.call_boundaries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/call_boundaries.py#L1)
    - [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1)

??? note "src/flagmega/passes/distributed/search/split_candidates.py"

    [`src/flagmega/passes/distributed/search/split_candidates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L1)

    Target-owned construction of legal tensor-axis split policies.

    **Classes**

    - [`DistributedSplitCandidateContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L14)
        - Fields `tensor_type: TensorType`, `tensor_axis: int`, `placement: Placement`, `hierarchy_axes: tuple[int, ...]`, `contiguous_granularity: int | None`, `maximum_extent: int | None`, `purpose: str = 'generic'`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L23) · C901 2
    - [`DistributedSplitCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L30) · Bases `Protocol`
        - [`identity(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L32) · C901 1
        - [`get_candidates(self, context: DistributedSplitCandidateContext) -> tuple[SBPSplit, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L34) · C901 1
    - [`ContiguousDistributedSplitCandidateProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L40) · Portable fallback used by targets without a physical block policy.
        - Fields `identity = 'contiguous-split/v1'`
        - [`get_candidates(self, context: DistributedSplitCandidateContext) -> tuple[SBPSplit, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/split_candidates.py#L45) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/distributed/search/type_analysis.py"

    [`src/flagmega/passes/distributed/search/type_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/type_analysis.py#L1)

    Memoized type-only op queries; no weight values or candidate IDs are shared.

    **Functions and methods**

    - [`_attribute_key(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/type_analysis.py#L11) · C901 3
    - [`infer_candidate(context, definition, input_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/type_analysis.py#L19) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/functions/__init__.py"

    [`src/flagmega/passes/functions/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)

    Function-boundary transformations shared by middle-end stages.

    **Internal imports**

    - [`flagmega.passes.functions.absorb_bank_transforms`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L1)
    - [`flagmega.passes.functions.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1)
    - [`flagmega.passes.functions.eliminate_unused_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1)
    - [`flagmega.passes.functions.form_function_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L1)
    - [`flagmega.passes.functions.hoist_call_invariants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)
    - [`flagmega.passes.functions.lift_parameter_transforms`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L1)
    - [`flagmega.passes.functions.outline_stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L1)
    - [`flagmega.passes.functions.propagate_distributed_boundary_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_distributed_boundary_layout.py#L1)
    - [`flagmega.passes.functions.propagate_function_boundary_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1)
    - [`flagmega.passes.functions.propagate_post_boundary_pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L1)
    - [`flagmega.passes.functions.sink_norm_stats_boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L1)
    - [`flagmega.passes.functions.thread_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L1)

??? note "src/flagmega/passes/functions/absorb_bank_transforms.py"

    [`src/flagmega/passes/functions/absorb_bank_transforms.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L1)

    Absorb per-row parameter transforms into the parameter-bank schema.

    **Functions and methods**

    - [`absorb_bank_parameter_transforms(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L28) · C901 18
    - [`_rewrite_bank_call_actuals(nodes, bank_types, typed, schemas, bank_of_value, row_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L128) · C901 5
    - [`_bank_by_value(module: IRModule, banks, region_names) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L146) · C901 5 · Map every value that denotes a bank to its defining bank node id.
    - [`_absorbed(field: BankField, program: BankFieldProgram) -> BankField`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L161) · C901 4
    - [`_single_use_transform_chain(field_id, users, owned) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L184) · C901 5 · Return the maximal single-use pure unary chain rooted at a row field.
    - [`_rename(chain: tuple[Node, ...], mapping: dict[str, str]) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/absorb_bank_transforms.py#L207) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.ir.schemas.parameter_bank`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/parameter_bank.py#L1)

??? note "src/flagmega/passes/functions/analysis/__init__.py"

    [`src/flagmega/passes/functions/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/__init__.py#L1)

??? note "src/flagmega/passes/functions/analysis/equivalent_variants.py"

    [`src/flagmega/passes/functions/analysis/equivalent_variants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L1)

    Retire function specializations whose finalized compilation contracts agree.

    **Functions and methods**

    - [`merge_equivalent_function_variants(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L25) · C901 13 · Merge alpha-equivalent compiler-created graph variants into their source.
    - [`_equivalent_nodes(module, source: Function, variant: Function, owners, points, records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L104) · C901 11
    - [`_equivalent_candidate_records(mapping, node_map, variant, points, records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L146) · C901 11
    - [`_without(values, excluded)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L177) · C901 1
    - [`_remap(value, mapping)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L181) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)

??? note "src/flagmega/passes/functions/analysis/graph.py"

    [`src/flagmega/passes/functions/analysis/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1)

    Compatibility exports for graph traversal.

    **Internal imports**

    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)

??? note "src/flagmega/passes/functions/bind_persistent_state_abi.py"

    [`src/flagmega/passes/functions/bind_persistent_state_abi.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/bind_persistent_state_abi.py#L1)

    Explicit entry-state ABI selection from an existing callee's ownership.

    **Functions and methods**

    - [`specialize_persistent_state_abi(module: IRModule, state_pairs) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/bind_persistent_state_abi.py#L19) · C901 13 · Expose explicitly requested (entry input, entry output) state pairs.
    - [`_verify_persistent_state_result(nodes, input_id, output_id, reject, logical, full, users, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/bind_persistent_state_abi.py#L96) · C901 9
    - [`_verify_persistent_state_ingress(call, nodes, input_id, reject, callee, owned, logical, full, users, boundaries)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/bind_persistent_state_abi.py#L120) · C901 11

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.entry_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/entry_abi.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.functions.eliminate_unused_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1)

??? note "src/flagmega/passes/functions/boundary_layout/__init__.py"

    [`src/flagmega/passes/functions/boundary_layout/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/__init__.py#L1)

    Analysis, rewriting, and legality checks for distributed boundaries.

??? note "src/flagmega/passes/functions/boundary_layout/analysis.py"

    [`src/flagmega/passes/functions/boundary_layout/analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L1)

    Discover distributed boundary layouts and select variants by cost.

    **Functions and methods**

    - [`_collect_candidate_layouts(module: IRModule, realization_policy, constants: frozenset[str], *, users: dict[str, tuple[Node, ...]] | None=None, calls: dict[str, tuple[Node, ...]] | None=None, enable_caller_output_demand: bool=True) -> dict[str, tuple[_FunctionLayout, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L66) · C901 12
    - [`_discover_internal_layout(module: IRModule, function: Function, users: dict[str, tuple[Node, ...]]) -> _FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L143) · C901 8
    - [`_discover_caller_output_demand(module: IRModule, function: Function, call: Node, users: dict[str, tuple[Node, ...]], realization_policy, constants: frozenset[str]) -> dict[int, _OutputLayout]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L216) · C901 10
    - [`_select_layouts(module: IRModule, candidates: dict[str, tuple[_FunctionLayout, ...]], users: dict[str, tuple[Node, ...]], calls: dict[str, tuple[Node, ...]]) -> dict[str, _FunctionLayout]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L290) · C901 13
    - [`_estimate_variant_cost(module: IRModule, layout: _FunctionLayout, users: dict[str, tuple[Node, ...]], calls: tuple[Node, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L390) · C901 7
    - [`_layout_key(layout: _FunctionLayout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L457) · C901 2
    - [`_positive_env_float(name: str, default: float) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L479) · C901 2
    - [`_positive_env_int(name: str, default: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L487) · C901 2
    - [`_sanitize_name(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L495) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.functions.boundary_layout.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L1)

??? note "src/flagmega/passes/functions/boundary_layout/iteration.py"

    [`src/flagmega/passes/functions/boundary_layout/iteration.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/iteration.py#L1)

    Common call-boundary traversal for one layout rewrite iteration.

    **Functions and methods**

    - [`selected_call_results(nodes, node_map, layouts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/iteration.py#L8) · C901 10 · Yield calls and tuple field projections in node order.

??? note "src/flagmega/passes/functions/boundary_layout/rewrite.py"

    [`src/flagmega/passes/functions/boundary_layout/rewrite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L1)

    Rewrite function boundaries and callers to the selected layout.

    **Functions and methods**

    - [`propagate_post_auto_distributed_function_boundary_layouts(module: IRModule, realization_policy) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L76) · C901 4 · Select and propagate distributed ABIs to a fixed point.
    - [`_propagate_one_iteration(module: IRModule, realization_policy, *, enable_caller_output_demand: bool) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L114) · C901 7
    - [`_rewrite_distributed_boundary_nodes(source_helpers, removed_substitutions, removed_owners, module, narrowed_raw_views, parameter_layouts, raw_parameter_restores, layouts, raw_projection_ids, projection_layouts, node_map, occupied, constants, realization_policy, tuple_raw_call_ids, users, function_output_roots, raw_parameter_use_nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L254) · C901 14
    - [`_plan_call_result_views(module, layouts, occupied, function_output_roots, users, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L432) · C901 4
    - [`_plan_parameter_layouts(layouts, raw_projection_ids, projection_layouts, users, module, occupied, realization_policy, node_map, function_output_roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L451) · C901 14
    - [`_plan_source_helpers(layouts, node_map, raw_parameter_restores, constants, realization_policy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L556) · C901 4
    - [`_rewrite_call_boundary(layouts, original, raw_projection_ids, projection_layouts, node_map, removed_substitutions, occupied, constants, realization_policy, nodes, module, tuple_raw_call_ids, removed_owners, source_helpers, users, function_output_roots, projection_needs_source_view, append_projection_source_helpers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L591) · C901 11
    - [`_rewrite_function_signatures(module, layouts, raw_parameter_restores, removed_substitutions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L790) · C901 8
    - [`_narrow_snapshot_owner_demand(restore: Node, source_type: DistributedType, raw_users: frozenset[str], node_map: Mapping[str, Node], users: Mapping[str, tuple[Node, ...]], owned: set[str], function_outputs: set[str]) -> tuple[Node, Node, Node] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L827) · C901 8 · Retain a private snapshot, restricted to a unique byte-view demand.
    - [`_make_compatibility_view(original: Node, raw_id: str, output: _OutputLayout, realization_policy) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L890) · C901 2
    - [`_make_adapter_node(node_id: str, input_id: str, source_type: IRType, target_type: IRType, source_kind: DistributedReshardSourceKind, usage_kind: DistributedReshardUsageKind, realization_policy, *, metadata: Mapping[str, object]) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L920) · C901 2
    - [`_result_type_after_layout(module: IRModule, layout: _FunctionLayout) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L955) · C901 1
    - [`_resolve(value: str | None, substitutions: dict[str, str]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L964) · C901 3
    - [`_fresh_id(stem: str, occupied: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L973) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.entry_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/entry_abi.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)
    - [`flagmega.passes.functions.boundary_layout.analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L1)
    - [`flagmega.passes.functions.boundary_layout.iteration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/iteration.py#L1)
    - [`flagmega.passes.functions.boundary_layout.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L1)

??? note "src/flagmega/passes/functions/boundary_layout/verify.py"

    [`src/flagmega/passes/functions/boundary_layout/verify.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L1)

    Validate boundary layout candidates and classify legal reshards.

    **Classes**

    - [`_InputLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L38)
        - Fields `index: int`, `parameter_id: str`, `source_type: IRType`, `target_type: DistributedType`, `adapter_ids: frozenset[str]`
    - [`_OutputLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L47)
        - Fields `index: int`, `source_id: str`, `logical_type: IRType`, `abi_type: IRType`, `internal_adapter_id: str | None = None`, `source_transform: bool = False`, `restore_at_caller: bool = True`, `abi_id: str | None = None`
    - [`_FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L59)
        - Fields `function: Function`, `inputs: dict[int, _InputLayout]`, `outputs: dict[int, _OutputLayout]`, `candidate_id: str = 'internal'`, `is_identity: bool = False`

    **Functions and methods**

    - [`_filter_inapplicable_layout(module: IRModule, layout: _FunctionLayout, calls: tuple[Node, ...], users: dict[str, tuple[Node, ...]], realization_policy, constants: frozenset[str]) -> _FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L67) · C901 14
    - [`_needs_logical_projection(projection: Node, output: _OutputLayout, users: dict[str, tuple[Node, ...]], substitutions: dict[str, str], layouts: dict[str, _FunctionLayout], function_output_roots: set[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L166) · C901 8
    - [`_all_value_consumers_match(value_id: str, target_type: IRType, users: dict[str, tuple[Node, ...]], function_output_roots: set[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L199) · C901 2
    - [`_is_materializing_collective(source_type: IRType, target_type: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L216) · C901 1
    - [`_has_partial(value: DistributedType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L224) · C901 1
    - [`_can_produce_boxing_target(value: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L229) · C901 4
    - [`_classify(node: Node, target_type: IRType, constants: frozenset[str], realization_policy, usage_kind: DistributedReshardUsageKind) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L239) · C901 1
    - [`_classify_types(source_type: IRType, target_type: IRType, source_kind: DistributedReshardSourceKind, usage_kind: DistributedReshardUsageKind, realization_policy) -> DistributedReshardRealization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L255) · C901 2
    - [`_source_kind(node: Node, constants: frozenset[str]) -> DistributedReshardSourceKind`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L274) · C901 3
    - [`_realization_op(realization: DistributedReshardRealization) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L285) · C901 3
    - [`_calls_by_callee(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L294) · C901 3
    - [`_user_map(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L307) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.passes.distributed.materialize.realization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/materialize/realization.py#L1)

??? note "src/flagmega/passes/functions/canonicalize_reduction_rounding.py"

    [`src/flagmega/passes/functions/canonicalize_reduction_rounding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L1)

    Keep BF16 reduction boundaries in the reduction and materialization owners.

    **Functions and methods**

    - [`_scalar_kind(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L18) · C901 1
    - [`_bf16(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L22) · C901 1
    - [`_materialized(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L28) · C901 1
    - [`_scalarized_bf16(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L32) · C901 1
    - [`_widening_path(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L38) · C901 8 · Find an exact BF16-&gt;FP32 widening with final-axis component order.
    - [`fuse_materialized_reduction_rounding(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L64) · C901 17 · Absorb private widening/reduce/(Boxing)/narrowing chains pre-TIR.
    - [`_validate_materialized_reduction_path(chain, exports, users, source, reduction, tail, boxing, partial)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L171) · C901 8
    - [`_resolve_reduction_rounding_boxing(boxing, reduced, narrow)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L198) · C901 5
    - [`_propagate_rounded_reduction_result(type_changed, narrow, exports, users, result, nodes, changed, replacements, new_nodes, chain, evidence, reduction, partial)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L216) · C901 6

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/bitcast.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.tensor_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/tensor_geometry.py#L1)
    - [`flagmega.passes.functions.eliminate_unused_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/functions/canonicalize_rotary_output_cast.py"

    [`src/flagmega/passes/functions/canonicalize_rotary_output_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_rotary_output_cast.py#L1)

    Absorb closed rotary tuple rounding demands at the original state read.

    **Functions and methods**

    - [`absorb_rotary_output_casts(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_rotary_output_cast.py#L11) · C901 18

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/functions/eliminate_unused_functions.py"

    [`src/flagmega/passes/functions/eliminate_unused_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L1)

    Remove graph functions and expressions unreachable from the module entry.

    **Functions and methods**

    - [`remove_unused_functions(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/eliminate_unused_functions.py#L13) · C901 2 · Keep exactly the graph program reachable from ``module.entry``.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)

??? note "src/flagmega/passes/functions/form_function_add_norm_stats.py"

    [`src/flagmega/passes/functions/form_function_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L1)

    Form AddNormStats before layout search for equal-shaped residual additions.

    **Classes**

    - [`_Plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L29)
        - Fields `add: Node`, `producer: Node`, `addend: Node`, `operand_packs: tuple[Node, ...]`, `stats: tuple[Node, ...]`, `axis: int`, `use_mean: bool`, `combine_id: str`
    - [`FormAddNormStatsPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L218)
        - Fields `name: str = 'FormAddNormStats'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L222) · C901 1

    **Functions and methods**

    - [`form_add_norm_stats(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L40) · C901 18 · Replace ``NormStats(Add(value, addend))`` with a tuple combine.
    - [`_fresh_id(stem: str, occupied: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L202) · C901 3
    - [`_projection_source(node: Node, nodes) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L211) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.projection_promotion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_promotion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.tir.analysis.projection_residual_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_residual_norm.py#L1)

??? note "src/flagmega/passes/functions/form_vectorized_add_norm_stats.py"

    [`src/flagmega/passes/functions/form_vectorized_add_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_vectorized_add_norm_stats.py#L1)

    Explicit late formation of packed residual/local-statistics pairs.

    **Functions and methods**

    - [`form_vectorized_add_norm_stats(module, *, pairs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_vectorized_add_norm_stats.py#L15) · C901 9 · Keep both original result identities and all users, including exports.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/passes/functions/hoist_call_invariants.py"

    [`src/flagmega/passes/functions/hoist_call_invariants.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L1)

    Share pure parameter-dependent expressions between static function calls.

    **Functions and methods**

    - [`_immutable(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L19) · C901 1
    - [`hoist_call_invariant_expressions(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L26) · C901 3
    - [`_hoist_function(module: IRModule, name: str) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/hoist_call_invariants.py#L33) · C901 17

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.functions.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1)

??? note "src/flagmega/passes/functions/lift_constant_expressions.py"

    [`src/flagmega/passes/functions/lift_constant_expressions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)

    Outline constant-parameter expressions into their actual caller contexts.

    **Functions and methods**

    - [`_storage_value(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L22) · C901 3
    - [`_evaluable(node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L31) · C901 1
    - [`_constant_values(module: IRModule) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L39) · C901 11 · Monotone interprocedural proof, including constants passed through wrappers.
    - [`lift_constant_parameter_expressions(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L62) · C901 4
    - [`_lift_function(module: IRModule, name: str) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L74) · C901 15
    - [`_claim_id(identity: str, known_ids: set[str], stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L150) · C901 2
    - [`_order_constant_dependencies(nodes, constants, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L156) · C901 7 · A callee may follow its caller; pull only proven constant dependencies.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.functions.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1)

??? note "src/flagmega/passes/functions/lift_parameter_transforms.py"

    [`src/flagmega/passes/functions/lift_parameter_transforms.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L1)

    Lift offline parameter transforms from reusable callees to call sites.

    **Classes**

    - [`_Transform`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L23)
        - Fields `root: Node`, `sources: tuple[str, ...]`, `nodes: tuple[Node, ...]`, `parameter: Node`

    **Functions and methods**

    - [`lift_parameter_constant_transforms(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L30) · C901 11
    - [`_find_closed_parameter_transforms(module, parameter_set, node_map, function, transforms)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L124) · C901 7
    - [`_rebuild_lifted_function_parameters(module, transforms_by_function, functions, retained_by_function, removed, replacement_inputs, inserted_parameters, node_indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L158) · C901 7
    - [`_rewrite_lifted_call_sites(module, result_nodes, inserted_parameters, removed, calls_by_id, node_map, retained_by_function, replacement_inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L202) · C901 7
    - [`_transform_closure(root: Node, sources: set[str], node_map: Mapping[str, Node], stage: str) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L245) · C901 7
    - [`_clone_transform(call: Node, transform: _Transform, actual_by_parameter: Mapping[str, str], node_map: Mapping[str, Node], output: list[Node], clone_indices: dict[str, int]) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L281) · C901 6
    - [`_combined_rdata_group(actual_sources: tuple[str, ...], node_map: Mapping[str, Node]) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L321) · C901 5 · Preserve layer-major grouping for a lifted multi-source transform.
    - [`_parameter_name(function_name: str, root: Node) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_parameter_transforms.py#L370) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/functions/outline_stages.py"

    [`src/flagmega/passes/functions/outline_stages.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L1)

    Outline closed straight-line stages without duplicating reusable bodies.

    **Classes**

    - [`FunctionStage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L24)
        - Fields `name: str`, `nodes: tuple[str, ...]`

    **Functions and methods**

    - [`_mutable_reference(kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L41) · C901 4
    - [`outline_function_stages(module: IRModule, name: str, stages: Sequence[FunctionStage], *, effect_stage: int=0, effect_stages: tuple[int, ...] | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L53) · C901 17 · Replace every direct call with calls to one shared set of stage functions.
    - [`_validate_stage_outline_request(module, fail, name, stages, effect_stage, effect_stages)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L224) · C901 8
    - [`_assign_stage_owners(stages, body_order, fail, nodes, owner, effect_owners, stateful)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L255) · C901 7
    - [`_stage_call_interfaces(stages, name, used_functions, fail, nodes, shared, body_order, function, body, owner, reserve, new_parameters, redirects, stage_inputs, stage_outputs, fragments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L269) · C901 5
    - [`_emit_staged_function_calls(node, owner, redirects, result, call_ids, function, shared, views, reserve, fragments, stage_outputs, fail, nodes, stage_inputs, effect_owners, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/outline_stages.py#L315) · C901 9

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.passes.functions.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/graph.py#L1)

??? note "src/flagmega/passes/functions/pack_entry_parameter_views.py"

    [`src/flagmega/passes/functions/pack_entry_parameter_views.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L1)

    Entry parameters consumed through a byte-preserving pack.

    **Classes**

    - [`_Typed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L46) · The minimal input shape ``infer_type`` reads: a node's type.
        - [`__init__(self, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L49) · C901 1

    **Functions and methods**

    - [`_innermost_pack_view(node, source_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L24) · C901 6
    - [`view_entry_parameter_packs(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L53) · C901 4 · Replace byte-preserving packs of entry parameters with bitcast views.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/passes/functions/propagate_distributed_boundary_layout.py"

    [`src/flagmega/passes/functions/propagate_distributed_boundary_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_distributed_boundary_layout.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.passes.functions.boundary_layout.analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/analysis.py#L1)
    - [`flagmega.passes.functions.boundary_layout.rewrite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/rewrite.py#L1)
    - [`flagmega.passes.functions.boundary_layout.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/verify.py#L1)

??? note "src/flagmega/passes/functions/propagate_function_boundary_layout.py"

    [`src/flagmega/passes/functions/propagate_function_boundary_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1)

    Plan and propagate tensor layouts across reusable function boundaries.

    **Classes**

    - [`_InputLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L39)
        - Fields `index: int`, `parameter_id: str`, `packed_type: object`, `pack_attrs: dict[str, object]`, `pack_ids: frozenset[str]`, `logical_type: object`, `restore_attrs: dict[str, object]`, `transform_op: str = 'tensors.pack'`, `restore_op: str = 'tensors.unpack'`, `view_pack_ids: frozenset[str] = frozenset()`
    - [`_OutputLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L53)
        - Fields `index: int`, `unpack_id: str | None`, `packed_id: str`, `logical_type: object`, `packed_type: object`, `unpack_attrs: dict[str, object]`, `pack_attrs: dict[str, object]`, `source_id: str`, `source_pack: bool = False`, `restore_at_caller: bool = True`, `source_op: str = 'tensors.pack'`, `restore_op: str = 'tensors.unpack'`
    - [`_FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L69)
        - Fields `function: Function`, `inputs: dict[int, _InputLayout]`, `outputs: dict[int, _OutputLayout]`, `candidate_id: str = 'internal'`, `is_identity: bool = False`

    **Functions and methods**

    - [`propagate_function_boundary_layouts(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L77) · C901 4 · Select and move Pack/Unpack contracts to internal function calls.
    - [`_propagate_one_iteration(module: IRModule, *, enable_caller_output_demand: bool) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L104) · C901 11 · Materialize one CP-SAT-selected layout layer.
    - [`_rewrite_packed_boundary_nodes(source_packs, removed_substitutions, removed_owners, module, packed_input_views, parameter_types, raw_parameter_restores, layouts, raw_projection_ids, projection_layouts, node_map, occupied, users, function_output_roots, raw_parameter_use_nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L248) · C901 14
    - [`_plan_packed_projections(module, layouts, occupied, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L384) · C901 3
    - [`_plan_packed_boundary_views(layouts, module, node_map, users, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L397) · C901 8
    - [`_plan_source_packs(layouts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L479) · C901 4
    - [`_rewrite_packed_call(layouts, node, raw_projection_ids, projection_layouts, removed_substitutions, node_map, occupied, nodes, module, users, function_output_roots, projection_needs_source_view, removed_owners, append_projection_source_packs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L502) · C901 9
    - [`_collect_candidate_layouts(module: IRModule, *, users: dict[str, tuple[Node, ...]] | None=None, calls: dict[str, tuple[Node, ...]] | None=None, enable_caller_output_demand: bool=True) -> dict[str, tuple[_FunctionLayout, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L622) · C901 11
    - [`_discover_internal_layout(module: IRModule, function: Function, users: dict[str, tuple[Node, ...]]) -> _FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L679) · C901 10
    - [`_discover_caller_output_demand(module: IRModule, function: Function, call: Node, users: dict[str, tuple[Node, ...]]) -> dict[int, _OutputLayout]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L771) · C901 7
    - [`_compatible_final_axis_pack(parameter, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L833) · C901 8 · Prove one dense scalar order for differently factored packet consumers.
    - [`_select_layouts(module: IRModule, candidates: dict[str, tuple[_FunctionLayout, ...]], users: dict[str, tuple[Node, ...]], calls: dict[str, tuple[Node, ...]]) -> dict[str, _FunctionLayout]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L858) · C901 13
    - [`_estimate_variant_cost(module: IRModule, layout: _FunctionLayout, users: dict[str, tuple[Node, ...]], calls: tuple[Node, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L954) · C901 6
    - [`_filter_inapplicable_inputs(module: IRModule, layout: _FunctionLayout, calls: tuple[Node, ...]) -> _FunctionLayout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1028) · C901 7 · Reject an input contract when one caller cannot apply its transform.
    - [`_rewritten_functions(module: IRModule, layouts: dict[str, _FunctionLayout]) -> tuple[Function, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1059) · C901 1
    - [`_result_type_after_layout(module: IRModule, layout: _FunctionLayout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1077) · C901 1
    - [`_needs_logical_projection(projection: Node, users: dict[str, tuple[Node, ...]], substitutions: dict[str, str], layouts: dict[str, _FunctionLayout], function_output_roots: set[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1086) · C901 7
    - [`_calls_by_callee(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1111) · C901 3
    - [`_user_map(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1124) · C901 3
    - [`_resolve(value: str | None, substitutions: dict[str, str]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1132) · C901 3
    - [`_unpack_attrs_from_pack(attrs: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1141) · C901 2
    - [`_pack_attrs_from_unpack(unpack: Node, packed: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1147) · C901 3
    - [`_inverse_transform(transform: Node, source: Node) -> tuple[str, dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1164) · C901 6
    - [`_layout_key(layout: _FunctionLayout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1188) · C901 2
    - [`_attrs_key(attrs: Mapping[str, object])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1217) · C901 1
    - [`_freeze_attr(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1224) · C901 3
    - [`_sanitize_name(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1234) · C901 1
    - [`_positive_env_float(name: str, default: float) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1238) · C901 4
    - [`_positive_env_int(name: str, default: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1251) · C901 4
    - [`_fresh_id(stem: str, occupied: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1264) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.functions.boundary_layout.iteration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/boundary_layout/iteration.py#L1)
    - [`flagmega.passes.vectorize.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L1)

??? note "src/flagmega/passes/functions/propagate_post_boundary_pack.py"

    [`src/flagmega/passes/functions/propagate_post_boundary_pack.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L1)

    Post-function-boundary equality propagation for vector layouts.

    **Functions and methods**

    - [`post_function_boundary_pack_propagation(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L19) · C901 4 · Saturate target pack propagation rules after function ABI rewriting.
    - [`_propagation_round(module, rules, boundary_rules, dumper)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L48) · C901 2
    - [`_representation_cost(node: Node, _module: IRModule) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L125) · C901 4
    - [`_representation_weights(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_post_boundary_pack.py#L154) · C901 4

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.passes.core.manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.functions.canonicalize_rotary_output_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_rotary_output_cast.py#L1)
    - [`flagmega.passes.functions.propagate_function_boundary_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/propagate_function_boundary_layout.py#L1)
    - [`flagmega.rules.neutral`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_norm_stats_input_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py#L1)
    - [`flagmega.rules.vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L1)

??? note "src/flagmega/passes/functions/sink_norm_stats_boxing.py"

    [`src/flagmega/passes/functions/sink_norm_stats_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L1)

    Sink materializing NormStats boxings into reusable functions.

    **Classes**

    - [`_Consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L33)
        - Fields `binding_id: str | None`, `source_parameter_index: int | None`, `local_input_id: str`, `axis: int`, `use_mean: bool`
    - [`_ParameterPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L42)
        - Fields `partial_type: DistributedType`, `materialized_type: DistributedType`
    - [`_ArgumentPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L48)
        - Fields `kind: str`, `value_id: str`, `partial_type: DistributedType`, `consumer: _Consumer`
    - [`_CallPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L56)
        - Fields `callee: str`, `arguments: Mapping[int, _ArgumentPlan]`
    - [`_Variant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L62)
        - Fields `source: Function`, `name: str`, `parameters: Mapping[int, _ParameterPlan]`, `calls: tuple[str, ...]`, `primary: bool`

    **Functions and methods**

    - [`sink_norm_stats_boxing_across_function_boundaries(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L70) · C901 11 · Move selected additive-statistics collectives across internal calls.
    - [`_plan_norm_stats_call_variants(module, calls_by_callee, users, variants, call_plans)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L197) · C901 13
    - [`_rewrite_norm_stats_calls(module, owners, primary_by_function, inserted_boxings, call_plans, occupied, original_nodes, removable_arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L266) · C901 7
    - [`_parameter_candidates(module, function, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L319) · C901 11
    - [`_partial_call_argument(module, call, parameter_index, materialized_type, consumer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L380) · C901 5
    - [`_rewrite_call(original, rewritten, plan, module, occupied, *, input_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L419) · C901 3
    - [`_clone_variant(module, variant, owners, call_plans, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L467) · C901 5
    - [`_clone_sharded_view_chain(module, value_id, source_parameter_id, replacement_id, prefix, occupied, output, *, input_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L560) · C901 3
    - [`_instantiated_local_type(module, value_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L603) · C901 2
    - [`_is_sharded_view_of(module, value_id, source_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L610) · C901 3
    - [`_is_supported_partial_type(partial, materialized)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L620) · C901 1
    - [`_node_owners(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L635) · C901 3
    - [`_single_owner(owners, node_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L643) · C901 1
    - [`_user_map(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L648) · C901 3
    - [`_users_from_nodes(nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L656) · C901 3
    - [`_call_sites(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L664) · C901 3
    - [`_parameter_index(function, node_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L677) · C901 2
    - [`_fresh_id(base, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L684) · C901 3
    - [`_fresh_point_id(base, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/sink_norm_stats_boxing.py#L693) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)

??? note "src/flagmega/passes/functions/thread_norm_stats.py"

    [`src/flagmega/passes/functions/thread_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L1)

    Thread normalization statistics through reusable graph functions.

    **Classes**

    - [`_ThreadingPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L24)
        - Fields `function: Function`, `input_parameter_index: int`, `output_field_index: int`, `axis: int`, `use_mean: bool`, `reduction_group_size: int`, `reduction_order: str`, `reduction_block_size: int | None`, `reduction_block_traversal: str`, `reduction_tree_group_size: int | None`, `reduction_group_seed_index: int`, `stats_type: object`, `input_stats_ids: frozenset[str]`, `stats_parameter_id: str`, `stats_output_id: str`
        - [`stats_output_index(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L42) · C901 1
        - [`stats_attrs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L46) · C901 1

    **Functions and methods**

    - [`thread_norm_stats_across_function_boundaries(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L58) · C901 14 · Expose reusable-function NormStats as explicit input/output dataflow.
    - [`_create_plan(module: IRModule, function: Function, calls: tuple[Node, ...], users: dict[str, tuple[Node, ...]], occupied: set[str]) -> _ThreadingPlan | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L235) · C901 8
    - [`_state_output_index(module: IRModule, function: Function, calls: tuple[Node, ...], users: dict[str, tuple[Node, ...]], *, input_index: int, axis: int, use_mean: bool) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L313) · C901 10
    - [`_call_sites(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L360) · C901 4
    - [`_user_map(module: IRModule) -> dict[str, tuple[Node, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L371) · C901 3
    - [`_threaded_value_source(value_id: str, node_map: dict[str, Node], plans_by_call: dict[str, _ThreadingPlan], *, expected_plan: _ThreadingPlan | None=None) -> tuple[Node, _ThreadingPlan] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L379) · C901 4
    - [`_threaded_stats_source(node: Node, node_map: dict[str, Node], plans_by_call: dict[str, _ThreadingPlan]) -> tuple[Node, _ThreadingPlan] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L397) · C901 3
    - [`_append_tuple_field(value_type, field_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L414) · C901 2
    - [`_fresh_id(base: str, occupied: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L420) · C901 3
    - [`_threading_metadata(node: Node) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_norm_stats.py#L429) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/passes/functions/thread_partial_norm_stats.py"

    [`src/flagmega/passes/functions/thread_partial_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L1)

    Opt-in owner-local statistics across a closed reusable-function ABI.

    **Functions and methods**

    - [`thread_partial_norm_stats_across_function_boundaries(module, *, function_name, stats_parameter_index, stats_output_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L18) · C901 11 · Retype one closed internal statistics channel and fuse its consumers.
    - [`_verify_partial_statistics_calls(calls, users, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L101) · C901 5
    - [`_local_norm_stats_resolver(old_type, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L111) · C901 10
    - [`_rewrite_partial_statistics_channel(local_stats, node_map, output_id, parameter_id, call_ids, stats_output_index, old_type, calls, stats_parameter_index, users, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L143) · C901 16
    - [`_rewrite_partial_statistics_consumers(changed, partial_type, module, function_name, function, output_id, users, old_type, node_map, call_ids, stats_parameter_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/thread_partial_norm_stats.py#L208) · C901 9

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_stats.py#L1)

??? note "src/flagmega/passes/graph/__init__.py"

    [`src/flagmega/passes/graph/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/__init__.py#L1)

??? note "src/flagmega/passes/graph/attention/__init__.py"

    [`src/flagmega/passes/graph/attention/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/__init__.py#L1)

??? note "src/flagmega/passes/graph/attention/form_dsa_attention.py"

    [`src/flagmega/passes/graph/attention/form_dsa_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L1)

    Fuse decoder query normalization and attention gating through private edges.

    **Functions and methods**

    - [`_rms_chain(source, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L20) · C901 5
    - [`_head_window(value, nodes, uses, *, private_uses=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L38) · C901 8 · Trace an isolated last-feature slice or a slice/reshape of an interleaved projection.
    - [`_query_fusion(query, nodes, uses, *, extended, batched)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L67) · C901 6
    - [`_decode_attention(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L106) · C901 2
    - [`_cache_slots(update, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L115) · C901 4
    - [`form_dsa_attention_blocks(module: IRModule, *, extended=False, batched_query=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L132) · C901 12
    - [`_find_dsa_scaled_score_users(module, nodes, extended, batched_query, uses, rewritten, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L193) · C901 5
    - [`_extend_dsa_attention_matches(extended, module, nodes, removed, rewritten, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_dsa_attention.py#L215) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.rms_norm_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rms_norm_rope.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py"

    [`src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py#L1)

    Compatibility entry point; formation is a local dataflow rule.

    **Functions and methods**

    - [`form_qkv_rope_with_cache(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/attention/form_qkv_rope_with_cache.py#L9) · C901 1

    **Internal imports**

    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.rules.neutral.fusion.form_qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L1)

??? note "src/flagmega/passes/graph/matmul/__init__.py"

    [`src/flagmega/passes/graph/matmul/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/__init__.py#L1)

??? note "src/flagmega/passes/graph/matmul/combine_packed_qkv.py"

    [`src/flagmega/passes/graph/matmul/combine_packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L1)

    nncase-aligned post-distribution packed Q/K/V combine passes.

    **Functions and methods**

    - [`fold_materialized_packed_qkv_parallel_linear_combine(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L14) · C901 1 · Remove exact materialized identity combines after layout extraction.
    - [`lower_packed_qkv_parallel_linear_combine(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L48) · C901 1 · Lower an unfused partial combine to generic distributed Boxing.

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)

??? note "src/flagmega/passes/graph/matmul/form_dense_linear.py"

    [`src/flagmega/passes/graph/matmul/form_dense_linear.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L1)

    Form single-token dense projections with separately rounded products.

    **Functions and methods**

    - [`_routes(node_id, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L14) · C901 5
    - [`_shape(node, rank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L26) · C901 2
    - [`form_dense_linear(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_dense_linear.py#L34) · C901 17

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/matmul/form_interleaved_projection.py"

    [`src/flagmega/passes/graph/matmul/form_interleaved_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_interleaved_projection.py#L1)

    Form a single projection's complementary, head-interleaved result fields.

    **Functions and methods**

    - [`form_interleaved_projection(module, *, allow_q8_fp32=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/form_interleaved_projection.py#L13) · C901 18 · Replace only proven complete complementary field views, once per producer.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/matmul/pack_sibling_projections.py"

    [`src/flagmega/passes/graph/matmul/pack_sibling_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L1)

    Pack readonly sibling decode projections before vectorization.

    **Functions and methods**

    - [`_shape(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L22) · C901 2
    - [`_projection_key(node, nodes, constants, escapes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L30) · C901 6
    - [`_escaped_views(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L55) · C901 3
    - [`pack_sibling_projections(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L64) · C901 15 · Combine the dense and native-quantized groups of a mixed projection fan-out.
    - [`_get_projection_function_owners(module, seen, nodes, constants, escapes, groups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/pack_sibling_projections.py#L132) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/moe/__init__.py"

    [`src/flagmega/passes/graph/moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/__init__.py#L1)

??? note "src/flagmega/passes/graph/moe/form_dense_routing.py"

    [`src/flagmega/passes/graph/moe/form_dense_routing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L1)

    Form staged routing from stable softmax/top-k and optional renormalization.

    **Functions and methods**

    - [`_call(op, node_id, inputs=(), *, metadata=None, **attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L16) · C901 1
    - [`_fp32_shape(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L22) · C901 2
    - [`_source_metadata(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L30) · C901 1
    - [`_recover_rows_projection(logits, softmax, nodes, private_to)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L35) · C901 8 · A multi-token step's router: T rows of the decode projection, one matmul.
    - [`_recover_projection(logits, softmax, nodes, private_to)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L66) · C901 9
    - [`_renormalized(scores, users, nodes, protected, private_to)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L97) · C901 4
    - [`_prefill_router_projection(logits, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L114) · C901 4
    - [`form_dense_routing(module: IRModule, *, prefill_router=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L130) · C901 14

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/passes/graph/moe/form_routed_bank_down.py"

    [`src/flagmega/passes/graph/moe/form_routed_bank_down.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L1)

    Fuse a complete ordered expert down-projection reduction.

    **Functions and methods**

    - [`_unwrap(node, op, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L25) · C901 1
    - [`_slice_source(node, axis, index, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L29) · C901 3
    - [`_projection(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L38) · C901 4
    - [`_term(node, route, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L61) · C901 4
    - [`_match(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L79) · C901 8
    - [`_call(definition, id, inputs, attrs, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L114) · C901 1
    - [`fuse_routed_bank_down(module: IRModule, *, admit=None, cooperative: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_down.py#L120) · C901 7 · Reuse a common routed activation or concatenate the independent routes.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_down.py#L1)
    - [`flagmega.ir.ops.tensors.concat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/concat.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py"

    [`src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L1)

    Replace complete sets of unrolled native gate and up projections.

    **Functions and methods**

    - [`_unary(node, op, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L19) · C901 1
    - [`_projection(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L23) · C901 4
    - [`_route(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L51) · C901 7
    - [`_call(definition, id, operands, attrs, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L78) · C901 1
    - [`fuse_routed_bank_gate_up(module: IRModule, *, admit=None, cooperative: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_routed_bank_gate_up.py#L84) · C901 17 · Fuse only complete route groups with the same activation, IDs and banks.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_gate_up.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/passes/graph/moe/form_router_staged_topk.py"

    [`src/flagmega/passes/graph/moe/form_router_staged_topk.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_router_staged_topk.py#L1)

    Fuse a private FP32 decode router projection with its staged selection.

    **Functions and methods**

    - [`form_router_staged_topk(module, supported_shapes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_router_staged_topk.py#L19) · C901 10 · Replace private standard-softmax consumers after distribution is fixed.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.nn.moe.fp32_router_logits`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/fp32_router_logits.py#L1)
    - [`flagmega.ir.ops.nn.moe.router_staged_topk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/router_staged_topk.py#L1)
    - [`flagmega.ir.ops.nn.moe.staged_routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/staged_routing.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/moe/plan_expert_gather.py"

    [`src/flagmega/passes/graph/moe/plan_expert_gather.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/plan_expert_gather.py#L1)

    Place route selection before the shared expert so gather can overlap it.

    **Functions and methods**

    - [`schedule_expert_gather(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/plan_expert_gather.py#L11) · C901 10

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/graph/norm/__init__.py"

    [`src/flagmega/passes/graph/norm/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/__init__.py#L1)

??? note "src/flagmega/passes/graph/norm/form_norm_stats.py"

    [`src/flagmega/passes/graph/norm/form_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L1)

    Post-distribution normalization graph transformations.

    **Functions and methods**

    - [`finalize_norm_stats_bindings(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L19) · C901 2 · Finalize bindings and reusable variants after layouts reach a fixed point.
    - [`fuse_norm_stats_apply(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L45) · C901 1 · Select the existing RMSNorm kernel ABI for a replicated explicit pair.
    - [`lower_add_norm_stats(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L52) · C901 1 · Fuse a private logical MatMul into its explicit value/stats combine.
    - [`fold_widening_norm_stats_casts(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L61) · C901 8 · Feed default ``NormStats`` the 16-bit value before its exact f32 widening.

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.functions.analysis.equivalent_variants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/analysis/equivalent_variants.py#L1)
    - [`flagmega.rules.neutral`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1)

??? note "src/flagmega/passes/graph/quantized/__init__.py"

    [`src/flagmega/passes/graph/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/__init__.py#L1)

??? note "src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py"

    [`src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L1)

    Insert dynamic Q8_1 preparation at the original activation boundary.

    **Classes**

    - [`InsertIQ4Q8Preparation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L16)
        - [`__init__(self, *, share_same_source=False, projection_shapes=None, qualified_variant=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L17) · C901 1
        - [`__call__(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L22) · C901 18
        - [`_verify_q8_projection_geometry(self, t, result, node, inter, glu, n, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L129) · C901 6

    **Functions and methods**

    - [`_prepare_interleaved_q8_call(result, md, node, new)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L156) · C901 4
    - [`insert_iq4_q8_preparation(module, *, qualified_variant=None, projection_shapes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/quantized/insert_iq4_xs_q8_1_preparation.py#L174) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.formats.block_formats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_formats.py#L1)
    - [`flagmega.ir.formats.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/iq4_xs_q8_1.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/recurrent/__init__.py"

    [`src/flagmega/passes/graph/recurrent/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/__init__.py#L1)

??? note "src/flagmega/passes/graph/recurrent/form_gated_delta_net.py"

    [`src/flagmega/passes/graph/recurrent/form_gated_delta_net.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L1)

    Target-independent decomposition of Gated DeltaNet semantic operations.

    **Functions and methods**

    - [`decompose_gated_delta_net(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L19) · C901 13 · Expose the independently optimizable stages of every fused GDN call.
    - [`_verify_projected_gdn_uses(module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L214) · C901 8
    - [`_gdn_projection_ids(module: IRModule) -> dict[str, dict[int, tuple[str, ...]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L242) · C901 5
    - [`_verify_gdn_source(source: Node, inputs: Sequence[Node], stage: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_gated_delta_net.py#L264) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.core.verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/verify.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/passes/graph/recurrent/form_parallel_ple.py"

    [`src/flagmega/passes/graph/recurrent/form_parallel_ple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L1)

    Form grouped PLE operations and fold short-convolution residuals.

    **Functions and methods**

    - [`_shape(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L15) · C901 4
    - [`_uncast(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L27) · C901 2
    - [`_constant(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L33) · C901 2
    - [`_grouped_norm(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L39) · C901 6
    - [`_grouped_gate(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L67) · C901 9
    - [`_broadcast_source(node, nodes, shape, view_shape, source_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L100) · C901 4
    - [`_gated_norm(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L110) · C901 12
    - [`_fold_residual_epilogues(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L144) · C901 13
    - [`_fuse_gated_convolution(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L196) · C901 10
    - [`_matchable_ple_nodes(module, prefill)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L235) · C901 1
    - [`form_parallel_ple(module, *, prefill=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L239) · C901 18 · Replace exact PLE subgraphs while retaining the input compiler stage.
    - [`mark_parallel_ple_domains(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L320) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/residual/__init__.py"

    [`src/flagmega/passes/graph/residual/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/__init__.py#L1)

??? note "src/flagmega/passes/graph/residual/form_hc_pre.py"

    [`src/flagmega/passes/graph/residual/form_hc_pre.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L1)

    Form grouped stream pre-mixing from its FP32 dataflow.

    **Functions and methods**

    - [`_shape(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L36) · C901 4
    - [`_f32(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L48) · C901 1
    - [`_constant(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L52) · C901 3
    - [`_with_constant(node, nodes, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L60) · C901 4
    - [`_without_f32_cast(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L70) · C901 3
    - [`_slice_range(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L78) · C901 4
    - [`_normalization(flat, grouped, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L90) · C901 16
    - [`_projection_operand(projection, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L144) · C901 2 · The value a projection multiplies; an FP16-operand projection casts it itself and keeps that cast.
    - [`_match_collapse(anchor, nodes, *, allow_dense_matmul: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L153) · C901 16
    - [`_injection_outputs(down, up_rank, rank, inject_scale, nodes, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L206) · C901 10 · Check every consumer of each trailing slice before replacing its output.
    - [`form_hc_pre(module, *, cofusion=False, amd_prefill_fusions=False, verify_m8=False, narrow_query_norm=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L228) · C901 17
    - [`_match_hc_pre_anchors(module, replacements, nodes, fresh, item, updated_from, positions, insert_after, uses, returns, verify_m8, *, allow_dense_matmul: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L303) · C901 18
    - [`_q4_projection(node, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L455) · C901 1
    - [`_hc_weight_helpers(weight, suffix, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L461) · C901 2
    - [`_pack_down_weight(weight, layout, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L473) · C901 3
    - [`_pack_collapse_weight(weight, layout, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L489) · C901 1 · Group corresponding columns across streams in each physical Q4_0 tile.
    - [`_cofuse_q4_prologue(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L502) · C901 5
    - [`_plan_q4_prologue_cofusion(module, nodes, uses, returns, replacements, positions, down_layout, occupied, up_layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L530) · C901 15
    - [`_fuse_routed_tail(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L600) · C901 14 · Join the route sum, the gated shared expert and the injection that follow a prefill chunk's routed rows.
    - [`_fuse_collapse_rows(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hc_pre.py#L678) · C901 11 · Join a collapse with the FP16-operand up projection that only feeds it, and the norm with its injection.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.nn.residual.hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/hc_pre.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.passes.functions.lift_constant_expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/lift_constant_expressions.py#L1)
    - [`flagmega.passes.graph.residual.form_token_rows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L1)
    - [`flagmega.passes.graph.residual.rewrite_prefill_projections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_planar_q4_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/residual/form_hyper_inject.py"

    [`src/flagmega/passes/graph/residual/form_hyper_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L1)

    Fuse gated hyper-connection projections and stream updates.

    **Functions and methods**

    - [`hoist_gated_projection_gates(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L22) · C901 11
    - [`_plain(node, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L71) · C901 1
    - [`match_gated_segments(concat, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L75) · C901 9
    - [`_iq4_projection(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L112) · C901 1
    - [`form_hyper_inject(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L121) · C901 14
    - [`_match_hyper_inject_concats(module, removed, nodes, uses, replacements, aliases, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L174) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/residual/form_token_rows.py"

    [`src/flagmega/passes/graph/residual/form_token_rows.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L1)

    Join the small per-token steps between a prefill chunk's projections, so each row is read once.

    **Functions and methods**

    - [`_shape(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L17) · C901 2
    - [`_fp16_projection(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L24) · C901 1
    - [`_is_private(node, op, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L28) · C901 1
    - [`_match_interleaved_half(node, index, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L32) · C901 3 · The projection whose interleaved heads ``node`` takes half ``index`` of, and the nodes between.
    - [`_match_query_rows(pack, nodes, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L48) · C901 5
    - [`_match_gated_rows(cast, nodes, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L83) · C901 6
    - [`_match_gate_dot_rows(gate, nodes, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L108) · C901 5
    - [`form_token_rows(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_token_rows.py#L139) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.nn.residual.token_rows`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/token_rows.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py"

    [`src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L1)

    Recognize native SwiGLU projections and the shared residual stream update.

    **Functions and methods**

    - [`_plain(node, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L23) · C901 1
    - [`_operands(node, op, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L27) · C901 2
    - [`_without_fp32_cast(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L33) · C901 2
    - [`_commuted(node, op, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L40) · C901 1
    - [`_replacement(op, node, inputs, attrs, mesh)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L45) · C901 3
    - [`_quantized_projection(node, nodes, encoding, readonly)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L57) · C901 2
    - [`_swiglu(node, nodes, encoding, readonly)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L70) · C901 6
    - [`_unary_input(node, op, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L96) · C901 1
    - [`_scalar_logit(node, nodes, tokens, *, keep_precomputed_gate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L101) · C901 7
    - [`_scale_operand(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L132) · C901 4
    - [`_injection_gate(gate, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L142) · C901 5
    - [`_inject_operands(node, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L158) · C901 5
    - [`_epilogue(node, nodes, uses, encoding, readonly, fuse_routes, no_weight, keep_precomputed_gate, *, delta=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L171) · C901 14
    - [`_absorb_grouped_combine(epilogue, nodes, uses, *, verify)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L222) · C901 6
    - [`fuse_shared_expert_and_inject(module, *, encoding='IQ4_XS', readonly=None, keep_precomputed_gate=False, grouped_parts=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L247) · C901 9
    - [`schedule_routed_experts_before_shared(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L288) · C901 13 · Keep the shared expert's output outside grouped routing scratch lifetimes.
    - [`narrow_shared_expert_output(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/fuse_shared_expert_and_inject.py#L337) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.quantized.swiglu_block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/swiglu_block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.nn.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/gated_residual_inject.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.passes.graph.residual.form_hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/passes/graph/residual/rewrite_prefill_projections.py"

    [`src/flagmega/passes/graph/residual/rewrite_prefill_projections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L1)

    Narrow symbolic prefill Q6_K attention projections to BF16 intermediates.

    **Functions and methods**

    - [`_is_symbolic_q6_k_f32(node, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L19) · C901 2
    - [`_match_gdn_qkvz(qkvz, nodes, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L30) · C901 11
    - [`_match_qsa_qkv(qkv_proj, uses, returns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L67) · C901 15
    - [`narrow_prefill_attention_projections(module, *, narrow_query_norm=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L115) · C901 16 · Narrow GDN qkvz and QSA qkv_index intermediates to BF16 in symbolic prefill.
    - [`narrow_prefill_mixed(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L186) · C901 7 · Use one BF16 HC mixed value across prefill projections and reusable calls.
    - [`_mixed_delta_storage_parameters(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L218) · C901 4 · Preserve FP32 inputs that can donate storage to a standalone MLP delta.
    - [`_propagate_mixed_types(module, calls, types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L232) · C901 13
    - [`_retype_mixed_consumers(module, collapses, types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_projections.py#L270) · C901 14

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/residual/rewrite_prefill_streams.py"

    [`src/flagmega/passes/graph/residual/rewrite_prefill_streams.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L1)

    Use BF16 storage at opt-in prefill HC stream boundaries.

    **Functions and methods**

    - [`_stream_argument_views(nodes, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L13) · C901 2
    - [`_stream_arguments(module, stream_parameters)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L20) · C901 3
    - [`_ple_stream_views(nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L28) · C901 6
    - [`_bf16_broadcast_parameters(module, original, ple_views)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L45) · C901 5
    - [`narrow_prefill_streams(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L61) · C901 14
    - [`bound_prefill_taps(module, window)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L147) · C901 14 · Resize captured HC8 rows through local function results and the tap concatenation.
    - [`stripe_prefill_ple_keys(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L196) · C901 10 · Project independent PLE groups in order to bound the FP32 key live set.
    - [`fuse_prefill_expert_norm(module, *, combine_in_norm=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/rewrite_prefill_streams.py#L258) · C901 14 · Bring the preceding routed MLP into the reusable decoder's residual norm.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/tensor/__init__.py"

    [`src/flagmega/passes/graph/tensor/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/__init__.py#L1)

??? note "src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py"

    [`src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L1)

    Fuse static BF16 tensor blocks while preserving their rounding boundaries.

    **Functions and methods**

    - [`_matches(node, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L17) · C901 1
    - [`_shape(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L21) · C901 2
    - [`_commuted(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L29) · C901 1
    - [`_broadcast_row(node, shape, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L34) · C901 3
    - [`_scaled_norm(node, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L42) · C901 8
    - [`_gated_add(node, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L62) · C901 6
    - [`_swiglu(node, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L76) · C901 6
    - [`_normalized_rotary(node, nodes, uses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L99) · C901 3
    - [`_depends_on(inputs, outputs, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L109) · C901 4
    - [`_ordered_live_nodes(ordered, possibly_dead, exports)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L122) · C901 9 · Stable Kahn order, followed by DCE of the matched pure intermediates.
    - [`fuse_static_tensor_blocks(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L155) · C901 15 · Form static row, rotary, and gated blocks from pure high-level calls.
    - [`_static_tensor_pair_builder(selection_owners, nodes, positions, effects, inserted, possibly_dead)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L217) · C901 7
    - [`_fuse_static_unary_pairs(module, nodes, uses, form, form_pair)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/fuse_static_tensor_blocks.py#L244) · C901 6

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/graph/tensor/prepare_image_primitives.py"

    [`src/flagmega/passes/graph/tensor/prepare_image_primitives.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/prepare_image_primitives.py#L1)

    Pack static frame convolution weights and fuse BF16 epilogues.

    **Functions and methods**

    - [`prepare_image_primitives(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/prepare_image_primitives.py#L15) · C901 16
    - [`_can_fuse(module, producer, consumer, uses, protected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/tensor/prepare_image_primitives.py#L87) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.schemas.execution_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/tir/__init__.py"

    [`src/flagmega/passes/tir/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/__init__.py#L1)

    TIR graph analyses and transformations.

    **Internal imports**

    - [`flagmega.passes.tir.analysis.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/norm_consumer.py#L1)
    - [`flagmega.passes.tir.analysis.projection_logits_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_logits_argmax.py#L1)
    - [`flagmega.passes.tir.analysis.projection_residual_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_residual_norm.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_bank_qkv_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_gather_reduce_add_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_gather_reduce_norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_partial_rms_packed_dense_matmul_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_rms_packed_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L1)
    - [`flagmega.passes.tir.lowering.bind_prim_function_buffers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_packed_qkv_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L1)
    - [`flagmega.passes.tir.lowering.lower_transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1)
    - [`flagmega.passes.tir.lowering.lower_tuple_boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tuple_boxing.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_execution_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_kernel_definitions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_kernel_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_functions.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_memory_synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L1)
    - [`flagmega.passes.tir.lowering.plan_function_memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L1)
    - [`flagmega.passes.tir.lowering.specialize_prim_function_layouts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L1)

??? note "src/flagmega/passes/tir/analysis/__init__.py"

    [`src/flagmega/passes/tir/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/__init__.py#L1)

??? note "src/flagmega/passes/tir/analysis/norm_consumer.py"

    [`src/flagmega/passes/tir/analysis/norm_consumer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/norm_consumer.py#L1)

    Legality analysis for RMSNorm apply into consumer-local staging.

    **Internal imports**

    - [`flagmega.ir.fusion.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/norm_consumer.py#L1)

??? note "src/flagmega/passes/tir/analysis/projection_logits_argmax.py"

    [`src/flagmega/passes/tir/analysis/projection_logits_argmax.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_logits_argmax.py#L1)

    Legality analysis for projection/cast/argmax epilogue fusion.

    **Internal imports**

    - [`flagmega.ir.fusion.projection_logits_argmax`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_logits_argmax.py#L1)

??? note "src/flagmega/passes/tir/analysis/projection_residual_norm.py"

    [`src/flagmega/passes/tir/analysis/projection_residual_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/projection_residual_norm.py#L1)

    Legality analysis for projection/residual/RMS-stat epilogue fusion.

    **Internal imports**

    - [`flagmega.ir.fusion.projection_residual_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/projection_residual_norm.py#L1)

??? note "src/flagmega/passes/tir/analysis/shared_workspace.py"

    [`src/flagmega/passes/tir/analysis/shared_workspace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/shared_workspace.py#L1)

    Stable buffer-plan identities for target-private TIR shared workspaces.

    **Internal imports**

    - [`flagmega.ir.bufferization.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/contracts.py#L1)

??? note "src/flagmega/passes/tir/bufferize/__init__.py"

    [`src/flagmega/passes/tir/bufferize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1)

    Physical bufferization analyses and transformations.

    **Internal imports**

    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.first_fit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.sat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alias_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L1)
    - [`flagmega.passes.tir.bufferize.planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/planner.py#L1)
    - [`flagmega.passes.tir.bufferize.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocation.py"

    [`src/flagmega/passes/tir/bufferize/allocation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)

    Allocator-independent finite lifetime problems and verified placements.

    **Classes**

    - [`BufferLifetime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L13)
        - Fields `id: str`, `nbytes: int`, `alignment: int`, `live_start: int`, `live_end: int`, `role: str = 'workspace'`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L21) · C901 6
    - [`AllocationObjective`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L37)
        - Fields `name: str`, `status: str`, `value: int`, `best_bound: float | None = None`
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L43) · C901 1
    - [`AllocationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L48)
        - Fields `offsets: tuple[tuple[str, int], ...]`, `pool_bytes: int`, `status: str`, `reuse_conflicts: tuple[tuple[str, str], ...] = ()`, `objectives: tuple[AllocationObjective, ...] = ()`
        - [`offset_map(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L56) · C901 1
    - [`BufferAllocator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L60) · Bases `Protocol`
        - Fields `name: str`
        - [`allocate(self, lifetimes: tuple[BufferLifetime, ...], memory_space: MemorySpace, *, avoid_reuse: tuple[tuple[str, str], ...]=(), bytes_budget: int=0) -> AllocationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L63) · C901 1

    **Functions and methods**

    - [`validate_problem(lifetimes, space, avoid_reuse=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L69) · C901 5
    - [`align_up(value, alignment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L83) · C901 1
    - [`usable_capacity(space)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L87) · C901 3 · Allocation-policy rounding must not exceed the physical capacity.
    - [`reuse_conflicts(lifetimes, offsets, pairs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L96) · C901 1
    - [`verify_allocation(lifetimes, space, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L104) · C901 10 · Validate every allocator's result before it can become a MemSpan.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocation_session.py"

    [`src/flagmega/passes/tir/bufferize/allocation_session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L1)

    Reuse exact physical allocation problems within one bufferization run.

    **Classes**

    - [`AllocationSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L13)
        - [`__init__(self, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L15) · C901 1
        - [`allocate(self, lifetimes, memory_space, *, avoid_reuse=(), bytes_budget: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L25) · C901 2

    **Internal imports**

    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.first_fit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.sat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/__init__.py"

    [`src/flagmega/passes/tir/bufferize/allocators/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/__init__.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/affine.py"

    [`src/flagmega/passes/tir/bufferize/allocators/affine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L1)

    Sound 2-component symbolic affine workspace allocation.

    **Classes**

    - [`AffineSizeSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L22) · Upper bound ``fixed_bytes + linear_bytes * S`` on ``&#91;lower_bound, upper_bound&#93;``.
        - Fields `symbol: str | None`, `lower_bound: int | None`, `upper_bound: int | None`, `fixed_bytes: int`, `linear_bytes: int`

    **Functions and methods**

    - [`_lcm(lhs: int, rhs: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L32) · C901 1
    - [`_rational_affine_upper_bound(dimension: Dimension, symbol: str) -> tuple[int, int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L36) · C901 18 · Return ``(num_c, num_a, den)`` with ``dimension(T) &lt;= (num_c + num_a * T) / den``.
    - [`descriptor_affine_size(descriptor: BufferDescriptor) -> AffineSizeSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L92) · C901 18 · Compute a sound affine byte-size bound for one workspace buffer descriptor.
    - [`combine_affine_sizes(specs: Sequence[AffineSizeSpec], fallback_nbytes: int) -> AffineSizeSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L154) · C901 4 · Return a single affine upper bound dominating every alias descriptor.
    - [`_align_up(value: int, alignment: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L173) · C901 1
    - [`_filter_preferences(preferences: Sequence[tuple[str, str]], active_ids: set[str]) -> tuple[tuple[str, str], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L177) · C901 1
    - [`allocate_affine_pool(lifetimes: Sequence[BufferLifetime], affine_specs: Mapping[str, AffineSizeSpec], space: MemorySpace, allocator, *, avoid_reuse: Sequence[tuple[str, str]]=(), bytes_budget: int=0) -> tuple[AffinePoolSize, dict[str, AffinePlacement], AllocationResult] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L184) · C901 18 · Pack fixed, pure-linear, and mixed affine lifetimes with 2-component dominance.

    **Internal imports**

    - [`flagmega.ir.bufferization.descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/descriptor.py#L1)
    - [`flagmega.ir.bufferization.memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.bufferization.physical_buffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/physical_buffer.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/arena.py"

    [`src/flagmega/passes/tir/bufferize/allocators/arena.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L1)

    Allocate physical spans, memory arenas, and kernel workspace.

    **Classes**

    - [`ArenaAllocator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L47)
        - [`_plan_prim_function_shared_workspaces(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L48) · C901 10 · Lay out each kernel's workspaces, then separate neighboring stages.
        - [`_shared_pipeline_bases(self, dispatches, allocations)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L136) · C901 9
        - [`_plan_kernel_workspaces(self, function: Function, node, index: int, function_end: int, *, call_end: int | None=None) -> KernelCallBufferBinding | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L172) · C901 6
        - [`_add_descriptor(self, buffer_id, value_type, shape, storage, source_node, *, field=None, alias_of=None, physical_id=None, byte_offset=0, offset=0, weight_key=None, rdata_group=None, group_index=None, group_count=None, live_start=None, live_end=None, function=None, role='value', alignment=None, distributed_storage_kind=None, fused_weight_keys=(), offset_bindings=(), distributed_backing_type=None, alias_kind=None, owner_stride_bytes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L225) · C901 16
        - [`_allocate_rdata_physical(self, physical_id, nbytes, *, alignment=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L445) · C901 1
        - [`_required_alignment(self, node_id, *, leaf: str | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L462) · C901 1 · Declared contract for a value, or for one of its buffer leaves.
        - [`_allocation(self, physical_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L466) · C901 1
        - [`_new_physical(self, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L469) · C901 1
        - [`_record_allocation(self, function, space, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L474) · C901 1

    **Functions and methods**

    - [`_place_shared_pipeline_workspaces(sizes, transitions, capacity, *, uses=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L482) · C901 6 · Place neighboring stages in disjoint aligned byte intervals when they fit.
    - [`_component_shape(value_type, global_shape, storage_kind, *, distributed_backing_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L506) · C901 4
    - [`_component_nbytes(value_type, global_shape, storage_kind, *, distributed_backing_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L528) · C901 1
    - [`_physical_nbytes(value_type, global_shape, storage, role, *, storage_kind=None, distributed_backing_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L544) · C901 4
    - [`_dense_strides(shape: Sequence[int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L573) · C901 2
    - [`_is_scalar_constant(op, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L582) · C901 1 · Whether a value is a rank-zero scalar carried as an immediate.
    - [`_align_up(value, alignment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L594) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.allocation_record`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/allocation_record.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.analysis.shared_workspace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/shared_workspace.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alignment.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.liveness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/first_fit.py"

    [`src/flagmega/passes/tir/bufferize/allocators/first_fit.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1)

    Deterministic address-ordered first fit over inclusive physical lifetimes.

    **Classes**

    - [`FirstFitBufferAllocator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L45)
        - Fields `name = 'first-fit/lifetime'`
        - [`allocate(self, lifetimes: tuple[BufferLifetime, ...], memory_space: MemorySpace, *, avoid_reuse: tuple[tuple[str, str], ...]=(), bytes_budget: int=0) -> AllocationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L48) · C901 2

    **Functions and methods**

    - [`first_fit_placement(lifetimes: tuple[BufferLifetime, ...], space: MemorySpace) -> tuple[dict[str, int], int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L17) · C901 5 · Unbounded seed layout; the public allocator separately enforces capacity.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py"

    [`src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L1)

    Derive barrier-sensitive SAT tie-breaks from actual typed byte hazards.

    **Functions and methods**

    - [`collect_reuse_preferences(module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L17) · C901 1
    - [`record_reuse_preferences(plan, function, conflicts, collected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L25) · C901 5
    - [`_reallocatable_reuse_pair(plan, previous, current)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L45) · C901 3
    - [`dominates_memory_schedule(module, candidate, baseline, *, bytes_budget: int=0, pool_baseline=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L66) · C901 7 · Require no unjustified pool growth and no worse emitted rendezvous.

    **Internal imports**

    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.synchronization_protocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/synchronization_protocol.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization_cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization_cost.py#L1)

??? note "src/flagmega/passes/tir/bufferize/allocators/sat.py"

    [`src/flagmega/passes/tir/bufferize/allocators/sat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L1)

    nncase-shaped high-water SAT allocation, optionally avoiding reuse hazards.

    **Classes**

    - [`SATBufferAllocator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L154)
        - Fields `name = 'ortools-cp-sat/no-overlap-2d'`
        - [`__init__(self, *, maximum_time_seconds: float=30.0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L157) · C901 2
        - [`allocate(self, lifetimes: tuple[BufferLifetime, ...], memory_space: MemorySpace, *, avoid_reuse: tuple[tuple[str, str], ...]=(), bytes_budget: int=0) -> AllocationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L162) · C901 14
        - [`_optimize_ordered_allocations(self, nonempty_pairs, variables, model, overlap_hints, nonempty, memory_space, reuse_budget, proven_peak, pool_end, add_hint, deadline, objectives, offsets, selected_peak)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L308) · C901 14
        - [`_solver(self, deadline)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L401) · C901 1
        - [`_solver_for_duration(self, remaining)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L404) · C901 2
        - [`_require_solution(status, solver, memory_space)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L414) · C901 2

    **Functions and methods**

    - [`_load_cp_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L30) · C901 2
    - [`_aligned_live_peak_lower_bound(lifetimes, granularity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L42) · C901 6
    - [`_clique_bound_witness(lifetimes, space, lower_bound)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L67) · C901 3 · Try an exact placement for simultaneous roots, including tail padding.
    - [`_disjoint_cliques(lifetimes, pairs, granularity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L89) · C901 10 · Bound peak bytes when every requested reuse pair is disjoint.
    - [`_disjoint_clique_lower_bound(lifetimes, pairs, granularity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L139) · C901 1
    - [`_reuse_clique_lower_bound(lifetimes, pairs, granularity, conflict_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/sat.py#L143) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.first_fit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/__init__.py"

    [`src/flagmega/passes/tir/bufferize/analysis/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/__init__.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py"

    [`src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L1)

    MemSpan-based alias analysis for bufferization.

    **Classes**

    - [`BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L15)
        - Fields `logical_id: str`, `mem_span: MemSpan`, `kind: AliasKind`, `source: str | None = None`
        - [`physical_id(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L22) · C901 1
        - [`byte_offset(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L26) · C901 1
        - [`nbytes(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L30) · C901 1
    - [`AliasAnalysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L34) · Track aliases by physical object and half-open byte range.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L42) · C901 1
        - [`define(self, logical_id: str, physical_id: str, nbytes: int) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L45) · C901 1 · Compatibility helper for fixed-size tests and external callers.
        - [`define_span(self, logical_id: str, mem_span: MemSpan) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L51) · C901 1
        - [`add_alias(self, logical_id: str, source: str, *, byte_offset: DimensionLike=0, nbytes: DimensionLike | None=None, kind: AliasKind=AliasKind.INPLACE) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L54) · C901 3
        - [`view(self, logical_id: str) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L85) · C901 2
        - [`replace_span(self, logical_id: str, mem_span: MemSpan) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L91) · C901 1 · Rebind a known logical view after authoritative storage promotion.
        - [`may_alias(self, lhs: str, rhs: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L104) · C901 1
        - [`must_alias(self, lhs: str, rhs: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L107) · C901 1
        - [`groups(self) -> tuple[tuple[str, tuple[str, ...]], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L110) · C901 2
        - [`_insert(self, view: BufferView) -> BufferView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L119) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/alias_solver.py"

    [`src/flagmega/passes/tir/bufferize/analysis/alias_solver.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L1)

    Solve physical view aliases, ownership, and in-place reuse.

    **Classes**

    - [`AliasSolver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L41)
        - [`_ensure_sharded_view_backing(self, source_id: str, view_node_id: str) -> tuple[DistributedBufferStorageKind, DistributedType | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L42) · C901 9 · Select or materialize the coordinate backing for a shard view.
        - [`_promote_alias_group_to_canonical(self, source_id: str, use_node_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L124) · C901 10 · Constrain every producer/view in a MemSpan group before codegen.
        - [`_readonly_view_path(self, result: str, parameter: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L205) · C901 4 · Reuse a callee's verified full-span view proof at the call boundary.
        - [`_reconcile_call_argument_storage_abi(self, formal_id: str, actual_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L218) · C901 2 · Promote a chip-local boundary value when the callee needs global coordinates.
        - [`_promote_workspace_alias_group_to_result(self, function: Function, source: BufferDescriptor, result_buffer_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L250) · C901 6 · Make a view-valued function result caller-owned storage.
        - [`_named_inplace_alias(self, function, node, index, last_use, output_leaf_ids, *, result_index=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L334) · C901 14
        - [`_dead_parameter_result_alias(self, function, node, index, last_use, output_leaf_ids, result_index=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L419) · C901 5 · Donate a dead caller-owned tensor to a reusable function's result.
        - [`_cross_tile_alias_reads(node, semantic_op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L446) · C901 2
        - [`_shares_residual_across_stats_owners(self, node, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L451) · C901 3
        - [`_named_inplace_inputs(self, node, result_index) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L464) · C901 7 · Resolve TIR-owned aliases, with a legacy graph-definition fallback.
        - [`_alias_group_is_dead_after(self, function_name: str, source: BufferDescriptor, index: int, last_use: Mapping[str, int], *, projected_tuple_fields: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L510) · C901 10 · Return whether a destructive write can consume ``source``.
        - [`_token_states(self, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L561) · C901 2
        - [`_ref_alias(self, node, field_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L572) · C901 8
        - [`_plan_ref_slice(self, function, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L605) · C901 6
        - [`_plan_tensor_subspan(self, function, node, index, live_end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L650) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tir.buffer_subspan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tir/buffer_subspan.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.arena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.liveness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/alignment.py"

    [`src/flagmega/passes/tir/bufferize/analysis/alignment.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alignment.py#L1)

    Interprocedural propagation of declared storage alignment contracts.

    **Internal imports**

    - [`flagmega.ir.bufferization.storage_alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/storage_alignment.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py"

    [`src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py#L1)

    Prove which ParameterBank indexing ABI a row can use.

    **Functions and methods**

    - [`bank_row_index(module, function, row, bank_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py#L10) · C901 12 · Return a fixed row, or None for a proved loop-to-function row ABI.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/barrier_coverage.py"

    [`src/flagmega/passes/tir/bufferize/analysis/barrier_coverage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/barrier_coverage.py#L1)

    Compatibility exports for buffer analysis.

    **Internal imports**

    - [`flagmega.ir.bufferization.barrier_coverage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/barrier_coverage.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/call_accesses.py"

    [`src/flagmega/passes/tir/bufferize/analysis/call_accesses.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_accesses.py#L1)

    Compatibility exports for buffer analysis.

    **Internal imports**

    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py"

    [`src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L1)

    Caller-aware legality of optional destructive aliases in reusable functions.

    **Functions and methods**

    - [`non_consumable_parameters(module) -> dict[str, frozenset[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L18) · C901 16 · Return formals whose original contents callers may still observe.
    - [`_propagate_non_consumable_formals(uses, protected, module, ancestors, program_by_call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L90) · C901 9
    - [`_new_origins(prefix, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L123) · C901 2
    - [`_roots(origin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L130) · C901 2
    - [`_bind_origins(formal, actual, substitutions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L136) · C901 4
    - [`_substitute(origin, substitutions, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L145) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/call_storage.py"

    [`src/flagmega/passes/tir/bufferize/analysis/call_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L1)

    Solve canonical-coordinate constraints across views and graph calls.

    **Functions and methods**

    - [`canonical_call_storage_values(module, required)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L13) · C901 15 · Preserve an actual view's coordinates in every callee and call site.
    - [`_connect_canonical_function_interfaces(module, leaves, types, parent, seeds)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L80) · C901 5
    - [`_connect_canonical_call_storage(module, leaves, connect, nodes, types, parent, seeds, call_leaves)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L93) · C901 15

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization.leaves`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/leaves.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py"

    [`src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L1)

    Propose allocation lifetimes that include unfinished peer accesses.

    **Classes**

    - [`CompletionCapacityUnavailableError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L17) · Bases `Exception` · This optional proposal lacks a constructive capacity witness.

    **Functions and methods**

    - [`verify_completion_capacity(lifetimes_by_space, spaces)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L21) · C901 3
    - [`completion_lifetime_ends(module, plan, *, include_chip_local=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L32) · C901 11

    **Internal imports**

    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/contracts.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.first_fit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/first_fit.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_accesses.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/graph.py"

    [`src/flagmega/passes/tir/bufferize/analysis/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)

    Compatibility imports for bufferization's generic call-graph analysis.

    **Internal imports**

    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/liveness.py"

    [`src/flagmega/passes/tir/bufferize/analysis/liveness.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1)

    Analyze buffer uses, result lifetimes, and storage demands.

    **Classes**

    - [`BufferLiveness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L19)
        - [`_output_leaf_ids(self, function, get_items)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L20) · C901 8
        - [`_field_live_end(node_id, field_index, default, last_use, get_item_users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L51) · C901 2

    **Functions and methods**

    - [`_function_argument_leaf_requirements(nodes, node_map, function_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L60) · C901 17 · Trace reusable-call ABI storage requirements to allocating producers.
    - [`_metadata_only_structural_values(module, nodes, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L165) · C901 11 · Return structural values reached only by metadata kernel operands.
    - [`_leaf_types(prefix: str, value_type: IRType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L231) · C901 1
    - [`_field_binding(binding, value_type, field_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L235) · C901 2
    - [`_top_level_leaf_indices(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L243) · C901 3
    - [`_maximum_shape(value_type, stage, node_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L252) · C901 4
    - [`_finite_dimension(value, owner: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L269) · C901 2
    - [`_tensor_type(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L276) · C901 3
    - [`_dynamic_logical_shape(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L284) · C901 1
    - [`_descriptor_matches_type(descriptor: BufferDescriptor, value_type: IRType) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L289) · C901 1
    - [`_distributed_storage_kind(value_type, storage, role, *, function_pool_sharing_scope=None, function_pool=False, rdata_chip_sharding=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L308) · C901 13
    - [`_canonical_global_values(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L401) · C901 18 · Find values consumed by descriptor kernels and their call arguments.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.leaves`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/leaves.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py"

    [`src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py#L1)

    Conservative SSA intervals for memory touched by concurrent programs.

    **Functions and methods**

    - [`program_use_ends(module, function, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py#L10) · C901 10 · Extend each call through every program not ordered after its completion.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)

??? note "src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py"

    [`src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L1)

    Physical readonly groups derived from typed, output-specific constant recipes.

    **Classes**

    - [`ReadonlyGroupResolver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L13) · Separate logical repeated-parameter hints from storage representations.
        - [`__init__(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L22) · C901 1
        - [`name_for(self, node: Node, logical_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L28) · C901 4
        - [`_signature(self, recipe_id: str, output: str, asset_id: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L42) · C901 12

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)

??? note "src/flagmega/passes/tir/bufferize/plan_builder.py"

    [`src/flagmega/passes/tir/bufferize/plan_builder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1)

    Build and verify the physical buffer plan for each function.

    **Classes**

    - [`BufferizationOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L85)
        - Fields `memory_spaces: tuple[MemorySpace, ...]`, `workspace: str = 'workspace'`, `readonly_data: str = 'rdata'`, `solver_time_seconds: float = 30.0`, `block_local: str | None = None`, `optimization_level: str = 'optimized'`, `barrier_bytes_budget: int = 0`, `barrier_fixpoint_rounds: int = 1`, `rdata_chip_sharding: bool = False`, `pinned_readonly_plan: PinnedReadonlyPlan | None = None`, `rdata_leading_bytes: int = 0`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L102) · C901 6
        - [`generic(cls, *, alignment: int=256, rdata_alignment: int | None=None) -> BufferizationOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L125) · C901 3
        - [`memory_space_map(self) -> Mapping[str, MemorySpace]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L169) · C901 1
    - [`BufferPlanner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L173) · Bases `AliasSolver`, `ArenaAllocator`, `BufferLiveness` · Build a MemSpan-based buffer plan without mutating semantic TIR nodes.
        - [`__init__(self, module: IRModule, options: BufferizationOptions, *, reuse_preferences=None, allocation_session=None, completion_ends=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L176) · C901 14
        - [`_is_function_pool_storage(self, storage: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L295) · C901 1
        - [`_temporary_memory_space(self, node) -> MemorySpace | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L298) · C901 3
        - [`run(self) -> BufferPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L312) · C901 4
        - [`_bind_expert_bank_root(self, function, buffer_id, value_type, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L349) · C901 2
        - [`_order_leading_ungrouped(self, ungrouped: list[object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L370) · C901 2
        - [`_plan_rdata(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L378) · C901 18
        - [`_allocate_readonly_owner(self, buffer_id, physical_id, nbytes, *, alignment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L574) · C901 3
        - [`_plan_function(self, function: Function) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L588) · C901 17
        - [`_compute_value_lifetimes(self, function, nodes, local_index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L791) · C901 14
        - [`_bind_function_parameters(self, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L831) · C901 7
        - [`_bind_existing_storage(self, node, metadata_only_structural_values, function, index, last_use, get_items, output_leaf_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L881) · C901 13
        - [`_bind_delegated_storage(self, node, function, index, last_use, get_item_users, output_leaf_ids, function_argument_leaves, function_end, use_ends, call_records, lifetimes_by_space)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L977) · C901 5
        - [`_extend_physical_lifetimes(self, nodes, function, use_ends, function_end, lifetimes_by_space, call_records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1032) · C901 17
        - [`_allows_affine_pool(self, space: MemorySpace) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1098) · C901 8
        - [`_materialize_function_pools(self, lifetimes_by_space, affine_specs, function, call_records)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1123) · C901 8
        - [`_plan_call(self, function, node, index, last_use, get_item_users, output_leaf_ids, function_argument_leaves, *, function_end, call_end=None) -> tuple[CallBufferBinding, list[BufferLifetime]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1211) · C901 5
        - [`_bind_call_arguments(self, induction, formals, actuals, node, is_loop, function, index, last_use)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1331) · C901 10
        - [`_resolve_call_result_aliases(self, arguments, callee_name, callee_plan, actual_node_for_formal, node, last_use, index, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1394) · C901 5
        - [`_bind_call_results(self, callee_plan, node, is_loop, callee_name, function, alias_results, index, last_use, get_item_users, output_leaf_ids, view_results, function_argument_leaves)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1443) · C901 9
        - [`_allocate_call_frames(self, callee_plan, node, function, frame_live_end, reuse_call_scratch, formal_results, index, call_end, callee_name, lifetimes, function_end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1549) · C901 6
        - [`_verify_call_argument_physical_abi(self, call_id: str, formal_id: str, actual_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1606) · C901 2 · Require caller storage to match the callee's pointer interpretation.
        - [`_plan_value(self, function, source_node, value_type, live_start, live_end, output_leaf_ids, *, prefix, field=None, alias=None, alignment=None, role=None, reinterpret=False, alias_kind=None, distributed_storage_kind=None, distributed_backing_type=None, owner_stride_bytes=None, memory_space: MemorySpace | None=None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1633) · C901 13
        - [`_semantic_op(self, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1850) · C901 4
        - [`_plan_bank_row(self, function, node, live_start, live_end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1862) · C901 6 · Resolve constants exactly; retain the supported loop-row ABI.
        - [`_bank_of_value(self, value_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1932) · C901 8
        - [`_parameter_bank_rdata_nodes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1949) · C901 7 · Synthesize one readonly member per bank row and field.
        - [`_requires_canonical_global(self, node, value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2012) · C901 2 · Whether an rdata root must expose module-global coordinates.
        - [`_consumed_bank_field_types(self, bank_id: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2027) · C901 6 · Return the type each field's row projection is consumed at.
        - [`_canonical_bank_field_indices(self, bank_id: str) -> frozenset[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2055) · C901 1 · Return the field indices whose row projection needs a global base.
        - [`_consumed_bank_field_indices(self, bank_id: str) -> frozenset[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2065) · C901 6 · Return the field indices read through this bank's row accesses.
        - [`_rdata_node_nbytes(self, node) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2088) · C901 1
        - [`_rdata_key(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2105) · C901 1

    **Functions and methods**

    - [`plan_buffers(module: IRModule, *, alignment: int=256, options: BufferizationOptions | None=None, allocation_session: AllocationSession | None=None) -> BufferPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2113) · C901 12
    - [`_is_parameter_bank(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L2201) · C901 1 · Return whether a type is readonly parameter-bank storage.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.loop_carry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/loop_carry.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.schemas.program_order`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/program_order.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_dispatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_dispatch.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation_session`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.affine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/affine.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.arena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.reuse_preferences`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alias_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_analysis.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alias_solver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alias_solver.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alignment.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.bank_indexing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/bank_indexing.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_accesses.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.call_input_ownership`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_input_ownership.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.call_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/call_storage.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.completion_lifetimes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/completion_lifetimes.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.liveness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.program_lifetimes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/program_lifetimes.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.readonly_groups`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/readonly_groups.py#L1)

??? note "src/flagmega/passes/tir/bufferize/planner.py"

    [`src/flagmega/passes/tir/bufferize/planner.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/planner.py#L1)

    Compatibility exports for the split implementation.

    **Internal imports**

    - [`flagmega.passes.tir.bufferize.allocators.arena`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/arena.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.liveness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/liveness.py#L1)
    - [`flagmega.passes.tir.bufferize.plan_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1)

??? note "src/flagmega/passes/tir/bufferize/policy.py"

    [`src/flagmega/passes/tir/bufferize/policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L1)

    FTT physical bufferization and memory-hazard realization.

    **Classes**

    - [`FttBufferizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L26)
        - [`__init__(self, options: BufferizationOptions, *, synchronization_protocol_provider=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L27) · C901 1
        - [`with_options(self, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L31) · C901 1
        - [`with_optimization_level(self, level: str) -> FttBufferizationPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L34) · C901 1
        - [`_with_protocol(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L37) · C901 4
        - [`plan_function_memory(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L53) · C901 1
        - [`bufferize(self, module: IRModule, *, pinned_readonly_plan=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L56) · C901 6
        - [`plan_memory_synchronization(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L134) · C901 1
        - [`_constant_asset_name(module: IRModule, asset: Node) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/policy.py#L147) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.synchronization_protocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/synchronization_protocol.py#L1)
    - [`flagmega.passes.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize.allocation_session`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocation_session.py#L1)
    - [`flagmega.passes.tir.bufferize.planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/planner.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)
    - [`flagmega.passes.tir.lowering.bind_prim_function_buffers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_memory_synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L1)
    - [`flagmega.passes.tir.lowering.plan_function_memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L1)

??? note "src/flagmega/passes/tir/bufferize/synchronization.py"

    [`src/flagmega/passes/tir/bufferize/synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)

    Plan synchronization from concrete post-bufferization byte hazards.

    **Classes**

    - [`_PendingAccess`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L85)
        - Fields `access: _Access`, `coverage: BarrierCoverage = field(default_factory=BarrierCoverage)`, `needs_device_coverage: bool = False`
    - [`_FunctionExit`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L92)
        - Fields `accesses: tuple[_PendingAccess, ...]`, `completion: BarrierCoverage`

    **Functions and methods**

    - [`plan_memory_synchronization(module: IRModule, plan: BufferPlan) -> MemorySynchronizationPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L97) · C901 1 · Plan the weakest sufficient barriers for all concrete byte hazards.
    - [`_plan_memory_synchronization(module: IRModule, plan: BufferPlan, *, reuse_preferences=None, semantic_dependencies_only=False) -> MemorySynchronizationPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L106) · C901 6 · Insert the weakest sufficient barrier before every unresolved hazard.
    - [`_plan_function_memory_accesses(calls, plan, entries, call_accesses, function, semantic_dependencies_only, node_ordinals, reuse_preferences, events, exit_accesses, completion, incoming_completion, entry_functions, entry_accesses, device_ranges, exits, history)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L193) · C901 16
    - [`_universal_requirement(coverage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L347) · C901 3
    - [`_record_universal_completion(coverage, requirement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L355) · C901 2
    - [`_prune_covered(history)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L361) · C901 1
    - [`_pending_access(access, device_ranges)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L370) · C901 1
    - [`_device_visible_ranges(calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L377) · C901 7 · Byte ranges that any access in this function can reach across chips.
    - [`_repeated_graph_functions(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L397) · C901 12 · Name every graph function that runs more than once per launch.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.bufferization.barrier_coverage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/barrier_coverage.py#L1)
    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)
    - [`flagmega.ir.bufferization.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/synchronization.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.passes.tir.bufferize.allocators.reuse_preferences`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/allocators/reuse_preferences.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/graph.py#L1)

??? note "src/flagmega/passes/tir/bufferize/synchronization_cost.py"

    [`src/flagmega/passes/tir/bufferize/synchronization_cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization_cost.py#L1)

    Compose emitted synchronization deltas over one closed entry execution.

    **Functions and methods**

    - [`entry_synchronization_delta_bounds(module, local_deltas)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization_cost.py#L12) · C901 11 · Bound candidate-minus-baseline costs without expanding reusable bodies.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.control.for_loop`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/control/for_loop.py#L1)

??? note "src/flagmega/passes/tir/fusion/__init__.py"

    [`src/flagmega/passes/tir/fusion/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/__init__.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_attention_gate.py"

    [`src/flagmega/passes/tir/fusion/fuse_attention_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L1)

    Fuse private attention materialization with a typed sigmoid/mul epilogue.

    **Functions and methods**

    - [`_sigmoid(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L16) · C901 1
    - [`fuse_attention_gate(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L21) · C901 13 · Prove the output layout before lowering; retain all gate-side views.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py"

    [`src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L1)

    Absorb a loop body's residual offline weight tree into its parameter bank.

    **Functions and methods**

    - [`_is_offline(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L50) · C901 1
    - [`fuse_bank_qkv_weights(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L56) · C901 17
    - [`_offline_trees(module, fields, users, body_nodes, node_map)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L122) · C901 12 · Find maximal pure trees inside the body whose leaves are bank fields.
    - [`_collect(node, fields, body_nodes, node_map, collected, leaves, seen) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L164) · C901 8
    - [`_absorbed_field(schema, indices, leaves, nodes, root, stage) -> BankField`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L184) · C901 10 · Build one field whose program replays the tree for a single row.
    - [`_bank_parameters(module: IRModule, schemas) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L249) · C901 6 · Map each loop body parameter that denotes a rewritten bank to that bank.
    - [`_bank_by_value(module: IRModule, banks, region_names) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L264) · C901 5
    - [`_rebuild(module, banks, schemas, appended, redirects, removed, rows, fields)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L276) · C901 13
    - [`_rewrite_bank_weight_bindings(module, schemas, bank_row_types, appended)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L370) · C901 10
    - [`_without_orphans(nodes, module, candidates)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L390) · C901 2 · Drop only the named field projections that lost their last consumer.
    - [`_extended_rows(bank, entries)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L399) · C901 4 · Append one key group per absorbed field to every row.
    - [`_bank_ref_type(schema, element_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L414) · C901 2 · Return a bank RefType whose element keeps per-field distribution.
    - [`_row_type(previous, schema, appended=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L423) · C901 4 · Rebuild a row tuple, keeping each field's chosen distribution.
    - [`_retyped(node, new_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L449) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)
    - [`flagmega.ir.schemas.parameter_bank`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/parameter_bank.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_distributed_ops.py"

    [`src/flagmega/passes/tir/fusion/fuse_distributed_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L1)

    Post-distribution boundary rewriting and explicit multi-input fusion.

    **Functions and methods**

    - [`fuse_distributed_ops(module, *, fusion_rules=(), fuse_qkv_cache_front=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L13) · C901 3

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.functions.canonicalize_reduction_rounding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/canonicalize_reduction_rounding.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_attention_gate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L1)
    - [`flagmega.passes.tir.fusion.promote_partial_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/promote_partial_matmul.py#L1)
    - [`flagmega.passes.tir.lowering.lower_sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_sparse_experts.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py"

    [`src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L1)

    Compatibility entry points for the grouped dataflow fusion rules.

    **Classes**

    - [`FuseGatherReduceAddNormApplyPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L22)
        - Fields `name: str = 'FuseGatherReduceAddNormApply'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L26) · C901 1

    **Functions and methods**

    - [`fuse_gather_reduce_add_norm_apply(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_add_norm_apply.py#L12) · C901 1

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py"

    [`src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L1)

    Compatibility entry points for the grouped dataflow fusion rules.

    **Classes**

    - [`FuseGatherReduceNormApplyPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L18)
        - Fields `name: str = 'FuseGatherReduceNormApply'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L22) · C901 1

    **Functions and methods**

    - [`fuse_gather_reduce_norm_apply(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_gather_reduce_norm_apply.py#L12) · C901 1

    **Internal imports**

    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py"

    [`src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py#L1)

    Opt into the existing typed PostOps rules for packed accumulator casts.

    **Functions and methods**

    - [`fuse_packed_accumulator_casts(module, *, predicate=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_packed_accumulator_cast.py#L11) · C901 2 · Keep FP32 semantics and move only the proven final BF16 cast.

    **Internal imports**

    - [`flagmega.ir.fusion.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/contracts.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.rules.neutral.algebraic.commute_post_ops_view`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L1)
    - [`flagmega.rules.neutral.algebraic.fuse_pre_post_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py"

    [`src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py#L1)

    Keep owner-local RMS statistics and fuse their consumer with packed GLU.

    **Functions and methods**

    - [`fuse_partial_rms_packed_dense_matmul_glu(module, *, partial_group_size=None, admit=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_partial_rms_packed_dense_matmul_glu.py#L7) · C901 1

    **Internal imports**

    - [`flagmega.passes.tir.fusion.fuse_rms_packed_dense_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py"

    [`src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L1)

    A closed, typed distributed RMS chain into complete-row GLU staging.

    **Classes**

    - [`CompleteRmsGluMatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L23)
        - Fields `glu: str`, `raw: str`, `scale: str`, `bias: str`, `norm: str`, `stats: str`, `partial: bool`, `tree_group_size: int`, `removed: tuple[str, ...]`

    **Functions and methods**

    - [`_scalar_geometry(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L35) · C901 2
    - [`_view(node, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L45) · C901 5
    - [`find_complete_rms_glu_matches(module, *, retain_partial=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L60) · C901 18
    - [`_resolve_rms_stats_operands(norm, nodes, uses, dependencies)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L135) · C901 4
    - [`_is_rms_statistic(stats, raw, nodes, retain_partial)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L150) · C901 5
    - [`fuse_rms_packed_dense_glu(module, *, partial_group_size=None, retain_partial=False, admit=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L173) · C901 16 · Run after vector-contract lowering, before TIR/physical planning.
    - [`_adapt_rms_glu_inputs(match, nodes, create, glu, added, operands)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_dense_glu.py#L253) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/bitcast.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py"

    [`src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py#L1)

    Stage private projection input normalization in the QKV consumer.

    **Functions and methods**

    - [`fuse_rms_packed_qkv(module, *, local_k_tiles)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py#L19) · C901 8
    - [`_rewrite(node, module, local_k_tiles)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_rms_packed_qkv.py#L53) · C901 10

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.tir.analysis.norm_consumer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/norm_consumer.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/tir/fusion/promote_partial_matmul.py"

    [`src/flagmega/passes/tir/fusion/promote_partial_matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/promote_partial_matmul.py#L1)

    Keep matmul accumulators wide until their closed owner sums materialize.

    **Functions and methods**

    - [`promote_partial_matmul(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/promote_partial_matmul.py#L13) · C901 16 · Move one BF16 rounding boundary after each complete owner reduction.
    - [`_redirect_promoted_partial_matmuls(module, promoted, nodes, reductions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/promote_partial_matmul.py#L111) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/tir/lowering/__init__.py"

    [`src/flagmega/passes/tir/lowering/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/__init__.py#L1)

??? note "src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py"

    [`src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L1)

    Bind selected PrimFunction ABI parameters to formal Buffer/MemSpan views.

    **Classes**

    - [`BindPrimFunctionBuffersPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L359)
        - Fields `name: str = 'BindPrimFunctionBuffers'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L363) · C901 1

    **Functions and methods**

    - [`bind_prim_function_buffers(module: IRModule, *, plan: BufferPlan | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L31) · C901 10 · Attach formal typed buffers to every selected-kernel PrimFunction ABI.
    - [`_bind_shared_workspace_buffers(function, dispatch, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L110) · C901 4
    - [`_transfer_source_alignments(dispatch) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L131) · C901 4
    - [`_distributed_signature(dispatch, function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L146) · C901 5
    - [`_formal_buffer(function_name, parameter: PrimParameter, path: str, value_type, *, layout, alignment: int | None) -> Buffer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L169) · C901 4
    - [`_actual_parameter_layouts(module, function, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L253) · C901 13
    - [`_default_storage_kind(distributed, role)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L316) · C901 3
    - [`_leaf_types(value_type, prefix: str='')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L327) · C901 8
    - [`_dense_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/bind_prim_function_buffers.py#L349) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.analysis.shared_workspace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/shared_workspace.py#L1)

??? note "src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py"

    [`src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L1)

    Canonicalize three packed-QKV RHS values to one TIR ABI value.

    **Classes**

    - [`_KernelPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L65)
        - Fields `function: PrimFunction`, `fused_type: TensorType`, `source_types: tuple[IRType, IRType, IRType]`, `projection_n_capacities: tuple[int, int, int]`
    - [`_ParameterGroup`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L73)
        - Fields `q_index: int`, `k_index: int`, `v_index: int`, `source_types: tuple[IRType, IRType, IRType]`, `materialization_types: tuple[IRType, IRType, IRType]`, `fused_type: TensorType`, `fused_parameter: Node`
        - [`indices(self) -> tuple[int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L83) · C901 1
    - [`_CallGroup`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L88)
        - Fields `q_index: int`, `k_index: int`, `v_index: int`, `source_types: tuple[IRType, IRType, IRType]`, `materialization_types: tuple[IRType, IRType, IRType]`, `fused_type: TensorType`
        - [`indices(self) -> tuple[int, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L97) · C901 1
    - [`_FunctionPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L102)
        - Fields `function: Function`, `parameter_groups: dict[tuple[int, int, int], _ParameterGroup]`, `call_groups: dict[str, tuple[_CallGroup, ...]]`, `allowed_parameter_uses: set[tuple[str, int]]`, `parameter_adapters: set[str]`, `allowed_adapter_uses: set[tuple[str, int]]`
    - [`CanonicalizePackedQKVWeightsPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L881)
        - Fields `name: str = 'CanonicalizePackedQKVWeights'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L885) · C901 1

    **Functions and methods**

    - [`_input_index(parameter) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L52) · C901 2
    - [`canonicalize_packed_qkv_weights(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L111) · C901 10 · Rewrite selected packed-QKV calls and propagate their fused RHS ABI.
    - [`_discover_kernel_plans(module: IRModule) -> dict[str, _KernelPlan]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L231) · C901 6
    - [`_discover_function_plans(module, kernel_plans)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L274) · C901 8
    - [`_discover_parameter_group(module, plan, call, call_group, parameter_indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L326) · C901 11
    - [`_trace_parameter_adapter(actual_id, module, parameter_indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L422) · C901 3
    - [`_is_parameter_adapter(node, module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L434) · C901 6 · Recognize ABI-only views/boxing that fused-RHS materialization absorbs.
    - [`_verify_no_independent_parameter_uses(module, plans)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L470) · C901 8
    - [`_rewrite_kernel(function, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L509) · C901 9
    - [`_rewrite_distribution_contract(parameters, function, plan, *, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L595) · C901 7 · Keep the selected distributed ABI atomic with the PrimFunction ABI.
    - [`_rewrite_graph_function(function, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L627) · C901 3
    - [`_rewrite_call_inputs(node, groups, plan, module, fused_values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L643) · C901 12
    - [`_plain_tensor(value_type, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L769) · C901 2
    - [`_fused_weight_type(source_types, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L779) · C901 8
    - [`fused_weight_n_shares(source_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L840) · C901 6 · How many distinct N shares a fused packed-QKV weight divides into.
    - [`_projection_n_capacity(value_type, owner)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L870) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)

??? note "src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py"

    [`src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L1)

    Materialize the selected planar Q4_0 layout in readonly data recipes.

    **Functions and methods**

    - [`_shared_planar_layout(function, dispatch, indices, legacy_matrix, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L57) · C901 9
    - [`_shared_planar_dispatch(function, dispatch, layout, tile_n, indices, repacked)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L89) · C901 5
    - [`canonicalize_planar_q4_weights(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L118) · C901 12 · Repack only the consumers whose microkernel declares a planar ABI.
    - [`_collect_planar_q4_kernels(module, shared_callees, legacy_matrix, layouts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L202) · C901 5
    - [`_plan_planar_q4_parameter_rewrites(layouts, definitions, shared_callees, repacked_callees)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L224) · C901 6
    - [`_planar_q4_weight_materializer(materialized, module, parameter_arguments, occupied, parameters_after, extra_parameters, rewritten_parameters, extra_arguments, helpers_before)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L253) · C901 7
    - [`_retype_planar_q4_call_abis(rewritten_parameters, module, definitions, nodes, functions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L294) · C901 7
    - [`_claim_id(prefix, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L325) · C901 2
    - [`_layout_metadata(source, layout, tile_n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L335) · C901 2
    - [`_fp16_code_weight_type(weight)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L342) · C901 1
    - [`_replace_weight_distribution(parameters, weight_type, index=_WEIGHT_INDEX)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L349) · C901 2
    - [`_make_planar_weights(source, layout, tile_n, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L358) · C901 6

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.planar_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/planar_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.nn.quantized.swiglu_block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/swiglu_block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.nn.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/gated_residual_inject.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)

??? note "src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py"

    [`src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L1)

    Make the selected Ascend Q4_0 bank layout part of its readonly recipe.

    **Functions and methods**

    - [`_fp16_bank_type(source_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L39) · C901 1
    - [`_fp16_dispatch(function, dispatch, indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L46) · C901 2
    - [`canonicalize_planar_routed_q4_weights(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L63) · C901 18
    - [`_rewrite_routed_q4_consumer_types(opened, parameter_ids, calls, nodes, packed, pack)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_routed_q4_weights.py#L179) · C901 6

    **Internal imports**

    - [`flagmega.abi.formats.q4_0.routed_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q4_0/routed_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_planar_q4_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_planar_q4_weights.py#L1)

??? note "src/flagmega/passes/tir/lowering/lower_sparse_experts.py"

    [`src/flagmega/passes/tir/lowering/lower_sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_sparse_experts.py#L1)

    Expose owner sums, then fuse only private, owner-local expert stages.

    **Functions and methods**

    - [`lower_sparse_experts(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_sparse_experts.py#L20) · C901 18
    - [`_replace_nodes(module, nodes, changed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_sparse_experts.py#L96) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)
    - [`flagmega.ir.types.data_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/data_type.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/tir/lowering/lower_tensor_subspans.py"

    [`src/flagmega/passes/tir/lowering/lower_tensor_subspans.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tensor_subspans.py#L1)

    Choose contiguous storage views against preplanned semantic TIR ABIs.

    **Functions and methods**

    - [`_preserves_snapshot(module, view_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tensor_subspans.py#L17) · C901 9 · Mandatory writers must not turn an owned Slice value into a live view.
    - [`lower_tensor_subspans(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tensor_subspans.py#L47) · C901 16

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.tir.buffer_subspan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tir/buffer_subspan.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.serde_verify.visitor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/serde_verify/visitor.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.passes.tir.bufferize.analysis.alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/analysis/alignment.py#L1)
    - [`flagmega.passes.tir.lowering.plan_function_memory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L1)

??? note "src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py"

    [`src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1)

    Lower typed transfer contracts to explicit producer/consumer TIR regions.

    **Classes**

    - [`_ByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L51)
        - Fields `arena: tuple[str, str | None]`, `start: int`, `end: int`
    - [`_Owner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L58)
        - Fields `statement: object`, `stage: PipelineStage | None`, `ranges: tuple[_ByteRange, ...]`

    **Functions and methods**

    - [`_pipeline_execution_functions(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L64) · C901 5
    - [`_staggered_shared(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L89) · C901 1
    - [`_lower_execution_function(function: ExecutionFunction, module: IRModule, pipeline_functions: frozenset[str], *, repeated: bool=False, lowered_callees=None) -> ExecutionFunction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L104) · C901 4
    - [`_straight_line_calls(body: Sequential, function_name: str, module: IRModule, pipeline_functions: frozenset[str])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L184) · C901 1
    - [`_is_pipeline_call(call, module, pipeline_functions) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L206) · C901 1
    - [`_execution_shared_owners(execution_order, stages, module, pipeline_functions, function_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L213) · C901 7
    - [`_add_execution_source_handoffs(execution_order, stages, consumer_after, producer_before, function_name, source_spans, source_requirements=None, *, lowered_callees=None, readonly=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L255) · C901 8
    - [`_callee_publishes_sources(callee, call, sources, spans, requirement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L316) · C901 10 · Check that the callee acquires the required scope before each mutable read.
    - [`_first_publication(order, start, end, requirement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L344) · C901 1
    - [`_writes_transfer_source(sources, writes, spans)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L349) · C901 2
    - [`_lower_function(function: PrimFunction) -> PrimFunction`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L359) · C901 3
    - [`_straight_line_dispatches(body: Sequential, function_name: str) -> tuple[KernelDispatch, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L402) · C901 1
    - [`_contains_region(statement) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L421) · C901 2
    - [`_shared_owners(execution_order: tuple[object, ...], stages: dict[int, PipelineStage], function_name: str) -> tuple[_Owner, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L427) · C901 5
    - [`_fixed_shared_range(buffer, function_name: str) -> _ByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L458) · C901 4
    - [`_shared_synchronization(owners: tuple[_Owner, ...], function_name: str, *, repeated: bool=False, staggered: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L481) · C901 17
    - [`_add_source_handoffs(execution_order, stages, consumer_after, producer_before, function_name) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L571) · C901 8
    - [`_append_unique(values: list[PipelineHandoff], value: PipelineHandoff) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L630) · C901 2
    - [`_rewrite_consumer(body, stages, drains, consumer_after) -> Sequential`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L635) · C901 5
    - [`_producer_needs_source_barriers(execution_order, stages, source_spans) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L656) · C901 1 · Retain partition acquire points only when a producer source can change.
    - [`_source_publication_paths(body, execution_order, stages, source_spans, publication_indices, *, repeated)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L675) · C901 2 · Use predecessor proof only where it covers the source lifetime.
    - [`_build_producer(body, stages, drains, producer_before, *, keep_source_barriers=True, source_barrier_paths=None, path=()) -> Sequential`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L694) · C901 10
    - [`_execution_occurrences(body: Sequential, path=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L738) · C901 4 · Stable pre-rewrite paths: Sequential field indices, -1 for For.body.
    - [`_execution_order(body: Sequential) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L756) · C901 1 · Flatten Sequential and counted loops; other structures stay atomic.
    - [`_validate_structured_pipeline_placement(body: Sequential, is_pipeline_operation, function_name: str, function_kind: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L761) · C901 5
    - [`_structural_expressions(statement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L786) · C901 2
    - [`_descendants(statement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L792) · C901 2
    - [`_statement_calls(statement) -> tuple[PrimFunctionCall, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L798) · C901 2
    - [`_statement_dispatches(statement) -> tuple[KernelDispatch, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L808) · C901 2
    - [`_statement_shared_buffers(statement) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L818) · C901 4
    - [`_statement_writes(statement) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L835) · C901 1
    - [`_statement_call_ids(statement) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L842) · C901 1
    - [`native_program_function(module, function, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L846) · C901 5 · Lower one verified contiguous native program with a fresh pipe arena.
    - [`lower_transfer_pipeline_regions(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L865) · C901 9 · Materialize every selected transfer pipeline after Bufferize.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.pipeline.pipeline_readiness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/pipeline_readiness.py#L1)
    - [`flagmega.ir.tir.pipeline.transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/transfer_pipeline_regions.py#L1)
    - [`flagmega.passes.tir.lowering.route_pipeline_readiness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/route_pipeline_readiness.py#L1)

??? note "src/flagmega/passes/tir/lowering/lower_tuple_boxing.py"

    [`src/flagmega/passes/tir/lowering/lower_tuple_boxing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tuple_boxing.py#L1)

    Recursively realize tuple Boxing, matching nncase GenerateBoxingValue.

    **Functions and methods**

    - [`lower_tuple_boxing(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tuple_boxing.py#L10) · C901 12 · Keep identity fields as aliases; select each changed tensor separately.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/tir/lowering/materialize_execution_functions.py"

    [`src/flagmega/passes/tir/lowering/materialize_execution_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L1)

    Lower graph call order to first-class bufferized execution functions.

    **Functions and methods**

    - [`materialize_execution_functions(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L29) · C901 10 · Create function-level op/call schedules fixed by Bufferize.
    - [`_affected_parameters(plan, parameters, accesses)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L160) · C901 4
    - [`_structured_for(module, node, values, body=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L174) · C901 5 · Keep a graph For as one TIR region marker; never unroll its calls.
    - [`_kernel_call(module, function_name, node, primitive, dispatch, values, workspace_record, dependencies) -> KernelInvoke`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L238) · C901 14
    - [`_nested_call(function_name, node, record, callee, dependencies, *, induction=None) -> PrimFunctionCall`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L367) · C901 3
    - [`_kernel_primitive(module: IRModule, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L430) · C901 3
    - [`_execution_dependencies(nodes, executable_ids) -> dict[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L439) · C901 11 · Lower SSA and resource-effect order to explicit execution edges.
    - [`_call_shared_buffers(statement) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L495) · C901 4
    - [`_caller_shared_buffer(function_name: str, call_id: str, buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L513) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.pipeline.loop_carry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/loop_carry.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.passes.tir.bufferize.synchronization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/synchronization.py#L1)

??? note "src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py"

    [`src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L1)

    Intern selected kernel contracts without executable function boundaries.

    **Classes**

    - [`MaterializeKernelDefinitionsPass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L27)
        - Fields `name: str = 'MaterializeKernelDefinitions'`, `preserves: frozenset[str] = frozenset()`
        - [`run(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L31) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.kernel_materialization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/kernel_materialization.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)

??? note "src/flagmega/passes/tir/lowering/materialize_kernel_functions.py"

    [`src/flagmega/passes/tir/lowering/materialize_kernel_functions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_functions.py#L1)

    Compatibility imports for existing Python checkpoints and pass clients.

    **Internal imports**

    - [`flagmega.passes.tir.lowering.materialize_kernel_definitions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_kernel_definitions.py#L1)

??? note "src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py"

    [`src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L1)

    Materialize a physical hazard plan as executable TIR barriers.

    **Functions and methods**

    - [`materialize_memory_synchronization(module: IRModule, plan: MemorySynchronizationPlan) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L29) · C901 8 · Insert every planned barrier immediately before its dependent call.
    - [`_repeated_execution_functions(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L90) · C901 10 · Name every execution function that runs more than once per launch.
    - [`memory_synchronization_from_execution_functions(module: IRModule) -> MemorySynchronizationPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L130) · C901 8
    - [`_barrier(event: SynchronizationEvent) -> Barrier`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_memory_synchronization.py#L174) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.tir.nodes.for_loop`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/nodes/for_loop.py#L1)

??? note "src/flagmega/passes/tir/lowering/plan_function_memory.py"

    [`src/flagmega/passes/tir/lowering/plan_function_memory.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L1)

    Prove function-temporary placement in target-declared memory spaces.

    **Functions and methods**

    - [`plan_function_memory(module: IRModule, options: BufferizationOptions) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L37) · C901 13 · Place owner-private kernel edges in a block-scoped lifetime pool.
    - [`_can_place_block_local(module, node, users_by_value, function_outputs, programs_by_call) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L138) · C901 6
    - [`_may_alias_function_output(module, source_id: str, users_by_value, function_outputs) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L185) · C901 18 · Trace explicit view and kernel in-place opportunities to an escape.
    - [`_terminal_consumers_through_local_views(module, source, users_by_value, function_outputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L260) · C901 17 · Return kernel consumers reached through storage-preserving TIR views.
    - [`_is_same_owner_local_narrowing_view(source_type, result_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L351) · C901 1
    - [`_consumer_reads_physical_input(module, user, input_index: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L359) · C901 4 · Whether one logical call operand has a physical buffer use.
    - [`_branch_has_physical_use(module, source, users_by_value, function_outputs, visited) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L379) · C901 7 · Trace structural aliases until a physical consumer or escape.
    - [`_all_owner_local_distributed_leaves(value_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L415) · C901 3 · Return whether every physical result leaf has a block-owner component.
    - [`_same_owner_local_storage(source_type, result_type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L428) · C901 2
    - [`_local_storage_nbytes(value: DistributedType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L440) · C901 2
    - [`_effects_are_owner_local(dispatch, names, *, require_write: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L447) · C901 4
    - [`_record_placement(module, options, promoted) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_function_memory.py#L470) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.passes.tir.bufferize.planner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/planner.py#L1)

??? note "src/flagmega/passes/tir/lowering/plan_storage_alignments.py"

    [`src/flagmega/passes/tir/lowering/plan_storage_alignments.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_storage_alignments.py#L1)

    Commit semantic TIR operand alignment contracts before storage/view planning.

    **Functions and methods**

    - [`plan_storage_alignments(module, registry, implementation_model, *, capability=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/plan_storage_alignments.py#L17) · C901 10 · Preserve all currently legal implementation interfaces in the planned ABI.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.implementation_alignment`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/implementation_alignment.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)
    - [`flagmega.ir.tir.kernels.microkernel_registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/microkernel_registry.py#L1)

??? note "src/flagmega/passes/tir/lowering/route_pipeline_readiness.py"

    [`src/flagmega/passes/tir/lowering/route_pipeline_readiness.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/route_pipeline_readiness.py#L1)

    Route proved source publication through a readonly producer prefix.

    **Functions and methods**

    - [`route_pipeline_source_readiness(module, *, callees=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/route_pipeline_readiness.py#L35) · C901 13 · Opt in selected callees after ordinary Bufferize/transfer lowering.
    - [`route_pipeline_arena_readiness(module, function_names, *, repeated)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/route_pipeline_readiness.py#L92) · C901 14 · Start a readonly producer prefix while a predecessor's disjoint tail retires.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.pipeline.pipeline_readiness`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/pipeline/pipeline_readiness.py#L1)

??? note "src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py"

    [`src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L1)

    Specialize shared selected PrimFunctions at physical ABI boundaries.

    **Functions and methods**

    - [`specialize_prim_functions_for_buffer_layouts(module: IRModule, plan: BufferPlan) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L17) · C901 7 · Clone a selected PrimFunction only when callers require distinct ABIs.
    - [`_collect_call_layouts(module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L101) · C901 5
    - [`_call_bindings(function, node, values, kernel_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L132) · C901 11
    - [`_group_calls(calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L187) · C901 2
    - [`_descriptor_layout_key(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L199) · C901 1
    - [`_signature_data(signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L220) · C901 1
    - [`_clone_for_layout(function, *, name, source, index, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L234) · C901 3
    - [`_unique_variant_name(source, index, occupied)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L267) · C901 3
    - [`_leaf_count(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/specialize_prim_function_layouts.py#L276) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.tir.kernels.kernel_definition`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/kernels/kernel_definition.py#L1)

??? note "src/flagmega/passes/vectorize/__init__.py"

    [`src/flagmega/passes/vectorize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/__init__.py#L1)

??? note "src/flagmega/passes/vectorize/auto_vectorize.py"

    [`src/flagmega/passes/vectorize/auto_vectorize.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L1)

    nncase-shaped EGraph AutoVectorize orchestration.

    **Classes**

    - [`AutoVectorizePass`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L19) · Generate editable candidates, then extract selected EGraph alternatives.
        - [`propose(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L23) · C901 4
        - [`run(module: IRModule, target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L60) · C901 15

    **Functions and methods**

    - [`_registry(target) -> VectorizeRuleRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L174) · C901 1
    - [`_to_ir_candidate(value: VectorizeCandidate) -> Candidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L181) · C901 1
    - [`_default_candidate(candidates: tuple[VectorizeCandidate, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/auto_vectorize.py#L189) · C901 3

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/manager.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.vectorize.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.vectorize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L1)

??? note "src/flagmega/passes/vectorize/cast_distribution.py"

    [`src/flagmega/passes/vectorize/cast_distribution.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/cast_distribution.py#L1)

    Explicitly commute an elementwise widening with a broadcast storage view.

    **Functions and methods**

    - [`commute_vectorized_widening_before_broadcast(module, *, cast_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/cast_distribution.py#L12) · C901 8 · Preserve a BF16-to-F32 same-lane cast while evaluating it on its owners.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/passes/vectorize/contracts.py"

    [`src/flagmega/passes/vectorize/contracts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L1)

    Shared lifetime facts for typed-vector rewrite expressions.

    **Functions and methods**

    - [`vectorization_root(node: Node) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L37) · C901 3
    - [`retained_vectorization_roots(module: IRModule) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L46) · C901 3 · Return expression roots whose typed-vector graph survives lowering.
    - [`is_transient_vectorization_boundary(module: IRModule, node: Node, *, retained_roots: frozenset[str] | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/contracts.py#L69) · C901 2 · Whether a representation view disappears before TIR selection.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/passes/vectorize/layout.py"

    [`src/flagmega/passes/vectorize/layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L1)

    Coordinate AutoVectorize defaults across shape-preserving dataflow regions.

    **Functions and methods**

    - [`region_candidates(rule, node, module, lane_bytes, lanes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L13) · C901 8 · Regenerate and validate explicit lane alternatives, also during resume.
    - [`coordinate_layouts(module, registry, alternatives, choose_default)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L40) · C901 12 · Offer common producer lanes without changing any user-selected layout.
    - [`_collect_function_layout_components(module, join)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L98) · C901 9
    - [`_collect_storage_layout_components(module, alternatives, choose_default, defaults, rules, parent, find, owners)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/vectorize/layout.py#L118) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/selection.py"

    [`src/flagmega/selection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L1)

    Serializable default selections and optional user/agent overrides.

    **Classes**

    - [`SelectionPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L20)
        - Fields `input_semantic_hash: str`, `records: tuple[SelectionRecord, ...]`
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L24) · C901 1
        - [`from_data(cls, data) -> SelectionPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L32) · C901 2

    **Functions and methods**

    - [`apply_plan(module: IRModule, plan: SelectionPlan) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L41) · C901 6
    - [`plan_source(plan: SelectionPlan) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L65) · C901 2
    - [`emit_plan(plan: SelectionPlan, path: str | os.PathLike[str]) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L90) · C901 2
    - [`load_plan(path: str | os.PathLike[str]) -> SelectionPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L107) · C901 4
    - [`override_plan(module: IRModule, choices: Sequence[tuple[str, str]], *, policy: str='agent-override/v1', rationale: str='') -> SelectionPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L121) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/stages.py"

    [`src/flagmega/stages.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1)

    Composable stage registry and built-in FlagMega pipeline.

    **Classes**

    - [`Stage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L69)
        - Fields `name: str`, `input_stage: str`, `output_stage: str`, `transform: StageTransform`, `output_dialect: str | None = None`, `selection_point: bool = False`, `compatible_input_stages: frozenset[str] = frozenset()`, `target_extension: bool = False`, `adapter_checkpoint: str | None = None`, `backend_transform: Callable[[IRModule, Target, CodegenBackend], IRModule] | None = None`
        - [`accepts(self, module_stage: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L81) · C901 1
        - [`run(self, module: IRModule, target: Target, *, require_adapter_free: bool=False, codegen_backend: CodegenBackend | None=None, transform_options=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L84) · C901 3
    - [`StageRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L123) · Named stages and the historical aliases accepted by the CLI.
        - [`__init__(self, stages=(), *, aliases=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L126) · C901 2
        - [`register(self, stage: Stage) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L132) · C901 2
        - [`get(self, name: str) -> Stage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L137) · C901 2
        - [`names(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L143) · C901 1
        - [`stages(self) -> tuple[Stage, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L147) · C901 1
        - [`copy(self) -> StageRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L150) · C901 1

    **Functions and methods**

    - [`next_stage(module_stage: str) -> Stage | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L160) · C901 3
    - [`apply_target_hook(target: Target, hook: str, module: IRModule, *args, **kwargs) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L174) · C901 1
    - [`run_extension_stage(target: Target, name: str, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L179) · C901 1
    - [`_propose_distribution(module: IRModule, target: Target, **options) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L184) · C901 1
    - [`_auto_distribute(module: IRModule, target: Target, **options) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L191) · C901 2
    - [`_prepare_distribution(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L197) · C901 1
    - [`_form_dsa_attention(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L202) · C901 1
    - [`_lower_vectorization_contracts(module: IRModule, _target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L206) · C901 1
    - [`_propose_vectorization(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L210) · C901 1
    - [`_apply_vectorization(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L215) · C901 1
    - [`_propose_packing(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L221) · C901 1
    - [`_apply_packing(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L225) · C901 1
    - [`_decompose_paged_attention(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L230) · C901 1
    - [`_propose_tir(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L234) · C901 1
    - [`_lower_to_tir(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L239) · C901 1
    - [`_canonicalize_packed_qkv_weights(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L243) · C901 1
    - [`_propose_microkernels(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L248) · C901 1
    - [`_select_microkernels(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L254) · C901 1
    - [`_finalize_tir_package(module: IRModule, target: Target, backend: CodegenBackend | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L258) · C901 1
    - [`_constant_cse(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L287) · C901 1
    - [`_freeze_constants(module: IRModule, _target: Target, *, preserve_sharded_views: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L291) · C901 1
    - [`_pre_distribution_freeze(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L295) · C901 2
    - [`_post_distribution_thaw(module: IRModule, _target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L301) · C901 2
    - [`_bufferize(module: IRModule, target: Target, **options) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L308) · C901 1
    - [`_plan_function_memory(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L312) · C901 1
    - [`_plan_memory_synchronization(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L316) · C901 1
    - [`_materialize_execution_functions(module: IRModule, _target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L320) · C901 1
    - [`_lower_transfer_pipeline_regions(module: IRModule, _target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L324) · C901 1
    - [`_fuse_routed_expert_banks(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L361) · C901 1
    - [`_fuse_shared_expert_and_inject(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L376) · C901 1
    - [`_hoist_call_invariants(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L388) · C901 1
    - [`_bind_shape_buckets(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L413) · C901 2
    - [`_fuse_distributed_tensor_boundaries(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L480) · C901 1
    - [`_remove_unused_functions(module: IRModule, target: Target) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L487) · C901 2
    - [`_fuse_distributed_ops(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L659) · C901 2
    - [`_insert_iq4_q8_preparation(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L772) · C901 1
    - [`_form_hc_pre(module, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L816) · C901 1

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.passes.core.constants`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/constants.py#L1)
    - [`flagmega.passes.core.g3_adapter_inventory`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/g3_adapter_inventory.py#L1)
    - [`flagmega.passes.core.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/rewriter.py#L1)
    - [`flagmega.passes.core.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L1)
    - [`flagmega.passes.core.target_independent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/target_independent.py#L1)
    - [`flagmega.passes.distributed.policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/policy.py#L1)
    - [`flagmega.passes.distributed.search.independent_task_domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/independent_task_domain.py#L1)
    - [`flagmega.passes.functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1)
    - [`flagmega.passes.functions.form_function_add_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/form_function_add_norm_stats.py#L1)
    - [`flagmega.passes.functions.pack_entry_parameter_views`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/pack_entry_parameter_views.py#L1)
    - [`flagmega.passes.graph.matmul.combine_packed_qkv`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/matmul/combine_packed_qkv.py#L1)
    - [`flagmega.passes.graph.moe.form_dense_routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/moe/form_dense_routing.py#L1)
    - [`flagmega.passes.graph.norm.form_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/norm/form_norm_stats.py#L1)
    - [`flagmega.passes.graph.recurrent.form_parallel_ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/recurrent/form_parallel_ple.py#L1)
    - [`flagmega.passes.graph.residual.form_hyper_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/graph/residual/form_hyper_inject.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_attention_gate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_attention_gate.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_bank_qkv_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_bank_qkv_weights.py#L1)
    - [`flagmega.passes.tir.fusion.fuse_distributed_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/fusion/fuse_distributed_ops.py#L1)
    - [`flagmega.passes.tir.lowering.canonicalize_packed_qkv_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/canonicalize_packed_qkv_weights.py#L1)
    - [`flagmega.passes.tir.lowering.lower_tensor_subspans`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tensor_subspans.py#L1)
    - [`flagmega.passes.tir.lowering.lower_transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1)
    - [`flagmega.passes.tir.lowering.lower_tuple_boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_tuple_boxing.py#L1)
    - [`flagmega.passes.tir.lowering.materialize_execution_functions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/materialize_execution_functions.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1)
