# 分布式执行

FlagMega 中的分布是**编译器决策**，而不只是运行时包装。流水线提出一个分布（SBP + placement），
提交它，并把结果下降成 per-chip 的 buffer plan。artifact 记录分布；运行时执行它。

本页覆盖 NVIDIA 路径，这是已验证的分布式路径。

## 前置条件

- 带 **FlagCX** 的 FlagTree 构建，它需要 NCCL SDK。后端构建要求见
  [FlagTree 安装说明](https://github.com/flagos-ai/FlagTree/tree/ab48b423cc60668e0e8559645947f22a3781be43#readme)。
- 每个 rank 上都有 PyTorch。
- 一个支持你所请求 placement 的 target。

不带 FlagCX 的 FlagTree 构建仍可编译单芯片 artifact；但它无法执行多芯片 artifact。失败是
显式的，不是静默回退。

## 编译器做了什么

| 阶段 | 动作 |
| --- | --- |
| `propose-distribution` | 提出 SBP 与 placement 候选；每个候选都有身份。 |
| `auto-distributed` | 提交选中的候选（或默认值）。 |
| `propagate-*` 边界阶段 | 在分布之后传播布局与函数边界契约。 |
| `plan-function-memory` / `bufferize` | 规划 per-chip buffer 与 offset。 |
| `materialize-execution-functions` / `plan-memory-synchronization` | 物化执行函数与同步。 |
| `lower-transfer-pipeline-regions` | 下降 transfer pipeline；module 变成 `bufferized_tir`。 |

rdata 镜像是多芯片感知的：index v4 对有界 chunk 做哈希，标识按域分离的有序 chunk 表及其
几何，并要求每张表完整覆盖它的芯片段且无空隙、无重叠。审计 verify 所有 chunk；运行时映射
verify 它读取的那一段。

## 显式 placement

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm90 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

Placement 在分布提出之前应用，并参与候选身份。target 必须实现 `with_placement`，否则编译器
拒绝该标志。Placement 是物理契约；它不是给 launcher 的提示。

如果不传 `--placement`，target 的分布策略会提出 placement，选中的候选记录在 artifact 中。

## 分布式决策可 review

```sh
flagmega compile ... --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

一个分布候选携带它的 SBP、placement 与 cost identity。用 `select` + `stage --decisions` 选
一个，或编辑候选属性后 resume。[selection 工作流](edit-and-resume.md)与单芯片相同。

## 测试

分布式表面由 marker 覆盖，而不是靠假设：

| Marker | 含义 |
| --- | --- |
| `multi_gpu` | 需要跨多张物理 GPU 执行。 |
| `gpu_exclusive` | 需要一张没有其他活跃 CUDA context 的 GPU。 |
| `requires_flagcx` | 需要带 FlagCX 的 FlagTree 构建。 |
| `gpu` | 需要一张物理 GPU。 |

按 GPU 组串行跑多 GPU 测试，且不要在 `gpu_exclusive` 测试与别的 job 之间共享 GPU：

```sh
python -m pytest -m 'multi_gpu' -q
python -m pytest -m 'requires_flagcx' -q
```

默认 CI job 在托管 runner 上跑 CPU 套件，在自托管 runner 上跑 AMD GPU 套件。分布式改动
需要在支持 FlagCX 的机器上跑一次；只通过 CPU 不构成分布式路径的证据。

## 没有声称什么

- 不声称通用的多芯片加速。artifact 记录分布；性能结果属于某个被测配置。
- 跨芯片 device rendezvous 需要 cooperative grid residency 与显式的完成契约；本地 kernel
  退役并不证明另一颗芯片已经读完可复用的存储。
- peer-access program 需要独立的同步通道；初始版本拒绝无序的 device rendezvous，而不是
  靠猜。

改动分布式调度之前，先读[程序分区与完成](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)。

## 下一步

- [目标](../design/03-targets-and-codegen.md) —— target 负责什么。
- [流水线](../design/02-pipeline-and-selection.md) —— 分布在其中的位置。
- [基准测试](benchmarking.md) —— 如何报告多芯片结果。
