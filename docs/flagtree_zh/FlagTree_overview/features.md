# 特性

FlagTree 包含以下主要特性：

- **多后端支持**
  FlagTree 支持广泛的硬件平台，并已在不同硬件配置下进行了大量测试。更多信息请参见[支持的硬件平台](/getting_started/requirements.md#supported-hardware-platforms)。
  在 FlagOS 2.3 中，已集成的后端包括 NVIDIA（最高支持 B200）、AMD、天数智芯、海光、平头哥、燧原、摩尔线程、沐曦、曦望、昆仑芯、进迭时空、清微、辉羲、奕行智能、云天励飞、达摩院，以及 ARM64 与 x86 CPU。
- **Triton 3.6 与 3.7 接口兼容**
  FlagTree 保留了多数后端分支所基于的 Triton 3.6 接口集，同时新增 plugin-fl 下一版本所需的 Triton 3.7 接口。两套接口在同一次发布中并存，FlagGems 等算子库无需修改实现即可运行。
- **FlagMega**
  以 v0.1 发布的端到端模型到 megakernel 编译器：把完整模型编译成单个融合的 decode kernel，面向 batch-one decode 场景，支持 NVIDIA、AMD 和天数后端。更多信息请参见 [FlagMega](/FlagTree_overview/flagmega.md)。
- **三级编译器语言**
  FlagTree 针对不同用户提供了三级编译器语言：
  - TLE-Lite：
    - 设计理念：一次编写，到处运行。
    - 核心理念：通过引入高层语义提示而非强制性约束，引导编译器进行启发式优化。它强调向后兼容性，使开发者能够以最小的代码侵入性实现跨平台性能提升，而不会破坏原有的 Triton 编程范式。
  - TLE-Struct：
    - 设计理念：架构感知，精细调优。
    - 核心理念：基于硬件拓扑特征，将后端划分为 GPGPU 和 DSA 等集群，暴露通用的分层并行和存储结构。它允许开发者显式定义计算与数据之间的结构化映射关系（如 Warp Group 控制、流水线编排），在抽象层面将算法逻辑与特定硬件的物理实现解耦。
  - TLE-Raw：
    - 设计理念：原生传递，极致掌控。
    - 核心理念：打破 DSL 的抽象边界，支持内联厂商原生代码。它能够通过厂商的私有编译管线直接生成目标指令，绕过通用编译器的中间转换开销，为专家级用户提供对指令调度、寄存器分配和底层同步原语的绝对控制。
- **TLE-CPU**：TLE-CPU 将 TLE 在 `@triton.jit` 之上分层硬件优化的理念扩展到 CPU，在 Arm64、RISC-V 和 x86 指令集上提供统一的 Triton 编程模型，用于端侧推理。正确性通过纯 Triton + LLVM 在各指令集间共享，而各指令集的高性能实现则单独贡献，并通过 FlagGems 厂商调度进行路由。Arm64 是首个完全实现的后端，具有 6 个 TLE 扩展操作，覆盖解码热点（GEMV、归一化、激活、注意力），具备自管理的 OMP 线程并行和调优能力，可显著提升解码性能。
- **FLIR**：
  FlagTree Linalg 中间表示，是一个多后端统一的中间层，作为将 TTIR Ext Triton 扩展中间表示（例如 Hints、Ops 和 TLE） lowering 到硬件特定方言的中心枢纽。
- **Common IR**
  位于 Triton IR 与各硬件后端之间的统一中间表示：`tile` 方言（`!tile.buf`、`!tile.tensor`）按后端分别下降（GPU 构建走 `CommonIRToTTGIR`、昇腾走 `CommonIRToHIVM`、MetaX 走布局与异步拷贝编译遍），使各后端共享同一套优化编译遍。更多信息请参见[使用 Common IR](/user_guide/use-common-ir.md)。
- **Hints**：
  最顶层的编译器语言，专为初学者设计，提供轻量级的性能优化，无需改变程序语义或底层硬件行为。Hints 与原生 Triton 代码完全向后兼容。
