# Evaluation, rewrites, e-graphs, and diagnostics (L2)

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
  n6["flagmega.diagnostics"]
  n7["flagmega.diagnostics.dump"]
  n8["flagmega.diagnostics.paths"]
  n9["flagmega.diagnostics.records"]
  n10["flagmega.diagnostics.session"]
  n11["flagmega.egraph"]
  n12["flagmega.egraph.extractor"]
  n13["flagmega.egraph.graph"]
  n14["flagmega.egraph.matcher"]
  n15["flagmega.egraph.rewriter"]
  n16["flagmega.evaluator"]
  n17["flagmega.evaluator.backends"]
  n18["flagmega.evaluator.core"]
  n19["flagmega.evaluator.math_ref"]
  n20["flagmega.evaluator.providers"]
  n21["flagmega.rules"]
  n22["flagmega.rules.core"]
  n23["flagmega.rules.fusion_rewrite"]
  n24["flagmega.rules.neutral"]
  n25["flagmega.rules.region"]
  n26["flagmega.rules.rewriter"]
  n27["flagmega.rules.vectorize"]
  n3 -->|3| n6
  n3 -->|3| n7
  n3 -->|1| n9
  n3 -->|2| n11
  n3 -->|4| n21
  n3 -->|1| n22
  n3 -->|40| n24
  n3 -->|5| n26
  n3 -->|2| n27
  n4 -->|5| n6
  n4 -->|1| n16
  n4 -->|2| n17
  n4 -->|1| n18
  n4 -->|1| n20
  n4 -->|33| n21
  n4 -->|4| n22
  n4 -->|26| n24
  n4 -->|2| n26
  n4 -->|1| n27
  n5 -->|4| n6
  n5 -->|1| n7
  n5 -->|2| n8
  n5 -->|1| n20
  n5 -->|1| n21
  n5 -->|1| n24
  n6 -->|1| n7
  n6 -->|1| n10
  n7 -->|2| n1
  n7 -->|1| n8
  n9 -->|1| n7
  n10 -->|1| n1
  n10 -->|1| n7
  n10 -->|1| n9
  n11 -->|1| n12
  n11 -->|1| n13
  n11 -->|1| n14
  n11 -->|1| n15
  n12 -->|1| n0
  n12 -->|2| n1
  n12 -->|1| n6
  n12 -->|1| n13
  n13 -->|1| n0
  n13 -->|1| n1
  n14 -->|8| n1
  n14 -->|1| n13
  n15 -->|1| n0
  n15 -->|2| n1
  n15 -->|1| n6
  n15 -->|1| n12
  n15 -->|1| n13
  n15 -->|1| n14
  n15 -->|1| n21
  n16 -->|10| n1
  n16 -->|4| n2
  n16 -->|2| n17
  n16 -->|4| n18
  n16 -->|3| n20
  n17 -->|4| n0
  n17 -->|5| n1
  n17 -->|6| n18
  n18 -->|3| n0
  n18 -->|7| n1
  n18 -->|1| n2
  n18 -->|1| n6
  n18 -->|1| n8
  n18 -->|1| n17
  n18 -->|1| n20
  n19 -->|2| n0
  n19 -->|3| n1
  n20 -->|9| n0
  n20 -->|107| n1
  n20 -->|5| n2
  n20 -->|1| n18
  n20 -->|11| n19
  n21 -->|1| n1
  n21 -->|1| n22
  n21 -->|1| n23
  n21 -->|1| n26
  n22 -->|3| n1
  n23 -->|1| n1
  n23 -->|1| n22
  n23 -->|1| n26
  n24 -->|6| n0
  n24 -->|95| n1
  n24 -->|27| n21
  n24 -->|2| n22
  n25 -->|1| n0
  n25 -->|1| n1
  n25 -->|1| n22
  n26 -->|1| n0
  n26 -->|7| n1
  n26 -->|1| n22
  n26 -->|1| n25
  n27 -->|1| n1
  n27 -->|1| n21
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_WeightResolver["WeightResolver"]
  C0_WeightResolver : +resolve()
  class C1_VectorizeRule["VectorizeRule"]
  C1_VectorizeRule : +name
  C1_VectorizeRule : +op_names
  C1_VectorizeRule : +candidates()
  C1_VectorizeRule : +rewrite()
  class C2_ArtifactRecord["ArtifactRecord"]
  C2_ArtifactRecord : +category
  C2_ArtifactRecord : +kind
  C2_ArtifactRecord : +producer
  C2_ArtifactRecord : +relative_path
  C2_ArtifactRecord : +size
  C2_ArtifactRecord : +sha256
  C2_ArtifactRecord : +to_data()
  class C3_DumpRecord["DumpRecord"]
  C3_DumpRecord : +category
  C3_DumpRecord : +function
  C3_DumpRecord : +relative_path
  C3_DumpRecord : +companion_path
  C3_DumpRecord : +dialect
  C3_DumpRecord : +stage
  C3_DumpRecord : +to_data()
  class C4_Dumper["Dumper"]
  C4_Dumper : +manager
  C4_Dumper : +relative_directory
  C4_Dumper : +flags
  C4_Dumper : +create_sub_dummper
  C4_Dumper : +directory()
  C4_Dumper : +is_enabled()
  C4_Dumper : +create_sub_dumper()
  C4_Dumper : +dump_module()
  C4_Dumper : +open_file()
  C4_Dumper : +open_artifact()
  class C5_FunctionDump["FunctionDump"]
  C5_FunctionDump : +function
  C5_FunctionDump : +checkpoint
  C5_FunctionDump : +text_dump
  C5_FunctionDump : +semantic_hash
  C5_FunctionDump : +to_data()
  class C6_ModuleDump["ModuleDump"]
  C6_ModuleDump : +directory
  C6_ModuleDump : +functions
  C6_ModuleDump : +function()
  class C7__RenderedFunctionDump["_RenderedFunctionDump"]
  C7__RenderedFunctionDump : +owner
  C7__RenderedFunctionDump : +source
  C7__RenderedFunctionDump : +companion
  C7__RenderedFunctionDump : +suffix
  C7__RenderedFunctionDump : +semantic_hash
  class C8_PassExecution["PassExecution"]
  C8_PassExecution : +index
  C8_PassExecution : +name
  C8_PassExecution : +input_semantic_hash
  C8_PassExecution : +output_semantic_hash
  C8_PassExecution : +elapsed_ms
  C8_PassExecution : +before_dump
  C8_PassExecution : +to_data()
  class C9_StageReport["StageReport"]
  C9_StageReport : +stage
  C9_StageReport : +input_semantic_hash
  C9_StageReport : +output_semantic_hash
  C9_StageReport : +elapsed_ms
  C9_StageReport : +checkpoint
  C9_StageReport : +text_dump
  C9_StageReport : +to_data()
  class C10_ExtractionResult["ExtractionResult"]
  C10_ExtractionResult : +module
  C10_ExtractionResult : +status
  C10_ExtractionResult : +objective
  C10_ExtractionResult : +costs
  C10_ExtractionResult : +picks
  C10_ExtractionResult : +cost_model
  class C11_ForcedChoice["ForcedChoice"]
  C11_ForcedChoice : +source_node
  C11_ForcedChoice : +node
  class C12_EClassView["EClassView"]
  C12_EClassView : +id
  C12_EClassView : +type
  C12_EClassView : +nodes
  class C13_ENode["ENode"]
  C13_ENode : +op
  C13_ENode : +children
  C13_ENode : +attrs_key
  C13_ENode : +source_node
  C13_ENode : +node
  C13_ENode : +ordinal
  C13_ENode : +key()
  class C14__Scope["_Scope"]
  C14__Scope : +matches
  C14__Scope : +user_counts
  C14__Scope : +clone()
  C14__Scope : +capture()
  class C15_EGraphAlternative["EGraphAlternative"]
  C15_EGraphAlternative : +rule
  C15_EGraphAlternative : +result
  C15_EGraphAlternative : +cost
  C15_EGraphAlternative : +node()
  class C16_RewriteIteration["RewriteIteration"]
  C16_RewriteIteration : +version_before
  C16_RewriteIteration : +version_after
  C16_RewriteIteration : +matches
  class C17_EvaluationFrame["EvaluationFrame"]
  C17_EvaluationFrame : +node
  C17_EvaluationFrame : +arguments
  C17_EvaluationFrame : +evaluate
  class C18_CostCoverage["CostCoverage"]
  C18_CostCoverage : +entries
  C18_CostCoverage : +complete()
  C18_CostCoverage : +partial()
  C18_CostCoverage : +unknown()
  class C19_CostCoverageEntry["CostCoverageEntry"]
  C19_CostCoverageEntry : +node_id
  C19_CostCoverageEntry : +op
  C19_CostCoverageEntry : +owner
  C19_CostCoverageEntry : +cost
  class C20_EvaluationResult["EvaluationResult"]
  C20_EvaluationResult : +outputs
  C20_EvaluationResult : +trace
  class C21_EvaluationHandlerGap["EvaluationHandlerGap"]
  C21_EvaluationHandlerGap : +node_id
  C21_EvaluationHandlerGap : +op
  C21_EvaluationHandlerGap : +owner
  class C22_EvaluationSupport["EvaluationSupport"]
  C22_EvaluationSupport : +supported_ops
  C22_EvaluationSupport : +visitor_handled_ops
  C22_EvaluationSupport : +gaps
  C22_EvaluationSupport : +is_complete()
  C22_EvaluationSupport : +require_complete()
  class C23__FunctionProvider["_FunctionProvider"]
  C23__FunctionProvider : +op_name
  C23__FunctionProvider : +handler
  C23__FunctionProvider : +op_names()
  C23__FunctionProvider : +evaluate()
  class C24_RewriteRedirect["RewriteRedirect"]
  C24_RewriteRedirect : +target_id
  class C25_RewriteResult["RewriteResult"]
  C25_RewriteResult : +replacement
  C25_RewriteResult : +prefix_nodes
  C25_RewriteResult : +extra_replacements
  C25_RewriteResult : +removed_ids
  C25_RewriteResult : +insertion_before
  class C26__Fusion["_Fusion"]
  C26__Fusion : +paged_attention
  C26__Fusion : +query_view
  C26__Fusion : +key_view
  C26__Fusion : +value_view
  C26__Fusion : +q_head
  C26__Fusion : +k_head
  class C27__LayoutView["_LayoutView"]
  C27__LayoutView : +root
  C27__LayoutView : +source
  C27__LayoutView : +input_layout
  C27__LayoutView : +nodes
  class C28_QKVHead["QKVHead"]
  C28_QKVHead : +norm
  C28_QKVHead : +rope
  C28_QKVHead : +value
  C28_QKVHead : +cosine
  C28_QKVHead : +sine
  C28_QKVHead : +round_intermediates
  class C29_VectorizeCandidate["VectorizeCandidate"]
  C29_VectorizeCandidate : +id
  C29_VectorizeCandidate : +rule
  C29_VectorizeCandidate : +axes
  C29_VectorizeCandidate : +lanes
  C29_VectorizeCandidate : +parameters
  C29_VectorizeCandidate : +facts
  class C30_DumpFlags["DumpFlags"]
  C30_DumpFlags : +NONE
  C30_DumpFlags : +IMPORT_OPS
  C30_DumpFlags : +PASS_IR
  C30_DumpFlags : +EGRAPH_COST
  C30_DumpFlags : +REWRITE
  C30_DumpFlags : +CALIBRATION
  class C31_DumpScope["DumpScope"]
  C31_DumpScope : +current()
  class C32_RewriteEffectPolicy["RewriteEffectPolicy"]
  C32_RewriteEffectPolicy : +PRESERVE
  C32_RewriteEffectPolicy : +ALLOW
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/diagnostics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1) | `flagmega.diagnostics` | 31 | 0 | 0 | 15 | 2 | 0 |
| [`src/flagmega/diagnostics/dump.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1) | `flagmega.diagnostics.dump` | 521 | 9 | 28 | 7 | 3 | 9 |
| [`src/flagmega/diagnostics/paths.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1) | `flagmega.diagnostics.paths` | 21 | 0 | 1 | 4 | 0 | 4 |
| [`src/flagmega/diagnostics/records.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L1) | `flagmega.diagnostics.records` | 33 | 1 | 1 | 2 | 1 | 1 |
| [`src/flagmega/diagnostics/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L1) | `flagmega.diagnostics.session` | 129 | 2 | 5 | 1 | 3 | 4 |
| [`src/flagmega/egraph/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/__init__.py#L1) | `flagmega.egraph` | 31 | 0 | 0 | 2 | 4 | 0 |
| [`src/flagmega/egraph/extractor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L1) | `flagmega.egraph.extractor` | 418 | 4 | 13 | 2 | 5 | 16 |
| [`src/flagmega/egraph/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1) | `flagmega.egraph.graph` | 361 | 3 | 24 | 4 | 2 | 12 |
| [`src/flagmega/egraph/matcher.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L1) | `flagmega.egraph.matcher` | 210 | 1 | 9 | 2 | 9 | 14 |
| [`src/flagmega/egraph/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L1) | `flagmega.egraph.rewriter` | 361 | 4 | 14 | 1 | 8 | 16 |
| [`src/flagmega/evaluator/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/__init__.py#L1) | `flagmega.evaluator` | 87 | 0 | 0 | 1 | 23 | 0 |
| [`src/flagmega/evaluator/backends/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/__init__.py#L1) | `flagmega.evaluator.backends` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/backends/numpy_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L1) | `flagmega.evaluator.backends` | 319 | 2 | 16 | 2 | 7 | 7 |
| [`src/flagmega/evaluator/backends/torch_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1) | `flagmega.evaluator.backends` | 531 | 4 | 22 | 4 | 9 | 17 |
| [`src/flagmega/evaluator/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/__init__.py#L1) | `flagmega.evaluator.core` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/core/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1) | `flagmega.evaluator.core` | 223 | 2 | 17 | 4 | 4 | 4 |
| [`src/flagmega/evaluator/core/cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L1) | `flagmega.evaluator.core` | 51 | 2 | 4 | 1 | 2 | 1 |
| [`src/flagmega/evaluator/core/dump.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L1) | `flagmega.evaluator.core` | 174 | 1 | 7 | 1 | 3 | 7 |
| [`src/flagmega/evaluator/core/materialization_contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/materialization_contract.py#L1) | `flagmega.evaluator.core` | 29 | 0 | 0 | 0 | 1 | 0 |
| [`src/flagmega/evaluator/core/recipe_scope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/recipe_scope.py#L1) | `flagmega.evaluator.core` | 23 | 0 | 1 | 2 | 1 | 5 |
| [`src/flagmega/evaluator/core/result.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L1) | `flagmega.evaluator.core` | 25 | 1 | 1 | 2 | 0 | 1 |
| [`src/flagmega/evaluator/core/support.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L1) | `flagmega.evaluator.core` | 138 | 2 | 6 | 3 | 5 | 6 |
| [`src/flagmega/evaluator/math_ref/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/__init__.py#L1) | `flagmega.evaluator.math_ref` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/__init__.py#L1) | `flagmega.evaluator.math_ref` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/activation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L1) | `flagmega.evaluator.math_ref` | 70 | 0 | 6 | 2 | 0 | 1 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L1) | `flagmega.evaluator.math_ref` | 42 | 0 | 4 | 1 | 0 | 1 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/l2.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/l2.py#L1) | `flagmega.evaluator.math_ref` | 32 | 0 | 2 | 1 | 0 | 2 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/log.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/log.py#L1) | `flagmega.evaluator.math_ref` | 22 | 0 | 2 | 1 | 0 | 2 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L1) | `flagmega.evaluator.math_ref` | 53 | 0 | 3 | 1 | 0 | 4 |
| [`src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L1) | `flagmega.evaluator.math_ref` | 71 | 0 | 3 | 1 | 0 | 3 |
| [`src/flagmega/evaluator/math_ref/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/__init__.py#L1) | `flagmega.evaluator.math_ref` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L1) | `flagmega.evaluator.math_ref` | 130 | 0 | 7 | 3 | 1 | 9 |
| [`src/flagmega/evaluator/math_ref/quantized/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L1) | `flagmega.evaluator.math_ref` | 294 | 0 | 16 | 1 | 4 | 11 |
| [`src/flagmega/evaluator/providers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L1) | `flagmega.evaluator.providers` | 104 | 2 | 8 | 3 | 22 | 4 |
| [`src/flagmega/evaluator/providers/builtin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L1) | `flagmega.evaluator.providers` | 81 | 0 | 10 | 1 | 3 | 2 |
| [`src/flagmega/evaluator/providers/distributed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L1) | `flagmega.evaluator.providers` | 84 | 0 | 3 | 1 | 4 | 8 |
| [`src/flagmega/evaluator/providers/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/fusion.py#L1) | `flagmega.evaluator.providers` | 52 | 0 | 2 | 1 | 4 | 4 |
| [`src/flagmega/evaluator/providers/math.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L1) | `flagmega.evaluator.providers` | 303 | 0 | 20 | 1 | 12 | 8 |
| [`src/flagmega/evaluator/providers/nn/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/__init__.py#L1) | `flagmega.evaluator.providers` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/evaluator/providers/nn/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L1) | `flagmega.evaluator.providers` | 981 | 0 | 28 | 2 | 19 | 14 |
| [`src/flagmega/evaluator/providers/nn/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L1) | `flagmega.evaluator.providers` | 35 | 0 | 4 | 1 | 1 | 1 |
| [`src/flagmega/evaluator/providers/nn/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/embedding.py#L1) | `flagmega.evaluator.providers` | 22 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/evaluator/providers/nn/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L1) | `flagmega.evaluator.providers` | 114 | 0 | 5 | 1 | 6 | 4 |
| [`src/flagmega/evaluator/providers/nn/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L1) | `flagmega.evaluator.providers` | 492 | 0 | 22 | 1 | 15 | 13 |
| [`src/flagmega/evaluator/providers/nn/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L1) | `flagmega.evaluator.providers` | 283 | 0 | 12 | 1 | 12 | 9 |
| [`src/flagmega/evaluator/providers/nn/quantized.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L1) | `flagmega.evaluator.providers` | 366 | 0 | 14 | 2 | 9 | 8 |
| [`src/flagmega/evaluator/providers/nn/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L1) | `flagmega.evaluator.providers` | 637 | 0 | 28 | 2 | 20 | 18 |
| [`src/flagmega/evaluator/providers/nn/residual.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L1) | `flagmega.evaluator.providers` | 387 | 0 | 19 | 1 | 12 | 9 |
| [`src/flagmega/evaluator/providers/nn/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/sampling.py#L1) | `flagmega.evaluator.providers` | 17 | 0 | 1 | 1 | 1 | 1 |
| [`src/flagmega/evaluator/providers/nn/tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L1) | `flagmega.evaluator.providers` | 208 | 0 | 15 | 1 | 2 | 6 |
| [`src/flagmega/evaluator/providers/shapes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/shapes.py#L1) | `flagmega.evaluator.providers` | 23 | 0 | 1 | 1 | 2 | 1 |
| [`src/flagmega/evaluator/providers/tensor_helpers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1) | `flagmega.evaluator.providers` | 100 | 0 | 5 | 6 | 4 | 6 |
| [`src/flagmega/evaluator/providers/tensors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L1) | `flagmega.evaluator.providers` | 180 | 0 | 14 | 1 | 7 | 3 |
| [`src/flagmega/evaluator/providers/tir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L1) | `flagmega.evaluator.providers` | 43 | 0 | 3 | 1 | 1 | 4 |
| [`src/flagmega/rules/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1) | `flagmega.rules` | 25 | 0 | 0 | 67 | 4 | 0 |
| [`src/flagmega/rules/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1) | `flagmega.rules.core` | 139 | 5 | 7 | 11 | 3 | 7 |
| [`src/flagmega/rules/fusion_rewrite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/fusion_rewrite.py#L1) | `flagmega.rules.fusion_rewrite` | 14 | 0 | 1 | 1 | 3 | 1 |
| [`src/flagmega/rules/neutral/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1) | `flagmega.rules.neutral` | 47 | 0 | 0 | 4 | 18 | 0 |
| [`src/flagmega/rules/neutral/algebraic/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/__init__.py#L1) | `flagmega.rules.neutral` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/rules/neutral/algebraic/commute_cast_view.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L1) | `flagmega.rules.neutral` | 110 | 0 | 4 | 1 | 8 | 14 |
| [`src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L1) | `flagmega.rules.neutral` | 141 | 0 | 3 | 3 | 8 | 16 |
| [`src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py#L1) | `flagmega.rules.neutral` | 28 | 0 | 1 | 1 | 3 | 2 |
| [`src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L1) | `flagmega.rules.neutral` | 38 | 0 | 2 | 2 | 3 | 2 |
| [`src/flagmega/rules/neutral/algebraic/fold_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_cast.py#L1) | `flagmega.rules.neutral` | 40 | 0 | 1 | 2 | 4 | 7 |
| [`src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L1) | `flagmega.rules.neutral` | 31 | 0 | 2 | 2 | 3 | 1 |
| [`src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py#L1) | `flagmega.rules.neutral` | 49 | 0 | 1 | 1 | 4 | 4 |
| [`src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L1) | `flagmega.rules.neutral` | 80 | 0 | 4 | 2 | 7 | 5 |
| [`src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L1) | `flagmega.rules.neutral` | 136 | 0 | 4 | 2 | 6 | 15 |
| [`src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L1) | `flagmega.rules.neutral` | 68 | 0 | 2 | 2 | 5 | 2 |
| [`src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py#L1) | `flagmega.rules.neutral` | 60 | 0 | 1 | 1 | 4 | 11 |
| [`src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py#L1) | `flagmega.rules.neutral` | 23 | 0 | 1 | 1 | 3 | 3 |
| [`src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py#L1) | `flagmega.rules.neutral` | 25 | 0 | 1 | 2 | 4 | 4 |
| [`src/flagmega/rules/neutral/algebraic/fold_tensor_views.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_tensor_views.py#L1) | `flagmega.rules.neutral` | 37 | 0 | 1 | 1 | 3 | 5 |
| [`src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L1) | `flagmega.rules.neutral` | 113 | 0 | 3 | 3 | 7 | 11 |
| [`src/flagmega/rules/neutral/algebraic/promote_auto_packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/promote_auto_packing.py#L1) | `flagmega.rules.neutral` | 47 | 0 | 2 | 1 | 8 | 1 |
| [`src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L1) | `flagmega.rules.neutral` | 59 | 0 | 3 | 2 | 6 | 3 |
| [`src/flagmega/rules/neutral/fusion/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/__init__.py#L1) | `flagmega.rules.neutral` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/rules/neutral/fusion/decompose_layer_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_layer_norm.py#L1) | `flagmega.rules.neutral` | 51 | 0 | 1 | 1 | 5 | 2 |
| [`src/flagmega/rules/neutral/fusion/decompose_rms_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm.py#L1) | `flagmega.rules.neutral` | 79 | 0 | 1 | 1 | 5 | 4 |
| [`src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py#L1) | `flagmega.rules.neutral` | 120 | 0 | 2 | 1 | 4 | 11 |
| [`src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py#L1) | `flagmega.rules.neutral` | 34 | 0 | 1 | 1 | 4 | 2 |
| [`src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L1) | `flagmega.rules.neutral` | 98 | 0 | 3 | 1 | 7 | 14 |
| [`src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L1) | `flagmega.rules.neutral` | 274 | 2 | 9 | 2 | 8 | 12 |
| [`src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py#L1) | `flagmega.rules.neutral` | 43 | 0 | 1 | 1 | 2 | 7 |
| [`src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py#L1) | `flagmega.rules.neutral` | 31 | 0 | 1 | 1 | 4 | 4 |
| [`src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py#L1) | `flagmega.rules.neutral` | 46 | 0 | 1 | 1 | 5 | 7 |
| [`src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L1) | `flagmega.rules.neutral` | 120 | 0 | 3 | 1 | 7 | 15 |
| [`src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py#L1) | `flagmega.rules.neutral` | 74 | 0 | 1 | 2 | 6 | 15 |
| [`src/flagmega/rules/neutral/fusion/fuse_wide_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_wide_glu.py#L1) | `flagmega.rules.neutral` | 41 | 0 | 1 | 1 | 4 | 5 |
| [`src/flagmega/rules/neutral/helpers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/__init__.py#L1) | `flagmega.rules.neutral` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/rules/neutral/helpers/qkv_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L1) | `flagmega.rules.neutral` | 67 | 1 | 3 | 1 | 3 | 6 |
| [`src/flagmega/rules/neutral/helpers/utility.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1) | `flagmega.rules.neutral` | 78 | 0 | 4 | 59 | 2 | 6 |
| [`src/flagmega/rules/region.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L1) | `flagmega.rules.region` | 83 | 0 | 3 | 1 | 3 | 17 |
| [`src/flagmega/rules/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1) | `flagmega.rules.rewriter` | 309 | 1 | 8 | 9 | 10 | 16 |
| [`src/flagmega/rules/vectorize.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L1) | `flagmega.rules.vectorize` | 68 | 3 | 7 | 3 | 2 | 2 |

## Module inventory

??? note "src/flagmega/diagnostics/__init__.py"

    [`src/flagmega/diagnostics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.diagnostics.session`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L1)

??? note "src/flagmega/diagnostics/dump.py"

    [`src/flagmega/diagnostics/dump.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)

    Hierarchical, flag-controlled compiler dumps inspired by nncase.

    **Classes**

    - [`DumpFlags`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L37) · Bases `IntFlag` · Categories compatible with the nncase dump flag model.
        - Fields `NONE = 0`, `IMPORT_OPS = 1 << 1`, `PASS_IR = 1 << 2`, `EGRAPH_COST = 1 << 3`, `REWRITE = 1 << 4`, `CALIBRATION = 1 << 5`, `EVALUATOR = 1 << 6`, `COMPILE = 1 << 7`, `TILING = 1 << 8`, `SCHEDULE = 1 << 9`, `CODEGEN = 1 << 10`, `Nothing = NONE`, `ImportOps = IMPORT_OPS`, `PassIR = PASS_IR`, `EGraphCost = EGRAPH_COST`, `Rewrite = REWRITE`, `Calibration = CALIBRATION`, `Evaluator = EVALUATOR`, `Compile = COMPILE`, `Tiling = TILING`, `Schedule = SCHEDULE`, `CodeGen = CODEGEN`
    - [`DumpRecord`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L122)
        - Fields `category: str`, `function: str`, `relative_path: str`, `companion_path: str`, `dialect: str`, `stage: str`, `semantic_hash: str`, `module_semantic_hash: str`
        - [`to_data(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L132) · C901 1
    - [`ArtifactRecord`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L146) · Indexed non-IR diagnostic output (dot/cost/value/schedule/codegen).
        - Fields `category: str`, `kind: str`, `producer: str`, `relative_path: str`, `size: int`, `sha256: str`, `source_semantic_hash: str | None = None`
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L157) · C901 1
    - [`FunctionDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L170)
        - Fields `function: str`, `checkpoint: Path`, `text_dump: Path`, `semantic_hash: str`
        - [`to_data(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L176) · C901 1
    - [`ModuleDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L186)
        - Fields `directory: Path`, `functions: tuple[FunctionDump, ...]`
        - [`function(self, name: str) -> FunctionDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L190) · C901 2
    - [`_RenderedFunctionDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L198)
        - Fields `owner: IRModule`, `source: str`, `companion: str`, `suffix: str`, `semantic_hash: str`
    - [`DumpManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L206) · Own the dump tree, inherited flags, and machine-readable index.
        - [`__init__(self, directory: str | Path | None, flags: DumpFlags=DumpFlags.NONE) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L209) · C901 2
        - [`root(self) -> Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L226) · C901 1
        - [`records(self) -> tuple[DumpRecord, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L230) · C901 1
        - [`artifacts(self) -> tuple[ArtifactRecord, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L234) · C901 1
        - [`_record(self, record: DumpRecord) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L237) · C901 2
        - [`_record_artifact(self, record: ArtifactRecord) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L251) · C901 3
        - [`_render_function(self, module: IRModule, function_name: str, function_index: int) -> _RenderedFunctionDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L265) · C901 4
    - [`Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L316) · A path-scoped dump writer; child flags can only restrict the parent.
        - Fields `manager: DumpManager`, `relative_directory: Path`, `flags: DumpFlags`, `create_sub_dummper = create_sub_dumper`
        - [`directory(self) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L324) · C901 2
        - [`is_enabled(self, flags: DumpFlags) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L329) · C901 1
        - [`create_sub_dumper(self, subdirectory: str | Path, flags: DumpFlags | None=None) -> Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L332) · C901 1
        - [`dump_module(self, module: IRModule, prefix: str, *, category: DumpFlags) -> ModuleDump | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L340) · C901 3
        - [`open_file(self, relative_path: str | Path, mode: str='w', **kwargs: object) -> IO[object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L377) · C901 2
        - [`open_artifact(self, relative_path: str | Path, mode: str='w', *, category: DumpFlags, kind: str, producer: str, source_semantic_hash: str | None=None, **kwargs: object) -> Iterator[IO[object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L385) · C901 3 · Write and checksum one flag-gated non-IR diagnostic artifact.
    - [`DumpScope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L429) · Bases `AbstractContextManager[Dumper]` · Context-local hierarchical dumper, matching nncase's DumpScope model.
        - [`__init__(self, dumper_or_subdirectory: Dumper | str | Path, flags: DumpFlags | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L432) · C901 1
        - [`current() -> Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L446) · C901 2
        - [`__enter__(self) -> Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L452) · C901 1
        - [`__exit__(self, exc_type: object, exc_value: object, traceback: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L456) · C901 2

    **Functions and methods**

    - [`parse_dump_flags(value: str | DumpFlags | int | None) -> DumpFlags`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L88) · C901 9 · Parse a comma/pipe separated CLI spelling into :class:`DumpFlags`.
    - [`dump_flags_text(flags: DumpFlags) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L115) · C901 2
    - [`_safe_relative(path: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L461) · C901 2
    - [`_flag_name(flag: DumpFlags) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L468) · C901 3
    - [`_file_name(name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L475) · C901 2
    - [`_atomic_text(destination: Path, source: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L481) · C901 2
    - [`_atomic_json(destination: Path, value: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L498) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics.paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.serde.print_weights`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/serde/print_weights.py#L1)

??? note "src/flagmega/diagnostics/paths.py"

    [`src/flagmega/diagnostics/paths.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1)

    Lossless diagnostic path components, independent from IR symbol spelling.

    **Functions and methods**

    - [`encode_file_component(name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L8) · C901 4

??? note "src/flagmega/diagnostics/records.py"

    [`src/flagmega/diagnostics/records.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L1)

    Structured records from compiler passes.

    **Classes**

    - [`PassExecution`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L11)
        - Fields `index: int`, `name: str`, `input_semantic_hash: str`, `output_semantic_hash: str`, `elapsed_ms: float`, `before_dump: str | None`, `after_dump: str | None`, `before_functions: tuple[FunctionDump, ...] = ()`, `after_functions: tuple[FunctionDump, ...] = ()`
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L22) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)

??? note "src/flagmega/diagnostics/session.py"

    [`src/flagmega/diagnostics/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L1)

    Per-compile diagnostic, pass dump, and checkpoint ownership.

    **Classes**

    - [`StageReport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L23)
        - Fields `stage: str`, `input_semantic_hash: str`, `output_semantic_hash: str`, `elapsed_ms: float`, `checkpoint: str | None`, `text_dump: str | None = None`, `before_checkpoint: str | None = None`, `before_text_dump: str | None = None`, `after_checkpoint: str | None = None`, `after_text_dump: str | None = None`, `pass_executions: tuple[PassExecution, ...] = ()`
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L36) · C901 1
    - [`DiagnosticSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L52)
        - [`__init__(self, work_dir: str | Path | None=None, *, dump_flags: DumpFlags=DumpFlags.NONE) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L53) · C901 2
        - [`create_pass_manager_dumper(self, name: str) -> Dumper`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L66) · C901 1
        - [`record(self, stage_name: str, source: IRModule, result: IRModule, started: float, *, dump_name: str | None=None, pass_executions: tuple[PassExecution, ...]=()) -> StageReport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L69) · C901 4

    **Functions and methods**

    - [`_write_manifest(destination: Path, reports: list[StageReport]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/session.py#L117) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.diagnostics.records`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/records.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/egraph/__init__.py"

    [`src/flagmega/egraph/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/__init__.py#L1)

    Typed equality saturation for pure FlagMega IR islands.

    **Internal imports**

    - [`flagmega.egraph.extractor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L1)
    - [`flagmega.egraph.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1)
    - [`flagmega.egraph.matcher`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L1)
    - [`flagmega.egraph.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L1)

??? note "src/flagmega/egraph/extractor.py"

    [`src/flagmega/egraph/extractor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L1)

    OR-Tools CP-SAT extraction for FlagMega e-graphs.

    **Classes**

    - [`ForcedChoice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L24) · A user/agent-selected representative that becomes a SAT constraint.
        - Fields `source_node: str`, `node: Node`
    - [`ExtractionResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L32)
        - Fields `module: IRModule`, `status: str`, `objective: float`, `costs: Mapping[ENode, float]`, `picks: Mapping[ENode, bool]`, `cost_model: str`
    - [`EGraphExtractor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L41) · Globally extract a minimum-cost acyclic expression DAG with CP-SAT.
        - Fields `_COST_SCALE = 1000000`
        - [`__init__(self, graph: EGraph, module: IRModule, *, cost: NodeCost | None=None, cost_model: str | None=None, forced: tuple[ForcedChoice, ...]=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L52) · C901 2
        - [`extract(self) -> ExtractionResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L71) · C901 16
        - [`_node_cost(self, node: ENode) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L195) · C901 2
        - [`_resolve_choice(self, choice: ForcedChoice, class_map: Mapping[int, EClassView]) -> ENode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L204) · C901 3
    - [`_CostCallback`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L226) · Adapter because OR-Tools requires callbacks to inherit its runtime type.
        - [`__new__(cls, cp_model, variables, costs, stream)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L229) · C901 4

    **Functions and methods**

    - [`_materialize(graph: EGraph, module: IRModule, picks: Mapping[ENode, bool]) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L247) · C901 16
    - [`_index_selected_representatives(graph, picks, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L343) · C901 6
    - [`_emit_eager_roots(module, emit_original, graph, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L360) · C901 5
    - [`_attrs_key(node: Node) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L378) · C901 1
    - [`_write_costs(stream: IO[str], classes: tuple[EClassView, ...], costs: Mapping[ENode, float]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L382) · C901 3
    - [`_load_cp_model()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L391) · C901 2
    - [`_positive_env_float(name: str, default: float) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L402) · C901 2
    - [`_positive_env_int(name: str, default: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L410) · C901 2

    **Internal imports**

    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.egraph.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)

??? note "src/flagmega/egraph/graph.py"

    [`src/flagmega/egraph/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1)

    Typed congruence graph used by FlagMega equality saturation.

    **Classes**

    - [`ENode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L25) · An expression operator whose operands are e-classes.
        - Fields `op: str`, `children: tuple[int, ...]`, `attrs_key: str`, `source_node: str`, `node: Node = field(compare=False, hash=False, repr=False)`, `ordinal: int = field(compare=False, hash=False, default=0)`, `original: bool = field(compare=False, hash=False, default=False)`
        - [`key(self) -> tuple[str, tuple[int, ...], str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L37) · C901 1
    - [`EClassView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L42)
        - Fields `id: int`, `type: IRType`, `nodes: tuple[ENode, ...]`
    - [`EGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L48) · Bounded, typed e-graph for effect-free FlagMega expressions.
        - [`__init__(self, *, node_limit: int=10000, class_limit: int=5000) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L55) · C901 2
        - [`add_module(self, module: IRModule) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L69) · C901 5
        - [`_add_leaf(self, node: Node) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L79) · C901 1
        - [`add_node(self, node: Node, *, original: bool=False) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L93) · C901 2
        - [`add_equivalent(self, source_node_id: str, alternative: Node) -> tuple[int, ENode, bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L109) · C901 1 · Add ``alternative`` and union it with ``source_node_id``.
        - [`_add_enode(self, node: Node, children: tuple[int, ...], *, original: bool) -> tuple[int, ENode]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L119) · C901 3
        - [`_check_limits(self, node_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L154) · C901 3
        - [`node_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L161) · C901 1
        - [`find(self, class_id: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L164) · C901 2
        - [`union(self, lhs: int, rhs: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L170) · C901 3
        - [`rebuild(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L184) · C901 12 · Restore hash-consing after unions and close congruence.
        - [`class_for_node(self, node_id: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L232) · C901 2
        - [`has_node_id(self, node_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L239) · C901 1
        - [`source_nodes(self) -> tuple[Node, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L243) · C901 1 · Named expressions, including aliases removed by congruence.
        - [`classes(self) -> tuple[EClassView, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L247) · C901 1
        - [`class_view(self, class_id: int) -> EClassView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L254) · C901 1 · Return the canonical view for one e-class.
        - [`enodes(self) -> tuple[tuple[int, ENode], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L260) · C901 1
        - [`reachable(self, roots: Iterable[int]) -> tuple[EClassView, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L263) · C901 4
        - [`roots_for_module(self, module: IRModule) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L275) · C901 1
        - [`to_dot(self, *, roots: Iterable[int]=(), costs: Mapping[ENode, float] | None=None, picks: Mapping[ENode, bool] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L288) · C901 8 · Return a self-contained Graphviz representation.

    **Functions and methods**

    - [`runtime_boundary(node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L16) · C901 1
    - [`_dot_escape(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L333) · C901 1
    - [`attrs_key_for(node: Node) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L337) · C901 2 · Return the deterministic semantic leaf key used for hash-consing.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/egraph/matcher.py"

    [`src/flagmega/egraph/matcher.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L1)

    Structural pattern matching over e-classes, aligned with nncase EGraphMatcher.

    **Classes**

    - [`_Scope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L21)
        - Fields `matches: dict[Pattern, object] = field(default_factory=dict)`, `user_counts: dict[str, int] = field(default_factory=dict)`
        - [`clone(self) -> _Scope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L25) · C901 1
        - [`capture(self, pattern: Pattern, value: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L28) · C901 2

    **Functions and methods**

    - [`find_egraph_matches(graph: EGraph, pattern: Pattern, module: IRModule) -> tuple[MatchResult, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L39) · C901 5 · Return every match, exploring alternatives in every child e-class.
    - [`_match_class(graph: EGraph, class_id: int, pattern: Pattern, scope: _Scope, module: IRModule) -> list[_Scope]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L62) · C901 2
    - [`_match_enode(graph: EGraph, enode: ENode, pattern: Pattern, scope: _Scope, module: IRModule) -> list[_Scope]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L75) · C901 14
    - [`_match_call(graph: EGraph, enode: ENode, pattern: CallPattern, scope: _Scope, module: IRModule) -> list[_Scope]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L122) · C901 12
    - [`_same_identity(lhs: object, rhs: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L172) · C901 3
    - [`_user_counts(module: IRModule) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L185) · C901 5
    - [`_scope_signature(root: Node, matches: dict[Pattern, object]) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L196) · C901 4

    **Internal imports**

    - [`flagmega.egraph.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)
    - [`flagmega.pattern_match.pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/pattern.py#L1)
    - [`flagmega.pattern_match.result`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/result.py#L1)
    - [`flagmega.pattern_match.unary_chain_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1)
    - [`flagmega.pattern_match.vargs_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/vargs_pattern.py#L1)

??? note "src/flagmega/egraph/rewriter.py"

    [`src/flagmega/egraph/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L1)

    Equality saturation sessions shared by nncase-shaped EGraph passes.

    **Classes**

    - [`EGraphAlternative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L20)
        - Fields `rule: str`, `result: RewriteResult`, `cost: float`
        - [`node(self) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L26) · C901 1 · Compatibility view used by existing selector callbacks.
    - [`RewriteIteration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L33)
        - Fields `version_before: int`, `version_after: int`, `matches: tuple[tuple[str, int], ...]`
    - [`EGraphSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L42) · The graph state spanning Construct -&gt; rule passes -&gt; Extract.
        - [`__init__(self, *, node_limit: int=10000, class_limit: int=5000) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L45) · C901 1
        - [`construct(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L55) · C901 1
        - [`apply_rules(self, name: str, rules: tuple[RewriteRule, ...], *, cost: NodeCost | None=None, cost_model: str | None=None, selector: AlternativeSelector | None=None, max_iterations: int=32) -> tuple[RewriteIteration, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L67) · C901 16
        - [`extract(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L144) · C901 1
        - [`_apply_selected_once(self, _name: str, rules: tuple[RewriteRule, ...], cost: NodeCost | None, selector: AlternativeSelector) -> RewriteIteration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L155) · C901 8
        - [`_add_output(self, rule_name: str, source: Node, output: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L200) · C901 3
        - [`_add_result(self, rule_name: str, source: Node, result: RewriteResult) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L217) · C901 5
        - [`_module_view(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L239) · C901 1
        - [`_dump_iteration(self, iteration: RewriteIteration) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L245) · C901 4
        - [`_require_constructed(self) -> tuple[IRModule, EGraph]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L271) · C901 2
    - [`EGraphRewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L277) · Standalone compatibility facade over the three-pass lifecycle.
        - [`__init__(self, rules: Iterable[RewriteRule], *, cost: NodeCost | None=None, cost_model: str | None=None, selector: AlternativeSelector | None=None, node_limit: int=10000, class_limit: int=5000, max_iterations: int=32) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L280) · C901 1
        - [`rewrite(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L301) · C901 1

    **Functions and methods**

    - [`_verify_helpers(result: RewriteResult, root: Node, module: IRModule, graph: EGraph) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/rewriter.py#L318) · C901 6

    **Internal imports**

    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.egraph.extractor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/extractor.py#L1)
    - [`flagmega.egraph.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/graph.py#L1)
    - [`flagmega.egraph.matcher`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/egraph/matcher.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/evaluator/__init__.py"

    [`src/flagmega/evaluator/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/__init__.py#L1)

    Reference evaluator namespace.

    **Internal imports**

    - [`flagmega.abi.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1)
    - [`flagmega.abi.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/kda.py#L1)
    - [`flagmega.abi.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)
    - [`flagmega.abi.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L1)
    - [`flagmega.evaluator.backends.numpy_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L1)
    - [`flagmega.evaluator.backends.torch_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1)
    - [`flagmega.evaluator.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1)
    - [`flagmega.evaluator.core.cost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L1)
    - [`flagmega.evaluator.core.result`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L1)
    - [`flagmega.evaluator.core.support`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L1)
    - [`flagmega.evaluator.providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L1)
    - [`flagmega.evaluator.providers.nn.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L1)
    - [`flagmega.evaluator.providers.nn.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.embedding.token_embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/embedding/token_embedding.py#L1)
    - [`flagmega.ir.ops.nn.norm.rms_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/rms_norm.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.gated_delta_net`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/gated_delta_net.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.gdn_recurrent_core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/gdn_recurrent_core.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/kda.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/ple.py#L1)

??? note "src/flagmega/evaluator/backends/__init__.py"

    [`src/flagmega/evaluator/backends/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/__init__.py#L1)

??? note "src/flagmega/evaluator/backends/numpy_backend.py"

    [`src/flagmega/evaluator/backends/numpy_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L1)

    Bounded NumPy materialization for readonly representation recipes.

    **Classes**

    - [`NumpyStorageReader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L31) · Share checkpoint file mappings across independent representation recipes.
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L34) · C901 1
        - [`array(self, source: TensorByteRange, dtype, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L38) · C901 5
    - [`NumpyMaterializationContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L57)
        - [`__init__(self, module: IRModule, checkpoint: CheckpointStorage, *, recipe=None, storage_reader=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L58) · C901 2
        - [`storage_dtype(self, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L71) · C901 2
        - [`weight_value(self, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L88) · C901 4
        - [`_tensor_to_numpy(self, value, value_type: TensorType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L109) · C901 6
        - [`as_contiguous(self, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L139) · C901 1
        - [`pack(self, value, outer_rank, lanes, axes, old_lanes=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L142) · C901 5
        - [`full(self, value_type, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L180) · C901 3

    **Functions and methods**

    - [`iter_numpy_materialized_constant_assets(module: IRModule, checkpoint: CheckpointStorage, *, outputs: Iterable[str] | None=None) -> Iterator[tuple[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L198) · C901 5 · Materialize each requested recipe with bounded storage and lazy fallback.
    - [`materialize_numpy_recipe(module, recipe, checkpoint, *, storage_reader=None, outputs=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L227) · C901 6 · Evaluate requested outputs of one verified, closed recipe.
    - [`_validate_storage_value(node, value, context: NumpyMaterializationContext, *, value_type=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L264) · C901 7
    - [`_tensor_type(value_type) -> TensorType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L294) · C901 2
    - [`_physical_shape(value_type: TensorType) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L301) · C901 2
    - [`_shape_product(shape: tuple[int, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L308) · C901 2
    - [`_lane_count(value_type: TensorType) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L315) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.backends.torch_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1)
    - [`flagmega.evaluator.core.recipe_scope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/recipe_scope.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)

??? note "src/flagmega/evaluator/backends/torch_backend.py"

    [`src/flagmega/evaluator/backends/torch_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1)

    PyTorch reference evaluator for Qwen3.8 layer semantics.

    **Classes**

    - [`WeightResolver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L40) · Bases `Protocol`
        - [`resolve(self, node: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L41) · C901 1
    - [`CheckpointWeightResolver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L44)
        - [`__init__(self, checkpoint: CheckpointStorage, *, device: str='cpu', cache: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L45) · C901 1
        - [`resolve(self, node: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L57) · C901 3
    - [`DictWeightResolver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L66)
        - [`__init__(self, values: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L67) · C901 1
        - [`resolve(self, node: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L70) · C901 2
    - [`TorchEvaluator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L78)
        - [`__init__(self, weights: WeightResolver) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L79) · C901 1
        - [`run(self, module: IRModule, inputs: Mapping[str, Any]) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L82) · C901 1
        - [`run_with_trace(self, module: IRModule, inputs: Mapping[str, Any]) -> tuple[tuple[Any, ...], Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L85) · C901 1 · Evaluate and retain named intermediate values for semantic diagnostics.
        - [`run_result(self, module: IRModule, inputs: Mapping[str, Any], *, retain_trace: bool=True) -> EvaluationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L90) · C901 17 · Evaluate a verified module and return outputs with an immutable trace.

    **Functions and methods**

    - [`_evaluate_loop(node_arguments, node, module, context, evaluate_function)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L199) · C901 5
    - [`materialize_constant_assets(module: IRModule, weights: WeightResolver) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L245) · C901 1 · Evaluate frozen recipes without evaluating the runtime graph.
    - [`materialize_constant_recipe(module: IRModule, recipe, weights: WeightResolver, *, outputs=None) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L261) · C901 2 · Evaluate requested outputs of one verified recipe for the semantic backend.
    - [`iter_materialized_constant_assets(module: IRModule, weights: WeightResolver, *, outputs: Iterable[str] | None=None) -> Iterator[tuple[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L278) · C901 5 · Evaluate frozen assets one recipe at a time with bounded live storage.
    - [`_evaluate_constant_recipes(module: IRModule, context: EvaluationContext, outputs: dict[str, Any], dump_writer: EvaluatorDumpWriter) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L326) · C901 3
    - [`_evaluate_constant_recipe(recipe, context: EvaluationContext, dump_writer: EvaluatorDumpWriter, *, outputs=None) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L343) · C901 2 · Evaluate one frozen recipe without retaining another recipe's values.
    - [`validate_value_type(node: Node, value: Any, *, dimension_bindings: dict[str, int] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L367) · C901 1 · Validate one runtime value and bind repeated dynamic dimensions.
    - [`_validate_ir_value(value_type: IRType, value: Any, *, node_id: str, path: str, dimension_bindings: dict[str, int]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L384) · C901 15
    - [`_validate_tensor_value(value, path, node_id, value_type, dimension_bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L439) · C901 12
    - [`torch_dtype(dtype: DataType)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L491) · C901 3
    - [`physical_shape(value_type: TensorType) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L511) · C901 2
    - [`shape_product(shape: tuple[int, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L519) · C901 2
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L526) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1)
    - [`flagmega.evaluator.core.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L1)
    - [`flagmega.evaluator.core.recipe_scope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/recipe_scope.py#L1)
    - [`flagmega.evaluator.core.result`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L1)
    - [`flagmega.evaluator.core.support`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/evaluator/core/__init__.py"

    [`src/flagmega/evaluator/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/__init__.py#L1)

??? note "src/flagmega/evaluator/core/context.py"

    [`src/flagmega/evaluator/core/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1)

    Typed state shared by FlagMega evaluator backends and op definitions.

    **Classes**

    - [`EvaluationFrame`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L31) · One active op evaluation, restored when recursive evaluation returns.
        - Fields `node: Node`, `arguments: tuple[Any, ...]`, `evaluate: EvaluateCallback`
    - [`EvaluationContext`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L39) · Runtime evaluation context with nncase-style named argument access.
        - [`__init__(self, module: IRModule, *, torch: Any, inputs: Mapping[str, Any], weights: WeightResolver, constant_assets: Mapping[str, Any], type_nodes=None, retain_values: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L42) · C901 2
        - [`type_scope(self, nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L75) · C901 1
        - [`current_node(self) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L84) · C901 2
        - [`current_arguments(self) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L90) · C901 2
        - [`return_type(self) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L96) · C901 1
        - [`values(self) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L100) · C901 1 · Read-only live view of values memoized during this run.
        - [`call_scope(self, node: Node, arguments: tuple[Any, ...], evaluate: EvaluateCallback) -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L106) · C901 2 · Make ``node`` the current call and restore the parent on exit.
        - [`get_argument_value(self, definition: type[OpDefinition], parameter: ParameterInfo) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L122) · C901 4 · Return a current operand by its declaring ``ParameterInfo``.
        - [`evaluate(self, value: str | Node) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L147) · C901 2 · Evaluate an expression through the active visitor callback.
        - [`get_value(self, value: str | Node) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L155) · C901 2
        - [`record_value(self, node: Node, value: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L162) · C901 2
        - [`input_value(self, node: Node) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L166) · C901 2
        - [`weight_value(self, node: Node) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L173) · C901 3
        - [`constant_asset_value(self, node: Node) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L187) · C901 2
        - [`validate_value(self, node: Node, value: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L197) · C901 1
        - [`device(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L203) · C901 3 · The device new scalars should be created on, or None for default.
        - [`torch_dtype(self, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L217) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.backends.torch_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/evaluator/core/cost.py"

    [`src/flagmega/evaluator/core/cost.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L1)

    Coverage diagnostics for op-local cost/metric handlers.

    **Classes**

    - [`CostCoverageEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L14)
        - Fields `node_id: str`, `op: str`, `owner: str`, `cost: OpCost`
    - [`CostCoverage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L22) · Per-node estimates without collapsing unknown factors into zeros.
        - Fields `entries: tuple[CostCoverageEntry, ...]`
        - [`complete(self) -> tuple[CostCoverageEntry, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L28) · C901 1
        - [`partial(self) -> tuple[CostCoverageEntry, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L32) · C901 1
        - [`unknown(self) -> tuple[CostCoverageEntry, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L40) · C901 1

    **Functions and methods**

    - [`inspect_cost_coverage(module: IRModule) -> CostCoverage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/cost.py#L44) · C901 1

    **Internal imports**

    - [`flagmega.evaluator.core.support`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/evaluator/core/dump.py"

    [`src/flagmega/evaluator/core/dump.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L1)

    Flag-controlled evaluator argument/result dumps with tensor byte payloads.

    **Classes**

    - [`EvaluatorDumpWriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L18) · One evaluator-run dump scope; incomplete calls retain argument dumps.
        - [`__init__(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L21) · C901 2
        - [`before(self, function: str, node: Node, arguments: tuple[Any, ...]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L39) · C901 4
        - [`after(self, token: int, function: str, node: Node, value: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L74) · C901 2
        - [`_value(self, directory: str, name: str, value: Any, *, parents: tuple[str, ...]=()) -> object`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L90) · C901 7
        - [`_json(self, relative: str, payload: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L151) · C901 1

    **Functions and methods**

    - [`_file_name(name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L164) · C901 1
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/dump.py#L168) · C901 1

    **Internal imports**

    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.diagnostics.paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/evaluator/core/materialization_contract.py"

    [`src/flagmega/evaluator/core/materialization_contract.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/materialization_contract.py#L1)

    Public evaluator declarations for the numerical materialization contract.

    **Internal imports**

    - [`flagmega.abi.package.materialization_contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L1)

??? note "src/flagmega/evaluator/core/recipe_scope.py"

    [`src/flagmega/evaluator/core/recipe_scope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/recipe_scope.py#L1)

    Select requested outputs and their transitive dependencies in a closed recipe.

    **Functions and methods**

    - [`recipe_output_scope(recipe, outputs=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/recipe_scope.py#L8) · C901 5 · Preserve recipe output order and SSA order without changing its identity.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/evaluator/core/result.py"

    [`src/flagmega/evaluator/core/result.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L1)

    Structured reference-evaluator results.

    **Classes**

    - [`EvaluationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L14) · Outputs plus the immutable value trace produced by one evaluator run.
        - Fields `outputs: tuple[Any, ...]`, `trace: Mapping[str, Any]`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/result.py#L20) · C901 1

??? note "src/flagmega/evaluator/core/support.py"

    [`src/flagmega/evaluator/core/support.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L1)

    Static evaluator-handler coverage for executable module regions.

    **Classes**

    - [`EvaluationHandlerGap`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L18)
        - Fields `node_id: str`, `op: str`, `owner: str`
    - [`EvaluationSupport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L25) · Coverage report for every node that an evaluator run can execute.
        - Fields `supported_ops: tuple[str, ...]`, `visitor_handled_ops: tuple[str, ...]`, `gaps: tuple[EvaluationHandlerGap, ...]`
        - [`is_complete(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L33) · C901 1
        - [`require_complete(self, *, stage: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L36) · C901 2

    **Functions and methods**

    - [`inspect_evaluation_support(module: IRModule) -> EvaluationSupport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L49) · C901 4 · Inspect live entry/callee nodes and all eagerly materialized recipes.
    - [`executable_nodes(module: IRModule) -> tuple[tuple[Node, str], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L72) · C901 5 · Return nodes reachable by a reference run with their owning region.
    - [`_has_evaluate_handler(definition: type[OpDefinition]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L98) · C901 1
    - [`_live_function_nodes(module: IRModule) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/support.py#L108) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/evaluator/math_ref/__init__.py"

    [`src/flagmega/evaluator/math_ref/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/__init__.py#L1)

??? note "src/flagmega/evaluator/math_ref/fp_emulation/__init__.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/__init__.py#L1)

??? note "src/flagmega/evaluator/math_ref/fp_emulation/activation.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/activation.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L1)

    Independent scalar CUDA evaluation of declared activation arithmetic.

    **Functions and methods**

    - [`_accurate_silu()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L9) · C901 1
    - [`accurate_silu(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L21) · C901 1 · Use the exp/full-division expression declared by CUDA accurate SiLU.
    - [`_fast_silu()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L31) · C901 1
    - [`fast_silu(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L45) · C901 1 · Evaluate approximate CUDA exp and full division before the final cast.
    - [`_fast_sigmoid()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L55) · C901 1
    - [`fast_sigmoid(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L68) · C901 1 · Preserve CUDA approximate exp and full reciprocal division.

??? note "src/flagmega/evaluator/math_ref/fp_emulation/attention.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L1)

    Independent scalar CUDA evaluation of online attention arithmetic.

    **Functions and methods**

    - [`_probability()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L9) · C901 1
    - [`_inverse()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L24) · C901 1
    - [`probability(score, maximum)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L35) · C901 1 · Keep the FMA before exp2 and the later unnormalized BF16 store.
    - [`normalize(accumulator, denominator)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L40) · C901 1 · Apply the online softmax's approximate reciprocal after PV.

??? note "src/flagmega/evaluator/math_ref/fp_emulation/l2.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/l2.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/l2.py#L1)

    PyTorch pointwise reference for declared CUDA approximate L2 arithmetic.

    **Functions and methods**

    - [`_pointwise(reciprocal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/l2.py#L13) · C901 2
    - [`normalize(value, square_sum, *, reciprocal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/l2.py#L31) · C901 1

??? note "src/flagmega/evaluator/math_ref/fp_emulation/log.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/log.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/log.py#L1)

    PyTorch pointwise reference for the declared CUDA approximate log2.

    **Functions and methods**

    - [`_fast_log2()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/log.py#L9) · C901 1
    - [`log2(value, *, mode, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/log.py#L19) · C901 2

??? note "src/flagmega/evaluator/math_ref/fp_emulation/norm.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L1)

    Independent scalar FMA evaluation for tiled normalization statistics.

    **Functions and methods**

    - [`_cuda_square_fma()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L9) · C901 1
    - [`tiled_squares(value, *, axis, group, block, torch, traversal='forward')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L19) · C901 4
    - [`grouped_squares(value, *, axis, group, seed, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L43) · C901 2 · Seed one product, then accumulate the remaining columns with FP32 FMA.

??? note "src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py"

    [`src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L1)

    CPU construction of NVIDIA's finite-range FP32 rotary cache.

    **Functions and methods**

    - [`_fma(a, b, c)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L8) · C901 3
    - [`_system_fmaf()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L32) · C901 1
    - [`rotary_table(positions, frequencies, scaling, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L43) · C901 2

??? note "src/flagmega/evaluator/math_ref/quantized/__init__.py"

    [`src/flagmega/evaluator/math_ref/quantized/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/__init__.py#L1)

??? note "src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py"

    [`src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L1)

    IQ4/Q8 reference evaluator with explicit device-primitive oracle.

    **Functions and methods**

    - [`_ftz(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L22) · C901 1
    - [`_rz_add_half(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L26) · C901 2
    - [`_array(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L33) · C901 1
    - [`_result(a, context, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L42) · C901 1
    - [`evaluate_prepare(node, value, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L45) · C901 9
    - [`_dot(q8, weight, k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L83) · C901 5
    - [`evaluate_consumer(node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L110) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/evaluator/math_ref/quantized/routed_experts.py"

    [`src/flagmega/evaluator/math_ref/quantized/routed_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L1)

    NumPy semantics of the routed SM120 stages, with explicit CUDA fast-math oracles.

    **Functions and methods**

    - [`_ftz(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L24) · C901 1
    - [`_xor_sum(values, *, ftz=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L28) · C901 3
    - [`prepare_q8(values, reciprocal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L36) · C901 7 · The CUDA input-sum profile. The oracle maps vector FP32 d to rcp.approx.ftz(d).
    - [`swiglu(gate_up, silu)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L68) · C901 2
    - [`_half(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L75) · C901 1
    - [`decode_groups(rows, encoding, grid)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L79) · C901 4 · Return signed K32 codes, per-code integer scales, and FP32 block scales.
    - [`project_rows(weights, packets, encoding, grid=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L116) · C901 2 · Return the scaled INT32 group dots and the ABI's FP32 row reduction.
    - [`validate_ids(ids, num_experts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L133) · C901 2
    - [`_routes(layer, descriptors, offsets, ids, slot, expected_extent=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L140) · C901 7
    - [`_span(arena, offset, extent)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L160) · C901 2
    - [`gather(cold, descriptors, offsets, ids, layer, *, stage_slot_bytes=STAGE_SLOT_BYTES, expected_extent=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L166) · C901 3
    - [`project(resident, stage, descriptors, offsets, ids, packets, layer, *, gate_up, encoding, rows, grid=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L175) · C901 4
    - [`project_nvfp4(resident, stage, descriptors, offsets, ids, activation, layer, *, gate_up, rows, preactivated=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L194) · C901 7
    - [`_cuda_primitive(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L236) · C901 1
    - [`_evaluate_cuda_primitive(context, name, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L250) · C901 2
    - [`evaluate(node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L258) · C901 11

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.formats.host_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/host_fp8.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)

??? note "src/flagmega/evaluator/providers/__init__.py"

    [`src/flagmega/evaluator/providers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L1)

    Reference evaluation dispatch and built-in providers.

    **Classes**

    - [`EvaluateProviderRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L16)
        - Fields `evaluate_fusion = staticmethod(evaluate_fusion)`, `evaluate_fused_op = staticmethod(evaluate_fused_op)`
        - [`__init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L17) · C901 1
        - [`register(self, provider: EvaluateProvider) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L20) · C901 2
        - [`_inherited_provider(self, op_name: str) -> tuple[_FunctionProvider | None, type[OpDefinition] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L26) · C901 4
        - [`supports_op(self, op_name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L37) · C901 1
        - [`evaluate_op(self, op_name, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L40) · C901 3
    - [`_FunctionProvider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L54)
        - Fields `op_name: str`, `handler: Callable`
        - [`op_names(self) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L59) · C901 1
        - [`evaluate(self, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L62) · C901 1

    **Functions and methods**

    - [`register_builtin_providers(registry: EvaluateProviderRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L66) · C901 4

    **Internal imports**

    - [`flagmega.contracts.evaluator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/evaluator.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.providers.builtin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L1)
    - [`flagmega.evaluator.providers.distributed`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L1)
    - [`flagmega.evaluator.providers.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/fusion.py#L1)
    - [`flagmega.evaluator.providers.math`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L1)
    - [`flagmega.evaluator.providers.nn.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L1)
    - [`flagmega.evaluator.providers.nn.elementwise`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L1)
    - [`flagmega.evaluator.providers.nn.embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/embedding.py#L1)
    - [`flagmega.evaluator.providers.nn.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L1)
    - [`flagmega.evaluator.providers.nn.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L1)
    - [`flagmega.evaluator.providers.nn.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L1)
    - [`flagmega.evaluator.providers.nn.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L1)
    - [`flagmega.evaluator.providers.nn.recurrent`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L1)
    - [`flagmega.evaluator.providers.nn.residual`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L1)
    - [`flagmega.evaluator.providers.nn.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/sampling.py#L1)
    - [`flagmega.evaluator.providers.nn.tensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L1)
    - [`flagmega.evaluator.providers.shapes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/shapes.py#L1)
    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)
    - [`flagmega.evaluator.providers.tensors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L1)
    - [`flagmega.evaluator.providers.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/evaluator/providers/builtin.py"

    [`src/flagmega/evaluator/providers/builtin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L1)

    Reference evaluation for builtin operators.

    **Functions and methods**

    - [`evaluate_const_asset(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L12) · C901 1
    - [`evaluate_get_item(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L16) · C901 1
    - [`evaluate_none_value(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L20) · C901 1
    - [`evaluate_parameter_bank(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L24) · C901 1
    - [`evaluate_bank_get(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L28) · C901 1
    - [`evaluate_scalar_const(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L32) · C901 1
    - [`evaluate_splat_const(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L39) · C901 2
    - [`evaluate_tuple_value(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L54) · C901 1
    - [`evaluate_var(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L58) · C901 1
    - [`evaluate_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/builtin.py#L64) · C901 1

    **Internal imports**

    - [`flagmega.ir.ops.builtin.parameter_bank`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/parameter_bank.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/distributed.py"

    [`src/flagmega/evaluator/providers/distributed.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L1)

    Reference evaluation for distributed operators.

    **Functions and methods**

    - [`evaluate_boxing(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L15) · C901 1
    - [`evaluate_materialize_local_shards(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L19) · C901 8
    - [`evaluate_sharded_view(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/distributed.py#L76) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)

??? note "src/flagmega/evaluator/providers/fusion.py"

    [`src/flagmega/evaluator/providers/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/fusion.py#L1)

    Reference evaluation of ordinary SSA fusion bodies and fused operations.

    **Functions and methods**

    - [`evaluate_fusion(fusion, value, context, input_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/fusion.py#L13) · C901 2
    - [`evaluate_fused_op(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/fusion.py#L27) · C901 4

    **Internal imports**

    - [`flagmega.evaluator.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)

??? note "src/flagmega/evaluator/providers/math.py"

    [`src/flagmega/evaluator/providers/math.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L1)

    Reference evaluation for math operators.

    **Functions and methods**

    - [`evaluate_add(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L21) · C901 1
    - [`evaluate_pack_int8_projection_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L25) · C901 1
    - [`evaluate_block_scaled_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L37) · C901 8
    - [`evaluate_div(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L101) · C901 1
    - [`evaluate_exp(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L105) · C901 1
    - [`evaluate_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L110) · C901 4
    - [`evaluate_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L123) · C901 1
    - [`evaluate_packed_block_scaled_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L127) · C901 1
    - [`evaluate_packed_dense_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L145) · C901 1
    - [`evaluate_reduce_sum(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L157) · C901 5
    - [`evaluate_sigmoid(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L178) · C901 1
    - [`evaluate_vectorized_binary(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L183) · C901 7
    - [`evaluate_vectorized_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L210) · C901 5
    - [`evaluate_vectorized_unary(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L229) · C901 1
    - [`evaluate_silu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L235) · C901 2
    - [`evaluate_iq4_q8_common(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L243) · C901 1
    - [`evaluate_q8_1_prepare(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L248) · C901 1
    - [`evaluate_q6_k_q8_1_prepare(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L253) · C901 1 · Pack signed Q8 codes followed by the half-rounded FP32 scales.
    - [`evaluate_scale(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L268) · C901 1
    - [`evaluate_signed_root_sigmoid(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/math.py#L273) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.activation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L1)
    - [`flagmega.evaluator.math_ref.quantized.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.math.vectorized_binary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/vectorized_binary.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/__init__.py"

    [`src/flagmega/evaluator/providers/nn/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/__init__.py#L1)

??? note "src/flagmega/evaluator/providers/nn/attention.py"

    [`src/flagmega/evaluator/providers/nn/attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L1)

    Reference evaluation for attention operators.

    **Functions and methods**

    - [`evaluate_dsa_paged_attention_gated(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L35) · C901 1
    - [`evaluate_mla_projection(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L45) · C901 2
    - [`evaluate_rms_norm_ro_pe(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L65) · C901 6
    - [`evaluate_ro_pe(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L99) · C901 1
    - [`_evaluate_paged_attention(cls, node, arguments, context, *, probability_rounding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L105) · C901 2
    - [`evaluate_paged_attention(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L130) · C901 1
    - [`paged_attention_scalar_value(query_value, query_type, state, layer_id_value, *, scale: float, layout: tuple[str, str, str], context, probability_rounding='normalized', softmax_block_size=64, softmax_traversal='forward')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L137) · C901 6 · Evaluate attention as scalar elements, independent of vector packing.
    - [`_online_fp16_row(torch, query, keys, values, length, scale, block)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L185) · C901 2 · One query row's attention with the online softmax in FP16 (llama.cpp's flash-attention form).
    - [`_attend_query_chunk(query_value, key_history, value_history, *, scale, context, probability_rounding, softmax_block_size, softmax_traversal)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L210) · C901 14
    - [`evaluate_rotary_cache_table(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L292) · C901 1
    - [`evaluate_dsa_indexer(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L298) · C901 6
    - [`evaluate_dsa_paged_attention(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L385) · C901 10
    - [`evaluate_qsa_indexer(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L440) · C901 4
    - [`_evaluate_qsa_row(torch, query, state, layer, norm, attrs, length, *, rank_length=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L459) · C901 3
    - [`evaluate_gqa_decode_attn(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L493) · C901 2
    - [`evaluate_rotary_embedding(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L517) · C901 8
    - [`evaluate_qkv_rope_with_cache(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L569) · C901 4
    - [`evaluate_update_paged_attention_kv_cache(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L709) · C901 4
    - [`evaluate_update_paged_attention_kv_cache_pair(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L741) · C901 3
    - [`evaluate_sm90_pdl_frontend_rms_qkv_proj(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L760) · C901 3
    - [`evaluate_sm90_pdl_frontend_rope_kv_cache_gqa_decode(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L780) · C901 4
    - [`evaluate_qwen3_paged_attention(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L815) · C901 1
    - [`qwen3_paged_attention(hidden, state, q_weight, k_weight, v_weight, q_norm_weight, k_norm_weight, output_weight, *, layer_id: int, num_attention_heads: int, num_key_value_heads: int, head_dim: int, epsilon: float, rope_theta: float, advance_sequence: bool=True, torch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L836) · C901 5
    - [`_rms_norm(value, weight, epsilon: float)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L898) · C901 1
    - [`torch_rsqrt(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L903) · C901 1
    - [`_apply_rope(value, *, position: int, theta: float)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L909) · C901 1
    - [`evaluate_packed_qwen3_paged_attention(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L923) · C901 1
    - [`evaluate_paged_attention_split(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/attention.py#L957) · C901 1

    **Internal imports**

    - [`flagmega.abi.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/dsa_indexer.py#L1)
    - [`flagmega.abi.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)
    - [`flagmega.abi.states.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ragged.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/attention.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.rotary_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/rotary_cache.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)
    - [`flagmega.ir.ops.nn.attention.attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/attention_layout.py#L1)
    - [`flagmega.ir.ops.nn.attention.dsa_paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/dsa_paged_attention.py#L1)
    - [`flagmega.ir.ops.nn.attention.head_window`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/head_window.py#L1)
    - [`flagmega.ir.ops.nn.attention.qkv_rope_with_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/qkv_rope_with_cache.py#L1)
    - [`flagmega.ir.ops.nn.attention.rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rope.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.schemas.paged_attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/paged_attention_layout.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/elementwise.py"

    [`src/flagmega/evaluator/providers/nn/elementwise.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L1)

    Reference evaluation for elementwise operators.

    **Functions and methods**

    - [`evaluate_softmax(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L8) · C901 1
    - [`evaluate_elu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L13) · C901 1
    - [`_torch_sign(x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L20) · C901 1
    - [`evaluate_ple_gate_arm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/elementwise.py#L24) · C901 1

    **Internal imports**

    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)

??? note "src/flagmega/evaluator/providers/nn/embedding.py"

    [`src/flagmega/evaluator/providers/nn/embedding.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/embedding.py#L1)

    Reference evaluation for embedding operators.

    **Functions and methods**

    - [`evaluate_embedding(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/embedding.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.ir.ops.nn.embedding.token_embedding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/embedding/token_embedding.py#L1)

??? note "src/flagmega/evaluator/providers/nn/matmul.py"

    [`src/flagmega/evaluator/providers/nn/matmul.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L1)

    Reference evaluation for matmul operators.

    **Functions and methods**

    - [`evaluate_dense_mat_mul_glu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L17) · C901 4
    - [`evaluate_interleaved_projection(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L31) · C901 1
    - [`evaluate_packed_dense_mat_mul_glu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L47) · C901 4
    - [`evaluate_partitioned_linear(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L64) · C901 4
    - [`evaluate_qkv_parallel_linear(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/matmul.py#L86) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)
    - [`flagmega.ir.ops.nn.matmul.qkv_parallel_linear`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/matmul/qkv_parallel_linear.py#L1)
    - [`flagmega.ir.ops.tensors.k_major`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/k_major.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/moe.py"

    [`src/flagmega/evaluator/providers/nn/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L1)

    Reference evaluation for moe operators.

    **Functions and methods**

    - [`evaluate_partitioned_sparse_experts_down(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L31) · C901 5
    - [`evaluate_group_routes(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L53) · C901 2
    - [`evaluate_routed_bank_down(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L69) · C901 4
    - [`evaluate_routed_bank_gate_up(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L102) · C901 6
    - [`evaluate_router_staged_top_k(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L138) · C901 1
    - [`evaluate_sparse_experts(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L143) · C901 1
    - [`evaluate_sparse_experts_combine(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L157) · C901 1
    - [`evaluate_sparse_experts_dispatch(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L161) · C901 1
    - [`_grouped_q4(values, input_type, output_type, attrs, context, *, gate_up)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L166) · C901 11 · Decode a selected Q4_0 expert only once per prefill chunk.
    - [`evaluate_sparse_experts_down(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L219) · C901 2
    - [`evaluate_sparse_experts_gate_up(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L227) · C901 2
    - [`evaluate_staged_routing(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L235) · C901 13
    - [`evaluate_routed_experts(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L289) · C901 1
    - [`_decode_bank(weight, encoding, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L294) · C901 1
    - [`quantized_moe_decode(*, value, router_weight, gate_weight, up_weight, down_weight, attrs, torch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L302) · C901 3
    - [`quantized_moe_shared_decode(*, value, router_weight, gate_weight, up_weight, down_weight, shared_gate_weight, shared_up_weight, shared_down_weight, shared_gate_row, attrs, context=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L327) · C901 2 · Reference: the unfused graph's op chain, boundary for boundary.
    - [`unpack_expert_bank(bank, hidden, intermediate, gate_encoding, down_encoding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L350) · C901 1 · Inverse of the packed layout: the three GGUF banks as &#91;E, rows, row_bytes&#93; views.
    - [`_torch()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L360) · C901 2
    - [`evaluate_quantized_moe_decode(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L368) · C901 1
    - [`evaluate_quantized_moe_shared_decode(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L380) · C901 1
    - [`evaluate_quantized_moe_packed_shared_decode(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L396) · C901 1
    - [`evaluate_native_routed_experts(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/moe.py#L416) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.math_ref.quantized.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/routed_experts.py#L1)
    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)
    - [`flagmega.ir.ops.nn.moe.quantized_moe_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/quantized_moe_decode.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_combine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_combine.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_common.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts_gate_up.py#L1)
    - [`flagmega.ir.ops.nn.moe.staged_routing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/staged_routing.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/norm.py"

    [`src/flagmega/evaluator/providers/nn/norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L1)

    Reference evaluation for norm operators.

    **Functions and methods**

    - [`evaluate_bind_norm_stats(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L26) · C901 1
    - [`evaluate_gated_norm_apply(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L31) · C901 1
    - [`evaluate_layer_norm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L48) · C901 1
    - [`evaluate_norm_apply(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L68) · C901 2
    - [`evaluate_rms_norm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L96) · C901 1
    - [`evaluate_vectorized_rms_norm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L106) · C901 1
    - [`evaluate_norm_stats(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L129) · C901 9
    - [`evaluate_l2_normalization(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L189) · C901 5
    - [`evaluate_add_rms_norm_q8_prepare(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L228) · C901 1
    - [`evaluate_dual_rms_norm_q8_prepare(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L238) · C901 2
    - [`evaluate_norm_apply_q8_prepare(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L255) · C901 1
    - [`normalized_bf16(value, stats, scale, epsilon, width=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/norm.py#L264) · C901 1

    **Internal imports**

    - [`flagmega.evaluator.math_ref.fp_emulation.l2`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/l2.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/norm.py#L1)
    - [`flagmega.evaluator.math_ref.quantized.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L1)
    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.norm.rms_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/rms_norm.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/quantized.py"

    [`src/flagmega/evaluator/providers/nn/quantized.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L1)

    Reference evaluation for quantized operators.

    **Functions and methods**

    - [`quantize_int8_blocks(values, scale_dtype, rounding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L20) · C901 4 · Quantize FP32 blocks and return signed codes with their stored scales.
    - [`evaluate_pack_int8_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L47) · C901 8
    - [`_error_table()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L97) · C901 2
    - [`_pack_min_error(weight, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L119) · C901 4
    - [`evaluate_pack_nvfp4_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L154) · C901 3
    - [`_least_squares_group_scales(values, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L173) · C901 1 · Fit a signed scale to the six-bit grid for each group of 16 weights.
    - [`evaluate_pack_q4_0x8_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L185) · C901 2
    - [`evaluate_pack_q6_k_weight(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L201) · C901 3
    - [`evaluate_gated_block_scaled_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L235) · C901 1
    - [`evaluate_mat_mul_glu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L241) · C901 3
    - [`evaluate_packed_mat_mul_glu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L270) · C901 3
    - [`evaluate_partitioned_block_scaled_linear(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L293) · C901 1
    - [`evaluate_requantize_block_scaled_fp8(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L307) · C901 5
    - [`evaluate_swiglu_block_scaled_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L346) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.nvfp4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/nvfp4.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.nn.quantized.pack_nvfp4_weight`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/pack_nvfp4_weight.py#L1)
    - [`flagmega.ir.ops.nn.quantized.pack_q6_k_weight`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/pack_q6_k_weight.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/recurrent.py"

    [`src/flagmega/evaluator/providers/nn/recurrent.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L1)

    Reference evaluation for recurrent operators.

    **Functions and methods**

    - [`evaluate_delta_rule_block_update(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L29) · C901 2
    - [`evaluate_delta_rule_chunk_transfer(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L54) · C901 1
    - [`evaluate_delta_rule_chunk_fixup(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L59) · C901 1
    - [`evaluate_delta_rule_chunked_block_update(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L67) · C901 2
    - [`evaluate_delta_rule_coefficients(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L87) · C901 1
    - [`evaluate_gated_delta_net(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L92) · C901 1
    - [`evaluate_kda_convolution(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L113) · C901 1
    - [`evaluate_kda_recurrent_core(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L128) · C901 2
    - [`evaluate_kda_gated_recurrent_core(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L151) · C901 3
    - [`evaluate_kda_gated_step(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L179) · C901 1
    - [`evaluate_kda_input_projection(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L185) · C901 2
    - [`evaluate_ple_gate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L199) · C901 1
    - [`evaluate_ple_short_conv(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L206) · C901 4
    - [`evaluate_ple_grouped_gate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L228) · C901 1
    - [`evaluate_ple_gated_norm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L237) · C901 1
    - [`evaluate_ple_gated_short_conv(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L244) · C901 2
    - [`evaluate_delta_rule_gates(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L255) · C901 2
    - [`evaluate_delta_rule_log_prefix(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L272) · C901 1
    - [`delta_rule_log_prefix(alpha, *, block_size=64, scan_group_size=32, epsilon=1e-10, log2_mode='fast', torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L279) · C901 3
    - [`evaluate_gdn_convolution(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L302) · C901 1
    - [`gated_delta_net_convolution(*, qkv, state, conv_weight, conv_kernel_size: int, round_products: bool=True, round_before_activation: bool=True, accumulation_order: str='current_first', torch=None, state_out=None, token_states=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L318) · C901 11
    - [`evaluate_gdn_recurrent_core(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L384) · C901 1
    - [`evaluate_gdn_state_slice(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L403) · C901 2
    - [`evaluate_gdn_fused_q8(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L411) · C901 1
    - [`gated_delta_net_recurrent_core(*, state, qkv, z, projection_input, b_weight, a_weight, a_log, dt_bias, norm_weight, attrs, torch=None, state_out=None, updates=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L443) · C901 18
    - [`evaluate_ple_convolution(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L559) · C901 1
    - [`ple_convolution(*, normalized, state, conv_weight, conv_kernel_size: int, dilation: int=1, torch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L570) · C901 5
    - [`evaluate_ple_state_slice(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/recurrent.py#L602) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/gdn.py#L1)
    - [`flagmega.abi.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/ple.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.activation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/activation.py#L1)
    - [`flagmega.evaluator.math_ref.fp_emulation.log`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/fp_emulation/log.py#L1)
    - [`flagmega.evaluator.math_ref.quantized.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/math_ref/quantized/iq4_xs_q8_1.py#L1)
    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.iq4_xs_q8_1`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/iq4_xs_q8_1.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_block_update`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_block_update.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_chunk_transfer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_chunk_transfer.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.delta_rule_coefficients`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/delta_rule_coefficients.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.gated_delta_net`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/gated_delta_net.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.kda_gated_recurrent_core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/kda_gated_recurrent_core.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.kda_input_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/kda_input_projection.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/residual.py"

    [`src/flagmega/evaluator/providers/nn/residual.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L1)

    Reference evaluation for residual operators.

    **Functions and methods**

    - [`evaluate_gated_residual_inject(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L34) · C901 9
    - [`evaluate_hc_pre_norm(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L64) · C901 7
    - [`evaluate_hc_pre_down_gate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L96) · C901 2
    - [`evaluate_hc_pre_collapse(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L106) · C901 1
    - [`evaluate_hc_norm_down_gate(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L112) · C901 3
    - [`evaluate_hc_up_collapse(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L138) · C901 3
    - [`evaluate_hyper_inject(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L157) · C901 5
    - [`evaluate_mhc_post(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L175) · C901 6
    - [`evaluate_mhc_pre(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L203) · C901 6
    - [`_hc8_project(value, codes, scales, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L254) · C901 1
    - [`evaluate_hc8_up_collapse(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L261) · C901 4
    - [`evaluate_hc8_pre_mix(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L280) · C901 4
    - [`evaluate_hc_gate_scale(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L303) · C901 1
    - [`evaluate_hc_up_collapse_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L313) · C901 1
    - [`evaluate_hc_inject_norm_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L322) · C901 2
    - [`evaluate_hc_inject_routed_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L333) · C901 2
    - [`evaluate_query_norm_rope_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L345) · C901 1
    - [`evaluate_gated_attention_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L356) · C901 1
    - [`evaluate_gate_dot_rows(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/residual.py#L363) · C901 1

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.math.block_scaled_matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/block_scaled_matmul.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.ops.nn.residual.gated_residual_inject`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/gated_residual_inject.py#L1)
    - [`flagmega.ir.ops.nn.residual.hc_pre`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/hc_pre.py#L1)
    - [`flagmega.ir.ops.nn.residual.mhc_contiguous_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/mhc_contiguous_projection.py#L1)
    - [`flagmega.ir.ops.nn.residual.mhc_ordered_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/residual/mhc_ordered_projection.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/evaluator/providers/nn/sampling.py"

    [`src/flagmega/evaluator/providers/nn/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/sampling.py#L1)

    Reference evaluation for sampling operators.

    **Functions and methods**

    - [`evaluate_greedy_sample(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/sampling.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.ir.ops.nn.sampling.greedy_sample`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/sampling/greedy_sample.py#L1)

??? note "src/flagmega/evaluator/providers/nn/tensor.py"

    [`src/flagmega/evaluator/providers/nn/tensor.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L1)

    Reference evaluation for tensor operators.

    **Functions and methods**

    - [`evaluate_block_scaled_fp4_mat_mul(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L19) · C901 1
    - [`evaluate_row_normalize(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L26) · C901 6
    - [`evaluate_pointwise_activation(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L50) · C901 3
    - [`evaluate_rotary_pairs(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L59) · C901 3
    - [`evaluate_sequence_attention(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L76) · C901 3
    - [`evaluate_timestep_features(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L90) · C901 1
    - [`evaluate_causal_conv_frame(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L105) · C901 4
    - [`evaluate_spatial_upsample(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L120) · C901 2
    - [`evaluate_dense_projection(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L130) · C901 2
    - [`evaluate_channels_first_image(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L138) · C901 1
    - [`evaluate_row_norm_scale(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L142) · C901 3
    - [`evaluate_qkrms_norm_ro_pe(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L153) · C901 3
    - [`evaluate_gated_residual_norm_scale(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L165) · C901 2
    - [`evaluate_strided_swi_glu(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L175) · C901 2
    - [`evaluate_gated_residual_add(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/tensor.py#L188) · C901 1

    **Internal imports**

    - [`flagmega.evaluator.providers.tensor_helpers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)
    - [`flagmega.ir.ops.nn.tensor.image_primitives`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/tensor/image_primitives.py#L1)

??? note "src/flagmega/evaluator/providers/shapes.py"

    [`src/flagmega/evaluator/providers/shapes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/shapes.py#L1)

    Reference evaluation for shapes operators.

    **Functions and methods**

    - [`evaluate_dim_as_tensor(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/shapes.py#L11) · C901 1

    **Internal imports**

    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.ir.types.logical_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/logical_expr.py#L1)

??? note "src/flagmega/evaluator/providers/tensor_helpers.py"

    [`src/flagmega/evaluator/providers/tensor_helpers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L1)

    Tensor helpers used by the built-in reference evaluators.

    **Functions and methods**

    - [`reference_torch(error_message=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L12) · C901 3
    - [`ue8m0_quantize(grouped)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L22) · C901 1 · Quantize BF16 values carried in FP32 along the last axis.
    - [`dequantize_e2m1(packed, block_scale, tensor_scale, *, swizzled, dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L42) · C901 2 · Decode high-nibble-first E2M1 with Comfy Kitchen's output-dtype rounding.
    - [`norm_stats_value(value, *, axis: int, use_mean: bool)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L62) · C901 2
    - [`scaled_projection(value, weight, input_scale, projection_scale, *, block_n=128, block_k=128, activation_quantization='dynamic_fp8', reduction_order='relaxed', weight_encoding=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensor_helpers.py#L75) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)

??? note "src/flagmega/evaluator/providers/tensors.py"

    [`src/flagmega/evaluator/providers/tensors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L1)

    Reference evaluation for tensors operators.

    **Functions and methods**

    - [`evaluate_bitcast(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L17) · C901 2
    - [`evaluate_broadcast_to(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L41) · C901 1
    - [`evaluate_cast(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L53) · C901 1
    - [`evaluate_concat(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L59) · C901 1
    - [`evaluate_encode_u8_as_f16(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L64) · C901 1
    - [`evaluate_gather(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L68) · C901 3
    - [`evaluate_pack(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L79) · C901 1
    - [`evaluate_pad(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L88) · C901 2
    - [`evaluate_permute(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L101) · C901 1
    - [`evaluate_reshape(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L111) · C901 1
    - [`evaluate_slice(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L124) · C901 3
    - [`evaluate_slice_to_shape(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L135) · C901 1
    - [`evaluate_top_k(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L144) · C901 2
    - [`evaluate_unpack(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tensors.py#L157) · C901 1

    **Internal imports**

    - [`flagmega.ir.ops.tensors.broadcast_to`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/broadcast_to.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.tensor_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/tensor_geometry.py#L1)

??? note "src/flagmega/evaluator/providers/tir.py"

    [`src/flagmega/evaluator/providers/tir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L1)

    Reference evaluation for tir operators.

    **Functions and methods**

    - [`evaluate_buffer_subspan(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L12) · C901 1
    - [`evaluate_buffer_view(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L20) · C901 1
    - [`evaluate_ref_slice(cls, node, arguments, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/tir.py#L24) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/rules/__init__.py"

    [`src/flagmega/rules/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

    Local, stateless FlagMega rewrite rules.

    **Internal imports**

    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.fusion_rewrite`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/fusion_rewrite.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/rules/core.py"

    [`src/flagmega/rules/core.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

    Stateless local rewrite rule protocol.

    **Classes**

    - [`RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L16) · One local replacement plus topologically ordered helper nodes.
        - Fields `replacement: Node`, `prefix_nodes: tuple[Node, ...] = ()`, `extra_replacements: tuple[Node, ...] = ()`, `removed_ids: tuple[str, ...] = ()`, `insertion_before: str | None = None`
    - [`RewriteRedirect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L36) · Remove the matched node and redirect every use to an earlier node.
        - Fields `target_id: str`
    - [`RewriteEffectPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L47) · Bases `str`, `Enum` · Whether a dataflow rule may explicitly change side-effect semantics.
        - Fields `PRESERVE = 'preserve'`, `ALLOW = 'allow'`
    - [`RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L54) · A rewrite driven by a structural ``Pattern`` or legacy predicate.
        - [`__init__(self, name: str, matches: RuleMatch | Pattern | None=None, rewrite: RuleRewrite | PatternRewrite | None=None, *, pattern: Pattern | None=None, effect_policy: RewriteEffectPolicy | str=RewriteEffectPolicy.PRESERVE, supports_fusion: bool=False, root_ops: Iterable[str] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L57) · C901 7
        - [`apply(self, node: Node, module: IRModule) -> RuleOutput | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L90) · C901 5
        - [`apply_match(self, result: MatchResult, module: IRModule) -> RuleOutput | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L104) · C901 3 · Invoke a pattern rule with a match supplied by another provider.
    - [`RuleRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L124) · An explicit registry; importing a module never scans for rules.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L127) · C901 1
        - [`add(self, rule: RewriteRule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L130) · C901 2
        - [`get(self, name: str) -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L135) · C901 1
        - [`values(self) -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L138) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)

??? note "src/flagmega/rules/fusion_rewrite.py"

    [`src/flagmega/rules/fusion_rewrite.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/fusion_rewrite.py#L1)

    Rewrite a fusion as its own dataflow graph.

    **Functions and methods**

    - [`rewrite_fusion(fusion: Fusion, rules: Sequence[RewriteRule]) -> Fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/fusion_rewrite.py#L12) · C901 1

    **Internal imports**

    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.rewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

??? note "src/flagmega/rules/neutral/__init__.py"

    [`src/flagmega/rules/neutral/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/__init__.py#L1)

    Target-independent semantic rewrite rules.

    **Internal imports**

    - [`flagmega.rules.neutral.algebraic.fold_bind_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_bitcast_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_cast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_get_item_tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_transpose`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L1)
    - [`flagmega.rules.neutral.algebraic.fuse_pre_post_ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L1)
    - [`flagmega.rules.neutral.algebraic.promote_auto_packing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/promote_auto_packing.py#L1)
    - [`flagmega.rules.neutral.algebraic.rewrite_unpack_to_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L1)
    - [`flagmega.rules.neutral.fusion.decompose_layer_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_layer_norm.py#L1)
    - [`flagmega.rules.neutral.fusion.decompose_rms_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm.py#L1)
    - [`flagmega.rules.neutral.fusion.decompose_rms_norm_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py#L1)
    - [`flagmega.rules.neutral.fusion.decompose_sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_norm_apply_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_norm_apply_input_cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_norm_stats_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L1)
    - [`flagmega.rules.neutral.fusion.fuse_wide_glu`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_wide_glu.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/__init__.py"

    [`src/flagmega/rules/neutral/algebraic/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/commute_cast_view.py"

    [`src/flagmega/rules/neutral/algebraic/commute_cast_view.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L1)

    Expose private numeric casts behind value-preserving coordinate views.

    **Functions and methods**

    - [`_element(dtype)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L15) · C901 1
    - [`_with_element(dtype, element)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L19) · C901 1
    - [`commute_cast_view_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L23) · C901 1
    - [`_rule(view_op, cast_op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_cast_view.py#L28) · C901 14

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.cast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/cast.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py"

    [`src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L1)

    Fuse a private numeric boundary at its producer before a pure view.

    **Functions and methods**

    - [`shape_only_replacements(module, source, replacement, boundary_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L17) · C901 7 · Prove every extra operand occurrence is a representation-independent reference.
    - [`post_ops_through_view_rules(op_names, supported, *, views=('distributed.sharded_view', 'tensors.bitcast'))`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L48) · C901 1
    - [`_rule(op, view_op, cast_op, supported)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L57) · C901 16

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py"

    [`src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py#L1)

    Remove the distribution-only NormStats binding after layout selection.

    **Functions and methods**

    - [`fold_bind_norm_stats_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bind_norm_stats.py#L10) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py"

    [`src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L1)

    Collapse nested storage Bitcasts into one direct reinterpretation.

    **Functions and methods**

    - [`_rewrite(result: MatchResult, _module: IRModule) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L16) · C901 2
    - [`fold_bitcast_bitcast_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L34) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_cast.py"

    [`src/flagmega/rules/neutral/algebraic/fold_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_cast.py#L1)

    Target-independent cast identities and relaxed floating round trips.

    **Functions and methods**

    - [`fold_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_cast.py#L15) · C901 7

    **Internal imports**

    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py"

    [`src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L1)

    Fold a projection from a literal tuple to the selected field.

    **Functions and methods**

    - [`_rewrite(result: MatchResult, _module: IRModule) -> RewriteRedirect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L15) · C901 1
    - [`fold_get_item_tuple_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L27) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py"

    [`src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py#L1)

    Select an FP32 MatMul result at a private widening boundary.

    **Functions and methods**

    - [`fold_matmul_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_matmul_cast.py#L20) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.math.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/matmul.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py"

    [`src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L1)

    Fold inverse views and collapse contiguous final-axis repacking to a view.

    **Functions and methods**

    - [`_rewrite(result: MatchResult, _module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L21) · C901 5
    - [`fold_pack_bitcast_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L48) · C901 1
    - [`_rewrite_direct(result: MatchResult, _module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L52) · C901 5
    - [`pack_to_bitcast_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L76) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py"

    [`src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L1)

    Move Pack through a reshape using nncase's complete shape map.

    **Functions and methods**

    - [`_fixed_shape(node: Node) -> tuple[int, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L22) · C901 2
    - [`_plan(pack: Node, reshape: Node, source: Node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L29) · C901 15
    - [`_rewrite(result: MatchResult, _module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L91) · C901 3
    - [`fold_pack_reshape_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L132) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/reshape.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py"

    [`src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L1)

    Move Pack through a transpose while remapping its logical axes.

    **Functions and methods**

    - [`_rewrite(result: MatchResult, _module: IRModule) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L18) · C901 2
    - [`fold_pack_transpose_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L64) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py"

    [`src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py#L1)

    Discarded tail lanes need not be reinitialized before pointwise compute.

    **Functions and methods**

    - [`fold_pointwise_padded_slice_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py#L16) · C901 11

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py"

    [`src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py#L1)

    Use the singleton FP32 projection's native BF16 input.

    **Functions and methods**

    - [`fold_router_input_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_router_input_cast.py#L12) · C901 3

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py"

    [`src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py#L1)

    Remove gathers known to select the only row.

    **Functions and methods**

    - [`fold_singleton_gather_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py#L11) · C901 4

    **Internal imports**

    - [`flagmega.ir.types.axis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/axis.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fold_tensor_views.py"

    [`src/flagmega/rules/neutral/algebraic/fold_tensor_views.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_tensor_views.py#L1)

    Fold tensor views made redundant by shape specialization.

    **Functions and methods**

    - [`fold_tensor_views_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_tensor_views.py#L12) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py"

    [`src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L1)

    Pattern rules for composing private unary expressions at call boundaries.

    **Functions and methods**

    - [`pre_post_ops_rules(op_names, can_fuse)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L22) · C901 5 · Build schema-addressed rules for explicitly supported base operators.
    - [`_pre_rule(definition, parameter, boundary, can_fuse)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L36) · C901 6
    - [`_post_rule(definition, boundary, can_fuse)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fuse_pre_post_ops.py#L67) · C901 11

    **Internal imports**

    - [`flagmega.ir.fusion.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/model.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.algebraic.commute_post_ops_view`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/commute_post_ops_view.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/promote_auto_packing.py"

    [`src/flagmega/rules/neutral/algebraic/promote_auto_packing.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/promote_auto_packing.py#L1)

    Neutral rule groups used by the two nncase-shaped AutoPacking phases.

    **Functions and methods**

    - [`auto_packing_neutral_rules() -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/promote_auto_packing.py#L15) · C901 1 · Rules following target packing in nncase's AutoPacking dataflow pass.
    - [`post_boundary_auto_packing_neutral_rules(*, pack_to_bitcast: bool=False) -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/promote_auto_packing.py#L32) · C901 1 · Neutral equalities following target post-boundary propagation.

    **Internal imports**

    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_bitcast_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_bitcast_bitcast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_get_item_tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_get_item_tuple.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_bitcast.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_reshape`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_reshape.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pack_transpose`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pack_transpose.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_pointwise_padded_slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_pointwise_padded_slice.py#L1)
    - [`flagmega.rules.neutral.algebraic.rewrite_unpack_to_bitcast`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L1)

??? note "src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py"

    [`src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L1)

    Replace a last-axis Unpack view with a storage Bitcast.

    **Functions and methods**

    - [`_is_last_axis_unpack(node: Node, source: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L16) · C901 2
    - [`_rewrite(result: MatchResult, _module: IRModule) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L33) · C901 3
    - [`unpack_to_bitcast_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/rewrite_unpack_to_bitcast.py#L55) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/fusion/__init__.py"

    [`src/flagmega/rules/neutral/fusion/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/__init__.py#L1)

??? note "src/flagmega/rules/neutral/fusion/decompose_layer_norm.py"

    [`src/flagmega/rules/neutral/fusion/decompose_layer_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_layer_norm.py#L1)

    Decompose fused LayerNorm to explicit NormStats and NormApply.

    **Functions and methods**

    - [`decompose_layer_norm_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_layer_norm.py#L14) · C901 2

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.layer_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/layer_norm.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/decompose_rms_norm.py"

    [`src/flagmega/rules/neutral/fusion/decompose_rms_norm.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm.py#L1)

    Expose RMSNorm as generic NormStats/NormApply dataflow.

    **Functions and methods**

    - [`decompose_rms_norm_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm.py#L14) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.rms_norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/rms_norm.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py"

    [`src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py#L1)

    Expose a fused RMSNorm + RoPE as NormStats/NormApply and RoPE dataflow.

    **Functions and methods**

    - [`_matches_rms_norm_rope(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py#L13) · C901 7
    - [`decompose_rms_norm_rope_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_rms_norm_rope.py#L56) · C901 11 · For targets without a whole-head ``nn.rms_norm_rope`` kernel.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.rms_norm_rope`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/rms_norm_rope.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py"

    [`src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py#L1)

    Expose the selected-expert GateUp/Down handoff, as in nncase.

    **Functions and methods**

    - [`decompose_sparse_experts_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/decompose_sparse_experts.py#L11) · C901 2

    **Internal imports**

    - [`flagmega.ir.ops.nn.moe.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py"

    [`src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L1)

    Form a complete cache publication region before physical layout selection.

    **Functions and methods**

    - [`form_paged_attention_kv_cache_pair_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L16) · C901 1
    - [`_slice_branch(node, module, dim_axis)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L30) · C901 4
    - [`_rewrite(match, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_paged_attention_kv_cache_pair.py#L41) · C901 14

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.slice`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/slice.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

??? note "src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py"

    [`src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L1)

    Form nncase-compatible semantic QKV/RoPE/cache-update regions.

    **Classes**

    - [`_LayoutView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L26)
        - Fields `root: Node`, `source: Node`, `input_layout: tuple[str, str, str]`, `nodes: tuple[Node, ...]`
    - [`_Fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L34)
        - Fields `paged_attention: Node`, `query_view: _LayoutView`, `key_view: _LayoutView`, `value_view: _LayoutView`, `q_head: QKVHead`, `k_head: QKVHead`, `key_update: Node`, `value_update: Node`

    **Functions and methods**

    - [`_layout_pattern(source, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L45) · C901 1
    - [`form_qkv_rope_with_cache_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L50) · C901 1 · Match the complete Q/K normalization, rotation and K/V state chain.
    - [`_rewrite(result, module: IRModule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L80) · C901 1
    - [`_legal_region(result, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L86) · C901 12
    - [`_replacement(module: IRModule, fusion: _Fusion) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L130) · C901 1
    - [`_fresh_id(base: str, occupied: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L239) · C901 3
    - [`_layout_from_match(result, prefix, output_layout, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L248) · C901 4
    - [`_layout(value) -> tuple[str, str, str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L263) · C901 2
    - [`_is_false_scalar(node: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/form_qkv_rope_with_cache.py#L270) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.attention.attention_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/attention_layout.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.neutral.helpers.qkv_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py"

    [`src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py#L1)

    Fold token-major prefix concatenations into sequence attention's ABI.

    **Functions and methods**

    - [`fuse_concat_sequence_attention_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_concat_sequence_attention.py#L11) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py"

    [`src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py#L1)

    Fuse a private normalization's final conversion, preserving input rounding.

    **Functions and methods**

    - [`fuse_norm_apply_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_cast.py#L11) · C901 4

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py"

    [`src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py#L1)

    Consume a converted normalization numerator directly from its producer.

    **Functions and methods**

    - [`fuse_norm_apply_input_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_apply_input_cast.py#L12) · C901 7

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py"

    [`src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L1)

    Fuse explicit RMS statistics/apply when the selected ABI is replicated.

    **Functions and methods**

    - [`fuse_norm_stats_apply_rule() -> RewriteRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L18) · C901 15
    - [`_strip_adapters(node: Node, module: IRModule) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L104) · C901 3
    - [`_normalized_axis(node: Node, module: IRModule) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_apply.py#L114) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_apply`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_apply.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py"

    [`src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py#L1)

    NormStats owns exact BF16 widening before FP32 square/reduction.

    **Functions and methods**

    - [`fuse_norm_stats_input_cast_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_norm_stats_input_cast.py#L15) · C901 15

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.tensor_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/tensor_geometry.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/fusion/fuse_wide_glu.py"

    [`src/flagmega/rules/neutral/fusion/fuse_wide_glu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_wide_glu.py#L1)

    Fuse explicit BF16 projections/FP32 SiLU/product/BF16 result boundaries.

    **Functions and methods**

    - [`fuse_wide_glu_rule()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/fusion/fuse_wide_glu.py#L11) · C901 5

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.helpers.utility`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

??? note "src/flagmega/rules/neutral/helpers/__init__.py"

    [`src/flagmega/rules/neutral/helpers/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/__init__.py#L1)

??? note "src/flagmega/rules/neutral/helpers/qkv_head.py"

    [`src/flagmega/rules/neutral/helpers/qkv_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L1)

    Declarative Q/K normalization and rotary boundary patterns.

    **Classes**

    - [`QKVHead`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L13)
        - Fields `norm: Node`, `rope: Node`, `value: Node`, `cosine: Node`, `sine: Node`, `round_intermediates: bool`

    **Functions and methods**

    - [`qkv_head_pattern(prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L22) · C901 2
    - [`qkv_head_from_match(result, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L42) · C901 6
    - [`same_table(lhs: Node, rhs: Node) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/qkv_head.py#L65) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.norm.norm_common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/norm/norm_common.py#L1)
    - [`flagmega.pattern_match`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/__init__.py#L1)

??? note "src/flagmega/rules/neutral/helpers/utility.py"

    [`src/flagmega/rules/neutral/helpers/utility.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L1)

    Small construction helpers for handwritten neutral rules.

    **Functions and methods**

    - [`make_node(op: str, node_id: str, inputs: Sequence[Node], attrs: Mapping[str, object], metadata: Mapping[str, object]) -> Node`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L13) · C901 1 · Preserve the positional calling convention for existing rules.
    - [`decomposition_metadata(source: Node, rule: str) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L24) · C901 1
    - [`_users(module: IRModule) -> dict[str, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L45) · C901 5
    - [`_is_zero_splat(node: Node, module: IRModule) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/helpers/utility.py#L56) · C901 6

    **Internal imports**

    - [`flagmega.ir.core.builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/builder.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)

??? note "src/flagmega/rules/region.py"

    [`src/flagmega/rules/region.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L1)

    Transactional, topologically checked multi-result dataflow rewrites.

    **Functions and methods**

    - [`apply_region(module, root, result, rule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L12) · C901 17
    - [`_replace_region_outputs(module, anchor, rewritten, result, root, removed, extras)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L62) · C901 5
    - [`verify_opaque_constants(before, after)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L72) · C901 4 · Frozen recipes are read-only leaves, never a late rewrite substrate.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)

??? note "src/flagmega/rules/rewriter.py"

    [`src/flagmega/rules/rewriter.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L1)

    Bottom-up dataflow rewriting for immutable FlagMega modules.

    **Classes**

    - [`DataflowRewriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L26) · Apply ordered local rules to a fixed point over topological IR.
        - [`__init__(self, rules: Iterable[RewriteRule], *, max_iterations: int=32, remove_unused: bool=True, rewrite_constants: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L34) · C901 2
        - [`rewrite(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L49) · C901 5
        - [`_rewrite_sweep(self, module: IRModule) -> IRModule | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L68) · C901 9 · Rewrite every root present at sweep entry at most once.
        - [`_rewrite_node(self, module: IRModule, index: int, positions, rules, users) -> tuple[IRModule, int | None] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L108) · C901 16

    **Functions and methods**

    - [`_validate_rewrite_redirect(module, rewritten, node, rule, positions, rank, index, users)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L210) · C901 4
    - [`_reject_unreplaced_region_users(users, node, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L239) · C901 5
    - [`_root_operators(pattern)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L248) · C901 4 · Necessary root names only; custom and predicate patterns stay generic.
    - [`_redirect(module: IRModule, source: str, target: str, index=None, positions=None, users=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/rewriter.py#L262) · C901 9

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)
    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.op_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/op_pattern.py#L1)
    - [`flagmega.pattern_match.or_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/or_pattern.py#L1)
    - [`flagmega.pattern_match.unary_chain_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/unary_chain_pattern.py#L1)
    - [`flagmega.rules.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/core.py#L1)
    - [`flagmega.rules.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/region.py#L1)

??? note "src/flagmega/rules/vectorize.py"

    [`src/flagmega/rules/vectorize.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L1)

    Contracts shared by AutoVectorize rules.

    **Classes**

    - [`VectorizeCandidate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L15)
        - Fields `id: str`, `rule: str`, `axes: tuple[int, ...]`, `lanes: tuple[int, ...]`, `parameters: dict[str, object]`, `facts: dict[str, object]`
    - [`VectorizeRule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L24) · Bases `Protocol` · Rules may declare ``layout_input_indices`` for shape-equal lane regions.
        - Fields `name: str`, `op_names: frozenset[str]`
        - [`candidates(self, node: Node, module: IRModule) -> tuple[VectorizeCandidate, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L35) · C901 1
        - [`rewrite(self, node: Node, module: IRModule, candidate: VectorizeCandidate) -> RewriteResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L38) · C901 1
    - [`VectorizeRuleRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L42) · Explicit target-owned rule registry, equivalent to ``IRulesAddable``.
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L45) · C901 1
        - [`add(self, rule: VectorizeRule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L49) · C901 2
        - [`add_propagation(self, rule: RewriteRule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L54) · C901 2
        - [`rules(self) -> tuple[VectorizeRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L60) · C901 1
        - [`propagation_rules(self) -> tuple[RewriteRule, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/vectorize.py#L64) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
