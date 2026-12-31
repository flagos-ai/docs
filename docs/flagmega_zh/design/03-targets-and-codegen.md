# Target、代码生成后端与微内核

**阅读目标与耗时。** 在 12 分钟内，你将能够把一次 kernel 选择从 target 能力一路追踪过实现 catalog 与渲染器，直至最终执行包。

**前置条件。** 请先阅读[管线与选择](02-pipeline-and-selection.md)以及[厂商集成指南](../vendors/index.md)。运行 `flagmega query` 命令需使用本地源码检出。

```{mermaid}
flowchart LR
  H["CompilerHost"] --> T["Target · 编译策略"]
  M["TargetMachine · 能力与拓扑"] --> T
  T --> C["后端实现 Catalog"]
  C --> P["提案与选择实现"]
  P --> ABI["Bufferized TIR 与执行包"]
  ABI --> TR["Triton · TLE kernel"]
  ABI --> CPP["C++ · FTT 源码与库"]
  TR --> A["已验证 Artifact"]
  CPP --> A
```

Target 名称与代码生成后端代表两个不同维度的决策：target 负责为目标设备放置并准备算子，而后端则在自身 catalog 与 lowering 支持所选实现时负责发射代码。

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 所有者 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| `TargetMachine` | 硬件能力事实、拓扑、架构以及由硬件导出的规划约束 | 针对特定工作负载的整套编译策略 |
| `Target` | 放置策略、合格程序集、策略钩子以及 target 扩展 pass | 模板源码与运行时准入 |
| 实现 Catalog | 后端特定的实现 ID、所属家族与查询过滤条件 | 计算图重写顺序 |
| 渲染器与模板 | 基于已选绑定与启动事实执行具体源码发射 | 隐式候选选择或修改数值策略 |
| 运行时 Kernel | 归属运行时适配器的设备任务（例如运行时数据搬运辅助 kernel） | 编译器模板展开 |

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="backend-choice-through-a-shared-package"></a>
### 通过共享执行包选择后端

Triton 后端使用 Triton Language Extensions（TLE）发射 Python kernel；C++ 后端使用 FTT 发射源码并构建原生库。两者消费同一套 buffer-plan 与调用 ABI 词表，同时携带各自后端专属的绑定、启动事实与源码区段。评审后端改动时，应对照为其提供缓冲区与调度的执行包。`examples/06-dreamwaq/esp32p4/` 下的 ESP32-P4 DreamWaQ 示例构建了一个带连续只读镜像的可执行 bFLT runner，该 runner 从同一套执行包 ABI 绑定张量与内存池，并在 ESP32-P4 时钟上记录算子时间戳。

硬件能力是候选合法的前提，同时 catalog 也必须为所选后端提供对应实现。可选变体需经由常规提案与选择路径进入编译；声明的工作空间与同步需求必须在渲染器消费前送达缓冲区分配（bufferization）阶段。

<a id="a-12-category-import-hierarchy"></a>
### 12 类别的 Import 层级结构

自底向上阅读下图的共享辅助层级：跨类别的渲染器 import 只能向下层指向，同一类别内部的 import 则必须保持无环。

```{mermaid}
flowchart TB
  H["matmul · attention · recurrent · moe · residual · embedding · sampling"]
  Q["quantized · norm"]
  E["tensor · elementwise"]
  D["distributed"]
  C["common helpers"]
  H --> Q --> E --> D --> C
```

这 12 个类别统一维护在 `flagmega.compiler.core.codegen.categories` 中；上图按允许的 import 层级（含共享辅助层）对其进行了排序。

<a id="three-kinds-of-device-code"></a>
### 三类设备代码

| 类型 | 放置位置 | 评审检查项 |
| --- | --- | --- |
| 微内核（Microkernel） | `compiler/ops/<category>/codegen/triton/templates/`（含平台变体） | 所选家族、合法形状与格式以及声明的资源需求 |
| 模板（Template） | `compiler/ops/<category>/codegen/triton/templates/` 或 `compiler/ops/<category>/codegen/cpp/templates/kernels/` | 显式绑定参数与启动假设、规范家族归属以及合法的 Jinja AST |
| 运行时 Kernel | `runtime/backends/` 下的后端运行时 kernel 包 | 该操作归运行时所有，且在屏蔽编译器 import 时仍可执行 |

评审量化变体时，应将数据类型从 IR 声明和 catalog 条件一路追踪到模板内部。缩放因子舍入方式的变更属于显式数值契约，模板的职责仅在于利用可用设备指令落实该契约。

<a id="kernel-families"></a>
## Kernel 家族

`compiler/ops/<category>/codegen/triton/` 下的 Triton 家族模块将语义算子及其启动与操作数契约绑定到共享源码，公共模板存放在 `families/templates/` 或 `kernels/<category>/<family>/`。实现 ID 继续在 checkpoint 中唯一标识调度方案，模板配方则将该 ID 绑定到 tile 几何、操作数搬运或归约顺序等参数。

