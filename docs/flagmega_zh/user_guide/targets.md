# Targets（目标）

target 不只是一个芯片名称。它持有机器模型以及将架构无关图转化为物理计划的整套策略：工作如何切分、数值如何打包、提出哪些实现、buffer 如何分配、以及由哪个代码生成后端产出结果。

每次编译器调用通过 `--target` 选择一次 target；默认为 `nvidia-sm90`（方便起见），脚本中请显式传入。

## Target 矩阵

| Target | 架构 | 典型硬件 | 代码生成平台 |
| --- | --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 | NVIDIA |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 | NVIDIA |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 系列（如 5060 Ti） | NVIDIA |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 | AMD |
| `amd-gfx1201` | RDNA4 | RX 9070 | AMD |
| `iluvatar-bi-v150` | BI-V150 | 天数智芯 BI-V150 | Iluvatar |
| `ascend-910` | Ascend 910 | 昇腾 910B / 910C | CANN + torch-npu |
| `esp32-p4` | ESP32-P4 微控制器 | 乐鑫 ESP32-P4（边缘部署） | ESP-IDF / TLE micro |

已注册的名称是权威的：`python -m flagmega --help` 会列出 `--target` 的可选值。存在于其他 FlagTree 版本但不在当前构建中的 target 名称仍然是错误，不会被当作别名。

## Target 拥有的策略

| 策略 | 决策内容 |
| --- | --- |
| Capability | 寄存器/共享内存/向量限制，lowerer 必须遵守的执行事实。 |
| Implementation model | 存在哪些 kernel 实现及其成本。 |
| Vectorization | 候选 lane 几何以及最终选择。 |
| Packing | 权重与激活如何打包，包括融合布局。 |
| Distribution | SBP/placement 候选以及最终分布方案。 |
| Selection | 每个决策点的候选集合与默认值。 |
| Bufferization | 分配策略与默认优化级别（）`fast` 或 `optimized`)。 |
| TIR selection/lowering | 选择哪个 TIR 变体以及如何 lower。 |
| Microkernels | 提出并选择哪些微内核候选。 |
| Codegen backend | 产物是否可以 Triton 或 C++ 形式导出。 |

正因为 target 拥有这些策略，两个不同 target 可以从同一份导入 IR 产出实质不同的产物——这是预期行为。跨 target 的数值比较必须使用相同的数值 profile，并在各自 target 的契约内比较。

## 普通 decode 与 roofline 选择

符合条件的单卡 BF16 与 FP16 decode 图使用独立 CTA 任务执行投影、普通 split-KV attention 启动、以及本地贪心采样器。编译器在选择执行域之前，会比较协作式 barrier 的估算成本与普通启动和访存成本。在 Hopper 上，可离线打包的 BF16 投影倾向于使用协作式执行，因为其 TMA 流水线更高效地流式加载权重，融合 kernel 避免了启动之间排空 GPU wave。在 target 支持时，BF16 与 FP16 可对多行逻辑投影使用 Tensor Core GEMM。

内置的 NVIDIA 与 RDNA 实现模型使用拓扑、tile 几何、cache 驻留、寄存器与共享内存对合法 TIR 候选排序。经显式审阅的协作式默认值保留其优先级顺序。有损激活再量化仍可通过显式选择启用。roofline 分数用于指导选择，属于估算值。报告性能前请在目标设备上实测所选产物。

## 量化权重能力

Triton 可在 `amd-gfx1100` 上通过软件反量化 SIMT 降低 GGUF 块缩放投影与 GLU。原生 FP8 投影存储仍需要 target 具备 FP8 能力。当分区稀疏专家下投影使用动态 FP8 激活量化时，同样需要该能力。BF16 与 FP16 权重可使用 `activation_quantization="none"` 运行在 `amd-gfx1100` 等 target 上。SM90 路由 bank gate/up 与 down kernel 以及共享专家 SwiGLU kernel 需要 NVIDIA PTX。这些候选仅在注册了相应 kernel 并声明所需能力的 target 上可用。

## Placement

支持显式 placement 的 target 可通过 `--placement` 配置：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm120 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

