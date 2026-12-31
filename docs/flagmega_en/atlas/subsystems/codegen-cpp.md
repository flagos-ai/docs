# C++ code generation (L4)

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
  n5["flagmega.codegen.cpp"]
  n6["flagmega.codegen.cpp.backend"]
  n7["flagmega.codegen.cpp.build"]
  n8["flagmega.codegen.cpp.expressions"]
  n9["flagmega.codegen.cpp.fusion"]
  n10["flagmega.codegen.cpp.hexagon_chunks"]
  n11["flagmega.codegen.cpp.hexagon_fusion"]
  n12["flagmega.codegen.cpp.hexagon_kernel_plan"]
  n13["flagmega.codegen.cpp.operator_profile"]
  n14["flagmega.codegen.cpp.package"]
  n15["flagmega.codegen.cpp.platforms"]
  n16["flagmega.codegen.cpp.program_profile"]
  n17["flagmega.codegen.cpp.programs"]
  n18["flagmega.codegen.cpp.readonly_layout"]
  n19["flagmega.codegen.cpp.renderer"]
  n20["flagmega.codegen.cpp.templates"]
  n4 -->|1| n6
  n4 -->|2| n7
  n4 -->|2| n10
  n4 -->|1| n13
  n4 -->|1| n19
  n5 -->|1| n7
  n5 -->|1| n8
  n5 -->|1| n14
  n5 -->|1| n19
  n5 -->|1| n20
  n6 -->|1| n0
  n6 -->|1| n1
  n6 -->|3| n2
  n6 -->|3| n3
  n6 -->|1| n14
  n6 -->|3| n15
  n6 -->|1| n19
  n7 -->|1| n0
  n7 -->|2| n2
  n7 -->|3| n15
  n8 -->|1| n0
  n8 -->|1| n10
  n9 -->|1| n0
  n9 -->|1| n8
  n11 -->|1| n12
  n13 -->|1| n2
  n13 -->|1| n16
  n14 -->|1| n0
  n14 -->|1| n1
  n14 -->|2| n2
  n14 -->|1| n7
  n14 -->|1| n13
  n14 -->|2| n15
  n14 -->|1| n19
  n15 -->|5| n0
  n15 -->|3| n1
  n15 -->|2| n2
  n15 -->|1| n8
  n16 -->|1| n2
  n17 -->|1| n0
  n17 -->|4| n1
  n17 -->|3| n2
  n17 -->|1| n8
  n17 -->|1| n15
  n17 -->|1| n19
  n18 -->|1| n0
  n18 -->|1| n1
  n18 -->|1| n2
  n19 -->|1| n0
  n19 -->|3| n1
  n19 -->|9| n2
  n19 -->|3| n3
  n19 -->|1| n8
  n19 -->|1| n9
  n19 -->|1| n10
  n19 -->|1| n11
  n19 -->|1| n13
  n19 -->|3| n15
  n19 -->|1| n17
  n19 -->|1| n18
  n19 -->|1| n20
  n20 -->|1| n0
  n20 -->|1| n3
  n20 -->|1| n8
  n20 -->|1| n9
  n20 -->|1| n15
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0__Translator["_Translator"]
  C0__Translator : +reject()
  C0__Translator : +visit()
  class C1_CppToolchain["CppToolchain"]
  C1_CppToolchain : +name
  C1_CppToolchain : +compiler
  C1_CppToolchain : +target_flags
  C1_CppToolchain : +link_flags
  C1_CppToolchain : +arch_define
  C1_CppToolchain : +host_flags
  C1_CppToolchain : +command()
  class C2_HexagonBuildDefaults["HexagonBuildDefaults"]
  C2_HexagonBuildDefaults : +native_hmx
  C2_HexagonBuildDefaults : +w8a8_hmx
  C2_HexagonBuildDefaults : +pool_parts
  class C3_RegisterProgram["RegisterProgram"]
  C3_RegisterProgram : +lines
  C3_RegisterProgram : +value
  class C4_Call["Call"]
  C4_Call : +index
  C4_Call : +name
  C4_Call : +op
  C4_Call : +attrs
  C4_Call : +inputs
  C4_Call : +outputs
  C4_Call : +output()
  class C5_SuperFusion["SuperFusion"]
  C5_SuperFusion : +removed
  C5_SuperFusion : +inputs
  C5_SuperFusion : +outputs
  C5_SuperFusion : +aliases
  C5_SuperFusion : +attribute_calls
  C5_SuperFusion : +attributes
  class C6_CppKernelTemplateSpec["CppKernelTemplateSpec"]
  C6_CppKernelTemplateSpec : +kernel
  C6_CppKernelTemplateSpec : +variant
  C6_CppKernelTemplateSpec : +platform
  C6_CppKernelTemplateSpec : +architecture
  class C7__RegisterTranslator["_RegisterTranslator"]
  class C8__ZeroWhenUnknown["_ZeroWhenUnknown"]
  class C9_NoMatchError["NoMatchError"]
  class C10__StripOuterCompare["_StripOuterCompare"]
  C10__StripOuterCompare : +visit_Compare()
  C0__Translator <|-- C7__RegisterTranslator
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/codegen/cpp/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/__init__.py#L1) | `flagmega.codegen.cpp` | 53 | 0 | 0 | 0 | 5 | 0 |
| [`src/flagmega/codegen/cpp/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L1) | `flagmega.codegen.cpp.backend` | 150 | 1 | 15 | 1 | 13 | 12 |
| [`src/flagmega/codegen/cpp/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1) | `flagmega.codegen.cpp.build` | 863 | 2 | 17 | 4 | 6 | 15 |
| [`src/flagmega/codegen/cpp/expressions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1) | `flagmega.codegen.cpp.expressions` | 593 | 2 | 34 | 6 | 2 | 10 |
| [`src/flagmega/codegen/cpp/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L1) | `flagmega.codegen.cpp.fusion` | 89 | 1 | 3 | 2 | 2 | 11 |
| [`src/flagmega/codegen/cpp/hexagon_chunks.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1) | `flagmega.codegen.cpp.hexagon_chunks` | 128 | 0 | 5 | 4 | 0 | 9 |
| [`src/flagmega/codegen/cpp/hexagon_fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1) | `flagmega.codegen.cpp.hexagon_fusion` | 1408 | 0 | 49 | 1 | 1 | 18 |
| [`src/flagmega/codegen/cpp/hexagon_kernel_plan.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L1) | `flagmega.codegen.cpp.hexagon_kernel_plan` | 650 | 1 | 30 | 1 | 0 | 17 |
| [`src/flagmega/codegen/cpp/operator_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L1) | `flagmega.codegen.cpp.operator_profile` | 499 | 0 | 11 | 3 | 2 | 14 |
| [`src/flagmega/codegen/cpp/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L1) | `flagmega.codegen.cpp.package` | 113 | 0 | 2 | 2 | 9 | 5 |
| [`src/flagmega/codegen/cpp/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/cpp/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 47 | 0 | 0 | 3 | 1 | 0 |
| [`src/flagmega/codegen/cpp/platforms/amd/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L1) | `flagmega.codegen.cpp.platforms` | 1024 | 0 | 34 | 1 | 1 | 18 |
| [`src/flagmega/codegen/cpp/platforms/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py#L1) | `flagmega.codegen.cpp.platforms` | 69 | 0 | 2 | 1 | 1 | 8 |
| [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L1) | `flagmega.codegen.cpp.platforms` | 51 | 0 | 1 | 3 | 2 | 9 |
| [`src/flagmega/codegen/cpp/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/cpp/platforms/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/__init__.py#L1) | `flagmega.codegen.cpp.platforms` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L1) | `flagmega.codegen.cpp.platforms` | 121 | 0 | 4 | 2 | 1 | 7 |
| [`src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1) | `flagmega.codegen.cpp.platforms` | 1183 | 4 | 66 | 1 | 0 | 15 |
| [`src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1) | `flagmega.codegen.cpp.platforms` | 423 | 0 | 15 | 4 | 7 | 9 |
| [`src/flagmega/codegen/cpp/program_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/program_profile.py#L1) | `flagmega.codegen.cpp.program_profile` | 8 | 0 | 0 | 1 | 1 | 0 |
| [`src/flagmega/codegen/cpp/programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L1) | `flagmega.codegen.cpp.programs` | 437 | 0 | 11 | 1 | 11 | 15 |
| [`src/flagmega/codegen/cpp/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L1) | `flagmega.codegen.cpp.readonly_layout` | 139 | 0 | 3 | 1 | 3 | 15 |
| [`src/flagmega/codegen/cpp/renderer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1) | `flagmega.codegen.cpp.renderer` | 1779 | 1 | 43 | 5 | 27 | 18 |
| [`src/flagmega/codegen/cpp/templates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L1) | `flagmega.codegen.cpp.templates` | 191 | 2 | 10 | 2 | 5 | 5 |

## Module inventory

??? note "src/flagmega/codegen/cpp/__init__.py"

    [`src/flagmega/codegen/cpp/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/__init__.py#L1)

    C++ (FTT) codegen backend for FlagMega artifacts.

    **Internal imports**

    - [`flagmega.codegen.cpp.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1)
    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.codegen.cpp.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L1)
    - [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)
    - [`flagmega.codegen.cpp.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L1)

??? note "src/flagmega/codegen/cpp/backend.py"

    [`src/flagmega/codegen/cpp/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L1)

    C++ implementation of the artifact code generation contract.

    **Classes**

    - [`CppCodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L24)
        - Fields `name = 'cpp'`, `package_kind = 'tir_call_graph_cpp/v1'`, `source_section_kind = 'codegen.cpp-source/v1'`
        - [`validate_options(self, backend_options, *, target, emit_executable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L29) · C901 2
        - [`supports_source_layout(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L36) · C901 1
        - [`supports_expert_bank(self, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L39) · C901 1
        - [`plan_package(self, module, target, kernels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L42) · C901 1
        - [`describe_package_abi(self, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L45) · C901 1
        - [`render_artifact(self, request: CodegenRenderRequest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L48) · C901 2
        - [`required_sections(self, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L61) · C901 2
        - [`verify_manifest_codegen(self, artifact, manifest, sections_by_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L67) · C901 12
        - [`verify_artifact_module(self, artifact, manifest, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L95) · C901 4
        - [`_verify_runner_layout(codegen, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L107) · C901 4
        - [`_verify_hexagon_execution_plan(codegen, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L126) · C901 4
        - [`validate_refresh(self, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L143) · C901 1
        - [`refresh_artifact(self, artifact, manifest, module, *, dumper=None, kernel_rewrite=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L146) · C901 1
        - [`dump_schedules(self, module, dumper)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L149) · C901 1

    **Functions and methods**

    - [`_can_defer_library(target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L20) · C901 1

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.codegen.artifact_sections`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/artifact_sections.py#L1)
    - [`flagmega.codegen.backend_options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/backend_options.py#L1)
    - [`flagmega.codegen.cpp.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L1)
    - [`flagmega.codegen.cpp.platforms.espressif.esp32p4.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1)
    - [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)
    - [`flagmega.codegen.package_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/build.py"

    [`src/flagmega/codegen/cpp/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1)

    Compile a generated C++ package into a loadable shared library.

    **Classes**

    - [`CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L48) · One backend's device-C++ compiler invocation.
        - Fields `name: str`, `compiler: Path`, `target_flags: tuple[str, ...]`, `link_flags: tuple[str, ...]`, `arch_define: str`, `host_flags: tuple[str, ...] = ('-fPIC',)`
        - [`command(self, source: Path, output: Path, *, max_registers_per_thread: int | None=None) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L61) · C901 2
    - [`HexagonBuildDefaults`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L258) · Kernel configuration of one cDSP architecture. Each field has an environment override.
        - Fields `native_hmx: bool = False`, `w8a8_hmx: bool = False`, `pool_parts: int | None = None`

    **Functions and methods**

    - [`_corex_root() -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L86) · C901 2 · Resolve the COREX installation the device compiler lives in.
    - [`iluvatar_bi_v150_toolchain() -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L95) · C901 1
    - [`validate_cpu_dot_model(model: object) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L117) · C901 2
    - [`cpu_aarch64_toolchain() -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L126) · C901 8 · A plain host C++ compiler dressed as the CPU target's device toolchain.
    - [`cpu_compiler_family(compiler: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L163) · C901 4 · Name the compiler family whose codegen rules the Artifact's numerics.
    - [`cpu_execution_contract(toolchain: CppToolchain, module=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L183) · C901 7
    - [`_hexagon_flag(name: str, default: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L275) · C901 1
    - [`hexagon_toolchain(target: str) -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L279) · C901 15 · Qualcomm Hexagon SDK clang (HEXAGON_TOOLS_ROOT = .../HEXAGON_Tools/&lt;version&gt;/Tools).
    - [`nvidia_toolchain(target: str) -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L350) · C901 3 · NVCC's driver syntax differs from the COREX clang driver.
    - [`amd_toolchain(target: str) -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L368) · C901 1 · hipcc from the active ROCm installation; workgroups stay in WGP mode.
    - [`resolve_toolchain(target: str) -> CppToolchain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L392) · C901 3
    - [`build_cpp_package(source: str | Path, output: str | Path, *, target: str, max_registers_per_thread: int | None=None, build_provenance: dict[str, object] | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L410) · C901 9 · Compile one generated source into a shared library and return its path.
    - [`build_hexagon_program_library(sources, output: str | Path, *, target: str, defines=(), extra_objects=()) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L733) · C901 7 · Link several generated sources of one Hexagon ``target`` into one DSP library.
    - [`_link_hexagon_programs(toolchain, sources, output, work, extra_flags, extra_link_flags=(), defines=(), extra_objects=()) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L775) · C901 4
    - [`_run_build(command, toolchain) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L820) · C901 2
    - [`toolchain_available(target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L827) · C901 3

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.codegen.cpp.platforms.espressif.esp32p4.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/expressions.py"

    [`src/flagmega/codegen/cpp/expressions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)

    Translate the renderer's index/predicate expression dialect into C++.

    **Classes**

    - [`_Translator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L164) · Recursive-descent emitter over the renderer's expression grammar.
        - [`__init__(self, source: str, *, scalar_types: Mapping[str, str] | None=None, rdata_chunks: Sequence[tuple[int, int]] | None=None, used_chunks: set[int] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L167) · C901 1
        - [`reject(self, node: ast.AST, reason: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L180) · C901 1
        - [`visit(self, node: ast.AST) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L186) · C901 2
        - [`_dotted_name(self, node: ast.AST) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L192) · C901 3 · Spell a dotted reference (``tl.where``) back as written.
        - [`_Constant(self, node: ast.Constant) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L205) · C901 5
        - [`_Name(self, node: ast.Name) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L219) · C901 2
        - [`_Attribute(self, node: ast.Attribute) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L224) · C901 2
        - [`_UnaryOp(self, node: ast.UnaryOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L232) · C901 5
        - [`_BoolOp(self, node: ast.BoolOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L244) · C901 1
        - [`_nonneg_int_const(self, node: ast.AST) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L249) · C901 2
        - [`_rdata_pointer_cast_type(self, node: ast.AST) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L254) · C901 5
        - [`_emit_chunked_rdata_ptr(self, node: ast.AST, spelling: str, elem_offset: int, *, byte_scaled: bool) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L272) · C901 6
        - [`_BinOp(self, node: ast.BinOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L298) · C901 10
        - [`_Compare(self, node: ast.Compare) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L334) · C901 3
        - [`_IfExp(self, node: ast.IfExp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L345) · C901 1
        - [`_Subscript(self, node: ast.Subscript) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L351) · C901 5 · Drop a Triton broadcast subscript.
        - [`_Call(self, node: ast.Call) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L376) · C901 10
        - [`_pointer_cast(self, node: ast.Call) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L412) · C901 10 · Translate a pointer retype or proven signed-integer index widening.
        - [`_require_nonnegative(self, node: ast.AST) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L451) · C901 10 · Reject an operand of ``//``/``%`` that may be negative.
    - [`_RegisterTranslator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L518) · Bases `_Translator`
        - [`__init__(self, source: str, variables: frozenset[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L519) · C901 1
        - [`_Name(self, node: ast.Name) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L523) · C901 2
        - [`_Constant(self, node: ast.Constant) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L528) · C901 2
        - [`_Attribute(self, node: ast.Attribute) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L535) · C901 1
        - [`_Subscript(self, node: ast.Subscript) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L538) · C901 1
        - [`_UnaryOp(self, node: ast.UnaryOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L541) · C901 3
        - [`_BinOp(self, node: ast.BinOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L548) · C901 2
        - [`_BoolOp(self, node: ast.BoolOp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L554) · C901 1
        - [`_Compare(self, node: ast.Compare) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L557) · C901 1
        - [`_IfExp(self, node: ast.IfExp) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L560) · C901 1
        - [`_Call(self, node: ast.Call) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L563) · C901 10

    **Functions and methods**

    - [`cpp_scalar_type(dtype: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L123) · C901 2 · Return the C++ spelling of one serialized FlagMega scalar dtype.
    - [`translate(expression: object, *, scalar_types: Mapping[str, str] | None=None, rdata_chunks: Sequence[tuple[int, int]] | None=None, used_chunks: set[int] | None=None, allow_bare_rdata: bool=False) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L134) · C901 3 · Translate one renderer expression string into a C++ expression.
    - [`register_cast(expression: str, dtype: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L496) · C901 4 · Round one already-emitted FP32 register expression to a supported dtype.
    - [`translate_register(expression: str, variables: set[str] | frozenset[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L507) · C901 3 · Emit one closed scalar expression with only initialized register names.

    **Internal imports**

    - [`flagmega.codegen.cpp.hexagon_chunks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/fusion.py"

    [`src/flagmega/codegen/cpp/fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L1)

    Validated C++ register PreOps/PostOps and ordered numeric round trips.

    **Classes**

    - [`RegisterProgram`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L18)
        - Fields `lines: tuple[str, ...]`, `value: str`

    **Functions and methods**

    - [`elementwise_program(call: Mapping[str, object]) -> RegisterProgram`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L23) · C901 11 · Translate a closed descriptor program; never interpolate Python lines.
    - [`ordered_casts(register: str, dtypes: Sequence[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L63) · C901 4 · Preserve every BF16/FP32 addend conversion in its specified order.
    - [`validate_call(call: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L75) · C901 8 · Check feature ownership before the renderer emits an implementation.

    **Internal imports**

    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/hexagon_chunks.py"

    [`src/flagmega/codegen/cpp/hexagon_chunks.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1)

    Split a Hexagon program's weight image (rdata) into chunks that a ggml host allocates separately.

    **Functions and methods**

    - [`chunks_of(entries, max_chunk_bytes=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L26) · C901 9 · ``(&#91;(lo, hi), ...&#93;, total)`` for the rdata ``entries`` ``(offset, nbytes, GGUF tensor name or None)``: cuts at
    - [`chunk_table_words(chunks: Sequence[tuple[int, int]]) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L65) · C901 2 · Return the 64-bit little-endian words of ``flagmega_rdata_chunk_table``.
    - [`chunk_table(chunks: Sequence[tuple[int, int]]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L74) · C901 1 · Format the C++ ``flagmega_rdata_chunk_table`` symbol definition.
    - [`lookup_rdata_chunk(chunks: Sequence[tuple[int, int]], byte_offset: int, elem_size: int) -> tuple[int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L85) · C901 4 · Resolve ``byte_offset`` inside ``chunks`` and return ``(chunk_index, relative_byte_offset)``.
    - [`plan_finished_chunks(event_chunks: Sequence[set[int]]) -> dict[int, list[int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L102) · C901 5 · Map each entry event index to the chunk indices whose last consumer is that event.

??? note "src/flagmega/codegen/cpp/hexagon_fusion.py"

    [`src/flagmega/codegen/cpp/hexagon_fusion.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1)

    Call fusions and launch flags of the Hexagon C++ backend.

    **Functions and methods**

    - [`_embedding_panels(descriptor) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L37) · C901 1 · A program whose embeddings all read Q8_0 / Q6_K matrices honors embedding-panels/v1 (launch flag bit 2: the
    - [`_valid_rows(descriptor) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L44) · C901 1
    - [`_call_owner(call) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L51) · C901 1 · The device function a call belongs to, from its symbol; None for a call without an ordinal.
    - [`_pair_add_row_stats(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L63) · C901 5 · Hexagon: an FP32 add whose result the next call of the same function
    - [`_call_input_refs(call: dict) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L97) · C901 10 · Return exact buffer-expression strings read by a Hexagon kernel call.
    - [`_buffer_dead_after(fn_list: list[tuple[int, dict]], after_pos: int, buf_expr: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L123) · C901 8 · True iff `buf_expr` is a scratch buffer (block_local_data / workspace) never read after `after_pos`.
    - [`_w8a8_consumer_fwht(call: dict) -> bool | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L140) · C901 5 · If `call` is guaranteed to take the v81 W8A8 HMX path (with single-group K &lt;= 4096),
    - [`_pair_qkv_norm_stats(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L161) · C901 18 · Hexagon: Q/K head-RMS norm_stats immediately preceding qkv_rope_with_cache
    - [`_pair_glu_handoff(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L220) · C901 4 · Hexagon: a matmul_glu call followed (next ordinal, same device function)
    - [`_pair_norm_handoff(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L240) · C901 13 · Hexagon: a norm_apply call may hand its rows to the block_fp8 /
    - [`_pair_gdn_handoff(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L291) · C901 14 · Hexagon: a gdn_recurrent call followed (next ordinal, same device
    - [`_is_w8a8_mm(call: dict, rows: int, cols: int, *, min_bytes: int=0) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L338) · C901 4
    - [`_group_calls_by_owner(calls: list[dict]) -> dict[str, list[tuple[int, dict]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L354) · C901 4
    - [`_mark_w8a8_producer_fp16(calls: list[dict], fn_list: list[tuple[int, dict]], pos: int, buf: object, rows: int, cols: int, *, min_bytes: int=0, skip_deferred_qkv_stats: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L365) · C901 7
    - [`_pair_gdn_conv_fp16(calls: list[dict], fn_list: list[tuple[int, dict]], pos: int, idx_c: int, c: dict) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L392) · C901 7
    - [`_pair_gdn_rec_fp16(calls: list[dict], fn_list: list[tuple[int, dict]], pos: int, idx_c: int, c: dict) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L419) · C901 5
    - [`_pair_gdn_fp16_io(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L437) · C901 5 · Hexagon v81 W8A8: pair GDN prefill intermediates (in_proj_qkv -&gt; gdn_conv -&gt;
    - [`_pair_gate_handoff(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L453) · C901 9 · Hexagon: an elementwise mul call (the attention output gate) followed
    - [`_wire_paired_epilogues(descriptor: dict, paired_symbols: dict[str, tuple[str, str]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L489) · C901 12
    - [`_pair_combine_into_gate(calls, by_position, by_owner, index, comb, after, mm) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L524) · C901 3
    - [`_pair_combine_handoff(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L546) · C901 12 · Hexagon: a single-shard paged_attention_combine followed (next ordinal,
    - [`_substr_dead_after(fn_list: list[tuple[int, dict]], start_pos: int, buf_expr: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L600) · C901 4
    - [`_pair_standalone_rope_fp16(calls: list[dict], fn_list: list[tuple[int, dict]], pos: int, idx_c: int, c: dict)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L609) · C901 6
    - [`_pair_qkv_rope_fp16(calls: list[dict], fn_list: list[tuple[int, dict]], pos: int, idx_c: int, c: dict)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L640) · C901 7
    - [`_pair_attn_fp16_io(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L681) · C901 5 · Hexagon v81 W8A8: pair attention prefill intermediates (q/k/v_proj -&gt;
    - [`_hc_expr_refs(call: dict) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L696) · C901 3
    - [`_hc_is_dead_after(fn_list: list[tuple[int, dict]], after_pos: int, buf_expr: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L705) · C901 5
    - [`_bld_offset(expr: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L716) · C901 2
    - [`_find_hc_pack0(fn_list: list[tuple[int, dict]], pos: int, other_op: object, cap: int, claimed: set[int])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L723) · C901 5
    - [`_pair_hc_pattern3(fn_list: list[tuple[int, dict]], claimed: set[int]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L736) · C901 15
    - [`_pair_hc_pattern2(calls: list[dict], fn_list: list[tuple[int, dict]], claimed: set[int]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L786) · C901 12
    - [`_pair_hc_pattern4_and_5(fn_list: list[tuple[int, dict]], pos: int, c0: dict, c1: dict, b_res, cap: int, claimed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L839) · C901 8
    - [`_pair_hc_pattern1(fn_list: list[tuple[int, dict]], claimed: set[int]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L890) · C901 7
    - [`_pair_hc_fusions(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L916) · C901 2 · Hexagon: pair Hyper-Connections (HC=4) broadcast/sigmoid/mul/reduce/add chains
    - [`_next_load(call) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L935) · C901 7 · What the product before ``call`` loads ahead for it; None when its kernel cannot take a stash.
    - [`_streams_weights(call) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L955) · C901 1 · Whether ``call`` starts the loads of weights_next behind its own.
    - [`_weightless(call) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L961) · C901 1 · Vector work between two products that leaves the stash and the DMA queue alone.
    - [`_hc_mix(calls, start)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L966) · C901 11 · The operators of one hyper-connection mix from its RMS statistics at ``start``, or None.
    - [`_block_is_closed(body, covered, outputs) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1029) · C901 7 · No call outside ``covered`` reads an intermediate of it (a result that is not one of ``outputs``).
    - [`_fuse_hc_decode(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1046) · C901 11 · Hexagon decode: a hyper-connection mix (4 streams x 2048, one or two tokens) runs as one pool job (hc_decode.h).
    - [`_chain_weight_loads(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1100) · C901 11 · Hexagon decode: each product starts loading the weights of the product after it (weights_next).
    - [`_pair_matmul_residual(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1132) · C901 9 · Hexagon: a multi-row HMX block_fp8/simt projection (o_proj, mlp_down,
    - [`_entry_head_outputs(descriptor: dict) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1212) · C901 3
    - [`_call_output_arguments(call: dict) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1232) · C901 6
    - [`_mark_skip_head_events(descriptor: dict) -> list[dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1246) · C901 14 · Mark head-skippable calls from structured IR outputs and kernel family (never generated symbol names).
    - [`_build_hexagon_execution_plan(descriptor: dict, skip_head_events: list[dict[str, object]]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1316) · C901 9
    - [`_hc_inject_matrices(descriptor) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1363) · C901 2 · The block-inject matrices of one launch: hc_decode's calls, once for every layer that runs their function.
    - [`apply_hexagon_fusions(descriptor: dict) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1375) · C901 2 · Run every fusion pass on one entry descriptor, in place.
    - [`hexagon_launch_flags(descriptor) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1396) · C901 1 · The launch flags a Hexagon program honors (the program word's high 16 bits).

    **Internal imports**

    - [`flagmega.codegen.cpp.hexagon_kernel_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L1)

??? note "src/flagmega/codegen/cpp/hexagon_kernel_plan.py"

    [`src/flagmega/codegen/cpp/hexagon_kernel_plan.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L1)

    The kernel and layout of every Hexagon call, chosen when the program is generated.

    **Classes**

    - [`_ZeroWhenUnknown`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L247) · Bases `dict` · Names known only when the program runs (cache block, layer) count as 0: the distances do not depend on them.
        - [`__missing__(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L250) · C901 1

    **Functions and methods**

    - [`_reader(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L50) · C901 17 · A function of the names that computes ``node``: numbers, names, operators and ``tl.where``, nothing else.
    - [`_index(expression: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L105) · C901 1 · The compiler's own index expression as a function of its names.
    - [`_value(expression, row: int, column: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L110) · C901 1
    - [`_dense(expression, rows: int, columns: int, row_stride=None, step: int=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L116) · C901 3 · Return (base, row stride) of ``base + row * stride + column * step``, or None otherwise.
    - [`plan_product(call) -> tuple[dict | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L126) · C901 12 · (plan, "") of a product, or (None, the reason it has no kernel).
    - [`plan_interleaved(call) -> tuple[dict | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L170) · C901 10 · As plan_product, for a projection whose 32-column blocks go to one of two results.
    - [`_runs_from(expression: str, name: str, count: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L211) · C901 2 · Whether ``expression`` is its value at 0 plus ``name``, for every ``name`` below ``count``.
    - [`_always(expression: str, name: str, count: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L221) · C901 2 · Whether ``expression`` holds for every ``name`` below ``count``.
    - [`plan_elementwise(call) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L229) · C901 7 · "" when every element is active and each operand is one run of values, or the reason it is not.
    - [`_over(expression, count: int, **names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L254) · C901 1 · ``expression`` for ``count`` index tuples (arrays or numbers), as an array.
    - [`_plan_norm_stats(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L260) · C901 7
    - [`_plan_norm_apply(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L289) · C901 7
    - [`_run_length(steps) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L310) · C901 1 · How many leading entries of ``steps`` hold.
    - [`_plan_broadcast(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L315) · C901 7
    - [`_plan_row_sums(call, row, base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L338) · C901 4 · Sums along dense rows: 32 rows at a time, one lane each.
    - [`_plan_reduce_sum(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L357) · C901 6
    - [`_plan_combine(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L379) · C901 4
    - [`_plan_attention(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L399) · C901 2
    - [`_plan_rotary(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L410) · C901 4
    - [`_token_rows(expression, tokens: int, columns: int, token: tuple[str, ...], column: tuple[str, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L424) · C901 1 · (value at 0, distance of two token rows) when every row is dense, or None.
    - [`_plan_gdn(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L432) · C901 5
    - [`_plan_convolution(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L456) · C901 4
    - [`_plan_experts(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L473) · C901 3
    - [`_plan_qkv_head(call, head, prefix: str, tokens: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L481) · C901 10 · Query or key rows: dense, normalized and rotated the same way in every row.
    - [`_over_cache(expression, count: int, **names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L534) · C901 1
    - [`_plan_qkv(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L539) · C901 7
    - [`plan_layout(call) -> tuple[dict | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L594) · C901 2 · (the constants of the call's vector kernel, "") or (None, the reason it runs the scalar loop).
    - [`_layout_of(family: str, fields: str) -> tuple[dict | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L607) · C901 2
    - [`plan_hexagon_kernels(descriptor: dict) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_kernel_plan.py#L616) · C901 10 · Name the kernel of every product in ``hexagon_kernel``, mark elementwise calls over plain runs of values

??? note "src/flagmega/codegen/cpp/operator_profile.py"

    [`src/flagmega/codegen/cpp/operator_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L1)

    Normal optional caller-event instrumentation; no model kernel/IR rewrites.

    **Functions and methods**

    - [`digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L28) · C901 1
    - [`_uniform(event)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L32) · C901 2
    - [`_events(events)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L36) · C901 7
    - [`_model_binding_census(render_calls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L59) · C901 10 · Bind each model field to its normal typed descriptor and ABI.
    - [`configure_descriptor(original, mode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L102) · C901 13
    - [`_plan_v1_profile_invocations(main, schedules, aliases)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L225) · C901 7
    - [`_instrument_v1_operator_sites(contexts, sync_sites, sites)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L267) · C901 5
    - [`_configure_v2(original)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L299) · C901 14 · Instrument a complete uniform flat schedule without workload constants.
    - [`_plan_v2_profile_invocations(schedules, grid, main)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L419) · C901 6
    - [`_normalize_profile_functions(functions, schedules, function_symbols)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L454) · C901 5
    - [`_instrument_v2_operator_sites(contexts, sync_sites, calls, covered_calls, sites)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L472) · C901 7

    **Internal imports**

    - [`flagmega.abi.diagnostics.trace_schema`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/diagnostics/trace_schema.py#L1)
    - [`flagmega.codegen.cpp.program_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/program_profile.py#L1)

??? note "src/flagmega/codegen/cpp/package.py"

    [`src/flagmega/codegen/cpp/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L1)

    Render and build one C++ package inside an artifact directory.

    **Functions and methods**

    - [`cpp_runtime_metadata(package: Mapping[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L43) · C901 2 · Keep runtime/provenance facts without duplicating source render contexts.
    - [`render_cpp_package_artifact(module: IRModule, output_dir: str | Path, *, target: str, cpp_max_registers: int | None=None, cpp_operator_profile: str | None=None, dumper: Dumper | None=None, config: CppCodegenConfig | None=None, capability_snapshot: Mapping[str, object] | None=None, build_library: bool=True) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/package.py#L59) · C901 5 · ``build_library=False`` writes the source only, for a caller that links several programs into one library.

    **Internal imports**

    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.codegen.cpp.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1)
    - [`flagmega.codegen.cpp.operator_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L1)
    - [`flagmega.codegen.cpp.platforms.espressif.esp32p4.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1)
    - [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/amd/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/amd/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/__init__.py#L1)

    AMD RDNA C++ HIP codegen platform support.

    **Internal imports**

    - [`flagmega.codegen.cpp.platforms.amd.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/amd/package.py"

    [`src/flagmega/codegen/cpp/platforms/amd/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L1)

    RDNA facts of the C++ backend: workgroup shape, LDS arena and launch scratch.

    **Functions and methods**

    - [`_layer_arguments(text: str) -> tuple[str, tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L35) · C901 5
    - [`fold_layer_calls(body: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L61) · C901 11 · Run a chain of layer calls as one loop over a constant argument table.
    - [`amd_compute_capability(architecture: str) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L133) · C901 3 · (major, minor) as the HIP device properties report them: gfx1151 is 11.5.
    - [`_arena_bytes(call: Mapping[str, object], descriptor: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L143) · C901 14
    - [`_quantize_rows_once(descriptor: dict[str, object], region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L182) · C901 4 · Split the quantization of several activation rows over the CTAs when no producer published them.
    - [`_validate_attention(call, descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L194) · C901 3
    - [`_actual(call, group: str, index: int=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L210) · C901 1
    - [`_q8_width(call) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L216) · C901 6 · Elements a producer can publish in INT8 form, when its CTAs own whole groups.
    - [`_q8_rows(call) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L232) · C901 2 · Token rows a producer publishes, or a consumer reads, one after another.
    - [`_q8_published_rows(call) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L239) · C901 1 · Rows a producer publishes: routed gate/up writes one row of every route's features.
    - [`_q8_operand(call) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L244) · C901 4
    - [`share_kernel_bodies(text: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L261) · C901 6 · Emit one copy of every kernel body in a program.
    - [`_extent(buffer) -> tuple[str, int, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L298) · C901 2
    - [`_storage(call, *, writes: bool) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L305) · C901 1
    - [`_actual_location(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L310) · C901 1
    - [`_first_input(calls, stage, ready)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L314) · C901 3 · The value that the stages from `ready` on, or their local broadcast, take from the scalar gate.
    - [`_overlap_shared_expert(descriptor, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L325) · C901 10 · Start the shared expert while the router and the routed experts run.
    - [`_redirect(call, old: str, new: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L426) · C901 3 · Point every operand expression of ``call`` that names ``old`` at ``new``.
    - [`_overlap_multi_token_shared_expert(descriptor, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L433) · C901 11 · `_overlap_shared_expert` for a step of several tokens.
    - [`_prefetch_weights(descriptor) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L549) · C901 12 · Read the first weights of the next projection while a CTA waits at the barrier before it.
    - [`_fuse_hyper_connections(descriptor, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L603) · C901 8 · Run the gate with its down projection and the collapse with its up projection.
    - [`_names(*expressions) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L667) · C901 1
    - [`_published_row(read, width, rows, producer) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L676) · C901 3 · The first published row that `read` covers, when it reads whole rows of the producer's result.
    - [`_share_quantized(descriptor, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L688) · C901 18 · Quantize an activation once, in its producer, instead of in all CTAs.
    - [`_validate_amd_dense_or_routing(call: dict[str, object], descriptor: dict[str, object], warps: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L754) · C901 5
    - [`_validate_amd_call(call: dict[str, object], descriptor: dict[str, object], warps: int, blocks: int, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L772) · C901 17
    - [`_configure_qsa_indexer_call(call: dict[str, object], blocks: int, region) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L816) · C901 5
    - [`configure_amd_entry(descriptor: dict[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L839) · C901 9 · Validate the RDNA templates' preconditions and lay out launch scratch.
    - [`_overlaps(a: tuple[str, int, int], b: tuple[str, int, int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L893) · C901 1
    - [`_entry_rw_extents(ctx: Mapping[str, object]) -> tuple[list[tuple[str, int, int]], list[tuple[str, int, int]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L897) · C901 8
    - [`_single_call(contexts: list[dict[str, object]], eid: int, family: str, variant: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L911) · C901 2
    - [`_sole_workspace_consumer(contexts: list[dict[str, object]], rw_cache: dict[int, tuple[list[tuple[str, int, int]], list[tuple[str, int, int]]]], seq: list[int], prod_idx: int, ext: tuple[str, int, int], consumer_family: str, consumer_variant: str) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L919) · C901 8
    - [`_collect_prefill_fp16_pairs(contexts: list[dict[str, object]], rw_cache: dict[int, tuple[list[tuple[str, int, int]], list[tuple[str, int, int]]]], func_seqs: list[list[int]]) -> tuple[list[tuple[int, int]], set[int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L947) · C901 7
    - [`configure_amd_package(package: dict[str, object]) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/package.py#L980) · C901 8 · Apply lossless cross-entry AMD prefill workspace contracts and return their attested plan summary.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/espressif/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/espressif/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/espressif/esp32p4/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py"

    [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py#L1)

    Espressif C++20 to NOMMU Linux bFLT toolchain.

    **Functions and methods**

    - [`toolchain_paths()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py#L19) · C901 1
    - [`build_runner(source, output, include_dir, provenance, *, isa=None, objects=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/build.py#L27) · C901 8

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py"

    [`src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L1)

    Project the fixed single-hart runtime binding into the bFLT runner ABI.

    **Functions and methods**

    - [`runner_layout(module, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L15) · C901 9

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/spacemit/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/spacemit/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/spacemit/k3/__init__.py"

    [`src/flagmega/codegen/cpp/platforms/spacemit/k3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py"

    [`src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L1)

    Build small native artifacts with the K3's own C++ toolchain.

    **Functions and methods**

    - [`is_riscv_elf(header: bytes, *, shared: bool=True) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L50) · C901 1
    - [`build_library(source, output, include_dir, provenance)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L57) · C901 1
    - [`build_runner(output, include_dir, provenance)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L65) · C901 1
    - [`_build(source, output, include_dir, provenance, argv, source_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/build.py#L74) · C901 7

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py"

    [`src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1)

    ABI-preserving fusions for the SpacemiT K3 call graph.

    **Classes**

    - [`NoMatchError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L29) · Bases `Exception` · A pattern or its memory constraints were not satisfied.
    - [`Call`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L92)
        - Fields `index: int`, `name: str`, `op: str`, `attrs: dict`, `inputs: tuple`, `outputs: tuple`
        - [`output(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L101) · C901 1
    - [`Graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L106)
        - [`__init__(self, events, calls, binding, compact_buffers=(), compact_formals=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L107) · C901 7
        - [`find(self, edge, reader, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L140) · C901 2
        - [`span(self, edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L146) · C901 5
        - [`lane_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L178) · C901 2
        - [`overlaps(self, a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L186) · C901 2
        - [`same_address(self, a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L198) · C901 1
        - [`same(self, a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L203) · C901 1
        - [`same_view(self, a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L206) · C901 2
        - [`possibly_overlaps(self, a, b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L216) · C901 2
        - [`validate(self, removed, last, inputs, in_place, *, hc_post=False, staging=None, redirect=None, lane_zero=False, retained=None, shared_branch=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L222) · C901 15
        - [`validate_gap(self, removed, last, inputs, indices, redirect, retained)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L269) · C901 6
        - [`validate_super(self, last, fusion)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L289) · C901 9
        - [`readers_of(self, call, output)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L314) · C901 5
        - [`is_result(self, edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L323) · C901 1
        - [`validate_private_output(self, call, output, indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L326) · C901 1
        - [`validate_delayed_access(self, site, delayed, fusion, indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L330) · C901 6
        - [`slice_view(self, reader, edge, start, width)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L342) · C901 2
    - [`SuperFusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L908)
        - Fields `removed: tuple`, `inputs: tuple`, `outputs: tuple`, `aliases: tuple = ()`, `attribute_calls: tuple = ()`, `attributes: tuple = ()`, `passthrough: tuple = ()`

    **Functions and methods**

    - [`_require(condition)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L33) · C901 2
    - [`_edges(call, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L38) · C901 1
    - [`_shape(edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L42) · C901 1
    - [`_strides(edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L46) · C901 1
    - [`_dense(edge, dtype=('float32',))`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L50) · C901 3
    - [`_broadcastable(edge, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L61) · C901 1
    - [`_physical(edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L68) · C901 1
    - [`_base(edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L72) · C901 1
    - [`_view(edge, layout, strides, offset=0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L79) · C901 1
    - [`_slice_attrs(call, axis, start)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L85) · C901 1
    - [`_unary(graph, edge, reader, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L366) · C901 1
    - [`_binary(graph, call, op)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L375) · C901 3
    - [`_scale(graph, call, edge, target)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L384) · C901 2
    - [`_rms_norm_mul(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L394) · C901 4
    - [`_unary_stats(graph, norm, edge)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L416) · C901 1
    - [`_rms_norm_mul_q8_hc_down(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L425) · C901 5
    - [`_hc_pre_mix_reduce(graph, last, *, private_gate=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L465) · C901 4
    - [`_hc_up_pre_mix(graph, last, *, op, activate)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L503) · C901 3
    - [`_silu_mul(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L536) · C901 2
    - [`_redirect_silu_up(graph, last, silu, inputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L546) · C901 2
    - [`_q8_pair_inputs(graph, first, second)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L563) · C901 3
    - [`_q8_gate_up_silu(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L594) · C901 1
    - [`_shared_moe_mlp(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L604) · C901 1
    - [`_q8_pair_statements(graph, first, second, *, staged)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L619) · C901 5
    - [`_sigmoid_scale_add(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L649) · C901 4
    - [`_sigmoid_scale_add_dot(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L666) · C901 2
    - [`_router_logits_top_k(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L679) · C901 2
    - [`_shared_moe_epilogue(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L704) · C901 1
    - [`_shared_moe_mlp_add_inject(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L719) · C901 1
    - [`_prefer_shared_moe_injection(graph, post)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L732) · C901 2
    - [`_hc_post_inject_rms_norm(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L741) · C901 1
    - [`_routed_moe_mlp(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L753) · C901 3
    - [`_slice_scale_silu(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L777) · C901 3
    - [`_hc_post_inject_add(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L795) · C901 7
    - [`_qg_view(graph, last, index, lane)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L853) · C901 3
    - [`_query_view(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L879) · C901 1
    - [`_attention_gate_view(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L884) · C901 1
    - [`_hc_projection(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L889) · C901 2
    - [`_same_source(graph, first, x, second, y)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L918) · C901 1
    - [`_bf16_weight(graph, weight, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L923) · C901 1
    - [`_decode_projection(graph, call, width, cols, *, quantized=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L930) · C901 2
    - [`_moe_super_block(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L950) · C901 1
    - [`_hc_super_block(graph, last, *, quantized)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L977) · C901 5
    - [`_gdn_conv_recurrent_out(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1017) · C901 1
    - [`_qsa_bf16_pair_cached(graph, last)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1040) · C901 1
    - [`_try_q8_pair(graph, last, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1095) · C901 4
    - [`_record_fusion(result, last, kernel, inputs, outputs, attributes, removed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1107) · C901 2
    - [`fuse_calls(events, calls, binding, describe_kernel, *, compact_buffers=(), compact_formals=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1113) · C901 15

??? note "src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py"

    [`src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1)

    SpacemiT K3 runner ABI.

    **Functions and methods**

    - [`_dense_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L87) · C901 2
    - [`_normalize_packed_call(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L96) · C901 6 · Map spacemit_k3.packed_* calls to their canonical op + logical weight ABI for fusion.
    - [`runner_layout(module, descriptor, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L129) · C901 4
    - [`_uniform_splats(module, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L153) · C901 5 · Map readonly physical buffer IDs whose recipe is a pure scalar splat to its float expression.
    - [`describe(module, abi, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L169) · C901 3
    - [`_operators(bindings, name, path, result)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L219) · C901 3
    - [`_rms_affine_start(kernel, attributes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L251) · C901 2
    - [`_function(name, bindings, dimensions, referenced_buffers=None, readonly_splats=None, *, admits_decode=True, compact_buffers=(), compact_formals=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L258) · C901 9
    - [`_readonly_splat(edge, binding, splats, expression)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L307) · C901 1
    - [`_offset(abi, binding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L315) · C901 3
    - [`_slot(slots, statement, abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L326) · C901 1
    - [`_address(argument, abi, binding, referenced_buffers, slots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L331) · C901 4
    - [`_nested(event, child, binding, referenced_buffers=None, slots=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L342) · C901 7
    - [`_tensor(edge, binding, referenced_buffers, slots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L371) · C901 6
    - [`_kernel(call)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L403) · C901 6

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.fusions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/fusions.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)

??? note "src/flagmega/codegen/cpp/program_profile.py"

    [`src/flagmega/codegen/cpp/program_profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/program_profile.py#L1)

    Compatibility exports for the native trace ABI.

    **Internal imports**

    - [`flagmega.abi.native.program_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_profile.py#L1)

??? note "src/flagmega/codegen/cpp/programs.py"

    [`src/flagmega/codegen/cpp/programs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L1)

    Native definition contexts and serial invocations from verified typed TIR.

    **Functions and methods**

    - [`_events(values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L32) · C901 3
    - [`_check_controls(program, ordinary)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L39) · C901 7
    - [`_type_from_binding(binding, root_types, root_names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L54) · C901 5
    - [`describe_cpp_programs(module, descriptor, describe_entry)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L70) · C901 15
    - [`_project_native_program_entry(entries, symbols, symbol, launch, program, descriptor, names, native_types, describe_entry, module, describe_function_runtime_binding, buffer_plan, bindings, contexts, runtime_bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L155) · C901 13
    - [`_native_pointer_bounds(program, module, buffer_plan, names, bindings, describe_function_runtime_binding, runtime_bindings)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L299) · C901 6
    - [`_project_runtime_dimensions(context, entry, signature, launch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L338) · C901 3
    - [`_render_device_programs(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L357) · C901 7
    - [`device_source_identity(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L389) · C901 1 · Identity of actual selected device text/includes, excluding host launch ABI.
    - [`configure_counter_epoch_descriptor(descriptor, plan_data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L395) · C901 3
    - [`render_program_package(descriptor, renderer_version)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L408) · C901 5

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.codegen.cpp.platforms.amd`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/__init__.py#L1)
    - [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.counter_epoch_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/counter_epoch_plan.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/codegen/cpp/readonly_layout.py"

    [`src/flagmega/codegen/cpp/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L1)

    C++ device layouts over verified canonical readonly artifact bytes.

    **Functions and methods**

    - [`select_readonly_layouts(module, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L29) · C901 15 · Prove shard-major K walks from the actual buffer/call ABI.
    - [`_readonly_operand_groups(formals, call, groups, owners, stride, plan, selected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L99) · C901 6
    - [`_validate_readonly_layout_closure(descriptor, plan, layouts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L129) · C901 5

    **Internal imports**

    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/codegen/cpp/renderer.py"

    [`src/flagmega/codegen/cpp/renderer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)

    Render a bufferized TIR call graph as a C++ FTT package.

    **Classes**

    - [`_StripOuterCompare`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L802) · Bases `ast.NodeTransformer`
        - [`__init__(self, variable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L803) · C901 1
        - [`visit_Compare(self, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L806) · C901 3

    **Functions and methods**

    - [`_cpp_block_threads(descriptor, capability, config: CppCodegenConfig) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L186) · C901 4
    - [`_cpu_diagnostic_pools(descriptor) -> dict[str, dict[str, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L209) · C901 3
    - [`describe_cpp_package(module: IRModule, *, config: CppCodegenConfig | None=None, capability_snapshot: Mapping[str, object] | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L223) · C901 7 · Extend the shared TIR descriptor with the C++ package's own facts.
    - [`_validate_cpu_worker_entry(descriptor, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L282) · C901 5
    - [`_attention_capture_calls(descriptor, event_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L313) · C901 1
    - [`_attention_capture_capacity(combines, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L341) · C901 4
    - [`_attention_capture_gate_capacity(gate_up, post_norm, capacity, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L372) · C901 3
    - [`_attention_capture_diagnostic(descriptor, *, platform, worker_execution, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L389) · C901 5
    - [`_resolve_cpp_templates(registry, specs, worker_execution, stage)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L425) · C901 4
    - [`_cpp_launch_fields(descriptor, platform, worker_execution)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L452) · C901 1
    - [`_apply_sme_call_hints(descriptor, block_threads: int, warp_size: int, config: CppCodegenConfig) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L472) · C901 6
    - [`_describe_cpp_entry(module, descriptor, *, config: CppCodegenConfig, capability_snapshot=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L499) · C901 18
    - [`_select_attention_staging(descriptor, capability)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L655) · C901 18 · Prove the uniform single-query, contiguous GQA-pair staging domain.
    - [`_affine_source_walk(expression: str, variable: str) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L732) · C901 8 · Prove an entire source expression is base + stride * local K.
    - [`_eval_offset_binop(op, left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L754) · C901 8
    - [`_eval_offset_compare(op, left, right)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L772) · C901 5
    - [`_evaluate_offset_ast(node, env)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L784) · C901 6
    - [`_contiguous_source_base(offset, predicate, variable, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L815) · C901 7 · Prove a reduction reads one contiguous row; return its base expression.
    - [`_mark_contiguous_norm_sources(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L850) · C901 6 · Let the row statistic read through a pointer when its row is contiguous.
    - [`_mark_shared_exit_barriers(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L872) · C901 7 · Merge an exit rendezvous only when every enclosing call reaches one.
    - [`_sme_arena_elems(descriptor: Mapping[str, object], warps: int, *, config: CppCodegenConfig | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L900) · C901 13 · Elements the shared SME staging arena needs, or 0 if unused.
    - [`_grid_barrier_counter_slots(descriptor: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L958) · C901 1 · Size the generated package's grid-barrier counter array.
    - [`_barrier_group_bases(descriptor: Mapping[str, object]) -> dict[str, tuple[int, int]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L973) · C901 4 · Per-group ``(counter base, instance count)`` in the counter array.
    - [`_gemv_k_streams(descriptor: Mapping[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L998) · C901 7 · Annotate each GEMV call with how many independent K streams to use.
    - [`_compile_weight_offset(call: Mapping[str, object], prefix: str) -> Callable[[int, int], int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1082) · C901 4
    - [`_weight_block(call: Mapping[str, object], prefix: str, lane: int, capacity: int) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1101) · C901 11 · Return the packed layout's contiguous `(block_n, block_k)` tile, or None.
    - [`_weight_group_stride(call: Mapping[str, object], prefix: str, lane: int) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1159) · C901 6 · Elements between consecutive K groups of the packed weight, or None.
    - [`_weight_k_lane(call: Mapping[str, object], prefix: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1191) · C901 6 · Length of the weight layout's contiguous K run, or 0 if unknown.
    - [`_argument_types(descriptor: Mapping[str, object], module: IRModule) -> dict[str, dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1231) · C901 14 · Resolve the C++ element type of every generated pointer parameter.
    - [`_split_top_level_args(text: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1339) · C901 5
    - [`_collect_chunks_from_expr(expr: object, chunks: Sequence[tuple[int, int]], *, allow_bare_rdata: bool=False) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1355) · C901 2
    - [`_collect_chunks_from_nested(value: object, chunks: Sequence[tuple[int, int]]) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1367) · C901 8
    - [`_event_used_rdata_chunks(event: Mapping[str, object], chunks: Sequence[tuple[int, int]], hexagon_calls: Mapping[str, Mapping[str, object]], calls_by_symbol: Mapping[str, Mapping[str, object]], dev_fn_chunks: Mapping[str, set[int]]) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1384) · C901 8
    - [`attach_hexagon_rdata_chunks(descriptor: Mapping[str, object], chunks: Sequence[tuple[int, int]], *, emit_table: bool=True, report_chunks: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1413) · C901 8 · Attach native Hexagon rdata chunk layout metadata onto a C++ package descriptor.
    - [`render_hexagon_chunked_source(module: IRModule, chunks: Sequence[tuple[int, int]], *, emit_table: bool=True, report_chunks: bool=False, config: CppCodegenConfig | None=None, capability_snapshot: Mapping[str, object] | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1455) · C901 1 · Render a Hexagon C++ source package natively with chunked rdata addressing.
    - [`render_cpp_package(descriptor: Mapping[str, object], renderer_version: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1474) · C901 3
    - [`_grid_total_blocks(descriptor: Mapping[str, object]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1486) · C901 3
    - [`_mark_int8_weights(descriptor: Mapping[str, object], module: IRModule, worker_execution: bool) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1513) · C901 15 · Bind each int8 packed weight to the worker kernel that decodes it.
    - [`_require_hexagon_kernels(descriptor: dict, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1611) · C901 2 · Under ``FLAGMEGA_HEXAGON_REQUIRE_KERNELS=1`` a call that would run the scalar loops stops the build.
    - [`_reject_unsupported_constructs(descriptor: Mapping[str, object], module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1621) · C901 10 · Fail on descriptor features the C++ templates do not implement yet.
    - [`render_cpp_source_package(module: IRModule, output_dir: str | Path, *, dumper: Dumper | None=None, cpp_operator_profile: str | None=None, config: CppCodegenConfig | None=None, capability_snapshot: Mapping[str, object] | None=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1700) · C901 4 · Write one generated ``generated_kernels.cpp`` and describe it.

    **Internal imports**

    - [`flagmega.abi.native.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/config.py#L1)
    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.abi.package.call_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/call_abi.py#L1)
    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.package.safe_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/safe_expr.py#L1)
    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.codegen.cpp.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L1)
    - [`flagmega.codegen.cpp.hexagon_chunks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1)
    - [`flagmega.codegen.cpp.hexagon_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_fusion.py#L1)
    - [`flagmega.codegen.cpp.operator_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L1)
    - [`flagmega.codegen.cpp.platforms.amd`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/__init__.py#L1)
    - [`flagmega.codegen.cpp.platforms.espressif.esp32p4.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/espressif/esp32p4/package.py#L1)
    - [`flagmega.codegen.cpp.platforms.spacemit.k3.package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/spacemit/k3/package.py#L1)
    - [`flagmega.codegen.cpp.programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/programs.py#L1)
    - [`flagmega.codegen.cpp.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/readonly_layout.py#L1)
    - [`flagmega.codegen.cpp.templates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L1)
    - [`flagmega.codegen.gdn_head_gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/gdn_head_gates.py#L1)
    - [`flagmega.codegen.package_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/package_diagnostics.py#L1)
    - [`flagmega.codegen.source_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/source_package.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/codegen/cpp/templates.py"

    [`src/flagmega/codegen/cpp/templates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L1)

    Deterministic Jinja template lookup for C++ kernel implementations.

    **Classes**

    - [`CppKernelTemplateSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L30) · Template identity derived from a selected TIR candidate.
        - Fields `kernel: str`, `variant: str`, `platform: str | None = None`, `architecture: str | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L38) · C901 4
    - [`CppTemplateRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L49) · Resolve per-kernel C++ implementations with the Triton fallback rules.
        - [`__init__(self, root: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L52) · C901 1
        - [`candidates(self, spec: CppKernelTemplateSpec) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L78) · C901 4
        - [`available(self, spec: CppKernelTemplateSpec) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L97) · C901 1
        - [`resolve(self, spec: CppKernelTemplateSpec) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L102) · C901 3
        - [`render(self, template_name: str, context: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L113) · C901 2

    **Functions and methods**

    - [`_scalar_types(context) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L122) · C901 1
    - [`_expression(context, value: object) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L128) · C901 1
    - [`_argument_list(context, value: object) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L137) · C901 5 · Translate a comma-separated renderer argument list into C++.
    - [`_float_literal(value: object) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/templates.py#L173) · C901 4 · Spell a renderer constant as a C++ float literal.

    **Internal imports**

    - [`flagmega.codegen.categories`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1)
    - [`flagmega.codegen.cpp.expressions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/expressions.py#L1)
    - [`flagmega.codegen.cpp.fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/fusion.py#L1)
    - [`flagmega.codegen.cpp.platforms.amd`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/platforms/amd/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
