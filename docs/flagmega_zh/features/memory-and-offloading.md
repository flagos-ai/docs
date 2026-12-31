# 内存管理与权重卸载

**阅读目标与耗时。** 在 15 分钟内评审 FlagMega 如何管理超出设备显存的权重——涵盖正交的 `HostHal × DeviceHal` 抽象、只读 `rdata` `mmap` 驻留、MoE 冷专家异步预取、设备侧专家 LRU 缓存、宿主机托管查表、Hexagon 分块流式释放以及当前空白的直接 SSD/NVMe 卸载。

**前置条件。** 请结合阅读[ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)与[系统分层规范](../design/00-architecture.md)。采样与推测解码（原第 08 章第二部分）已独立成篇，见[推测解码与采样](speculative-and-sampling.md)。

```{mermaid}
flowchart LR
  subgraph Compiler["编译期卸载规划（L1–L3，模型无关）"]
    C0["导入期纯语义 IR\nnn.moe_route + nn.grouped_matmul"] --> C1["plan_offload Pass\n--offload / --weight-budget-mib"]
    C1 --> C2["TieredWeightBank +\nmem.bank_resolve / bank_stage_async / bank_wait"]
    C2 --> C3["保持不变的 nn.grouped_matmul\n（BankSliceView 间接寻址）"]
  end
  subgraph HAL["正交 HostHal x DeviceHal（L5）"]
    H1["HostHal（OS 侧）\nmmap / madvise / mlock / pread"]
    H2["DeviceHal（设备侧）\npin_host / stream / event / 异步 DMA / VMM"]
  end
  subgraph Mem["内存与权重流式切片（L5）"]
    M1["只读 rdata mmap 驻留"] --> M2["宿主机托管查表"]
    M1 --> M3["MoE 冷专家异步卸载与 LRU 缓存"]
    M1 --> M4["Hexagon 分块 rdata 与 FastRPC"]
    M5["直接 SSD/NVMe 异步卸载（未来层）"] -.-> M3
  end
  C3 --> M3
  H1 --> M1 & M2
  H2 --> M3
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**正交 `HostHal` × `DeviceHal` 内存与搬运抽象**](#hal-host-device-split)（`runtime/hal/host/`、`DeviceHal` 异步 DMA / 锁页 / 可选 VMM） | **高 · 零适配**（OS 侧 `HostHal`）；**较高 · 仅少量参数/声明**（新 `DeviceHal` 仅约 50 行 DMA + 锁页） | `HostHal` 封装 OS `mmap`/`madvise`/`mlock`/`pread`；`DeviceHal` 封装异步 DMA、IOMMU 锁页、`is_unified_memory` 及可选 VMM | `arch/no-direct-driver-in-memory` 禁止 `runtime/memory/**` 直接调用 `libcuda`/`libc`；Windows/macOS `HostHal` 与 Ascend/Iluvatar/Enflame 异步 DMA 钩子待按需接入。 | `tests/features/memory_offloading/test_hal_host_device_memory.py` | ✓（`LinuxHostHal` + `NvidiaDeviceHal` DMA/锁页/VMM） | ✓（`LinuxHostHal` + `AmdDeviceHal` HIP DMA/锁页） | ✓（`LinuxHostHal`；`AscendDeviceHal` DMA 钩子待接入） | ✓（`LinuxHostHal`；`IluvatarDeviceHal` DMA 钩子待接入） | ✓（`LinuxHostHal`；`EnflameDeviceHal` DMA 钩子待接入） | ✓（`LinuxHostHal` + FastRPC） | ✓（`LinuxHostHal` + `CpuDeviceHal` 统一内存零拷贝） | ✓（`LinuxHostHal` + `SpacemitDeviceHal` 统一内存零拷贝） | ✗（裸机 MCU） |
| [**只读 `rdata` 零拷贝 `mmap` 驻留**](#mmap-residency)（`readonly/residency.py`、`HostHal` `MADV_WILLNEED` / `MADV_HUGEPAGE`） | **高 · 零适配**（共享 `HostHal` `mmap` 路径） | 经 `HostHal` 调用 OS 能力（`mmap` / `madvise` / `mlock`）；硬件无关 | 映射镜像严格只读（不可原地重排）；冷盘缺页仍会在 OS 缺页中断路径同步阻塞，无显式异步 IO 预取队列。 | `tests/features/memory_offloading/test_mmap_residency.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（映射分块 `rdata` 镜像） | ✓ | ✓ | ✗（连续静态镜像直接载入 MCU） |
| [**MoE 冷专家宿主机卸载与 Pinned Bank 异步预取**](#moe-cold-expert-offload)（`plan_offload` Pass、`mem.bank_*` IR 原语、`TieredWeightBank`、`ColdExpertPrefillStager`） | **较高 · 仅少量参数/声明**（IR/规划/运行时基于 `DeviceHal`）；**中 · 需微内核或 HAL 适配**（峰值间接槽位 `grouped_matmul` 微内核） | 编译选项驱动（`--offload` / `--weight-budget-mib`）；`mem.bank_resolve`/`bank_stage_async`/`bank_wait` IR 原语 + `TieredWeightBank` + `DeviceHal.supports_async_offload` | 暂存槽位固定上限（`STAGE_SLOTS=8`、`MAX_STAGE_SLOTS=32`），prefill 稀疏准入受限于 `PREFILL_ADMIT_MAX_TOKENS=512` / `MAX_SPARSE_ADMIT_PER_LAYER=24`、lookahead 阈值 8192 token；未命中受 PCIe H2D 带宽与锁页主存制约；C++ 后端暂未接入专家库。 | `tests/features/memory_offloading/test_moe_cold_expert_offload.py` | ✓（`sm120` Triton NVFP4 + 通用 `mem.bank_*`/`DeviceHal` 路径；C++ 后端 ✗） | ✓（IR/规划与 `AmdDeviceHal` 异步 DMA 就绪；间接槽位微内核待补） | ✗（`AscendDeviceHal` 异步 DMA 钩子待接入） | ✗（`IluvatarDeviceHal` 异步 DMA 钩子待接入） | ✗（`EnflameDeviceHal` 异步 DMA 钩子待接入） | ✗（DSP 使用分块 `rdata`，无 GPU 专家库） | ✗（权重已在主存；`is_unified_memory=True`） | ✗（权重在主存；`is_unified_memory=True`） | ✗（无 MoE 卸载） |
| [**设备侧专家 LRU 缓存**](#expert-lru-cache)（`expert_cache`、`mem.bank_resolve` CLOCK 缓存、可选 VMM `TailBorrowController`） | **中 · 需微内核或 HAL 适配**（IR/运行时表与 `DeviceHal` VMM 通用；CLOCK 更新核需按目标/格式提供） | `mem.bank_resolve` `effect("read_write", "bank_cache")` + `DeviceHal` 锁页/DMA + 可选 `DeviceHal.supports_vmm` | 偏移表后缀受编译期 `MAX_SLOTS=256` 硬上限限制；CLOCK 更新核当前已实现 `nvidia-sm120` Triton；尚无多卡缓存协同。 | `tests/features/memory_offloading/test_expert_lru_cache.py` | ✓（`sm120` Triton + VMM 尾部借用；`sm89`/`sm90` 及 C++ ✗） | ✗（尚无 AMD 间接槽位 CLOCK 核） | ✗（未针对 Ascend 接入） | ✗（未针对 Iluvatar 接入） | ✗（未针对 Enflame 接入） | ✗（不适用） | ✗（不适用） | ✗（不适用） | ✗（不适用） |
| [**宿主机托管查表（Host-Staged Lookup Tables）**](#host-staged-tables)（`runtime/host_staged/`、`memory/host_tables/`——基于 `mmap` 的超大 Embedding / PLE / N-gram 表） | **高 · 零适配**（通用宿主机 `mmap` 查表 + `device_namespace` 上传） | 硬件无关的宿主机 `mmap` 查表器 + 通用设备上传（`device_namespace`）；支持 GGUF/FP8/Q8_0 按行解码 | 面向 batch-one 有状态 decode 入口设计（Embedding / PLE / N-gram）；每步在宿主机 CPU 上按行解码再 H2D 拷贝；未接入多请求 `ContinuousBatchEngine`。 | `tests/features/memory_offloading/test_host_staged_tables.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（`hexagon_pipeline.py` 支持 PLE GGUF 托管） | ✓ | ✗（未接入 K3 宿主机 runner） | ✗（无宿主机查表） |
| [**分块 `rdata` 流式释放与 FastRPC 卸载**](#hexagon-chunked-rdata)（`hexagon_chunks`、`flagmega_rdata_chunk_table`） | **低 · 强绑定硬件/格式**（Hexagon DSP FastRPC 内存模型） | 依赖 Hexagon DSP FastRPC 内存注册与最后读取者释放回调 | 强绑定 Hexagon 分块表与 FastRPC ABI；分块边界与最后读取者释放点在编译期静态固定，面向顺序 DSP 执行。 | `tests/features/memory_offloading/test_hexagon_chunked_rdata.py` | ✗（使用统一显存 / 锁页主机专家库） | ✗（使用显存） | ✗（使用 HBM） | ✗（使用显存） | ✗（使用 HBM） | ✓（按 FastRPC 限制切分 `rdata` 并按生命周期释放） | ✗（统一宿主机地址空间） | ✗（统一宿主机地址空间） | ✗（单块连续镜像） |
| [**直接 SSD / NVMe 异步卸载**](#ssd-offloading)（`O_DIRECT` / `io_uring` / GPUDirect Storage / SSD KV 缓存层） | **未实现** | **尚未实现**（需独立异步块存储 IO 引擎与权重/KV 分级调度器） | 完全未实现：模型体积超过宿主机内存时无法绕过 OS `mmap` 抖动做异步 NVMe 流式加载，KV Cache 也无法溢出到 SSD。 | —（尚未实现） | ✗（尚未实现；当前磁盘按需换页仅依赖 OS `mmap` 页缓存） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） | ✗（尚未实现） |

---

<a id="hal-host-device-split"></a>
## 1. 正交的 `HostHal` × `DeviceHal` 内存与搬运抽象

**背景与动机。** 权重卸载同时跨越两条正交轴：**宿主机 OS 轴**（Linux / Windows / macOS 的
虚拟内存映射、页缓存提示与块存储 IO）和**加速器驱动轴**（DMA 拷贝流、锁页主机页表注册与
可选虚拟显存 VMM）。若在 `runtime/memory/` 中直接混写 `libc.so.6` 与 `libcuda.so.1` 调用，
既会导致 `OS × Vendor` 组合膨胀，也会让非 NVIDIA 后端无法复用卸载调度器。

**实现架构。**
- **宿主机轴 — `HostHal`**（`src/flagmega/runtime/hal/host/base.py`、`linux.py`）：
  - 统一封装与加速卡无关的 OS 内存/文件原语：`map_readonly`、`unmap`、`advise_memory`
    （`WILLNEED`、`RANDOM`、`DONTNEED`、`HUGEPAGE`、`COLLAPSE`、`POPULATE_READ`）、
    `lock_pages`（`mlock`）、`advise_file`（`posix_fadvise`）、`pread` 及匿名大页分配。
  - 同 OS 下的全部加速器后端（NVIDIA、AMD、Ascend、Iluvatar、Enflame、Hexagon、CPU、
    SpacemiT）零改动共享同一份 `HostHal`。
- **设备轴 — `DeviceHal`**（`src/flagmega/runtime/hal/base.py`、
  `src/flagmega/runtime/hal/<vendor>/`）：
  - 统一封装加速器专有的搬运与驻留原语，按能力分层、可选降级：
    - **统一内存声明：** `is_unified_memory`（CPU / SpacemiT / UMA 目标为 `True`，
      主机锁页与 H2D DMA 自动退化为零拷贝 no-op）。
    - **异步搬运与同步（卸载必需，每后端约 30 行）：** `supports_async_offload`、
      `create_stream`、`create_event`、`record_event`、`wait_event`、`synchronize`、
      `mem_info`、`memcpy_h2d_async`、`memcpy_d2h_async`、`memcpy_d2d_async`。
    - **DMA 锁页主机内存（卸载必需，每后端约 20 行）：** `alloc_pinned`、`free_pinned`、
      `register_host`、`unregister_host`、`host_device_pointer`（硬件不支持 UVA 零拷贝时
      返回 `None`，上层自动走显式 staging 拷贝）。注意 OS 的 `HostHal.lock_pages`（防换出
      到 swap）与 `DeviceHal.register_host`（写入加速卡 IOMMU/DMA 页表）职责严格分离。
    - **弹性 VMM（可选）：** `supports_vmm`、`vmm_granularity`、`vmm_reserve_va`、
      `vmm_create_physical`、`vmm_map`、`vmm_unmap`、`vmm_set_access`、
      `vmm_release_physical`、`vmm_free_va`。不支持 VMM 的后端返回 `False` 自动跳过尾部借用。
- **架构 Lint 守护：** 规则 `arch/no-direct-driver-in-memory` 禁止 `src/flagmega/runtime/memory/**`
  直接 `ctypes.CDLL("libcuda...")` 或 `ctypes.CDLL("libc...")`，强制 OS 系统调用收口到
  `runtime/hal/host/`、厂商驱动调用收口到 `runtime/hal/<vendor>/`。

<a id="mmap-residency"></a>
## 2. 只读 `rdata` 零拷贝 `mmap` 驻留

**背景与动机。** 打包后的只读权重镜像（`rdata`）体积可达数十 GiB；加载时拷入私有堆会倍增
多进程 RSS 并拖慢启动。只读 `mmap` 可让多个推理进程直接共享 OS 页缓存中的热页。

**实现架构。**
- **核心模块：** `src/flagmega/runtime/memory/readonly/residency.py`（`_map_readonly_rdata`、
  `_rdata_memory_actions`、`_apply_rdata_memory_policy`、`_copy_rdata_to_anonymous_huge_pages`、
  `_stream_readonly_image`），全部 OS `mmap`/`madvise`/`mlock`/`posix_fadvise` 调用委托给
  `HostHal`。
- **默认零拷贝路径：** 通过 `HostHal` 只读映射已校验 `rdata` 并以 `torch.frombuffer`
  暴露视图，写入会直接触发页故障以保护不可变权重。
- **按张量驻留策略：** 通过 `FLAGMEGA_RDATA_WILLNEED_TENSORS`、`FLAGMEGA_RDATA_MLOCK_TENSORS`、
  `FLAGMEGA_RDATA_THP_TENSORS`、`FLAGMEGA_RDATA_EXCLUDE_TENSORS` 或全镜像
  `FLAGMEGA_RDATA_ANON_THP=1` 调用 `HostHal` 的 `advise_memory`、`lock_pages` 或页对齐匿名
  大页重映射，拷贝后恢复只读并调用 `advise_file(DONTNEED)` 释放文件页缓存；ROCm 经
  `_stream_readonly_image` 通过 `DeviceHal` 锁页缓冲分块上卡。

**泛化性与限制。** 评为 **高 · 零适配**。覆盖所有共享 `HostHal` 的后端；镜像严格只读（不可原地重排），冷盘缺页仍会在 OS 缺页中断路径同步阻塞。

<a id="moe-cold-expert-offload"></a>
## 3. MoE 冷专家宿主机卸载与 Pinned Bank 异步预取

**背景与动机。** 稀疏 MoE 权重常超出单卡显存，而每步仅激活少量专家。将热专家常驻显存、冷专家
留在锁页主存中异步搬运，可在显存受限的 GPU 上运行超大 MoE 模型。

**实现架构。**
- **编译期模型无关 IR 设计：**
  - **导入期纯语义 IR：** 各模型导入器只产出标准的 `nn.moe_route` →
    `nn.grouped_matmul(x, W[E, N, K], expert_ids)` → `nn.moe_combine`，不含任何卸载特判或
    厂商专属 Op。
  - **编译选项驱动（`CompileOptions`）：** `--offload {none,auto,host}`、
    `--weight-budget-mib <MiB>`、`--expert-profile <path>`、`--dynamic-expert-slots <N>`。
  - **通用 `plan_offload` Pass（位于 `plan-layout` 阶段）：** 比较模型总权重字节数与单卡
    有效显存预算。预算充足时为空操作；超限时自动识别按第 0 维稀疏索引的 `[E, ...]` 专家权重，
    将其迁入格式无关的 `TieredWeightBank`（`src/flagmega/ir/bufferization/memory_pool.py`，
    通过 `BlockFormatTrait` 推导 NVFP4 / Q4_0 / Q6_K / FP8 / BF16 等任意格式的对齐槽布局），
    并在图中显式插入三个硬件/格式无关的 IR 原语（`src/flagmega/ir/ops/mem/`）：
    1. `mem.bank_resolve(bank_ref, ids, layer_id)` —— 查 `<layer, expert>` 常驻/缓存表得到
       命中槽地址（可选带 `effect("read_write", "bank_cache")` 更新设备侧 CLOCK 缓存）并生成
       冷搬运计划 `miss_plan`。
    2. `mem.bank_stage_async(bank_ref, miss_plan, stage_buf)` —— 发起异步主存（或未来 NVMe）
       搬运到 `stage_buf` 并返回异步完成令牌，将异步窗口显式暴露给调度器，使 `shared_expert`
       或常驻专家计算与 H2D 搬运自动重叠。
    3. `mem.bank_wait(token, resident_addrs, stage_buf)` —— 同步等待搬运完成并输出
       `BankSliceView`，直接喂给**保持不变的** `nn.grouped_matmul` 计算 Op。
  - **多 Bucket 与单阶段 Kernel 选择统一：** `small_t`（CUDA Graph）bucket 中
    `mem.bank_stage_async` 下沉为无宿主机同步的设备零拷贝 / mapped-ring 路径；`prefill`
    （动态 Eager）bucket 中下沉为 `DeviceHal` 异步拷贝流批量搬运与跨层预取。`nn.grouped_matmul`
    通过统一的 `families/ + <arch>.toml` 单阶段规则选择支持间接槽位寻址的 kernel variant。
- **运行时编排（基于 `DeviceHal`）：**
  - **核心模块：** `src/flagmega/runtime/offload/stager.py`（`ColdExpertPrefillStager`）、
    `src/flagmega/runtime/offload/plan.py`、`lookahead.py` 与
    `admission.py`，全部异步拷贝/流/事件/锁页均通过 `DeviceHal` 调用。
  - **多 Bank 异步重叠：** 优先分配 4 组 bank × `MAX_STAGE_SLOTS=32` 设备暂存槽，显存紧张时
    回落至 2 组 bank × `STAGE_SLOTS=8`；在 `copy_stream` 上发起 `DeviceHal.memcpy_h2d_async`，
    借助 `cold_copied`/`cold_consumed` 事件与计算流上的常驻 MMA 并行重叠。
  - **双模式预取与准入：** 稀疏模式逐层快照冷路由、支持跨层预拷贝（`COPY_AHEAD_MIN_TOKENS=256`、
    `COPY_AHEAD_EXPERTS=16`），并在 `active_tokens < PREFILL_ADMIT_MAX_TOKENS`（512，每层最多
    `MAX_SPARSE_ADMIT_PER_LAYER=24`）时将热专家 D2D 晋升；达到 `LOOKAHEAD_TOKEN_THRESHOLD=8192`
    时 `begin_prefill` 切入稠密前瞻，第 0 层前一次回读驻留表后跨层无同步预取。

**泛化性与限制。** IR/规划/运行时编排为**较高 · 仅少量参数/声明**（任意后端在 `DeviceHal` 实现
`supports_async_offload` 与锁页内存即可复用整套 `plan_offload`、`mem.bank_*` 与
`ColdExpertPrefillStager`）；峰值间接槽位 `grouped_matmul` 微内核为**中 · 需微内核或 HAL 适配**。
未命中仍受 PCIe H2D 带宽与锁页主存制约；C++ / FTT 后端暂未接入专家库执行。

<a id="expert-lru-cache"></a>
## 4. 设备侧专家 LRU 缓存

**背景与动机。** 静态热/冷专家划分在话题切换时命中率骤降。在常驻显存区维护设备侧缓存，可随
路由局部性动态置换专家而不引入逐 token 宿主机同步。

**实现架构。**
- **核心模块：** `src/flagmega/contracts/expert_cache.py`（`MAX_SLOTS=256`、`REFERENCE_WORDS=4`、
  `SLOT_COUNT`、`FIRST_SLOT`、`HAND`、`HITS`、`MISSES`、`COPY_MASK`、`REFERENCES`、
  `CACHE_HEADER=11`）与 `src/flagmega/runtime/offload/expert_cache.py`（`cache_tables`、
  `cold_slot_sources`、`TailBorrowController`）。
- **偏移表后缀与 CLOCK：** `cache_tables` 在 `<layer, expert>` 偏移表后追加 `resident_address`
  与每层二次机会 CLOCK（近似 LRU）元数据，并在通过 `DeviceHal.alloc_pinned` 分配的锁页主存中
  建立动态核心槽影子副本以防淘汰丢数；在 IR 上由带 `effect("read_write", "bank_cache")` 的
  `mem.bank_resolve` 显式建模。
- **尾部显存借用（可选 `DeviceHal.supports_vmm`）：** `TailBorrowController` 将尾部常驻槽临时借给
  prefill 临时区或弹性 VMM KV 页（`borrow_kv_pages`、`return_kv_page`），借出时置冷偏移，归还时
  通过 `DeviceHal` 异步拷贝恢复权重并修复 CLOCK 不变量（`_restore_clock_slots`）；在
  `DeviceHal.supports_vmm == False` 的后端自动安全跳过。

**泛化性与限制。** 评为 **中 · 需微内核或 HAL 适配**。受编译期 `MAX_SLOTS=256` 硬上限约束；对应目标与量化格式需提供 CLOCK 更新与间接槽位微内核，尚无多卡缓存协同。

<a id="host-staged-tables"></a>
## 5. 宿主机托管查表（Host-Staged Lookup Tables）

**背景与动机。** 超大 Embedding、逐层嵌入（PLE）与 N-gram 哈希表占用数 GiB，但每步仅访问
极少数行。在宿主机按行查表解码后上传，可为计算权重与 KV Cache 腾出显存。

**实现架构。**
- **核心模块：** `src/flagmega/runtime/host_staged/decode_entry.py`（`HostStagedDecodeEntry`）、
  `src/flagmega/runtime/memory/host_tables/`（`store.py`、`embeddings.py`、`pages.py`）、
  `HostTablePages`、`_HostRowFile`、`_populate_lookup_mapping` 与 `src/flagmega/runtime/memory/host_tables/{gguf_tables,gguf_decoding,ngram_hash}.py`
  （`PleGgufHostTable`、`TokenEmbedGgufHostTable`、`ngram_rows`）。
- **页管理与解码流：** 校验 `manifest["host_staging"]` 并绑定 `ArtifactHostLookupTable` /
  `ArtifactHostTokenEmbedding` / `ExternalHostTokenEmbedding`；decode 离散查表设 `MADV_RANDOM`，
  批处理将行区间排序合并后批量 `MADV_WILLNEED` / `POSIX_FADV_WILLNEED`（支持 `mlock` /
  `MADV_POPULATE_READ` 锁页），在 CPU 解码 FP8/Q8_0/GGUF 行后经 `device_namespace` 上传。

**泛化性与限制。** 评为 **高 · 零适配**。通用于 GPU、CPU 与 Hexagon PLE 流水线，但面向 batch-one 有状态 decode（未接入 `ContinuousBatchEngine` 与 SpacemiT K3），行解码与 H2D 拷贝在宿主机 CPU 执行。

<a id="hexagon-chunked-rdata"></a>
## 6. 分块 `rdata` 流式释放与 FastRPC 卸载

**背景与动机。** Hexagon DSP 的 32 位 FastRPC 映射空间仅约 2.75 GB，无法装下完整模型分段；
按段同步映射/解除又会增加约 0.3 ms 延迟。

**实现架构。**
- **核心模块：** `src/flagmega/compiler/core/codegen/cpp/platforms/hexagon/chunks.py`（`chunks_of`、
  `chunk_table`、`TABLE_MAGIC`、`TABLE_SYMBOL="flagmega_rdata_chunk_table"`、
  `plan_finished_chunks`）、`chunk_projection.py`（`attach_hexagon_rdata_chunks`）与
  `src/ftt/include/ftt/arch/hexagon/memory.h`。
- **分块表与投影：** `chunks_of` 在层边界（可按 `max_chunk_bytes` 合并）及独立权重（`token_embd`、
  `output_norm`）处切分 `rdata`，改写为附加参数 `ftt_rdata_chunk[k]`，并嵌入带校验和的
  `flagmega_rdata_chunk_table`（1–4096 块），由 `fmr_manifest_check_library` 与 manifest 核验。
- **最后读取者释放：** `plan_finished_chunks` 为每块最后一个消费者插入 `ftt_hexagon_chunk_done(base)`；
  DSP 侧 QuRT 后台线程 `ftt_window_worker` 将活跃映射控制在 `window_bytes_max = 2500 MiB` 内，
  及时解除已完成块并通过 `__wrap_HAP_mmap` 预映射下一段权重。

**泛化性与限制。** 评为 **低 · 强绑定硬件/格式**。强绑定 Hexagon FastRPC 模型，分块边界与释放点在编译期静态固定。

<a id="ssd-offloading"></a>
## 7. 直接 SSD / NVMe 异步卸载（当前空白与演进路线）

**背景与动机。** 当权重与超长上下文 KV Cache 同时超出显存与宿主机内存时，系统需要绕过 OS 页
故障停顿，实现直接异步 NVMe 权重流式加载与 SSD KV 分级溢出。

**实现架构（当前空白与演进路线）。**
- **当前状态：** **尚未实现。** `readonly/residency.py` 与 `host_tables/pages.py` 的磁盘读取完全
  依赖 Linux `mmap` 页缓存及尽力而为的 `MADV_WILLNEED` / `POSIX_FADV_WILLNEED` 提示。
- **与显式异步 IO 的差异：** `mmap` 在冷块上同步缺页阻塞，模型超出主存时会引发双份缓冲与内核
  不可控换页抖动，缺少有界队列深度的异步完成调度与 NVMe-to-GPU DMA 直通，也无 KV SSD 溢出层。
- **所需抽象层：**（1）L0/L5 `O_DIRECT` + `io_uring`（可选 GPUDirect Storage）异步块 IO 引擎与
  对齐锁页环形缓冲；（2）带显式完成栅栏的权重预取器对接 `ColdExpertPrefillStager` 与
  `HostTablePages`；（3）在 `PagedKVBlockManager` 下扩展支持请求挂起/换入的 SSD KV 层。

**泛化性与限制。** 标为 **未实现**。在此之前，超出主存的模型有 `mmap` 抖动风险，KV Cache 亦仅限常驻显存。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/memory_offloading/ -q
flagmega lint --json
flagmega query deps runtime.offload --json
```

- [系统底座：ABI、Artifact 与运行时](../design/04-abi-artifacts-and-runtime.md)
- [工作流指南：Hexagon 部署](../guides/hexagon.md)
- [代码图谱：Runtime](../atlas/subsystems/runtime.md) · [Artifacts](../atlas/subsystems/artifacts.md)