target 必须实现 `with_placement`；否则编译器抛出 `Target ... does not support explicit placements`。placement 在分布提案之前应用，并参与候选身份，因此它改变的是决策本身，而不仅仅是启动几何。

## 选择点（selection points）

部分阶段是**选择点**:它们产出候选与默认值，并记录被选中的候选。你无需编辑图即可查看并覆盖这些选择。

```sh
flagmega candidates "$WORK_DIR/distribution_candidates.py"
flagmega select "$WORK_DIR/distribution_candidates.py" \
  --point <point-id> --candidate <candidate-id> \
  --rationale "measured better on this card" \
  --output "$WORK_DIR/selection.json"
flagmega stage auto-distributed --input "$WORK_DIR/distribution_candidates.py" \
  --target nvidia-sm120 --decisions "$WORK_DIR/selection.json" \
  --output "$WORK_DIR/distributed.py"
```

`candidates` 列出每个点的 id、类型、所有者、默认值、当前选择和备选。`select` 写出绑定到候选身份的方案，不会修改 IR；该方案由 `stage --decisions` 消费。`--require-review` 让选择点抛出 `ReviewRequired` 而非提交——这是人工或 agent 审阅关口的钩子。

### 每 kernel 启动几何

当 target 能为 kernel 已审阅的执行几何证明出合法替代方案时，`propose-tir` 会记录一个 `launch.<node>` 点。内置 roofline 策略保留实现自带的几何，除非 target 声明的替代方案能将估算周期至少降低 2%。显式几何仅改变 `num_warps`(`[1, 32]` 内的 2 的幂)、`maxnreg`(`[8, 256]` 内的 8 的倍数)和 `max_ctas`（动态执行 mesh 下更小的 CTA 上限）。

`lower-tir` 在分布冻结后应用所选几何，因此它改变的是 kernel 的启动方式，而非 kernel 拥有的数据。`ScheduleGeometry` 是 v2 IR 中表示 tile、split、warp、传输与 staging 选择的结构；其可选的 `StagedTaskLaunchRecipe` 描述任务域与每 SM 驻留数。现有 `LaunchGeometry` v1 检查点保留原始字段与 schema。

NVIDIA Python target 接受 `DeviceTopologyProfile` 或其注册 ID。该 profile 设置默认协作式 placement 与分布成本模型；target 的 ISA 能力仍指定合法的指令与资源限制。

## 代码生成后端

后端是产物的属性，而非调用进程的属性：

| 后端 | 参数 | 输出 | 说明 |
| --- | --- | --- | --- |
| Triton（默认） | `--codegen-backend triton` | `generated_kernels.py` 及嵌入的程序源码 | 使用 TLE 做同步与共享内存。 |
| C++ | `--codegen-backend cpp` | C++ 源码与编译后的共享库 | 基于 FTT（C++20 头库）构建；库作为哈希段存放。 |

两者消费**同一份包描述符**:buffer 规划、调用 ABI、事件调度、索引/谓词代数。一个包完全属于某一个后端；没有 C++ 模板的 kernel 族会在编译时报错，而非静默回退。

C++ 路径在 BI-V150 上完成验证：完整 28 层 Qwen3-1.7B decode 模型在 9-token 与 47-token 贪心生成下，与 Triton 路径输出 token 完全一致。这是正确性结果，不是跨后端性能结论。

## 新增 target

新增 target 通常需要：

1. 机器/能力描述。
2. 一个 `PyFttTarget` 子类，包含 `name`、`policy_version` 以及代码生成平台/架构。
3. 分布、向量化、打包、选择、bufferization 与 TIR 的策略对象。
4. 在 `targets/__init__.py` 中注册。
5. 在 `tests/targets/` 下添加测试，包括可在 CPU 上构造的编译以及 target 专属验证。

## 下一步

- [IR](ir.md) — target 策略所 lower 的带类型 Python IR。
- [Pipeline](pipeline.md) — target 策略运行的各个阶段。
- [CLI 参考](../references/cli.md) — `--target`、`--placement`、`candidates`、`select`。
