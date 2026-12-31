# 分布式执行

在 FlagMega 中，分布式切分是一项**编译器决策**，而不仅仅是运行时封装。编译流水线会提出分布候选（SBP + placement）、提交决策，并将结果 lower 为按芯片划分的 buffer 规划。artifact 会记录该分布方案，运行时则据此执行。

本文介绍已验证的 NVIDIA 分布式路径。

## 前置条件

- 使用 **FlagCX** 构建的 FlagTree（依赖 NCCL SDK）。后端构建要求请参阅 [FlagTree 安装说明](https://github.com/flagos-ai/FlagTree/tree/ab48b423cc60668e0e8559645947f22a3781be43#readme)。
- 每个 rank 上均已安装 PyTorch。
- 目标 target 支持你所请求的 placement。

未启用 FlagCX 构建的 FlagTree 仍可编译单芯片 artifact，但无法执行多芯片 artifact。该错误会显式抛出，不会静默回退。

## 编译器的工作内容

| Stage | 操作 |
| --- | --- |
| `propose-distribution` | 提出 SBP 与 placement 候选；每个候选都有唯一标识。 |
| `auto-distributed` | 提交所选候选（或默认候选）。 |
| `propagate-*` 边界 stage | 在分布决策后传播布局与函数边界契约。 |
| `plan-function-memory` / `bufferize` | 规划各芯片的 buffer 与内存偏移。 |
| `materialize-execution-functions` / `plan-memory-synchronization` | 物化执行函数并规划内存同步。 |
| `lower-transfer-pipeline-regions` | lower 传输流水线区域；模块转换为 `bufferized_tir`。 |

rdata 镜像具备多芯片感知能力：v4 索引对有界分块计算哈希，标识按域隔离的有序分块表及其几何结构，并要求每张表完整覆盖所属芯片区段，无间隙也无重叠。审计会校验所有分块；运行时映射会校验其实际读取的区段。

<a id="explicit-placement"></a>
## 显式指定 Placement

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm90 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

Placement 会在分布候选提议之前生效，并参与候选标识的构成。目标 target 必须实现 `with_placement`，否则编译器将拒绝该参数。Placement 是物理层面的契约，而非给启动器的参考提示。

如果不传入 `--placement`，目标的分布策略会自动提议 placement，并将最终选定的候选记录在 artifact 中。

## 分布式决策可审查

```sh
flagmega compile ... --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

每个分布候选都携带自身的 SBP、placement 与代价标识。你可以使用 `select` 搭配 `stage --decisions` 来选定候选，也可以编辑候选属性后继续编译。其[选择工作流](edit-and-resume.md)与单芯片场景完全一致。

## 测试

分布式能力通过显式测试标记覆盖，而非隐式假定：

| 标记 | 含义 |
| --- | --- |
| `multi_gpu` | 需要在多张物理 GPU 上执行。 |
| `gpu_exclusive` | 需要独占 GPU，不能存在其他活跃 CUDA 上下文。 |
| `requires_flagcx` | 需要包含 FlagCX 的 FlagTree 构建。 |
| `gpu` | 需要物理 GPU。 |

请按 GPU 集合串行运行多 GPU 测试，且不要让 `gpu_exclusive` 测试与其他作业共享同一张 GPU：

```sh
python -m pytest -m 'multi_gpu' -q
python -m pytest -m 'requires_flagcx' -q
```

默认 CI 会在托管 runner 上运行 CPU 测试集，在自托管 runner 上运行 AMD GPU 测试集。涉及分布式的代码变更必须在支持 FlagCX 的机器上实测；仅通过 CPU 测试不能作为分布式路径有效的依据。

## 未作声明的内容

- 不宣称普适的多芯片加速比。artifact 记录的是分布方案，性能表现只属于具体的实测配置。
- 跨芯片设备会合（device rendezvous）要求协作网格驻留（cooperative grid residency）与显式完成契约；本地 kernel 结束并不证明另一张芯片已读完可复用存储。
- 对等访问（peer-access）程序需要独立的同步通道；初始版本会直接拒绝无序的设备会合，而不是猜测同步语义。

修改分布式调度之前，请先阅读[程序分区与完成契约](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)。

## 下一步

- [Targets](../design/03-targets-and-codegen.md) —— target 负责的职责范围。
- [流水线与选择](../design/02-pipeline-and-selection.md) —— 分布式阶段在流水线中的位置。
- [性能基准测试](benchmarking.md) —— 如何规范报告多芯片评测结果。
