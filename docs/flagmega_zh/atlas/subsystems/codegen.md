# Shared code generation (L4)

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
  n5["flagmega.codegen"]
  n6["flagmega.codegen.artifact_sections"]
  n7["flagmega.codegen.backend_options"]
  n8["flagmega.codegen.block_scaled_precision"]
  n9["flagmega.codegen.categories"]
  n10["flagmega.codegen.gdn_head_gates"]
  n11["flagmega.codegen.package_diagnostics"]
  n12["flagmega.codegen.readonly_layout"]
  n13["flagmega.codegen.readonly_layout_policy"]
  n14["flagmega.codegen.registry"]
  n15["flagmega.codegen.source_package"]
  n3 -->|2| n6
  n3 -->|2| n7
  n3 -->|1| n8
  n3 -->|3| n9
  n3 -->|3| n10
  n3 -->|5| n11
  n3 -->|1| n12
  n3 -->|1| n13
  n3 -->|3| n15
  n4 -->|1| n9
  n4 -->|2| n14
  n6 -->|1| n1
  n6 -->|1| n2
  n7 -->|2| n2
  n7 -->|1| n13
  n8 -->|2| n1
  n10 -->|1| n0
  n10 -->|1| n1
  n10 -->|1| n2
  n11 -->|1| n1
  n11 -->|4| n2
  n12 -->|1| n2
  n13 -->|1| n0
  n14 -->|1| n1
  n15 -->|1| n0
  n15 -->|4| n1
  n15 -->|10| n2
  n15 -->|1| n8
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_ReadonlyLayoutPolicy["ReadonlyLayoutPolicy"]
  C0_ReadonlyLayoutPolicy : +kind
  C0_ReadonlyLayoutPolicy : +families
  C0_ReadonlyLayoutPolicy : +to_data()
  class C1_SourcePackageServices["SourcePackageServices"]
  C1_SourcePackageServices : +prepare_kernel_calls
  C1_SourcePackageServices : +build_pipeline_source_schedule
  C1_SourcePackageServices : +describe_kernel_programs
  C1_SourcePackageServices : +function_call_storage_roots
  C1_SourcePackageServices : +emit_function_call_arguments
  C1_SourcePackageServices : +counter_contract
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/codegen/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/__init__.py#L1) | `flagmega.codegen` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/artifact_sections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/artifact_sections.py#L1) | `flagmega.codegen.artifact_sections` | 14 | 0 | 1 | 2 | 2 | 1 |
| [`src/flagmega/codegen/backend_options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/backend_options.py#L1) | `flagmega.codegen.backend_options` | 17 | 0 | 1 | 2 | 3 | 2 |
| [`src/flagmega/codegen/block_scaled_precision.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/block_scaled_precision.py#L1) | `flagmega.codegen.block_scaled_precision` | 22 | 0 | 1 | 2 | 2 | 6 |
| [`src/flagmega/codegen/categories.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1) | `flagmega.codegen.categories` | 174 | 0 | 0 | 4 | 0 | 0 |
| [`src/flagmega/codegen/gdn_head_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L1) | `flagmega.codegen.gdn_head_gates` | 201 | 0 | 8 | 3 | 3 | 17 |
| [`src/flagmega/codegen/package_diagnostics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1) | `flagmega.codegen.package_diagnostics` | 135 | 0 | 2 | 5 | 5 | 6 |
| [`src/flagmega/codegen/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout.py#L1) | `flagmega.codegen.readonly_layout` | 8 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/readonly_layout_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L1) | `flagmega.codegen.readonly_layout_policy` | 33 | 1 | 3 | 2 | 1 | 2 |
| [`src/flagmega/codegen/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L1) | `flagmega.codegen.registry` | 39 | 1 | 7 | 2 | 1 | 2 |
| [`src/flagmega/codegen/source_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1) | `flagmega.codegen.source_package` | 1337 | 1 | 27 | 3 | 16 | 17 |

## Module inventory

??? note "src/flagmega/codegen/__init__.py"

    [`src/flagmega/codegen/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/__init__.py#L1)

    FlagMega reader-only code generators.

??? note "src/flagmega/codegen/artifact_sections.py"

    [`src/flagmega/codegen/artifact_sections.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/artifact_sections.py#L1)

    Section identities shared by packaged code generators.

    **Functions and methods**

    - [`program_source_sections(codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/artifact_sections.py#L10) · C901 1

    **Internal imports**

    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)

??? note "src/flagmega/codegen/backend_options.py"

    [`src/flagmega/codegen/backend_options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/backend_options.py#L1)

    Validate the built-in backend options shared by the compiler and artifact writer.

    **Functions and methods**

    - [`validate_builtin_options(backend_options, *, target, backend, emit_executable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/backend_options.py#L10) · C901 2

    **Internal imports**

    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.codegen.readonly_layout_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L1)

??? note "src/flagmega/codegen/block_scaled_precision.py"

    [`src/flagmega/codegen/block_scaled_precision.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/block_scaled_precision.py#L1)

    Target support for block-scaled numerical profiles.

    **Functions and methods**

    - [`block_scaled_precision_supports_target(attrs, platform, architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/block_scaled_precision.py#L9) · C901 6

    **Internal imports**

    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.ops.compute_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/compute_profile.py#L1)

??? note "src/flagmega/codegen/categories.py"

    [`src/flagmega/codegen/categories.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1)

    Canonical operation categories for kernel template families.

??? note "src/flagmega/codegen/gdn_head_gates.py"

    [`src/flagmega/codegen/gdn_head_gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L1)

    Validate the typed publication ABI for scalar-ordered CTA head gates.

    **Functions and methods**

    - [`dense_head_geometry(hierarchy, heads, dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L15) · C901 6 · Prove complete dense CTA intervals fit the two-cell head cache.
    - [`_shape(tensor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L37) · C901 1
    - [`_dense(tensor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L41) · C901 1
    - [`dense_value_geometry(out, heads, dim)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L46) · C901 3 · One scalar contiguous split across all physical block axes.
    - [`_binding(raw, group, formal, index=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L61) · C901 1
    - [`_reject_alias(a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L65) · C901 6
    - [`prepare_fields(raw, call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L89) · C901 12
    - [`validate_call(call, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L136) · C901 17

    **Internal imports**

    - [`flagmega.abi.package.safe_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/package_diagnostics.py"

    [`src/flagmega/codegen/package_diagnostics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)

    Schedule and generated-source diagnostic producers.

    **Functions and methods**

    - [`dump_schedules(module: IRModule, dumper: Dumper | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L16) · C901 6
    - [`dump_codegen(module: IRModule, descriptor: dict[str, object], source: str, dumper: Dumper | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L100) · C901 2

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/readonly_layout.py"

    [`src/flagmega/codegen/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout.py#L1)

    Compatibility exports for the readonly storage ABI.

    **Internal imports**

    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)

??? note "src/flagmega/codegen/readonly_layout_policy.py"

    [`src/flagmega/codegen/readonly_layout_policy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L1)

    Explicit opt-in policies for readonly runtime byte layouts.

    **Classes**

    - [`ReadonlyLayoutPolicy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L11) · Select a proved device layout without changing canonical artifact bytes.
        - Fields `kind: str = 'owner_major_k_walk'`, `families: tuple[str, ...] = ('dense_matmul_glu',)`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L17) · C901 2
        - [`to_data(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L22) · C901 1

    **Functions and methods**

    - [`validate_option(policy, *, target, codegen_backend, emit_executable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/readonly_layout_policy.py#L27) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/registry.py"

    [`src/flagmega/codegen/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L1)

    Registered code generation backends and their package identities.

    **Classes**

    - [`CodegenBackendRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L8)
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L9) · C901 1
        - [`register(self, backend: CodegenBackend) -> CodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L12) · C901 2
        - [`get(self, name: str) -> CodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L18) · C901 2
        - [`names(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L25) · C901 1
        - [`backends(self) -> tuple[CodegenBackend, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L29) · C901 1
        - [`resolve_optional(self, name: str | None) -> CodegenBackend | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L32) · C901 1

    **Functions and methods**

    - [`default_codegen_backends() -> CodegenBackendRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L37) · C901 1 · Return the registry assembled by the default compiler host.

    **Internal imports**

    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)

??? note "src/flagmega/codegen/source_package.py"

    [`src/flagmega/codegen/source_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1)

    Project a verified execution ABI into the source template call graph.

    **Classes**

    - [`SourcePackageServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L40)
        - Fields `prepare_kernel_calls: Callable`, `build_pipeline_source_schedule: Callable`, `describe_kernel_programs: Callable`, `function_call_storage_roots: Callable`, `emit_function_call_arguments: Callable`, `counter_contract: Callable`, `attach_flat_sme_calls: Callable`, `add_next_invocation_qkv_prefetch: Callable`, `add_split_k_weight_tile_prefetch: Callable`, `amd_uniform_parameters: Callable`, `trace_plan: Callable`, `plan_readonly_layout: Callable`, `finish_layout_data: Callable`, `select_iluvatar_readonly_layouts: Callable`

    **Functions and methods**

    - [`default_source_services() -> SourcePackageServices`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L57) · C901 1
    - [`project_source_package(module: IRModule, abi: ExecutionPackageDescriptor, *, services: SourcePackageServices, resolve_templates: Callable, descriptor_schema: str, pool_function_arguments: bool, template_target: tuple[str, str] | None=None, specialize_readonly_layout: bool=False, triton_trace=None, readonly_layout_policy=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L61) · C901 17 · Extend the execution ABI with source expressions and program namespaces.
    - [`_project_entry_signature(package_plan, resolve_templates, platform, architecture, generated_descriptor_specs, root_signature, source_schedule, needs_device_dptr, root_binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L289) · C901 4
    - [`_validate_call_targets(platform, architecture, encoded_calls, plan_launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L355) · C901 13
    - [`_annotate_wrappers(source_schedule, wrappers, encoded_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L409) · C901 7
    - [`_project_entry_schedule(services, module, bindings, encoded_calls, generated_descriptor_specs, pool_function_arguments, cooperative, triton_trace, platform, architecture, mesh)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L431) · C901 3
    - [`_attach_device_counters(module, services, platform, architecture, encoded_calls, function_names, bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L497) · C901 13
    - [`_thread_device_context(bindings, encoded_calls, needs_device_dptr)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L556) · C901 6
    - [`_project_kernel_calls(module, abi, services, bindings, function_names, platform, readonly_layout_policy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L572) · C901 5
    - [`_host_tensor_descriptor_specs(package_plan: Mapping[str, object], root_signature: list[str]) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L608) · C901 5
    - [`_merge_host_tensor_descriptor_specs(explicit: tuple[Mapping[str, object], ...], generated: tuple[Mapping[str, object], ...], root_signature: list[str]) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L634) · C901 5
    - [`_trip_scoped_stage_calls(source_schedule)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L656) · C901 9 · Return call ids of stages invoked once per counted-loop trip.
    - [`_attach_greedy_sample_workspace_slots(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L685) · C901 4
    - [`_expand_entry_events(module: IRModule, function_name: str, bindings: Mapping[str, Mapping[str, object]], encoded_calls: Mapping[str, list[dict[str, object]]], actual_by_formal: Mapping[str, str], active: tuple[str, ...], storage_roots: Mapping[str, tuple[str, int]], descriptor_specs: list[Mapping[str, object]], call_path: tuple[str, ...], *, services: SourcePackageServices) -> list[dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L706) · C901 9
    - [`_kernel_source_event(call: Mapping[str, object], actual_by_formal: Mapping[str, str], storage_roots: Mapping[str, tuple[str, int]], descriptor_specs: list[Mapping[str, object]], call_path: tuple[str, ...], *, memory_dependencies) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L796) · C901 2
    - [`_dependency_barrier_requirement(dependencies, *, force_full_grid: bool=False) -> tuple[str, tuple[int, ...]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L859) · C901 8
    - [`_merge_barrier_requirements(lhs: tuple[str, tuple[int, ...]] | None, rhs: tuple[str, tuple[int, ...]] | None) -> tuple[str, tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L886) · C901 7
    - [`_device_window_storage(wrappers: list[dict[str, object]], root_binding: Mapping[str, object]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L906) · C901 5 · Return the pool a kernel reads through peer chips, if any.
    - [`_attach_grid_barrier_axis_groups(entry_events: list[dict[str, object]], pipeline_schedule: Mapping[str, object] | None, mesh: Mapping[str, object]) -> tuple[dict[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L946) · C901 10 · Validate axis-group barriers, attach symbols, and deduplicate globals.
    - [`_instantiate_descriptor_requests(call: Mapping[str, object], storage_roots: Mapping[str, tuple[str, int]], descriptor_specs: list[Mapping[str, object]], call_path: tuple[str, ...]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1015) · C901 14
    - [`_rebase_descriptor_table(request, parameter, root_offset, storage_roots, name, root_source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1120) · C901 7
    - [`_descriptor_instance_name(call_path: tuple[str, ...], parameter: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1164) · C901 3
    - [`_execution_events(module, function_name, binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1174) · C901 3
    - [`_substitute(expression: str, values: Mapping[str, str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1186) · C901 3
    - [`_local_mesh(value: object=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1196) · C901 2
    - [`_mesh_context(value: object) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1225) · C901 9
    - [`_shared_template_context(calls: list[dict[str, object]]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1307) · C901 1

    **Internal imports**

    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.abi.memory.descriptor_resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/descriptor_resources.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.counter_lifetime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/counter_lifetime.py#L1)
    - [`flagmega.abi.programs.prefetch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/prefetch.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)
    - [`flagmega.codegen.block_scaled_precision`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/block_scaled_precision.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.schemas.persistent_window`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/persistent_window.py#L1)
