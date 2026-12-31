# 接入硬件后端

建议先从单一架构的 target 和一个可执行模型起步。[实时目标与扩展矩阵](matrix.md)列出了当前
代码仓库中的全部内置 target、注册入口、源码位置、placement 规则与扩展配方；[实时调度与决策树](schedules/index.md)展示各目标解析后的调度规则、决策树与融合策略；[特性与后端支持矩阵](../features/index.md)则逐项对比了各特性的硬件能力依赖与全后端支持现状。

## 共享的编译器与运行时边界

两条后端路线都复用了模型 checkpoint 导入器、带类型的 Python IR（L1）、融合与 e-graph 重写，
以及静态缓冲区与同步规划（L2–L3）。编译器通过通用的 `abi.package/v1` 执行包描述编译结果，
L5 层的 `BaseCallGraphRuntime` 则统一提供内存池管理、参数校验与调用调度。

| 分层边界 | 硬件厂商集成内容 |
| --- | --- |
| L4 target | 硬件机器与能力模型、合法的 placement 集合，以及 packing、vectorization、distribution、TIR 与 bufferization 策略。 |
| L4 codegen | 后端专属的合法 kernel 目录、launch 事实、源码渲染器，以及该后端所需的任意 artifact section。 |
| L5 device HAL | 运行时设备属性与兼容性检查、JIT 编译选项、launch/资源校验，以及平台初始化准备。 |
| L5 package adapter | 解析 artifact 的 package kind 与 target，并依据经校验的 ABI 准备 kernel 启动。 |
| L6 hosts | `CompilerHost` 组合 target 与 codegen 注册项；`RuntimeHost` 组合 package adapter 与 HAL。 |

允许的模块依赖关系见[分层架构指南](../design/00-architecture.md)；编译器到运行时边界
必须保留的契约见[ABI 与运行时指南](../design/04-abi-artifacts-and-runtime.md)。

## 选择后端路线

### Triton 与 TLE

如果目标设备已有 FlagTree Triton 后端支持，请选择此路线。将 target 策略放在
`compiler/targets/<vendor>/<arch>/`，将平台目录放在 `compiler/core/codegen/triton/families/platforms/<vendor>/`，
并在该目录中注册支持的实现。按[算子分类](../design/03-targets-and-codegen.md#kernel-families)组织
kernel 与渲染器，并在下降（lowering）之前明确描述内存、工作空间、同步与 launch 需求。

在 `runtime/hal/<vendor>/` 中实现或复用厂商 `DeviceHal`。其资源与编译契约涵盖协作启动
（cooperative launches）与计算图重放（graph replay）等设备相关准备逻辑。内置路径会生成
Python 源码以及可独立编译的程序源码。

```sh
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query where --role template --platform nvidia/sm120 --category attention --json
flagmega query recipe add-microkernel --json
```

### C++ 与 FTT

如果使用厂商 C++ 设备编译器或自定义 C++ 运行时，请选择此路线。它可以复用相同的 target 与
共享 ABI。需要在 `src/ftt/include/ftt/arch/<vendor>/` 下提供架构头文件，并在
`compiler/ops/<category>/codegen/cpp/templates/kernels/<family>/` 下提供 kernel 模板。共享 FTT 接口在
调用方持有的内存之上提供静态形状的向量与张量运算。

该后端会预先编译出共享库（AOT）。请在 `runtime/backends/cpp/` 中接入共享库加载与分派，并将
设备操作放在 `runtime/hal/<vendor>/`。通过 `--codegen-backend cpp` 启用此路线。支持的表达式
语法与 launch ABI 详见 [FTT 设计](../design/03-targets-and-codegen.md#ftt)。

<a id="device-topology"></a>
## 设备拓扑

请使用 `--target` 显式选择编译目标。target 的架构能力决定了合法指令与资源上限；而
`DeviceTopologyProfile` 则控制特定设备的默认协作 placement 以及分布代价模型。

| 平台 | 预设拓扑 |
| --- | --- |
| NVIDIA | `nvidia-h20-sxm`, `nvidia-h800-sxm`, `nvidia-rtx4090`, `nvidia-rtx5060ti`, `nvidia-rtx5090` |
| Ascend | `ascend-910b-20aic`, `ascend-910b-24aic`, `ascend-910c-24aic`（`ascend-910` 默认值） |

`--topology auto` 会在上述平台上自动探测首个可见设备。NVIDIA 自动探测要求计算能力
（compute capability）精确匹配。NVIDIA Python target 支持直接传入 `DeviceTopologyProfile`
实例或其已注册 ID。

在实现了 `with_placement` 的 target 上，可使用 `--placement` 覆盖拓扑默认的 mesh。placement
会在分布候选提案（distribution proposal）之前生效，并参与生成候选方案的标识。

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

关于 placement 与跨芯片集合通信，详见[分布式工作流](../guides/distributed.md)。可使用
扩展矩阵或 `flagmega query target --json` 查询所有已注册的 target 名称。

## 注册并验证接入

1. 在 `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 新增量化硬件档案，声明 `[compute]`
   （含 `max_blocks_per_unit` 及可选 `max_warps_per_block`）、`[[memory]]`、`[calibration]`、
   `[fusion]` 及实测 `[[schedule_rules]]` / `[[fusion_rules]]`，并用
   `flagmega opt tuning validate --file src/flagmega/compiler/targets/<vendor>/<arch>.toml` 校验。
2. 实现硬件机器与能力模型，并连同其策略版本号一起注册 target。可参考内置 target 的资源契约
   与阶段 hook 实现。
3. 注册后端目录以及每一项受支持的实现。使用 `flagmega query where` 查询各角色（含 HAL 及
   任意 target 专属 pass）的放置位置。
4. 按需注册运行时 adapter 与 HAL，并在所属子系统中补充一个可在 CPU 上构造的编译测试以及
   设备端验证测试。
5. 在对应 stage 与 dialect 边界验证编辑后的 checkpoint；验证生成的可执行 artifact，随后运行
   工作负载，并在声明的[数值契约](../design/05-numerics-and-gates.md)下检查与参考实现
   的一致性。
6. 在已初始化的 `flagmega opt` 运行中完成数值测量与基线记录后，再评估优化门禁。务必完整记录
   设备型号、FlagTree revision、基线、测量边界以及每一次计时运行的结果。

```sh
flagmega query recipe add-target --json
flagmega query where --role hal --platform nvidia/sm120 --json
flagmega query ext DeviceHal --json
flagmega lint --json
python scripts/generate_op_stubs.py --check
python -m pytest src/flagmega/compiler/core/targets/tests tests/architecture/test_devices.py -q
flagmega artifact verify "$ARTIFACT" --json
flagmega opt gate --work-dir "$RUN" --stage s2 --json
```
