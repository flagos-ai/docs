# 代码生成后端与产物打包

**阅读目标与耗时。** 在 10 分钟内评审 FlagMega 如何将经校验的 `bufferized_tir` 降级为对等的 Triton/TLE 与 C++/FTT 执行包、构建嵌入式 `bFLT` 与 SPERT ELF64 独立产物，并通过 `--topology` 与 `--placement` 参数化编译策略。

**前置条件。** 若需了解目标插件契约与 12 级模板导入层次，请结合阅读[目标、代码生成与微内核](../design/03-targets-and-codegen.md)及[实时目标矩阵](../vendors/matrix.md)。

```{mermaid}
flowchart LR
  TIR["L3 · 经校验 bufferized_tir\n+ --topology / --placement"] --> ABI["L2 · 共享 abi.package/v1"]
  ABI --> TRI["L4 · Triton / TLE 后端\n便携模板 + 平台特化模板"]
  ABI --> CPP["L4 · C++ / FTT 预编译后端\n统一 ABI v3 flagmega_launch"]
  CPP --> EMB["L4 · 嵌入式可执行打包\nK3 ELF64+SPERT · ESP32-P4 bFLT"]
  TRI --> RT["L5 · TritonCallGraphRuntime + DeviceHal"]
  CPP --> CRT["L5 · CppCallGraphRuntime + DeviceHal"]
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Triton / TLE 代码生成后端**](#triton-backend)（默认） | **中 · 需微内核或 HAL 适配**（共享便携模板；需提供 catalog 与 `DeviceHal`） | 依赖 FlagTree Triton 后端、平台 kernel catalog 与 `DeviceHal` | 强依赖匹配版本的 FlagTree 构建；首次运行有 JIT 编译预热开销；生成代码受限于对应厂商 FlagTree 编译选项与后端完备度。 | `tests/features/backends/test_triton_backend.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗（DSP 无 Triton 后端，走 C++/FTT） | ✗（宿主机 CPU 执行 C++/FTT；Triton catalog 仅用于 IR 级选择） | ✗（RISC-V K3 执行 C++/FTT） | ✗（MCU 无 Triton 运行时） |
| [**C++ / FTT 预编译代码生成后端**](#cpp-ftt-backend)（`--codegen-backend cpp`） | **中 · 需微内核或 HAL 适配**（共享便携模板；需提供 `ftt/arch/<vendor>` 与工具链） | 依赖 `ftt/arch/<vendor>/` 头文件及 `build.py` 中注册的 C++ 设备编译器工具链 | 依赖宿主机安装厂商 C++ 编译器（`nvcc`/`hipcc`/`hexagon-clang++` 等）；`supports_expert_bank=False`（不支持 MoE 专家库卸载）；C++ 图捕获已与 Triton 统一走 `CallGraphCapture`（支持常规 `cpp_programs` 与固定流动态维度，仅在 `operator_profile`、`counter_epoch_plan` 或非 GPU launcher 下禁用）；AMD `gfx1100`/`gfx1201`、Iluvatar `mr100`、Ascend、Enflame 尚未接入工具链。 | `tests/features/backends/test_cpp_ftt_backend.py` | ✓（`nvcc`） | ✓（`gfx1151` 走 `hipcc`；`gfx1100`/`gfx1201` 尚未在 `_TOOLCHAINS` 注册） | ✗（尚无 Ascend C++ 工具链与 `ftt/arch/ascend/` 头文件） | ✓（`bi-v150` 走 COREX `clang++`；`mr100` 未在 `_TOOLCHAINS` 注册） | ✗（尚无 Enflame C++ 工具链与 `ftt/arch/enflame/` 头文件） | ✓（`hexagon-clang++`） | ✓（宿主机 `g++`/`clang++`，支持 NEON/SVE） | ✓（RISC-V ELF64 工具链 + SPERT） | ✓（bFLT 交叉编译工具链） |
| [**嵌入式 / 裸机可执行打包**](#embedded-packaging)（bFLT / SPERT ELF64） | **低 · 强绑定硬件/格式**（厂商专属二进制与加载器） | 依赖厂商嵌入式产物格式与专用 runner | 强绑定厂商格式（ESP32-P4 noMMU Linux 将 `kernels.o` + `runner.c` 静态链接为 `bFLT` + SHA-256 `rdata`；K3 要求 RISC-V ELF64 + SPERT `runner.c`）；统一纯 C/C++ Native Runtime 替代各平台专属 runner 已列为 TODO。 | `tests/features/backends/test_embedded_packaging.py` | ✗（宿主机加载 `.so`/Triton） | ✗（宿主机加载 `.so`/Triton） | ✗（宿主机加载 Triton） | ✗（宿主机加载 `.so`/Triton） | ✗（宿主机加载 Triton） | ✗（使用 FastRPC DSP `.so`） | ✗（使用宿主机 `.so`） | ✓（ELF64 RISC-V 共享库 + SPERT） | ✓（noMMU Linux `bFLT` runner + SHA-256 `rdata`） |
| [**设备拓扑自动探测与预设**](#topology-probing)（`--topology`） | **较高 · 仅少量参数/声明**（登记 `DeviceTopologyProfile` 预设与 `with_topology`） | 依赖 target 实现 `with_topology` 及已注册 `DeviceTopologyProfile` | 仅覆盖部分已登记的 NVIDIA/Ascend SKU；`--topology auto` 要求计算能力/型号精确匹配，未登记的新卡需手工新增拓扑预设。 | `tests/features/backends/test_topology_probing.py` | ✓（`h20`、`h800`、`rtx4090`、`rtx5060ti`、`rtx5090`、`auto`） | ✗（尚未提供拓扑预设与 `with_topology`） | ✓（`910b-20aic`、`910b-24aic`、`910c-24aic`、`auto`） | ✗（尚未提供拓扑预设与 `with_topology`） | ✗（尚未提供拓扑预设与 `with_topology`） | ✗（固定 DSP 拓扑） | ✗（改用 `--execution-policy` 与 worker 数） | ✗（固定 K3 拓扑） | ✗（单核 MCU） |
| [**显式网格放置覆写**](#mesh-placement)（`--placement`） | **较高 · 仅少量参数/声明**（实现 `with_placement` 并声明合法网格维度） | 依赖 target 实现 `with_placement` | 编译期静态决定，修改卡数或切分轴必须重新编译 artifact；单机/端侧 target 未暴露该接口。 | `tests/features/backends/test_mesh_placement.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗（单参与者 DSP，未实现 `with_placement`） | ✗（按 worker 数调度，未实现 `with_placement`） | ✗（未实现 `with_placement`） | ✗（未实现 `with_placement`） |

---

<a id="triton-backend"></a>
## 1. Triton / TLE 代码生成后端

- **纵向链路：** `src/flagmega/compiler/core/codegen/triton/` + 按算子就近放置的 `src/flagmega/compiler/ops/<domain>/codegen/triton/` → `abi.package/v1` → `src/flagmega/runtime/backends/triton/` + `DeviceHal`。
- **核心设计：** 基于便携模板与能力门控的平台特化模板产出独立 Python/Triton 程序源码，与 C++ 对等后端共享同一套执行包 ABI。
- **深入底座：** [目标、代码生成与微内核 —— 共享封装下的后端选择](../design/03-targets-and-codegen.md#backend-choice-through-a-shared-package)。

<a id="cpp-ftt-backend"></a>
## 2. C++ / FTT 预编译代码生成后端

- **纵向链路：** `src/flagmega/compiler/core/codegen/cpp/` + `ftt/include/ftt/`（`arch/<vendor>/`）+ `build.py`（`_TOOLCHAINS`）→ 统一 ABI v3 入口 `flagmega_launch(args, dims, dim_count, ctx)` → `src/flagmega/runtime/backends/cpp/`。
- **核心设计：** 基于 FlagTree 模板库（`FTT`）将降级后的 TIR 预编译为原生共享库（`.so`）或嵌入式可执行文件，在 GPU 目标上共享 `CallGraphCapture`，在端侧目标上彻底脱离 Python/Triton 运行时。
- **深入底座：** [目标、代码生成与微内核 —— FTT](../design/03-targets-and-codegen.md#ftt)。

<a id="embedded-packaging"></a>
## 3. 嵌入式 / 裸机可执行打包

### 背景与动机
边缘 RISC-V SoC 与无 MMU 微控制器无法运行 Python/PyTorch/Triton 运行时。FlagMega 的 C++ 后端将降级后的缓冲区计划与运行时绑定直接投影为契合目标板卡操作系统与加载器 ABI 的独立原生二进制与共享库。

### 实现架构
- **进迭时空 K3（`compiler/core/codegen/cpp/platforms/spacemit/k3/`）：**
  - `package.py`（`flagmega.spacemit-k3-runner/v2`）强制要求串行单主控调用图（`grid == (1, 1, 1)`、无 `cooperative_grid`、无分区 `programs`、每内存池单一本地分配），支持 `native_runtime_dimensions`，并将量化/BF16 面板（`q4_panel_v2`、`q8_panel_v2`、`bf16_ime2` 等）映射至 `ftt::kernels::strided`。
  - `build.py` 在本地 `riscv64` 主机或经 SSH（`FLAGMEGA_K3_BUILD_HOST`）编译 `libflagmega_generated.so`（`-DFTT_ARCH_SPACEMIT_K3 -DFTT_SPACEMIT_IME2 -DFTT_SPACEMIT_SPERT -lspert -ldl`，`-march=rv64gcv_...`）与独立运行器（`runner.c`，`-l:libjson-c.so.5`），并通过 `is_riscv_elf` 校验 RISC-V ELF64 文件头。
- **乐鑫 ESP32-P4（`compiler/core/codegen/cpp/platforms/espressif/esp32p4/`）：**
  - `package.py`（`artifact_runner.bflt`）要求扁平单 Hart 调用图（`grid == (1, 1, 1)`、无 `distributed_entry` 与 `device_functions`）、独立的固定 FP32 外部张量绑定，以及 `rdata`/`workspace` 单块连续内存池。
  - `build.py` 使用 `riscv32-esp-elf-g++`（`ESP32P4_CXX`，`ESP32P4_ISA` 可选 `rv32imac_zicsr_zifencei`、`rv32imafc_zicsr_zifencei` 或 `+_xesppie`）交叉编译 C++20 核函数，并通过 `riscv32-buildroot-linux-uclibc-gcc`（`ESP32P4_CC`）以 `-Wl,-elf2flt=-r -Wl,-elf2flt=-s65536` 链接 `runner.c`，校验 `bFLT` 魔数头与 SHA-256 `rdata` 完整性。

### 泛化性与局限
- **泛化性：** 评为 **低 · 强绑定硬件/格式**——各嵌入式平台强耦合于专属加载器 ABI、链接参数与 C 运行器。
- **局限：** 统一纯 C/C++ Native Runtime（基于 `abi.package/v1` + `flagmega_launch`）尚处于规划 TODO；ESP32-P4 仅支持固定静态 FP32 外部形状；在非 `riscv64` 宿主机编译 K3 二进制需配置可达的 SSH 编译机（`FLAGMEGA_K3_BUILD_HOST`）。

<a id="topology-probing"></a>
## 4. 设备拓扑自动探测与预设（`--topology`）

- **纵向链路：** `src/flagmega/compiler/targets/<vendor>/`（`DeviceTopologyProfile`、`with_topology`）→ `CompileSession` → 目标代价模型与发射几何准入。
- **核心设计：** 允许单一架构 target 在不复制插件的前提下，针对具体型号 SKU（如 `h20`、`h800`、`rtx5060ti`、`910b-24aic` 或 `auto`）特化 SM/AICore 数量、显存带宽与片上缓存预算。
- **深入底座：** [硬件后端接入指南 —— 设备拓扑](../vendors/index.md#device-topology)。

<a id="mesh-placement"></a>
## 5. 显式网格放置覆写（`--placement`）

- **纵向链路：** CLI `--placement` → 目标 `with_placement` → `propose-distribution` 候选身份 → 多芯片 `rdata` v4 索引与产物元数据。
- **核心设计：** 将网格放置视为编译期一等物理契约而非运行时启动器提示，未实现 `with_placement` 的目标直接显式报错拒绝。
- **深入底座：** [多芯片分布式执行](distributed.md)与[多卡分布式工作流指南](../guides/distributed.md#explicit-placement)。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/backends/ -q
flagmega query target nvidia-sm120 --json
```

- [系统底座：目标与代码生成](../design/03-targets-and-codegen.md) · [硬件后端接入指南](../vendors/index.md) · [实时目标矩阵](../vendors/matrix.md)
- [代码图谱：Targets](../atlas/subsystems/targets.md) · [Shared Codegen](../atlas/subsystems/codegen.md) · [Triton](../atlas/subsystems/codegen-triton.md) · [C++](../atlas/subsystems/codegen-cpp.md)
