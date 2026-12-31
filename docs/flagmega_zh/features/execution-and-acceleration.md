# 执行模型与硬件加速

**阅读目标与耗时。** 在 15 分钟内评审 FlagMega 如何在 GPU、NPU、GCU、DSP、CPU 与裸机 RISC-V MCU 上完成产物降级、驻留准入、核函数发射、设备图捕获、硬件加速与设备侧性能剖析。

**前置条件。** 请结合阅读[目标与代码生成](../design/03-targets-and-codegen.md)以及[ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)。嵌入式 `bFLT`/SPERT ELF64 打包见[代码生成后端与产物打包](backends-and-packaging.md#embedded-packaging)。

```{mermaid}
flowchart LR
  IR["L3/L4 · 降级后 TIR 与程序计划"] --> OPT["编译期契约\ncooperative_grid · PDL · TMA · 预取 · 剖析"]
  OPT --> ABI["L2/L4 · 类型化包 ABI 与产物\nTriton/TLE · C++/FTT"]
  ABI --> HAL["L5 · DeviceHal 准入\n驻留校验 · ProgramDAG · 共享内存配比 · Tensor Map"]
  HAL --> EXEC["L5 · 设备执行与捕获\n协作/DAG 发射 · 图回放 · 追踪数据"]
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**持久化 Megakernel 与协作网格发射**](#cooperative-grid)（`cooperative_grid`、`grid_sync`、软件全网格屏障） | **较高 · 仅少量参数/声明**（声明 `cooperative_grid`/`grid_sync` + HAL 驻留准入） | 依赖 `cooperative_grid` + `grid_sync` 能力及 HAL 驻留准入校验 | 总 CTA 数必须严格满足设备并发驻留上限（SM/WGP/SIP 占用率），超限在加载/准备期直接报错，不会在运行时自动退化为非协作多 kernel 发射；Iluvatar COREX 因缺少 cooperative launch API 被限制在 `<= multiProcessorCount`（1 CTA/SM）。 | `tests/features/execution/test_cooperative_grid.py` | ✓（CUDA cooperative launch） | ✓（HIP cooperative + RDNA 驻留发射准入） | ✗（`ascend-910` 无 `cooperative_grid`/`grid_sync`，改用多程序分段发射） | ✓（软件全网格屏障，按 1 CTA/SM 约束；COREX 无 cooperative launch API） | ✓（GCU 协作 CTA 准入，上限为 SIP 数量） | ✓（逻辑单参与者 DSP + HVX 线程池同步） | ✓（宿主机多线程屏障模拟） | ✗（K3 顺序算子发射） | ✗（单核顺序执行） |
| [**多程序 DAG 与并发 Kernel 分区**](#program-dag)（`program_dag`、联合驻留） | **较高 · 仅少量参数/声明**（顺序 DAG 零适配；并发 DAG 需实现 HAL `verify_joint_dag_device`） | IR/ABI DAG 硬件无关；并发联合驻留依赖 `HAL.verify_joint_dag_device` | 并发联合驻留要求 NVIDIA 4-warp-group 粒度（或 Enflame SIP 准入）且分区在编译期静态确定；未放行后端仅顺序执行或校验拒绝。 | `tests/features/execution/test_program_dag.py` | ✓（完整并发联合 DAG + shared carveout） | ✗（`BaseDeviceHal.verify_joint_dag_device` 拒绝非 NVIDIA/Enflame 目标） | ✗（仅顺序多程序发射，无并发联合 DAG） | ✗（HAL 未实现并发联合 DAG 准入） | ✓（`EnflameDeviceHal.verify_joint_dag_device`） | ✓（Hexagon 多段流水线分派） | ✗（单调用图顺序执行） | ✗（顺序算子分派） | ✗（单执行体顺序执行） |
| [**PDL（Programmatic Dependent Launch）**](#pdl)（`launch_pdl`） | **低 · 强绑定硬件/格式**（NVIDIA Hopper/Blackwell 专有发射机制） | 依赖 `pdl` 能力（`sm90`/`sm120`）与 FlagTree CUDA `launch_pdl` 选项；与全网格同步互斥 | 与全网格屏障（`requires_grid_wide_sync`）严格互斥；`pipeline_schedule`、`native_phase`、`cold_stage_phase` 程序自动跳过 PDL；若当前 FlagTree `CUDAOptions` 不含 `launch_pdl` 字段则静默关闭。 | `tests/features/execution/test_pdl.py` | ✓（`sm90` / `sm120` Triton；`sm89` ✗——硬件不支持 Hopper+ PDL） | ✗（硬件无 CUDA PDL 指令） | ✗（硬件无 PDL） | ✗（硬件无 PDL） | ✗（硬件无 PDL） | ✗（硬件无 PDL） | ✗（硬件无 PDL） | ✗（硬件无 PDL） | ✗（硬件无 PDL） |
| [**设备图捕获与重放**](#device-graph-capture)（CUDA Graph / HIP Graph / NPU Graph / GCU Graph） | **较高 · 仅少量参数/声明**（`CallGraphCapture` 已统一走 `DeviceHal` 图原语，真机验证后打开 `supports_device_graph` 即可） | 捕获引擎已统一委托 `DeviceHal`（`graph_cls`/`graph_ctx`/`is_capturing`/`supports_device_graph`），Triton 与 C++/FTT 共用同一路径；各厂商 HAL 声明 `graph_class_name`（`CUDAGraph`/`NPUGraph`/`GCUGraph`） | 要求重放期间输入输出设备地址稳定（地址变化触发重捕获，缓存容量上限 `max(8, 2 * dim_span)`）；C++ 已共用托管图捕获（支持单 kernel、常规 `cpp_programs` 与固定流动态维度，仅在 `operator_profile`/`counter_epoch_plan`/非 GPU launcher 下禁用）；当前仅 `NvidiaDeviceHal` 开启 `supports_device_graph`，其他加速卡待真机验证放行。 | `tests/features/execution/test_device_graph_capture.py` | ✓（Triton 与 C++ 统一托管步进图 + `cpp_programs` + 专家库捕获图） | ✗（`AmdDeviceHal` 继承 `supports_device_graph=False`，待真机验证放行） | ✗（`AscendDeviceHal` 已声明 `NPUGraph`，`supports_device_graph=False` 待真机验证放行） | ✗（`IluvatarDeviceHal` 继承 `supports_device_graph=False`） | ✗（`EnflameDeviceHal` 已声明 `GCUGraph`，`supports_device_graph=False` 待真机验证放行） | ✗（同步 DSP FastRPC，无流与图 API） | ✗（同步 CPU 调用，无设备图） | ✗（`SpacemitDeviceHal.supports_device_graph=False`） | ✗（裸机 MCU） |
| [**硬件张量描述符 / TMA 异步拷贝**](#tma-tensor-map)（`tma`、`encode_tma_descriptor`） | **低 · 强绑定硬件/格式**（Hopper/Blackwell TMA 引擎与 CUDA 驱动编码器） | 依赖 `tma` 能力与 CUDA 驱动 `cuTensorMapEncodeTiled`（`runtime/hal/nvidia/tensor_map.py`） | 依赖 128 字节对齐描述符表与 CUDA 驱动 `cuTensorMapEncodeTiled`；tile 尺寸与步长须满足硬件 TMA 对齐约束；Iluvatar/CPU 基类虽声明 `tma` 标志但无对应驱动编码器。 | `tests/features/execution/test_tma_tensor_map.py` | ✓（`sm90` / `sm120`；`sm89` ✗——无硬件 TMA） | ✗（RDNA 无 TMA 硬件） | ✗（无 TMA 硬件） | ✗（target 声明了 `tma` 标志，但 `IluvatarDeviceHal` 无驱动张量描述符编码器） | ✗（无 TMA 硬件） | ✗（无 TMA 硬件） | ✗（基类能力含 `tma` 标志，CPU 实际不使用） | ✗（无 TMA 硬件） | ✗（无 TMA 硬件） |
| [**Warp 特化与硬件矩阵指令**](#matrix-engines)（`warp_specialize`、`wmma`、`mma_v3`、`gcu_gemm`、`hmx`、`ime2`） | **中 · 需微内核或 HAL 适配**（声明矩阵能力并提供平台微内核） | 依赖对应矩阵 ISA 能力与平台微内核 | 微内核 tile 尺寸与 K/N 整除约束因平台而异；遇到非对齐/未覆盖奇异 shape 时可能退化到低吞吐便携 kernel。 | `tests/features/execution/test_matrix_engines.py` | ✓（`sm89`/`sm90`/`sm120` 支持 `wmma`；`sm90` 支持 `mma_v3`） | ✓（`gfx1100`/`gfx1151`/`gfx1201` 支持 `wmma`；`gfx1201` 支持 `fp8_mma`） | ✓（Ascend C220 Cube/Vector，通过 Triton） | ✓（`warp_specialize` + BI-V150 SME GEMV） | ✓（`gcu_gemm` + `warp_specialize`） | ✓（`hvx` + `hmx_fp16` + `hmx_u8i8`） | ✓（NEON / SVE 点积微内核） | ✓（`rvv` + `ime2` 矩阵引擎） | ✗（仅标量 C++，无矩阵 ISA） |
| [**L2 权重预取**](#l2-prefetch)（`prefetch_weights`、`s_prefetch_data`） | **中 · 需微内核或 HAL 适配**（仅需提供一个小型平台预取模板） | 依赖平台预取指令模板（`platforms/<vendor>/`） | 预取距离与 slab 字节数均在编译期静态规划（主要针对 QKV/split-K 权重块）；不支持按运行时缓存未命中动态调整。 | `tests/features/execution/test_l2_prefetch.py` | ✓（PTX `prefetch.global.L2` 辅助函数） | ✓（RDNA `s_prefetch_data` 标量预取） | ✗（尚无 Ascend 预取模板） | ✗（尚无 Iluvatar 预取模板） | ✗（尚无 Enflame 预取模板） | ✗（在 FTT 内部用 HVX/L2 预取，未接入通用 prefetch 事件） | ✗（依赖 CPU 硬件预取器） | ✗（未接入 prefetch 事件） | ✗（未接入 prefetch 事件） |
| [**设备侧算子 Profiling 与类型化图追踪**](#operator-profiling)（`operator_profile`、`triton_trace`） | **较高 · 仅少量参数/声明**（ABI 与 `ftt::arch::global_timer64()` 通用；需放开 `backend_options.py` 校验） | ABI schema 通用；`backend_options.py` 仅放行已验证目标 | `backend_options.py` 硬性限制仅支持 `nvidia-sm90` Triton（`triton_trace`）和 `nvidia-sm120` C++（`cpp_operator_profile`）；开启 profiling 会禁用 C++ 图捕获并引入设备计时插桩开销。 | `tests/features/execution/test_operator_profiling.py` | ✓（`sm90` Triton 支持 `triton_trace`；`sm120` C++ 支持 `cpp_operator_profile`；`sm89`/`sm90`/`sm120` 支持 `cpp_max_registers`） | ✗（`backend_options.py` 校验拒绝） | ✗（`backend_options.py` 校验拒绝） | ✗（`backend_options.py` 校验拒绝） | ✗（`backend_options.py` 校验拒绝） | ✓（Hexagon 支持 `FLAGMEGA_HEXAGON_KERNEL_PROFILE=1`；通用 `cpp_operator_profile` ✗） | ✗（`backend_options.py` 校验拒绝） | ✗（`backend_options.py` 校验拒绝） | ✗（`backend_options.py` 校验拒绝） |

---

<a id="cooperative-grid"></a>
## 1. 持久化 Megakernel 与协作网格发射

### 背景与动机
自回归 Decode 阶段受限于延迟，频繁的核函数发射开销与层间片外激活搬运会显著拖慢单步时延。将整个 Transformer 层乃至完整模型融合为持久化 Megakernel，可消除算子间发射开销并将热激活留在片上；前提是网格内所有 CTA 必须同时驻留，避免全网格屏障死锁。

### 实现架构
- **编译期契约。** 当存在分布式网格或任意依赖 `cooperative_grid` / `grid_sync` 的核函数时，`compiler/core/codegen/triton/lowering.py` 会置位 `cooperative_grid`，并由 `abi/package/package_descriptor.py` 以严格布尔值写入 `PackageDescriptor`。`compiler/core/codegen/triton/program_emitter.py` 会为 `persistent_megakernel` 校验 `hardware.supports("cooperative_grid")` 并生成 `launch_cooperative_grid=True`；`compiler/core/codegen/cpp/programs.py` 则依据 `internal_grid_barriers` 与 `grid_sync` 要求协作准入或 `grid-barrier-counters/v1` 临时区。
- **运行时准入与发射。** `runtime/backends/triton/prepared_resources.py` 与 `runtime/backends/triton/prepared.py` 在执行前完成占用率准入校验，并将 `launch_cooperative_grid`（在 RDNA 上按 `not admission.ordinary_launch` 计算）传递给 `runtime/backends/triton/triton_submission.py` 与 `runtime/backends/cpp/runtime.py`（`cuda-occupancy-cooperative/v1`）。
- **各平台驻留机制：**
  - **NVIDIA：** 使用 CUDA 协作发射，在 `runtime/hal/nvidia/hal.py` 中附加 `--minnctapersm` 占用率约束，并在 C++ 产物准备与发射前进行资源校验。
  - **AMD RDNA3/RDNA4（`gfx11`/`gfx12`）：** `runtime/hal/amd/hal.py`（`rdna_resident_launch`）在满足 `blocks <= hip_blocks * wgps` 时优先沿用 HIP 协作发射。由于 HIP 按 WGP 计数却仅按每"多处理器" 64 KiB 估算 LDS（物理 WGP 实际拥有 `RDNA_LDS_BYTES_PER_WGP` = 128 KiB），设置 `FLAGMEGA_RDNA_RESIDENT_LAUNCH=1` 声明设备独占后，运行时通过 `min(register_blocks, 128 KiB // shared)` 证明每 WGP 共驻留，并以预清零屏障临时区走普通驻留发射。
  - **天数智芯 COREX（`bi-v150`/`mr100`）：** `runtime/hal/iluvatar/hal.py` 置 `cooperative_launch_admission=False`，默认设置 `CUDA_MODULE_LOADING=0` 避免延迟加载触发屏障故障，并借助软件网格屏障将网格规模限制在 `available_sm_count`（每 SM 1 CTA）。
  - **燧原 GCU400：** `runtime/hal/enflame/hal.py` 通过 `_enflame_sip_count` 查询可用 SIP 数（完整卡 24 / 裁剪卡 12），拒绝 CTA 总数超出可用 SIP 数的协作网格。
  - **Hexagon / CPU：** 分别以逻辑单参与者 DSP + HVX 工作线程池同步及宿主机工作线程屏障模拟。

### 泛化性与局限
- **泛化性：** 评为 **较高 · 仅少量参数/声明**——任意后端声明 `cooperative_grid`/`grid_sync` 并补齐 HAL 驻留准入即可复用现有 IR 与 ABI。
- **局限：** 网格超出并发 SM/WGP/SIP 驻留上限会在准备期直接报错，无自动拆分回退；`ascend-910`、`spacemit-k3` 与 `espressif-esp32p4` 不支持协作网格。

---

<a id="program-dag"></a>
## 2. 多程序 DAG 与并发核函数分区

### 背景与动机
并非所有负载都适合塞进单一均质 Megakernel。多程序分区可将单步计算拆分为带显式依赖关系的特化程序 DAG，为不同子图赋予独立的寄存器上限与共享内存预算，或在无数据依赖分支上实现多流并发执行，同时保持确定性顺序。

### 实现架构
- **编译期 DAG 与 C++ 清单。** `ir/schemas/program_order.py`（`program_ancestors`）描述显式程序依赖与 `stream_index` 通道。C++ 后端由 `compiler/core/codegen/cpp/programs.py`（`describe_cpp_programs`）在 `cuda-program-resources/v3` 下生成 `cpp_programs` 清单，包含各程序独立临时区与计数器纪元计划，并由 `runtime/backends/cpp/cpp_programs.py` 校验。
- **运行时准入与调度。** `runtime/backends/triton/triton_preparation.py` 构造 `ProgramDAG`（`runtime/programs/program_dag.py`），依次调用 `active_hal.verify_joint_dag_device(device, target)` 与 `verify_joint_resources(...)`。后者借助 `maximum_antichain_weight`（`runtime/programs/program_resources.py`）计算所有依赖/流反链上的寄存器、共享内存（按 256 B 对齐并加 1 KiB CTA 开销）、线程与块峰值；发射时通过 `_verify_external_aliases` 拦截未声明的可写外部张量区间重叠，再在调用流串行或多流轻量事件同步间分派。
- **共享内存配比与平台特化：**
  - **NVIDIA：** `NvidiaDeviceHal.configure_joint_shared_carveout`（`runtime/hal/nvidia/function_config.py`）按并发前沿所需物理共享内存占比向上取整，通过 `cuFuncSetAttribute` 为 DAG 内全部核函数统一配置 `_PREFERRED_SHARED_MEMORY_CARVEOUT`，避免缓存偏好混用引入隐式设备同步。
  - **燧原：** `EnflameDeviceHal.verify_joint_dag_device` 以 `max_threads_per_sm=8`、`max_blocks_per_sm=2`、`joint_warpgroup_warps=1` 准入 GCU400 并发 DAG。
  - **Hexagon：** 通过 `HexagonPart`（`runtime/pipelines/hexagon/part.py`）与 `sessions.py` 跨 FastRPC 缓冲区分段调度 DSP 流水线分区。

### 泛化性与局限
- **泛化性：** 串行多程序 DAG 具备跨平台可移植性；并发联合驻留评为 **较高 · 仅少量参数/声明**，需在 `DeviceHal` 实现 `verify_joint_dag_device` 及可选的共享内存配比钩子。
- **局限：** `BaseDeviceHal.verify_joint_dag_device` 目前对 AMD、Ascend 与 Iluvatar 拒绝并发联合 DAG；NVIDIA 含全网格同步的联合驻留要求 4-warp 组粒度；分区在编译期静态确定，且 `ProgramDAG` 实例绑定到首次调用流。

---

<a id="pdl"></a>
## 3. PDL —— 程序化依赖发射

### 背景与动机
当同一流上连续运行多个核函数时，若消费者必须等待生产者完全退出才启动，生产者尾波退出期间会有大量 SM 空转。NVIDIA Hopper 与 Blackwell 提供程序化依赖发射（PDL），允许驱动提前拉起下游 CTA，再由核函数内 `griddepcontrol.wait` 与 `griddepcontrol.launch_dependents` 精确控制内存可见边界。

### 实现架构
- **编译期 Pass。** 在完成流路由与程序重写后，`compiler/core/codegen/triton/programs/structured/pdl.py` 中的 `enable_bounded_pdl` 通过 `pdl_ordered_entries`（`abi/programs/contracts.py`）筛出符合条件的顺序入口，自动跳过带 `pipeline_schedule`、`native_phase` 或 `cold_stage_phase` 的程序，为候选程序与发射项写入 `launch_pdl=True`，并对包含显式 PTX 等待/释放指令（`compiler/core/codegen/triton/entrypoints/platforms/nvidia/launch_helpers.py.jinja`）的单调用程序（涵盖特定验证、紧凑投影、路由 Logit 与 `stream_index == 2` 共享流入口）标注 `handles_pdl=True`。
- **ABI 与运行时校验。** `abi/programs/launch.py`、`abi/programs/validation.py` 及 `NvidiaDeviceHal.compilation_options`（`runtime/hal/nvidia/hal.py`）强制要求 `launch_pdl` 为严格 `bool`、目标具备 `supports_pdl`，且与 `requires_grid_wide_sync` 严格互斥。`compiler/core/codegen/triton/program_emitter.py` 与 `runtime/hal/nvidia/direct_cubin.py` 将该开关透传至 FlagTree 编译与直接 cubin 发射属性。

### 泛化性与局限
- **泛化性：** 评为 **低 · 强绑定硬件/格式**，仅限 NVIDIA `sm90` 与 `sm120` Triton 产物。
- **局限：** 不可与全网格同步混用；`nvidia-sm89` 及所有非 NVIDIA 后端缺乏硬件支持；若已安装的 FlagTree `CUDAOptions` 不含 `launch_pdl` 字段则静默关闭。

---

<a id="device-graph-capture"></a>
## 4. 设备图捕获与回放

### 背景与动机
即便采用融合核函数或多程序 DAG，Python 宿主机分发、动态描述符打包与逐次发射调用仍会在每个 Decode Token 上引入数十微秒开销。将已准备好的单步执行捕获为设备图，可将整步提交压缩为一次低开销回放。

### 实现架构
- **捕获引擎与缓存。** `CallGraphCapture`（`runtime/programs/execution/call_graph_capture_impl.py`）管理图键（`_bank_graph_key` 组合流、张量指针与活动 `_runtime_dim_names`）、先预热再捕获生命周期与 LRU 淘汰（容量 `max(8, 2 * (hi - lo + 1))`）。首次命中某键时即时执行并登记；第二次命中时经由 `DeviceHal`（`runtime/hal/`）统一图原语执行图捕获（专家库步骤可经 `_bank_graph_split_plan` 拆分为 `pre_graph`/`post_graph`），后续直接回放。可通过 `FLAGMEGA_DISABLE_DEVICE_GRAPH=1`（或兼容变量 `FLAGMEGA_DISABLE_CUDA_GRAPH=1`）全局关闭。面向事务式推测验证的单图捕获启用 `keep_graph=True`，并通过 `_prebound_native_verify_graph` 借用实例化原生图执行体。
- **后端与 HAL 统一抽象。** `DeviceHal`（`runtime/hal/base.py` 与 `runtime/hal/__init__.py`）作为设备扩展初始化、流/事件/同步与图捕获原语的唯一真相源，声明 `device_type`、`stream_attr` 与 `graph_class_name`（`AscendDeviceHal -> NPUGraph`、`EnflameDeviceHal -> GCUGraph`、CUDA/HIP/COREX 默认 `CUDAGraph`）并提供 `graph_cls`、`graph_ctx`、`is_capturing` 与 `supports_device_graph(device)`（当前仅 `NvidiaDeviceHal` 返回 `True`），供 `CallGraphCapture`、`runtime/host_staged/staged_graphs.py`、`staged_launch.py` 与 `serving/backends/setup.py` 直接复用。
- **C++ 托管图捕获。** `CppCallGraphRuntime._can_capture_backend`（`runtime/backends/cpp/runtime.py`）在单 kernel、常规 `cpp_programs` 与固定流动态维度下均复用 `CallGraphCapture`（仅在 `operator_profile`、`counter_epoch_plan` 或非 GPU launcher 下关闭）；多程序 C++ 计数器纪元计划则使用显式 `capture_cpp_programs`（`runtime/backends/cpp/cpp_counter_epoch.py`）。

### 泛化性与局限
- **泛化性：** 评为 **较高 · 仅少量参数/声明**——`CallGraphCapture` 已完全迁移至 `DeviceHal` 通用图抽象（支持 `CUDAGraph`/`NPUGraph`/`GCUGraph`），新增或放行后端只需实测兼容后开启其 HAL 的 `supports_device_graph` 开关。
- **局限：** 回放要求张量地址稳定（指针变化会触发重捕获）；同步 CPU/Hexagon/MCU 无设备图接口；非 NVIDIA HAL 默认保持 `supports_device_graph=False` 待真机验证放行。

---

<a id="tma-tensor-map"></a>
## 5. 硬件 Tensor Map / TMA 异步拷贝

### 背景与动机
Hopper 与 Blackwell 的张量内存加速器（TMA）可在硬件侧完成多维权重分块的异步全局到共享内存搬运、越界裁剪、Swizzle 与 L2 提升，将 Warp 线程从繁琐的地址计算与标量加载中解放出来。

### 实现架构
- **编译期布局与核函数生成。** `compiler/core/codegen/triton/layout/tensor_map.py`（`packed_distributed_tensor_map_table_request`、`packed_affine_tensor_map_table_request`、`packed_owner_prefix_tensor_map_table_request`）与 `compiler/ops/matmul/codegen/triton/bindings/dense_descriptors.py` 生成类型化的 Tensor Map 表请求；核函数模板发出 `tle.gpu.tensor_map_fenceproxy_acquire` 与 `tle.gpu.reinterpret_tensor_map` 消费驻留设备的描述符表。
- **运行时 128 字节描述符编码。** `runtime/core/tensor_descriptor.py` 强制 128 字节表项尺寸与 128 字节设备缓冲区对齐（`tensor_map_alignment_bytes = 128`），并经由 `DeviceHal.encode_tensor_map_descriptor` 委托编码（`NvidiaDeviceHal` → `runtime/hal/nvidia/tensor_map.py`）。`encode_tma_descriptor_for_driver` 优先调用 FlagTree 返回字节串的 `encode_tma_descriptor`，否则回退至 `encode_tma_descriptor` 经 `ctypes` 直接调用 `libcuda.so.1` 的 `cuTensorMapEncodeTiled`：校验 1D–5D 维度，将 Python 最慢到最快维序反转为 CUDA 最快到最慢维序，推导字节步长并配置 `_L2_PROMOTION_128B` 与 `_INTERLEAVE_NONE`，输出对齐的 128 字节载荷。

### 泛化性与局限
- **泛化性：** 评为 **低 · 强绑定硬件/格式**，仅 NVIDIA `sm90` 与 `sm120` 具备硬件 TMA 编码与执行路径。
- **局限：** 分块尺寸、基址与步长必须满足硬件 TMA 对齐约束；`sm89` 与非 NVIDIA 目标无 TMA 硬件（Iluvatar 与 CPU 基础能力模型虽含 `tma` 标记，但无对应驱动编码器）。

---

<a id="matrix-engines"></a>
## 6. Warp 特化与硬件 MMA / 矩阵引擎

### 背景与动机
要逼近各架构的 GEMM/GEMV 与注意力吞吐上限，必须针对具体硬件的矩阵计算单元与 Warp/Wave 调度范式定制微内核，而非依赖通用标量或向量 FMA 循环。

### 实现架构
- **基于能力声明的目录选择。** 各目标插件在 `src/flagmega/compiler/targets/<vendor>/` 中声明矩阵硬件能力，L3/L4 实现选择据此匹配平台目录并拦截不兼容配方（例如 `compiler/core/codegen/triton/families/selection/loader.py` 中的 `without_untemplated_fp8_mma` 用于约束 `fp8_mma` 微内核）：
  - **NVIDIA：** `wmma`（`sm89`/`sm90`/`sm120`）、Hopper `mma_v3`（`sm90`）、`fp8_mma`（`sm89`/`sm90`/`sm120`）、`fp4_mma`（`sm120`）以及 `warp_specialize`。
  - **AMD RDNA：** `wmma`（`gfx1100`/`gfx1151`/`gfx1201`）、`fp8_mma`（`gfx1201`）以及基于软件 Wave ID 的 `warp_specialize`。
  - **昇腾 / 天数 / 燧原：** 昇腾 C220 经 Triton 调度 Cube/Vector 单元；天数支持 `warp_specialize` 与 BI-V150 SME GEMV；燧原声明 `gcu_gemm` 与 `warp_specialize`（与 NVIDIA `mma_v3`/WGMMA 明确隔离）。
  - **Hexagon / CPU / 进迭时空：** Hexagon 具备 `hvx`、`hmx_fp16` 与 `hmx_u8i8`；AArch64 CPU 提供 `neon`/`dotprod` 与 SVE 点积核函数；进迭时空 K3 启用 `rvv` + `ime2`（`compiler/core/codegen/cpp/platforms/spacemit/k3/package.py` 中的 `bf16_ime2` 面板）。

### 泛化性与局限
- **泛化性：** 评为 **中 · 需微内核或 HAL 适配**——接入新矩阵引擎需声明能力位并补充对应平台的微内核与目录项。
- **局限：** 分块尺寸及 K/N 整除约束与架构强相关，非对齐形状会回退至低吞吐可移植核函数；`espressif-esp32p4` 仅执行标量 C++（或可选 `xesppie`），无矩阵指令集。

---

<a id="l2-prefetch"></a>
## 7. L2 权重预取

### 背景与动机
Decode 阶段 GEMV 高度受限于显存带宽，而紧随其后的归一化、集合通信或激活等延迟敏感尾段常令显存通道闲置。插入非阻塞软件预取可在不改变数值语义的前提下，将下一批权重块的访存与计算或空闲 HBM 窗口重叠。

### 实现架构
- **NVIDIA PTX 预取。** `compiler/core/codegen/triton/entrypoints/platforms/nvidia/launch_helpers.py.jinja`（`prefetch_helpers`）为携带 `prefetch_weights` 的调用生成 `<symbol>__prefetch` 辅助函数，按 128 字节缓存行步进发射带谓词的 `prefetch.global.L2` PTX 指令。
- **AMD RDNA4（`gfx1201`）标量预取。** `compiler/core/codegen/triton/layout/platforms/amd/prefetch.py`（`add_next_invocation_qkv_prefetch`）覆盖两类场景：（1）在复用 Decode 层函数的最后一次 GEMV 之后，通过 `OFFSET_TABLE` 读取下一次调用的 `CALL_RECORD` 偏移，预取下一层 QKV 权重块（上限 `MAX_PREFETCH_BYTES = 128 KiB`）；（2）面向 Split-K GEMV 分块的前瞻预取（最大超前 `MAX_TILE_PREFETCH_DISTANCE = 4`）。`compiler/core/codegen/triton/entrypoints/platforms/amd/scalar_parameters.py.jinja` 将每个 4 KiB 块（`PREFETCH_CHUNK_BYTES = 4096`）降级为 `s_prefetch_data $1, 0x0, null, 31`（32 × 128 B）。AMD C++ 打包路径亦在 `compiler/core/codegen/cpp/platforms/amd/package.py` 中调用 `_prefetch_weights`。

### 泛化性与局限
- **泛化性：** 评为 **中 · 需微内核或 HAL 适配**——扩展到新厂商只需在 `platforms/<vendor>/` 补充少量指令模板与调度钩子。
- **局限：** 预取距离与字节预算完全在编译期静态规划（聚焦 QKV 与 Split-K 权重块），缺乏运行时缓存未命中反馈；Ascend、Iluvatar、Enflame、SpacemiT 与 Espressif 尚未接入通用预取事件。

---

<a id="operator-profiling"></a>
## 8. 设备侧算子性能剖析与类型化图追踪

### 背景与动机
性能优化闭环需要可靠的算子级设备耗时与单步时间线，即便在 CUPTI 不可用或受限（如 `CUPTI_ERROR_INVALID_DEVICE`）的宿主机环境中也是如此。FlagMega 同时提供编译期设备计时器插桩与免特权事件级图追踪。

### 实现架构
- **后端选项门控。** `compiler/core/codegen/backend_options.py` 在代码生成前执行严格的白名单校验：`validate_triton_trace_option` 仅允许可执行 `nvidia-sm90` Triton 产物开启 `triton_trace`；`validate_cpp_operator_profile_option` 仅允许可执行 `nvidia-sm120` C++ 产物开启 `cpp_operator_profile`；`validate_cpp_max_registers` 适用于可执行 NVIDIA C++ 目标（`sm89`/`sm90`/`sm120`）。
- **C++ 算子剖析与 Triton 追踪。** `compiler/core/codegen/cpp/operator_profile.py` 与 `runtime/profiling/operator_profile.py`（`ProfileSession`、`loaded_identity`）强制执行 `flagmega.cpp-operator-profile/v2`（`flagmega_launch_profile/v1`）契约，分配 `[events, ctas, 4]` 的 `uint64` 设备追踪缓冲并校验产物 SHA-256 身份。`compiler/core/codegen/triton/backend.py` 与 `runtime/profiling/diagnostic_resources.py` 按 `abi/diagnostics/trace_schema.py` 校验 `triton_trace` 配置，通过 `DeviceHal.diagnostic_resource_target_spec` 查询目标诊断资源规格，并通过 `DeviceHal.minimum_workspace_bytes` 预留私有追踪工作区。
- **类型化图追踪。** `runtime/profiling/graph_trace.py`（`GraphTrace`、`GRAPH_TRACE_SCHEMA = "flagmega.graph-trace/v1"`、`graph-trace.json`）在单次采样步内临时包裹 `PreparedKernel.launch`、`CppProgramLibrary` 与 `_CppPackageLibrary`，利用注入的设备事件时钟（如 `TorchEventClock`，其事件时钟标签与分辨率探测委托给 `DeviceHal.event_clock_source` / `event_clock_resolution_ns`）记录每次发射起止，使 `runtime/profiling/` 保持设备无关，无需 CUPTI 即可在 CPU 宿主机进行单元测试。

### 泛化性与局限
- **泛化性：** 评为 **较高 · 仅少量参数/声明**——追踪 Schema 与 `GraphTrace` 记录器本身通用，目标开放范围由 `backend_options.py` 控制。
- **局限：** `triton_trace` 与 `cpp_operator_profile` 目前分别仅对 `nvidia-sm90` Triton 与 `nvidia-sm120` C++ 放行（Hexagon 另行提供 `FLAGMEGA_HEXAGON_KERNEL_PROFILE=1` 开关）；启用 `cpp_operator_profile` 会禁用 C++ 图捕获并引入设备计时器开销。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/execution/ -q
flagmega query deps runtime --json
```

- [系统底座：目标与代码生成](../design/03-targets-and-codegen.md) · [ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)
- [代码图谱：Targets](../atlas/subsystems/targets.md) · [Runtime](../atlas/subsystems/runtime.md)
