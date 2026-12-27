# Features

FlagTree includes the following main features:

- **Multi-backend support**
  FlagTree supports a wide range of hardware platforms and has been extensively tested across different hardware configurations. For more information, see [Supported hardware platforms](/getting_started/requirements.md#supported-hardware-platforms).
  In FlagOS 2.3 the integrated backend set covers NVIDIA (up to B200), AMD, Iluvatar, HYGON, T-Head, Enflame, Moore Threads, MetaX, Sunrise, KLX, SpacemiT, Tsingmicro, Huixi, EVAS Intelligence, Intellifusion, Damo Academy, and the ARM64 and x86 CPUs.
- **Triton 3.6 and 3.7 interface compatibility**
  FlagTree keeps the Triton 3.6 interface set that most of its backend branches are based on, and adds the Triton 3.7 interfaces required by the next plugin-fl release. Both interface sets are available in the same release, so operator libraries such as FlagGems run without implementation changes.
- **FlagMega**
  An end-to-end model-to-megakernel compiler released as v0.1: it compiles a full model into a single fused decode kernel for the batch-one decode path, on the NVIDIA, AMD, and Iluvatar backends. For more information, see [FlagMega](/FlagTree_overview/flagmega.md).
- **Three levels of compiler languages**
  FlagTree provides three levels of compiler languages tailored for different users:
  - TLE-Lite:
    - Design philosophy: Write once, run everywhere.
    - Core concept: By introducing high-level semantic hints rather than mandatory constraints, guide the compiler to perform heuristic optimization. It emphasizes backward compatibility, allowing developers to achieve cross-platform performance improvements with minimal code intrusiveness without disrupting the original Triton programming paradigm.
  - TLE-Struct:
    - Design philosophy: Architectural perception, fine tuning.
    - Core concept: Based on the hardware topological features, the backend is divided into clusters such as GPGPU and DSA, exposing a universal hierarchical parallel and storage structure. It allows developers to explicitly define the structured mapping relationship between computing and data (such as Warp Group control, pipeline orchestration), decoupling algorithmic logic from the physical implementation of specific hardware at the abstract level.
  - TLE-Raw:
    - Design philosophy: Native transmission, ultimate control.
    - Core concept: Break the abstract boundaries of DSL and support inline native code from vendors. It enables the direct generation of target instructions through the vendor's private compilation pipeline, bypassing the intermediate conversion overhead of general-purpose compilers and granting expert-level users absolute control over instruction scheduling, register allocation, and underlying synchronization primitives.
- **TLE-CPU**：TLE-CPU extends TLE's philosophy of layering hardware optimizations on top of `@triton.jit` to CPUs, providing a unified Triton programming model across Arm64, RISC-V, and x86 ISAs for edge-side inference. Correctness is shared across ISAs via plain Triton + LLVM, while per-ISA high-performance implementations are contributed separately and routed through FlagGems vendor dispatch. Arm64 is the first fully implemented backend with 6 TLE extension operations covering decode hotspots (GEMV, normalization, activation, attention), featuring self-managed OMP thread parallelism and tuning for significant decode performance gains.
- **FLIR**:
  FlagTree Linalg Intermediate Representation, which is a multi-backend unified intermediate layer that serves as the central hub for lowering TTIR Ext Triton extension intermediate representations (for example, Hints, Ops, and TLE) to hardware-specific dialect.
- **Common IR**
  A unified intermediate representation between Triton IR and the hardware backends: the `tile` dialect (`!tile.buf`, `!tile.tensor`) is lowered per backend (`CommonIRToTTGIR` on GPU builds, `CommonIRToHIVM` on Ascend, layout and async-copy passes on MetaX), so every backend shares one set of optimization passes. For more information, see [Use Common IR](/user_guide/use-common-ir.md).
- **Hints**:
  The topmost-level compiler language, tailored for beginners, providing lightweight performance optimizations without altering program semantics or underlying hardware behavior. Hints is fully backward-compatible with native Triton code.