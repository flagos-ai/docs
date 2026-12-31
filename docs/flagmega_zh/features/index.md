# 特性矩阵与泛化总览

本总览将 FlagMega 的 **45 项编译器、运行时与推理服务能力**按 **8 个垂直 Feature 域**组织，
并与 `tests/features/` 保持 1 对 1 映射——让评审者可以直接按端到端纵向链路（IR → Pass →
ABI → Codegen/Target → Runtime/HAL → Serving）审查每项能力的设计、新后端泛化成本、已知限制与回归测试。

## 8 个 Feature 评审域

| Feature 域 | 特性数 | 回归测试目录 | 核心覆盖范围 |
| --- | --- | --- | --- |
| [**1. 编译器核心、IR 与架构治理**](compiler-core.md) | 6 | `tests/features/compiler_core/` | 12 阶段可编辑 Python IR、E-graph 重写融合、数值契约校验、候选代价模型、静态内存池规划、`lint`/`query`/`opt`。 |
| [**2. 代码生成后端与产物打包**](backends-and-packaging.md) | 5 | `tests/features/backends/` | Triton/TLE、C++/FTT 预编译后端、嵌入式 `bFLT`/SPERT ELF64 打包、`--topology`、`--placement`。 |
| [**3. Shape、批处理与在线服务**](serving-and-batching.md) | 6 | `tests/features/serving/` | Shape 分桶、统一 ABI v3 动态维度、Continuous Batching、Paged KV 与 Prefix Cache、混合 GDN/KDA/DSA 状态、多协议 HTTP 服务。 |
| [**4. 执行模型与硬件加速**](execution-and-acceleration.md) | 8 | `tests/features/execution/` | 协作网格 Megakernel、多程序 DAG、PDL、设备图捕获、TMA、硬件矩阵引擎、L2 权重预取、算子 Profiling 与图追踪。 |
| [**5. 内存管理与权重卸载**](memory-and-offloading.md) | 7（6 项 + 1 空白） | `tests/features/memory_offloading/` | 正交 `HostHal × DeviceHal`、`mmap` 驻留、MoE 冷专家异步卸载、设备侧专家 LRU 缓存、宿主机托管查表、Hexagon 分块 `rdata`、直接 SSD/NVMe 缺口。 |
| [**6. 推测解码与采样**](speculative-and-sampling.md) | 4 | `tests/features/speculative/` | 可配置采样、MTP 多 Token 推测解码、DFlash2 编译式草稿器、事务式推测校验与状态回滚。 |
| [**7. 量化格式与权重导入**](quantization-and-formats.md) | 7 | `tests/features/quantization/` | Safetensors/GGUF 导入、Block-FP8、NVFP4、GGUF/K-Quant、IQ4_XS、端侧分组整数量化、INT8 KV Cache。 |
| [**8. 多芯片分布式执行**](distributed.md) | 2 | `tests/features/distributed/` | Mesh 张量并行与分布式 Boxing（`distributed.*`）、基于 FlagCX 的跨芯片集合通信与会合完成契约。 |

