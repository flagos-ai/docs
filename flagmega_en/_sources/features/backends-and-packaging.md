# Codegen Backends & Packaging

**Outcome and time.** In 10 minutes you will review how FlagMega lowers verified `bufferized_tir` into peer Triton/TLE and C++/FTT execution packages, builds standalone embedded `bFLT` and SPERT ELF64 binaries, and parameterizes compilation with `--topology` and `--placement`.

**Prerequisites.** For target plugin contracts and the 12-category template import hierarchy, see [Targets, Codegen & Microkernels](../design/03-targets-and-codegen.md) and the [Live Target Matrix](../vendors/matrix.md).

```{mermaid}
flowchart LR
  TIR["L3 · Verified bufferized_tir\n+ --topology / --placement"] --> ABI["L2 · Shared abi.package/v1"]
  ABI --> TRI["L4 · Triton / TLE Backend\nPortable + Platform Templates"]
  ABI --> CPP["L4 · C++ / FTT AOT Backend\nUnified ABI v3 flagmega_launch"]
  CPP --> EMB["L4 · Embedded Packaging\nK3 ELF64+SPERT · ESP32-P4 bFLT"]
  TRI --> RT["L5 · TritonCallGraphRuntime + DeviceHal"]
  CPP --> CRT["L5 · CppCallGraphRuntime + DeviceHal"]
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Triton / TLE codegen backend**](#triton-backend) (default) | **Medium · Kernel / HAL** (portable templates shared; needs catalog + `DeviceHal`) | Requires FlagTree Triton backend + platform catalog & `DeviceHal` | Requires a compatible FlagTree build; first-run JIT compilation adds warmup latency; generated kernels depend on target FlagTree compiler options and bug/feature parity. | `tests/features/backends/test_triton_backend.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ (DSP has no Triton backend; uses C++/FTT) | ✗ (Host CPU executes C++/FTT; Triton catalog is IR-only) | ✗ (RISC-V K3 executes C++/FTT) | ✗ (MCU has no Triton runtime) |
| [**C++ / FTT AOT codegen backend**](#cpp-ftt-backend) (`--codegen-backend cpp`) | **Medium · Kernel / HAL** (portable templates shared; needs `ftt/arch/<vendor>` + toolchain) | Requires `ftt/arch/<vendor>/` headers + device C++ toolchain in `build.py` | Requires installing vendor C++ compilers (`nvcc`/`hipcc`/`hexagon-clang++`/etc.); `supports_expert_bank=False` (no MoE offloading); C++ graph capture shares `CallGraphCapture` with Triton (including normal `cpp_programs` and fixed-stream dynamic dims) and is disabled only for `operator_profile`, `counter_epoch_plan`, or non-GPU launchers; incomplete toolchain wiring on AMD `gfx1100`/`gfx1201`, Iluvatar `mr100`, Ascend, and Enflame. | `tests/features/backends/test_cpp_ftt_backend.py` | ✓ (`nvcc`) | ✓ (`gfx1151` via `hipcc`; `gfx1100`/`gfx1201` not wired in `_TOOLCHAINS`) | ✗ (No Ascend C++ toolchain or `ftt/arch/ascend/` headers) | ✓ (`bi-v150` via COREX `clang++`; `mr100` not in `_TOOLCHAINS`) | ✗ (No Enflame C++ toolchain or `ftt/arch/enflame/` headers) | ✓ (`hexagon-clang++`) | ✓ (host `g++`/`clang++`, NEON/SVE) | ✓ (RISC-V ELF64 toolchain + SPERT) | ✓ (bFLT cross-toolchain) |
| [**Embedded / bare-metal executable packaging**](#embedded-packaging) (bFLT / SPERT ELF64) | **Low · Hardware-Bound** (custom vendor binary format & runner) | Vendor embedded package format & runner | Tightly coupled to per-vendor formats (ESP32-P4 noMMU Linux links `kernels.o` + `runner.c` into `bFLT` + SHA-256 `rdata`; K3 uses RISC-V ELF64 + SPERT `runner.c`); unified pure C/C++ Native Runtime replacing per-vendor runners is planned TODO. | `tests/features/backends/test_embedded_packaging.py` | ✗ (Host-launched `.so`/Triton) | ✗ (Host-launched `.so`/Triton) | ✗ (Host-launched Triton) | ✗ (Host-launched `.so`/Triton) | ✗ (Host-launched Triton) | ✗ (Uses FastRPC DSP `.so`) | ✗ (Uses host `.so`) | ✓ (ELF64 RISC-V shared lib + SPERT) | ✓ (noMMU Linux `bFLT` runner + SHA-256 `rdata`) |
| [**Device topology probing (`--topology`)**](#topology-probing) | **Good · Config / Params** (register `DeviceTopologyProfile` presets + `with_topology`) | Target `with_topology` + registered `DeviceTopologyProfile` presets | Presets exist only for selected NVIDIA and Ascend SKUs; `--topology auto` requires an exact compute-capability/SKU match and does not generalize to unseen GPUs without adding a preset. | `tests/features/backends/test_topology_probing.py` | ✓ (`h20`, `h800`, `rtx4090`, `rtx5060ti`, `rtx5090`, `auto`) | ✗ (No topology presets / `with_topology` implemented) | ✓ (`910b-20aic`, `910b-24aic`, `910c-24aic`, `auto`) | ✗ (No topology presets / `with_topology` implemented) | ✗ (No topology presets / `with_topology` implemented) | ✗ (Fixed DSP topology) | ✗ (Uses `--execution-policy` / worker count instead) | ✗ (Fixed K3 topology) | ✗ (Single-core MCU) |
| [**Explicit mesh placement (`--placement`)**](#mesh-placement) | **Good · Config / Params** (implement `with_placement` + legal mesh dims) | Target `with_placement` | Static compile-time placement string; changing chip count or mesh axes requires recompiling the artifact; not exposed on single-node/edge targets. | `tests/features/backends/test_mesh_placement.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ (Single-participant DSP; no `with_placement`) | ✗ (Uses worker count; no `with_placement`) | ✗ (No `with_placement`) | ✗ (No `with_placement`) |

---

<a id="triton-backend"></a>
## 1. Triton / TLE Codegen Backend

- **Vertical path:** `src/flagmega/compiler/core/codegen/triton/` + op-colocated `src/flagmega/compiler/ops/<domain>/codegen/triton/` → `abi.package/v1` → `src/flagmega/runtime/backends/triton/` + `DeviceHal`.
- **Key design:** Emits self-contained Python/Triton program sources from portable templates plus capability-gated platform overrides, sharing the exact same package ABI as the C++ peer backend.
- **Deep dive:** [Targets, Codegen & Microkernels — Backend choice through a shared package](../design/03-targets-and-codegen.md#backend-choice-through-a-shared-package).

<a id="cpp-ftt-backend"></a>
## 2. C++ / FTT AOT Codegen Backend

- **Vertical path:** `src/flagmega/compiler/core/codegen/cpp/` + `ftt/include/ftt/` (`arch/<vendor>/`) + `build.py` (`_TOOLCHAINS`) → unified ABI v3 entry `flagmega_launch(args, dims, dim_count, ctx)` → `src/flagmega/runtime/backends/cpp/`.
- **Key design:** AOT-compiles lowered TIR directly into native shared libraries (`.so`) or embedded executables using FlagTree Template Library (`FTT`) headers, with shared `CallGraphCapture` support on GPU targets and zero Python/Triton runtime dependency on edge targets.
- **Deep dive:** [Targets, Codegen & Microkernels — FTT](../design/03-targets-and-codegen.md#ftt).

<a id="embedded-packaging"></a>
## 3. Embedded / Bare-Metal Executable Packaging

### Background & Motivation
Edge RISC-V SoCs and noMMU microcontrollers cannot host a Python/PyTorch/Triton runtime. FlagMega's C++ backend projects lowered buffer plans and runtime bindings directly into self-contained native executables and shared libraries tailored to each board's OS and loader ABI.

### Implementation Architecture
- **SpacemiT K3 (`compiler/core/codegen/cpp/platforms/spacemit/k3/`):**
  - `package.py` (`flagmega.spacemit-k3-runner/v2`) enforces a serial single-owner call graph (`grid == (1, 1, 1)`, no `cooperative_grid`, no partitioned `programs`, local single pool allocations), supports `native_runtime_dimensions`, and maps quantized/BF16 panels (`q4_panel_v2`, `q8_panel_v2`, `bf16_ime2`, etc.) into `ftt::kernels::strided`.
  - `build.py` compiles `libflagmega_generated.so` (`-DFTT_ARCH_SPACEMIT_K3 -DFTT_SPACEMIT_IME2 -DFTT_SPACEMIT_SPERT -lspert -ldl`, `-march=rv64gcv_...`) and a standalone C++ runner (`runner.c`, `-l:libjson-c.so.5`) either natively on `riscv64` or over SSH via `FLAGMEGA_K3_BUILD_HOST`, verifying RISC-V ELF64 headers (`is_riscv_elf`).
- **Espressif ESP32-P4 (`compiler/core/codegen/cpp/platforms/espressif/esp32p4/`):**
  - `package.py` (`artifact_runner.bflt`) requires a flat single-hart call graph (`grid == (1, 1, 1)`, no `distributed_entry` or `device_functions`), independent fixed FP32 external bindings, and a single contiguous allocation per `rdata`/`workspace` pool.
  - `build.py` cross-compiles C++20 kernels with `riscv32-esp-elf-g++` (`ESP32P4_CXX`, selectable `ESP32P4_ISA` from `rv32imac_zicsr_zifencei`, `rv32imafc_zicsr_zifencei`, or `+_xesppie`) and links `runner.c` using `riscv32-buildroot-linux-uclibc-gcc` (`ESP32P4_CC`) with `-Wl,-elf2flt=-r -Wl,-elf2flt=-s65536`, checking the `bFLT` magic header and SHA-256 `rdata` integrity.

### Generalization & Limitations
- **Generalization:** Rated **Low · Hardware-Bound** — each embedded platform binds to its own loader ABI, linker flags, and C runner.
- **Limitations:** No shared bare-metal ELF/static-C deployment ABI exists yet (a unified pure C/C++ Native Runtime over `abi.package/v1` + `flagmega_launch` is planned TODO); ESP32-P4 supports only fixed static FP32 external shapes; building K3 binaries off-board requires an accessible `riscv64` SSH build host (`FLAGMEGA_K3_BUILD_HOST`).

<a id="topology-probing"></a>
## 4. Device Topology Probing (`--topology`)

- **Vertical path:** `src/flagmega/compiler/targets/<vendor>/` (`DeviceTopologyProfile`, `with_topology`) → `CompileSession` → target cost model & launch geometry admission.
- **Key design:** Lets one target architecture specialize SM/AICore counts, memory bandwidth, and L2/SRAM budgets for specific concrete SKUs (e.g. `h20`, `h800`, `rtx5060ti`, `910b-24aic`, or `auto`) without cloning target plugins.
- **Deep dive:** [Hardware vendor integration — Device topology](../vendors/index.md#device-topology).

<a id="mesh-placement"></a>
## 5. Explicit Mesh Placement (`--placement`)

- **Vertical path:** CLI `--placement` → target `with_placement` → `propose-distribution` candidate identities → multi-chip `rdata` v4 index & artifact metadata.
- **Key design:** Treats mesh placement as a first-class compile-time physical contract rather than a launcher hint, rejecting `--placement` explicitly on targets that do not implement `with_placement`.
- **Deep dive:** [Multi-Chip Distributed Execution](distributed.md) and [Distributed workflow guide](../guides/distributed.md#explicit-placement).

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/backends/ -q
flagmega query target nvidia-sm120 --json
```

- [Core Foundations: Targets & Codegen](../design/03-targets-and-codegen.md) · [Hardware Vendor Guide](../vendors/index.md) · [Live Target Matrix](../vendors/matrix.md)
- [Code Atlas: Targets](../atlas/subsystems/targets.md) · [Shared Codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md)
