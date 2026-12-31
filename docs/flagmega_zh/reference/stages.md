# 编译阶段

编译从 `imported` checkpoint 开始。每个 IR 阶段都会生成一个可检查、可验证、可编辑并可恢复继续的 Python checkpoint。运行 `python -m flagmega query stage --json` 可查看阶段图与源码位置。

| 阶段 | 输出方言 | 完成的工作 |
| --- | --- | --- |
| `canonicalize` | `high_level` | 移除未使用的函数并去重常量表达式。 |
| `refine-buckets` | `high_level` | 将符号维度细化为所选 shape-bucket 的边界。 |
| `rewrite-graph` | `high_level` | 分解复杂算子并运行目标已注册的图重写规则。 |
| `plan-layout` | `high_level` | 提议并应用向量化与权重打包方案。 |
| `distribute` | `high_level` | 跨函数边界传播布局，冻结常量并求解放置与切分方案。 |
| `fuse-regions` | `high_level` | 融合分布式算子与 epilogue，敲定只读 recipe 并提议 TIR 变体。 |
| `lower-tir` | `semantic_tir` | 将选定变体降级为带类型的 TIR，并规范化打包后的权重。 |
| `schedule-kernels` | `semantic_tir` | 规划存储对齐、降级 subspan、选择 microkernel 并规划执行 program。 |
| `bufferize` | `bufferized_tir` | 规划内存放置并分配缓冲区。 |
| `schedule-sync` | `bufferized_tir` | 物化执行函数、调度同步并降级数据传输流水线。对应的 checkpoint 阶段为 `bufferized_tir`。 |
| `emit-code` | `artifact` | 通过所选后端生成可执行代码并写出 artifact section。 |
| `package` | `artifact` | 使用 artifact 读取器验证 manifest、ABI 与负载数据。 |

<a id="reviewing-selections"></a>
## 审阅决策点

四个审阅阶段为 `plan-layout`、`distribute`、`fuse-regions` 和 `schedule-kernels`。使用 `--stop-after` 获取候选 checkpoint，用 `flagmega candidates` 查看候选项，再用 `flagmega select` 写出带哈希绑定的决策计划，最后通过 `flagmega stage --decisions` 传入该计划。

对于布局阶段，重新进入 `plan-layout` 以应用向量化并查看打包候选项；重新进入 `distribute` 或 `schedule-kernels` 以在同一边界物化待定决策；在运行 `lower-tir` 时应用融合决策。从待定 checkpoint 恢复编译会自动应用其记录的决策。

`flagmega compile --emit-executable` 会在同步阶段之后执行两个 artifact 阶段。你也可以对已同步的 Python checkpoint 运行 `flagmega stage emit-code`，再对生成的 artifact 目录运行 `flagmega stage package`。

另见 [CLI 参考](cli.md) 与 [编辑与恢复](../guides/edit-and-resume.md)。