一键运行全部 8 个域的非 GPU 特性回归测试：

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/ -m 'not gpu and not multi_gpu' -q
```

`tests/features/test_feature_matrix_coverage.py` 强制校验 `tests/features/<domain>/` 下的每个回归测试文件均与 `docs/features/` 中对应中英文 Feature 评审文档保持 1 对 1 同步。

---

## 泛化性评估总览

| 分级 | 结论 | 代表特性 |
| --- | --- | --- |
| **1. 高 · 零适配（L0–L3、L6）** | 任何新后端零修改直接复用，由 `arch/abi-and-core-purity`、`arch/portable-template-purity` 与 `arch/schedule-config-purity` 门禁强制保障。 | 12 阶段可编辑 Python IR、E-graph 重写融合、静态内存池规划、`abi.package/v1`、Shape Bucket 与统一 `ftt::dim_t` 动态维度（C++ ABI v3）、数值契约校验、`flagmega lint`、`flagmega query`、`flagmega opt`、HTTP 服务协议、Paged KV 与 Prefix Cache 块管理、只读 `rdata` `mmap` 驻留。 |
| **2. 较高 · 仅少量参数/声明** | 核心引擎已硬件无关，放开/配置少量参数或轻量 HAL 开关即可跨后端复用——**提升泛化性的最高杠杆点**。 | 候选代价模型（`HardwareModel` / `CostCalibration`）、拓扑预设与网格放置、设备图捕获（`device_graph_cls` 已抽象 `NPUGraph`/`GCUGraph`，当前仅 `NvidiaDeviceHal` 开启 `supports_device_graph`）、协作网格准入、算子 Profiling 开关、MTP 宿主机循环、DFlash2 编译式流水线、宿主机托管查表、Triton 便携 `INT8` KV / `Block-FP8`。 |
| **3. 中 · 需微内核或 HAL 适配** | IR/ABI 共享，但执行与高性能依赖各后端提供 catalog、微内核、工具链或 HAL 胶水。 | Triton/TLE 与 C++/FTT 后端、非 Triton 后端的 Ragged Continuous Batching kernel、混合 GDN/KDA/DSA 高性能 kernel、MoE 冷专家间接槽位微内核与 CLOCK LRU 缓存、GGUF/IQ4_XS/K-Quant 微内核、L2 预取模板、多卡 FlagCX 集合通信。 |
| **4. 低 · 强绑定硬件/格式** | 依赖特定芯片指令或厂商 DSP/嵌入式格式，已隔离在 `compiler/targets/<vendor>/`、`codegen/.../platforms/<vendor>/`、`ftt/arch/<vendor>/` 与 `runtime/hal/<vendor>/`。 | PDL（`sm90`/`sm120`）、TMA 硬件张量描述符（`sm90`/`sm120`）、NVFP4 Blackwell FP4、HVX/HMX 与 FastRPC 分块 `rdata`（`hexagon`）、RVV/IME2/SPERT（`spacemit-k3`）、bFLT 裸机执行体（`espressif-esp32p4`）。 |
| **5. 未实现** | 相对完整推理/卸载栈的明确空白项。 | **直接 SSD / NVMe 异步卸载**（`O_DIRECT` / `io_uring` / GPUDirect Storage / SSD KV 缓存层；当前磁盘换入换出完全依赖 Linux OS 的 `mmap` 页缓存）、**零 Padding 单图动态推理**（Persistent Kernel + 设备端固定地址 `runtime_dims` 标量槽位）、**统一纯 C/C++ Native Runtime**（一套 `abi.package/v1` + `flagmega_launch` 原生运行时，在 Linux 动态 `dlopen` `.so`、在 noMMU Linux 静态链接为 `bFLT`，替代各平台专属 `runner.c`）、抢占式 KV 换出（CPU swap）、Prefill/Decode 分离部署、非贪婪随机推测解码。 |

---

<a id="legend"></a>
## 图例与后端列说明

各 Feature 域文档内嵌本域的后端支持子表，统一采用以下评级与硬件列定义。

### 泛化性评估分级

| 等级 | 对新增后端的接入成本含义 |
| --- | --- |
| **高 · 零适配** | 完全硬件无关；新后端无需编写任何专属代码或配置，直接自动继承。 |
| **较高 · 仅少量参数/声明** | 通用编译器/运行时引擎已就绪；新后端只需声明能力标志、提供 `HardwareModel` / `CostCalibration` 参数、登记拓扑/放置预设，或放开 HAL/选项开关。 |
| **中 · 需微内核或 HAL 适配** | IR、ABI 与编排框架已可移植，但各后端仍需提供平台微内核、C++ 设备工具链或 HAL 运行时适配代码。 |
| **低 · 强绑定硬件/格式** | 强依赖特定芯片指令、专有发射硬件或嵌入式二进制格式，无法在无对应硬件能力的平台上泛化。 |
| **未实现** | FlagMega 当前尚未实现该特性。 |

### 内置硬件后端（9 大后端 · 15 个已注册 Target）

| 列名 | 内置 Target | 默认后端 | 已注册 HAL |
| --- | --- | --- | --- |
| **NVIDIA** | `nvidia-sm89`, `nvidia-sm90`, `nvidia-sm120` | Triton（支持 `--codegen-backend cpp`） | `NvidiaDeviceHal` |
| **AMD** | `amd-gfx1100`, `amd-gfx1151`, `amd-gfx1201` | Triton（`gfx1151` 支持 `cpp` 工具链） | `AmdDeviceHal` |
| **Ascend** | `ascend-910` (`c220`) | Triton | `AscendDeviceHal` |
| **Iluvatar** | `iluvatar-bi-v150`, `iluvatar-mr100` | Triton（`bi-v150` 支持 `cpp` 工具链） | `IluvatarDeviceHal` |
| **Enflame** | `enflame-gcu400` | Triton | `EnflameDeviceHal` |
| **Hexagon** | `hexagon-v73`, `hexagon-v81` | C++/FTT | `HexagonDeviceHal` |
| **CPU** | `cpu-aarch64` | C++/FTT | `CpuDeviceHal` |
| **SpacemiT** | `spacemit-k3` | C++/FTT | `SpacemitDeviceHal` |
| **Espressif** | `espressif-esp32p4` | C++/FTT | `BaseDeviceHal`（宿主机校验 bFLT） |

表格符号说明：

- **`✓`**：该后端已支持（若仅覆盖特定架构或单一路线，则在括号中注明范围）。
- **`✗（原因）`**：不支持，并注明具体原因（硬件本身缺少该能力、HAL/工具链/微内核尚未接入，或特性尚未实现）。

---

## 相关入口

- [评审中心总览](../design/index.md) —— 将垂直 Feature 评审、L0–L6 横向架构底座与实时代码图谱贯通在一起。
- [变更评审指南](../guides/reviewing-changes.md) —— 面向 PR 的归属边界、垂直切片与验证证据清单。
- [实时目标与扩展矩阵](../vendors/matrix.md) —— 从源码自动生成的已注册 target、策略与扩展配方清单。