| 算子或家族 | 模板行为 |
| --- | --- |
| Dense matmul | 打包 BF16 MMA 在直接、分级预取与有序累加等调度方案间共享同一个点积主体。 |
| Embedding | 通用行索引与格式加载逻辑调用选定的码本查表原语。 |
| Paged attention | 所有者局部 kernel 遍历因果前缀或传入的稀疏索引行。 |
| Grouped matmul 与 MoE | 路由、选中专家投影与加权归约各自使用独立启动任务。 |
| Greedy sampling | 单个模板同时处理分布式与普通两阶段归约，并采用最小索引平局决胜。 |

<a id="target-admission-and-launch-geometry"></a>
### Target 准入与启动几何

Target 策略会协同选择合法的向量化、打包、分布、缓冲分配方案以及实现候选。每个目标均在 `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 中声明硬件资源上限（`max_blocks_per_unit`、可选 `max_warps_per_block`）、`[calibration]` 启动开销及声明式 `[[schedule_rules]]`；可移植代价与调度模块（`cost_model.py`、`scheduler.py`、`contracts/schedule_*.py`）直接消费这些配置而不包含厂商分支（由 `arch/schedule-config-purity` 门禁强制检查）。常规单芯片 BF16 与 FP16 投影可使用独立 CTA 任务；在 Hopper 上，针对离线打包且启用 TMA 的投影，代价估算可能更倾向协作路径。显式有损重定量化必须通过数值门禁检验。实现 catalog 只准入能力与操作数契约匹配当前 target 的调度方案。

`launch.<node>` 提案点可在 `selected_tir_variants` 中记录备选方案。人工编写的候选将 `LaunchGeometry(...).to_data()` 绑定到所选 `tir.<node>` 标识。内置策略会保留经过评审的几何参数，除非某个合法备选方案能把估算周期降低至少 2%。Warp 数量须为 `[1, 32]` 内的 2 的幂且不低于 kernel 最小值，`maxnreg` 须为 `[8, 256]` 内 8 的倍数；更小的 `max_ctas` 要求动态网格与持久化任务映射。`lower-tir` 会在分布规划后应用该选择。`ScheduleGeometry` v2 还描述了 tile、split、分级预取与数据搬运；`StagedTaskLaunchRecipe` 依据设备 SM 数量解析网格，并由 `validate_resources` 校验资源上限。

各实现必须在内存分配前，在其类型化内存副作用中声明 `source_memory_scope` 与逐输入的 `source_memory_scopes`。推断覆写会保留所有语义可见性要求；私有激活需要带正确内存池索引的完整同所有者副本，而对端读取权重与跨阶段临时缓冲区则保留共享作用域。

<a id="ftt"></a>
### FTT

FTT 公共头文件暴露了定形视图、感知 lane 的 `cast_elem`、加载、存储、归约以及 `vmma`。架构分发通过 `<ftt/ftt.h>` 选择 `arch/<vendor>/{arch_types,primitive_ops}.h`。头文件库在第三方许可证中保留上游声明。

C++ 渲染器将共享描述符投影为标量线程跨步循环，并在需要时生成 CTA 共享归约。其表达式翻译器在证明索引非负后允许整数除法，并映射 Triton 的逐元素布尔算子。不受支持的表达式、缺失的 C++ 模板或不受支持的描述符特性（如生产者/消费者流水线与主机张量描述符）会直接触发编译错误。生成的原生库暴露统一的 ABI v3 入口 `flagmega_launch(void **arguments, const flagmega_dim_t *dims, uint32_t dim_count, const FlagmegaLaunchContext *ctx)`，并在启动前上报参数个数、动态维数与 ABI 版本。当厂商编译器无法提供资源统计时，C++ 资源字段保持未上报。在 BI-V150 Qwen3 1.7B 验证中，C++ 后端在 9-token 与 47-token 生成长度上均与 Triton 保持贪心 token 完全一致。

外部 Host 可注册自定义 `CodegenBackend`，在 `CompileOptions` 中指定其名称，并将该后端传入 artifact 写出与加载流程。后端需声明其附加区段，并在读取器校验完 IR 与摘要后验证自身描述符。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --rule arch/plugin-isolation --rule arch/layer-dag --json
flagmega lint --rule taxonomy/platform-placement --rule static/jinja-ast --json
flagmega query target nvidia-sm120 --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query ext CodegenBackend --json
```

先从 `query target` 入手，即可在一处总览 machine、策略、catalog 与 HAL；随后在实际发射代码的后端下评审具体实现。

<a id="drill-down"></a>
## 深入查看

- [Targets](../atlas/subsystems/targets.md#core-types)：查看 machine 与策略声明。
- [Triton codegen](../atlas/subsystems/codegen-triton.md#file-placement)：查看渲染器、候选与模板放置。
- [C++ codegen](../atlas/subsystems/codegen-cpp.md#module-inventory)：查看 FTT 发射与原生入口。
- [Review Radar](../atlas/radar.md#highest-fan-out)：定位值得检视的高扇出依赖模块。

<a id="next"></a>
## 下一步

继续阅读[ABI、自验证 v2 Artifact 与运行时隔离](04-abi-artifacts-and-runtime.md)，了解发射器必须向独立运行时交付哪些契约。
