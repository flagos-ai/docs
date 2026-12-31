# 分阶段流水线、重写与选择

**收获与耗时。** 读完这 14 分钟，你将能够定位某个阶段的契约，分清「重写」与「提交一次选择」
之间的区别，并在续跑之前评审一个被编辑过的 checkpoint。

**前置条件。** 先读[核心 IR 与 dialect](01-ir-and-dialects.md)。想动手跑命令，用
[编辑与续跑指南](../guides/edit-and-resume.md) 准备一个可信的 checkpoint 和工作目录。

![46 阶段白盒流水线与独立编译器门禁](../assets/diagrams/staged-pipeline-gates.svg)

在当前修订中，注册表包含 46 个共享的具名阶段和 9 个目标扩展阶段。目标会解析出适用于
自己这次编译的路径。当前顺序、状态与 dialect 见[阶段参考](../reference/stages.md)，
或用 `flagmega query stage` 查询。

## 负责范围与非目标

| 所有者 | 负责 | 不负责 |
| --- | --- | --- |
| 阶段注册表 | 具名的输入与输出状态、兼容输入、pass 入口 | 后端启动实现 |
| 重写引擎 | 模式合法性、等价类、抽取与诊断 | 评审者批准或基准数据 |
| 目标扩展 | 在声明的插入点上的硬件特定变换 | 通用流水线核心的导入方向 |
| 选择 | 候选项身份、默认或显式决定及其理由 | 代替用户生成重写 checkpoint 源 |

## 关键权衡与不变量

### 阶段分组与校验

导入产出 `high_level` IR。早期 pass 会绑定 shape bucket、分解算子，并在传播函数边界
布局之前提出向量化与打包方案。分布阶段选择归属、显式 reshard 与通信。随后 TIR 选择、
下降、microkernel 选择、内存放置、分配与同步一起产出 `bufferized_tir`。

pass 管理器会校验输入结构、检查被接受的阶段与 dialect、运行变换、校验输出与目标
不变量，并记录 provenance。`--require-adapter-free` 会在声明了该检查的阶段核对 adapter
清单。`compile` 运行这些分组，`stage` 运行单次转移，`resume` 或 `replay` 从给定的
checkpoint 继续。`--stop-after` 接受阶段名、分组名或输出状态。在可执行产物发射之前
停止的编译会产出 `compiler_ir` artifact。用 `--work-dir` 配合 `--dump-flags` 可以查看
pass dump 与诊断信息。

### 等价与抽取

带类型的重写规则可以向 e-graph 中加入等价形式。饱和过程会探索这些形式，CP-SAT 抽取
则按声明的代价模型选出一张无环图。这只是流水线中的一件工具。在编辑必须保留 region
副作用、或需要同时作用于多个输出时，有序数据流重写同样适用。

评审一条规则时，先在当前生效的数值契约下确认等价性，再看代价模型。对抽取而言，即使
多个等价选择共享同一个子表达式，被选中的图也必须保持类型正确且无环。

### 提议、评审、提交

向量化、打包、分布、TIR 变体与 microkernel 都有具名的提议点。提议携带候选数据与
标识符。消费阶段把兼容的选择提交到一个新的 checkpoint。评审一次覆盖时，对照原始
提议点、它的兼容性，以及 selection plan 中记录的证据。

`--require-review` 会在选择点停下，退出码 30。在运行消费阶段之前，把候选 checkpoint
交出去做决定。手握一个预选边界时，正是这个兼容的阶段状态让之后的续跑成为可能。

### 停下、编辑、续跑

给定 `CHECKPOINT` 中可信的模型路径和可写的 `WORK_DIR`，在分布提议处停下并检查
得到的边界。

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py" --json
```

要记录一个决定，用 `flagmega select` 加上 `candidates` 显示的提议点与候选 ID，然后把
得到的 plan 通过 `--decisions` 传给 `flagmega stage auto-distributed`。若要做结构性
修改，复制并编辑发射出来的 Python checkpoint。把它交回编译器之前，先校验编辑后的
状态与 dialect。

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribution_candidates --expect-dialect high_level
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
flagmega resume --input "$WORK_DIR/edited.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"
```

在接受新 artifact 之前先评审语义 diff。对计算图的任何改动都保留在 Python IR 里，
这样编译器可以校验它们并重算依赖的决策。

## 打包与分布

- `HoistCallInvariantExpressions` 把作用于相同不可变 SSA 参数的纯表达式提升到其
  调用者。`LiftConstantParameterExpressions` 证明所有调用点（包括嵌套包装）上的定长
  不可变输入。它会为每个调用者单独计算表达式，即使权重不同也是如此，并细化公共的
  被调函数 ABI。`constant_parameters_lifted` 边界在冻结之前暴露这些表达式。
- `PackResultProducers` 把 embedding 特征打包移到查找表一侧，并让 rotary-table 生产者
  产出向量结果。共享的标量消费者和单次位置读取保持可见。加宽元素可能把一个向量包
  在同一逻辑轴上拆成两个分量。表示抽取规则对等价操作偏好打包结果，包括 tuple 字段
  与 view。它的偏好与物理代价模型无关。`LowerVectorizationContracts` 保留合法的
  字节 view 链。
- `pre-distribution-freeze` 在不加载权重的情况下，把确定性的常量岛外提为不透明的
  `const_asset` 叶子。求解器仍然选择运行时布局与 reshard 边。`post-distribution-thaw`
  用选定的边界类型和显式 Boxing 恢复普通表达式。CSE、常量提升与最终冻结一起收口
  生成的只读 recipe。通用重写尊重被冻结的边界。
- 分布 provider 推断正向与反向类型关系。每个反向 tuple 都必须在前向推断中精确复现
  所请求的输出。一个单调 worklist 在 CP-SAT 之前触达生产者与消费者的布局。保持
  SplitStage 的坐标顺序，并把 `SBPPartial.axes` 当作所有者集合。旧提议保留其已保存的
  选择。
- 代价模型使用逐芯片带宽，按执行 block 轴缩放本地流量，并用最繁忙的分片保持带
  mask 与 ragged 的归属。共享不可变 view 与多结果发布可以每次调用只共享一次完成
  代价。部分归约与独立生产者各自保留自己的价格。若布局与解析代价兼容，求解器可以
  对一对私有的打包 MatMul/AddNormStats 联合定价。在设备上验证被选中的 plan 时，要
  考虑 buffer 复用屏障以及后续的融合。
- `fuse-attention-gate` 在冻结常量之前，用选定的分布式类型构造私有的门控合并。
  之后的分布式融合 pass 也能识别旧的可续跑 checkpoint。在不中断的编译过程中，分析
  管理器可以复用已证明未变的提议，而续跑会构造一个全新的管理器。

## 代码强制的护栏

```sh
flagmega lint --rule arch/layer-dag --rule taxonomy/transform-verb-prefix --json
flagmega query stage --json
flagmega query stage propose-distribution --json
flagmega query deps passes --json
```

阶段查询会报告输入与输出状态、dialect、目标扩展以及源码位置。用这些字段去测试改动
真正生效的那个边界。

## 深入阅读

- [Pass 与阶段](../atlas/subsystems/passes.md#module-inventory)——阶段与 pass 的定义。
- [重写引擎](../atlas/subsystems/engines.md#subpackage-dependencies)——规则与抽取器的依赖。
- [Review Radar](../atlas/radar.md#highest-complexity-functions)——定位值得评审的密集 pass 逻辑。

## 下一步

读[目标与 codegen](03-targets-and-codegen.md)，看候选项从哪里来，以及被选中的实现
如何变成源码。
