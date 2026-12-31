# Architecture Review Radar

Rankings use direct internal imports and Ruff C901 complexity, including nested functions and class bodies. Directory counts exclude `__init__.py`.

[Code Atlas](index.md)

## Highest fan-out

| Name | Value | Subsystem |
| --- | --- | --- |
| [`flagmega.ir.ops.nn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/__init__.py#L1) | 90 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1) | 50 | [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/__init__.py#L1) | 49 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.programs.call_render_registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L1) | 42 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.ir.tir.functional`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/functional.py#L1) | 42 | [Core IR](subsystems/ir.md) |
| [`flagmega.cli`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1) | 37 | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`flagmega.codegen.triton.catalogs.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/core.py#L1) | 37 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1) | 37 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L1) | 31 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.lowering`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L1) | 31 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1) | 30 | [Passes and stages](subsystems/passes.md) |
| [`flagmega.passes.tir.bufferize.plan_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1) | 29 | [Passes and stages](subsystems/passes.md) |
| [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1) | 28 | [Runtime](subsystems/runtime.md) |
| [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1) | 27 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1) | 27 | [Core IR](subsystems/ir.md) |

## Highest fan-in

| Name | Value | Subsystem |
| --- | --- | --- |
| [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1) | 778 | [I/O and errors](subsystems/io.md) |
| [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1) | 457 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1) | 286 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1) | 264 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1) | 246 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.types.type_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1) | 165 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1) | 145 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1) | 126 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1) | 109 | [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.renderers.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/common.py#L1) | 76 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.layout.physical_access`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1) | 71 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1) | 69 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1) | 68 | [Core IR](subsystems/ir.md) |
| [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1) | 67 | [Evaluation, rewrites, e-graphs, and diagnostics](subsystems/engines.md) |
| [`flagmega.ir.core.memory_effect`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/memory_effect.py#L1) | 62 | [Core IR](subsystems/ir.md) |

## Largest modules

| Name | Value | Subsystem |
| --- | --- | --- |
| [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1) | 2476 | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`flagmega.codegen.triton.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/kernel_programs.py#L1) | 2382 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.runtime.memory.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1) | 2364 | [Runtime](subsystems/runtime.md) |
| [`flagmega.passes.tir.bufferize.plan_builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/plan_builder.py#L1) | 2203 | [Passes and stages](subsystems/passes.md) |
| [`flagmega.optimize.figures`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1) | 2070 | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`flagmega.optimize.cli`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1) | 2064 | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1) | 1959 | [Artifacts](subsystems/artifacts.md) |
| [`flagmega.codegen.triton.renderers.norm.norm`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/norm/norm.py#L1) | 1882 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.runtime.programs.call_graph_runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/call_graph_runtime.py#L1) | 1825 | [Runtime](subsystems/runtime.md) |
| [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1) | 1798 | [Artifacts](subsystems/artifacts.md) |
| [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1) | 1779 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.runtime.backends.triton.mr100`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100.py#L1) | 1767 | [Runtime](subsystems/runtime.md) |
| [`flagmega.codegen.triton.renderers.distributed.boxing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/distributed/boxing.py#L1) | 1743 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.passes.distributed.search.search`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/search.py#L1) | 1612 | [Passes and stages](subsystems/passes.md) |
| [`flagmega.codegen.triton.renderers.quantized.block_fp8.matmul`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/quantized/block_fp8/matmul.py#L1) | 1524 | [Triton code generation](subsystems/codegen-triton.md) |

## Highest-complexity functions

| Name | Value | Subsystem |
| --- | --- | --- |
| [`flagmega.abi.package.package_plan.verify_program_mesh`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L92) | 18 | [ABI](subsystems/abi.md) |
| [`flagmega.abi.package.vectorization.vectorization_contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/vectorization.py#L32) | 18 | [ABI](subsystems/abi.md) |
| [`flagmega.abi.programs.validation._verify_structured_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L431) | 18 | [ABI](subsystems/abi.md) |
| [`flagmega.artifacts.cache_admission.rebind_rdata_cache_entry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L28) | 18 | [Artifacts](subsystems/artifacts.md) |
| [`flagmega.artifacts.serve_package._copy_binary_assets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L731) | 18 | [Artifacts](subsystems/artifacts.md) |
| [`flagmega.codegen.cpp.hexagon_fusion._pair_qkv_norm_stats`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L161) | 18 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.codegen.cpp.platforms.amd.package._share_quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L688) | 18 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.codegen.cpp.renderer._describe_cpp_entry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L499) | 18 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.codegen.cpp.renderer._select_attention_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L655) | 18 | [C++ code generation](subsystems/codegen-cpp.md) |
| [`flagmega.codegen.triton.candidates.matmul.dense_matmul.DenseMatmulCandidateProvider._propose_logical`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/matmul/dense_matmul.py#L342) | 18 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.candidates.residual.hyper_connections.HcPreCandidateProvider.propose`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/residual/hyper_connections.py#L117) | 18 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.candidates.workspaces._requirements`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/workspaces.py#L62) | 18 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.cost_model._grid`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/cost_model.py#L161) | 18 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.layout.platforms.iluvatar.sme_abi.attach_flat_sme_calls`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/platforms/iluvatar/sme_abi.py#L17) | 18 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.lowering.TritonTirLoweringPolicy.lower`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/lowering.py#L108) | 18 | [Triton code generation](subsystems/codegen-triton.md) |

## Directories near the 20-file cap

| Path | Source | Direct Python files | Cap applies | Subsystems |
| --- | --- | --- | --- | --- |
| [`src/flagmega/dialects/ftt/ops`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/dialects/ftt/ops) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/__init__.py#L1) | 23 | No | [Dialects](subsystems/dialects.md) |
| [`src/flagmega/dialects/ftt/rules/vectorize/propagation`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/dialects/ftt/rules/vectorize/propagation) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/rules/vectorize/propagation/__init__.py#L1) | 20 | No | [Dialects](subsystems/dialects.md) |
| [`src/flagmega/ir/bufferization`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/bufferization) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/__init__.py#L1) | 20 | Yes | [Core IR](subsystems/ir.md) |
| [`src/flagmega/ir/tir/nodes`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/tir/nodes) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/nodes/__init__.py#L1) | 20 | Yes | [Core IR](subsystems/ir.md) |
| [`src/flagmega/serving`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/serving) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/__init__.py#L1) | 20 | Yes | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`src/flagmega/abi/programs`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/abi/programs) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/__init__.py#L1) | 19 | Yes | [ABI](subsystems/abi.md) |
| [`src/flagmega/codegen/triton/programs`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/codegen/triton/programs) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/__init__.py#L1) | 19 | Yes | [Triton code generation](subsystems/codegen-triton.md) |
| [`src/flagmega/codegen/triton/renderers/moe`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/codegen/triton/renderers/moe) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/moe/__init__.py#L1) | 18 | Yes | [Triton code generation](subsystems/codegen-triton.md) |
| [`src/flagmega/ir/ops/math`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/ops/math) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/math/__init__.py#L1) | 18 | No | [Core IR](subsystems/ir.md) |
| [`src/flagmega/ir/ops/nn/attention`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/ops/nn/attention) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/attention/__init__.py#L1) | 18 | No | [Core IR](subsystems/ir.md) |
| [`src/flagmega/passes/functions`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/passes/functions) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/functions/__init__.py#L1) | 18 | Yes | [Passes and stages](subsystems/passes.md) |
| [`src/flagmega/ir/ops/nn/recurrent`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/ops/nn/recurrent) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/__init__.py#L1) | 17 | No | [Core IR](subsystems/ir.md) |
| [`src/flagmega/ir/schemas`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/schemas) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/__init__.py#L1) | 17 | Yes | [Core IR](subsystems/ir.md) |
| [`src/flagmega/optimize`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/optimize) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/__init__.py#L1) | 17 | Yes | [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) |
| [`src/flagmega/rules/neutral/algebraic`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/rules/neutral/algebraic) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/__init__.py#L1) | 17 | Yes | [Evaluation, rewrites, e-graphs, and diagnostics](subsystems/engines.md) |
| [`src/flagmega/runtime/backends/triton/mr100_adapters`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/runtime/backends/triton/mr100_adapters) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/mr100_adapters/__init__.py#L1) | 17 | Yes | [Runtime](subsystems/runtime.md) |
| [`src/flagmega/artifacts`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/artifacts) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1) | 16 | Yes | [Artifacts](subsystems/artifacts.md) |
| [`src/flagmega/ir/ops/nn/moe`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/ops/nn/moe) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/__init__.py#L1) | 16 | No | [Core IR](subsystems/ir.md) |
| [`src/flagmega/ir/ops/tensors`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/ir/ops/tensors) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/__init__.py#L1) | 16 | No | [Core IR](subsystems/ir.md) |
| [`src/flagmega/passes/tir/lowering`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/passes/tir/lowering) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/__init__.py#L1) | 16 | Yes | [Passes and stages](subsystems/passes.md) |
| [`src/flagmega/codegen/triton/renderers/attention`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/codegen/triton/renderers/attention) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/__init__.py#L1) | 15 | Yes | [Triton code generation](subsystems/codegen-triton.md) |
| [`src/flagmega/codegen/cpp`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/codegen/cpp) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/__init__.py#L1) | 14 | Yes | [C++ code generation](subsystems/codegen-cpp.md) |
| [`src/flagmega/runtime/programs`](https://github.com/flagos-ai/FlagMega/tree/main/src/flagmega/runtime/programs) | [`__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/__init__.py#L1) | 14 | Yes | [Runtime](subsystems/runtime.md) |

## Cross-subdomain dependency hotspots

| Source | Target | Edges | Subsystems |
| --- | --- | --- | --- |
| [`flagmega.ir.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/call.py#L23) | [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/type_pattern.py#L1) | 382 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/call.py#L13) | [`flagmega.ir.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1) | 164 | [Core IR](subsystems/ir.md) |
| [`flagmega.ir.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/call.py#L12) | [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1) | 142 | [Core IR](subsystems/ir.md) · [I/O and errors](subsystems/io.md) |
| [`flagmega.dialects.ftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L26) | [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1) | 98 | [Dialects](subsystems/dialects.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.dialects.ftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/ops/add_norm_stats.py#L12) | [`flagmega.ir.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1) | 97 | [Dialects](subsystems/dialects.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L7) | [`flagmega.codegen.triton.layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/layout/physical_access.py#L1) | 94 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.codegen.triton.renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/cache_update.py#L22) | [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1) | 89 | [Triton code generation](subsystems/codegen-triton.md) · [I/O and errors](subsystems/io.md) |
| [`flagmega.codegen.triton.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L16) | [`flagmega.ir.schemas`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/execution_mesh.py#L1) | 63 | [Triton code generation](subsystems/codegen-triton.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.evaluator.providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L13) | [`flagmega.ir.ops`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1) | 59 | [Evaluation, rewrites, e-graphs, and diagnostics](subsystems/engines.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.candidates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/candidates/attention/attention_primitives.py#L25) | [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1) | 51 | [Triton code generation](subsystems/codegen-triton.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/call_render_registry.py#L9) | [`flagmega.codegen.triton.renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/attention.py#L1) | 49 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/execution/execution.py#L7) | [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1) | 42 | [Core IR](subsystems/ir.md) · [I/O and errors](subsystems/io.md) |
| [`flagmega.codegen.triton.renderers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/renderers/attention/dsa.py#L33) | [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1) | 41 | [Triton code generation](subsystems/codegen-triton.md) · [Core IR](subsystems/ir.md) |
| [`flagmega.codegen.triton.catalogs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/catalogs/__init__.py#L8) | [`flagmega.codegen.triton.implementation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/implementation.py#L1) | 40 | [Triton code generation](subsystems/codegen-triton.md) |
| [`flagmega.passes.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/analysis/shared_workspace.py#L7) | [`flagmega.ir.bufferization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/contracts.py#L1) | 38 | [Passes and stages](subsystems/passes.md) · [Core IR](subsystems/ir.md) |
