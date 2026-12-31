# 接入硬件后端

先为一个架构、一个可执行模型做一个 target。
[实时 target 与扩展矩阵](matrix.md)展示了本 checkout 的内置 target、注册位置、源码位置、
placement 规则与 recipe。

## 共享的编译器与运行时边界

两条后端路线都复用 checkpoint 导入器、带类型的 Python IR（L1）、融合与 e-graph 重写，
以及静态 buffer 与同步规划（L2–L3）。编译器用通用的 `abi.package/v1` 执行包描述结果。
L5 的 `BaseCallGraphRuntime` 提供内存池、参数检查与调用调度。

| 边界 | 厂商接入 |
| --- | --- |
| L4 target | 机器与能力模型、合法 placement，以及打包、向量化、分布、TIR 与 bufferization 的策略。 |
| L4 codegen | 后端专属的合法 kernel catalog、启动事实、源码渲染，以及后端所需的任何 artifact section。 |
| L5 device HAL | 运行时设备属性与兼容性、JIT 选项、启动/资源校验，以及平台准备。 |
| L5 package adapter | 解析 artifact 的 package kind 与 target，并用已 verify 的 ABI 准备启动。 |
| L6 hosts | `CompilerHost` 组合 target 与 codegen 注册。`RuntimeHost` 组合 adapter 与 HAL。 |

[分层指南](../design/00-architecture.md)定义了允许的 import。
[ABI 与运行时指南](../design/04-abi-artifacts-and-runtime.md)描述了什么必须跨越
编译器到运行时的边界而存活。

## 选择后端路线

### Triton 与 TLE

对 FlagTree Triton 后端支持的设备使用这条路线。把 target 策略放在
`targets/<vendor>/<arch>/`，把平台 catalog 放在
`codegen/triton/catalogs/platforms/<vendor>/`。在该 catalog 中注册受支持的实现。把 kernel
与 renderer 放在它们的[算子类别](../design/03-targets-and-codegen.md#kernel-families)下，
并在下降之前描述内存、workspace、同步与启动要求。

在 `runtime/hal/<vendor>/` 中实现或复用厂商 `DeviceHal`。它的资源与编译契约覆盖设备专属
的准备，例如 cooperative launch 与 graph replay。内置路径产出生成的 Python 与独立编译的
program 源码。

```sh
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
flagmega query where --role template --platform nvidia/sm120 --category attention --json
flagmega query recipe add-microkernel --json
```

### C++ 与 FTT

对厂商 C++ 设备编译器或自定义 C++ 运行时使用这条路线。复用同一套 target 与共享 ABI。在
`codegen/cpp/ftt/include/ftt/arch/<vendor>/` 提供架构头文件，在
`codegen/cpp/templates/kernels/<category>/<family>/` 提供 kernel 模板。共享的 FTT 接口在
调用方拥有的内存上提供静态 shape 的向量与张量操作。

后端提前构建一个共享库。在 `runtime/backends/cpp/` 中集成库加载与分派，并把设备操作放在
`runtime/hal/<vendor>/`。用 `--codegen-backend cpp` 请求这条路线。支持的表达式文法与启动
ABI 见 [FTT 设计](../design/03-targets-and-codegen.md#ftt)。

## 设备拓扑

用 `--target` 显式选择编译器 target。target 的架构能力决定合法指令与资源上限。
`DeviceTopologyProfile` 控制某个具体设备的默认 cooperative placement 与分布代价模型。

| 平台 | 预设 |
| --- | --- |
| NVIDIA | `nvidia-h20-sxm`、`nvidia-h800-sxm`、`nvidia-rtx4090`、`nvidia-rtx5060ti`、`nvidia-rtx5090` |
| Ascend | `ascend-910b-20aic`、`ascend-910b-24aic`、`ascend-910c-24aic`（`ascend-910` 的默认） |

`--topology auto` 在这些平台上探测第一块可见设备。NVIDIA 检测要求 compute capability
精确匹配。NVIDIA Python target 接受 `DeviceTopologyProfile` 或其注册的 ID。

在实现了 `with_placement` 的 target 上，用 `--placement` 覆盖拓扑的默认 mesh。Placement
在分布提出之前生效，并参与候选身份。

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

[分布式工作流](../guides/distributed.md)描述 placement 与芯片间 collective。用矩阵或
`flagmega query target --json` 查找已注册的 target 名。

## 注册并验证一次接入

1. 实现机器与能力，并注册一个带策略版本的 target。用内置 target 作为资源契约与阶段钩子
   的参考。
2. 注册后端 catalog 与每个受支持的实现。为每个角色做 placement 查询，包括 HAL 与任何
   target 专属 pass。
3. 按需注册运行时 adapter 与 HAL。在所属子系统里加一个 CPU 可构造的编译测试与一个设备
   verification 测试。
4. 在其 stage 与 dialect 上 verify 编辑后的 checkpoint。verify 产出的可执行产物，然后
   运行负载，并在其声明的[数值契约](../design/05-numerics-and-gates.md)下检查与参考一致。
5. 在已初始化的 `flagmega opt` 运行中记录数值测量与基线之后，评估优化门禁。记录设备、
   FlagTree revision、基线、测量边界与每一次计时运行。

```sh
flagmega query recipe add-target --json
flagmega query where --role hal --platform nvidia/sm120 --json
flagmega query ext DeviceHal --json
flagmega lint --json
python scripts/generate_op_stubs.py --check
python -m pytest tests/targets tests/architecture/test_devices.py -q
flagmega artifact verify "$ARTIFACT" --json
flagmega opt gate --work-dir "$RUN" --stage s2 --json
```
