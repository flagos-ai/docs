# TLE-Lite, TLE-Struct, and TLE-Raw

This section introduces TLE-Lite, TLE-Struct, and TLE-Raw and how they are handled in the compilation process.

## TLE-Lite, TLE-Struct, and TLE-Raw introduction

TLE-Lite, TLE-Struct, and TLE-Raw are the compiler languages, located in the middle layer of the AI ecosystem. The upper layer connects AI frameworks through graph compilers and operator libraries, while the lower layer connects to various hardware runtimes.

The following diagram demonstrates the location of TLE-Lite, TLE-Struct, and TLE-Raw in the AI ecosystem.

![alt text](../../assets/images/three-level-tle.png)

These three compiler languages provide different levels of performance optimizations for different users:

- TLE-Lite allows users to modify existing Triton kernels with minimal changes, while being compatible with various hardware backends. It can be used by algorithm engineers in quick optimization scenarios.
- TLE-Struct allows users to explicitly defines structural mapping between computation and data for different clusters with different hardware architectures, such as GPGPU and DSA. It can be used by developers who have a certain understanding of characteristics and optimization of targeted hardware.
- TLE-Raw allows users to directly modify vendors' native programming languages. It can be used by developers who have a good understanding of targeted hardware. These developers are mainly the performance optimization experts.

Hints, TLE-Lite and TLE-Struct will eventually lower to LLVM (Low Level Virtual Machine) IR (Intermediate Representation) through FLIR (that is, FlagTree IR), while TLE-Raw will lower to LLVM IR through the corresponding compilation pipeline of the language, such as the vendor's private compiler. Finally, they will be linked together to jointly generate a complete kernel for the runtime to load and execute.

Low-level inter-GPU and inter-node communication is also split by level: the distributed primitives of TLE-Lite and TLE-Struct perform cross-device communication through FlagCX, while TLE-Raw is lower level, sitting at the same level as Raw, and provides device-side communication interfaces directly through NVSHMEM, which is used only for NVIDIA GPUs. On the HCU backend, FlagCX/RDMA transfers additionally depend on the SHCA interfaces selected by each rank being mutually reachable; see [Use TLE-Lite](/user_guide/use-tle-lite.md) for the interface-selection guidance.

The following diagram illustrates the TLE-Raw's compatibility with existing DSLs (TileLang and cuTile) as well as essential libraries and tools (PyCUDA and MLIR Pybind), and also the location in the AI ecosystem.

![alt text](../../assets/images/tle-raw.png)

For how to use TLE, see [Use TLE-Lite](/user_guide/use-tle-lite.md), [Use TLE-Struct](/user_guide/use-tle-struct.md), and [Use TLE-Raw](/user_guide/use-tle-raw.md).

## TLE in the compilation process

- Purpose and scope
  - Extends Triton with explicit shared and tensor memory management, asynchronous data movement via Tensor Memory Accelerator (TMA), and pipeline control optimized for NVIDIA Hopper-class GPUs for now.
  - Frontend APIs live under `tle` and lower into custom MLIR dialect and processed by passes under `tle`.
- Frontend DSL layer (Python)
  - `tle.language.core` overrides key `tl` builtins to attach extra attributes (for example, "tt.load.async") and the `buffered_tensor` handles representing shared or tensor memory allocations (core.py) are returned. For example, the key `tl` builtins are `load`, `alloc`, `copy`, `local_load`, `local_store`, and loop helpers.
  - GPU-specific helpers in GPU define layouts (`swizzled_shared_layout`, `nv_mma_shared_layout`, and so on.), scopes (`smem`, `tmem`), and `buffered_tensor` semantics. These semantics wrap IR memdesc types while keeping Triton-style type checking.`
  - Users import these symbols (for example, `tle.alloc`, `tle.copy`, `tle.pipeline`) inside `@triton.jit` kernels to allocate SMEM tiles, launch async copies, or orchestrate staged loops.
- Semantic validation
  - `TLESemantic` in `semantic.py` runs alongside Triton’s semantic layer. It validates shapes, dtypes, and copy compatibility before lowering, providing early error messages and adapting constexpr inputs.
  - Semantic helpers call into custom builder hooks (exposed through the C++ bridge) to emit `LocalAllocOp`, `TMACopyOp`, and so on., ensuring Python APIs map 1:1 to TTIR constructs.
- TLE-Raw and EDSL Layer
  - TLE-Raw (raw) exposes a lightweight clang/LLVM-based EDSL (third-party programming language) for writing dialect-specific intrinsics directly. Decorators such as `@dialect(name="cuda")` route through `CUDAJITFunction`, while `@dialect(name="mlir")` builds LLVM IR from Python ASTs via `EdslMLIRJITFunction`, enabling backend developers to prototype kernels or helper ops outside the high-level Triton syntax.
  - The TLE-Raw runtime (`call()` helper) materializes `tle::DSLRegionOp` nodes whose bodies are later inlined by passes.
- C++ bridge and dialect
  - `triton_tle.cc` registers additional builder methods (creating encoding attributes, memdesc types, TMACopy ops, DSL regions) onto Triton’s `TritonOpBuilder`, and wires new passes plus raw IR helpers into Python through `pybind11`.
  - The MLIR dialect resides in the dialect directory, encompassing IR definitions and Analysis, Conversion, and Transforms infrastructure that mirrors upstream Triton conventions.
- Pass and lowering pipeline
  - Pass registrations are defined in `Passes.td` and exposed as Python APIs, including `add_early_assign_memory_space`, `add_lower_async_load`, `add_lower_tma_copy`, `add_tle_convert_arg_to_memdesc`, `add_tle_dsl_region_inline`.
  - Key transformations:
    - Early Assign Memory Space rewrites tensors tagged with `tt.memory_space="shared_memory"` into explicit local alloc and store sequences and removes the attribute, and exposes concrete SMEM ops (`TleEarlyAssignMemorySpace.cpp`) for subsequent passes.
    - Lower Async Load looks for loads marked with "tt.load.async" (set by `tle.load`) and converts them into Hopper-style async copy plus commit or wait chains that feed `LocalLoadOps`. It also deduplicates redundant allocations (`TleLowerAsyncLoad.cpp`).
    - Lower TMA Copy lowers high-level `TMACopyOp` (emitted by `tle.copy` with tensor descriptors) into NVIDIA TMA intrinsics, handling both GM→SMEM and SMEM→GM directions with barrier management (`TleLowerTmaCopy.cpp`).
    - Convert Arg To MemDesc materializes memdesc-compatible operands and results within DSL regions by inserting temporary local alloc and load sequences. This allows generic Triton passes to reason about these operands and results (`ConvertArgToMemDesc.cpp`).
    - DSL Region Inline splices `tle::DSLRegionOp` bodies back into surrounding CFG (Control Flow Graph) blocks, replacing yields with branches once TLE-Raw kernels are lowered (`DSLRegionInline.cpp`).
- Backend distribution
  - Backend-specific logic currently targets NVIDIA (see `nvidia` and the use of `triton::nvidia_gpu` intrinsics inside passes). Other hardware backends can be added by reusing the TLE-Raw DSL and pass hooks and implementing their own lowering passes and encodings under `third_party/<backend>/backend/compiler.py`. This extension mechanism is similar to how HINTS are dispatched.
  - Pass wrappers exported from `triton_tle.cc` let each backend opt into only the passes it supports when assembling its pipeline. For example, NVIDIA enables TMA lowering while another backend might stop after memory-space tagging.
- Testing and examples
  - Integration tests under `tle` cover end-to-end kernels for pipeline loops, GEMM, and TMA copies. These tests ensure alignment between Python APIs, semantic checks, and passes.
  - Developers can run `python/test/tle/run_tests.py` after modifying either the Python DSL or MLIR passes to catch regressions quickly.
- Extending TLE
  - New APIs should mirror the established pattern: add Python surface ops with semantic validation → expose necessary builder hooks → create and extend dialect ops → add lowering passes and register them for backends.
  - Centralize layout and scope abstractions in `types.py` to enable toggling future hardware (for example, tensor memory) without touching users' code, and document any new passes in `Passes.td`.

## Common IR

Common IR is the intermediate layer that FlagTree places between the Triton IR produced by the TLE front ends and the hardware dialect of each backend. TLE-Lite, TLE-Struct and TLE-Raw keep their buffer, view and pipeline semantics in Common IR instead of lowering them straight into one vendor dialect, so a backend receives the memory hierarchy, the engine binding and the synchronization intent explicitly.

![Common IR architecture diagram](../../assets/images/flagtree-common-ir-architecture.png)

The dialect is defined in [FLIR](https://github.com/flagos-ai/flir) under the name `tile`, and it encodes:

- **Memory hierarchy**: GM, L1, L0A, L0B, L0C and UB on DSA, plus the global, shared, local and register spaces on GPU.
- **Engine binding**: Cube, Vector, MTE2 and MTE3.
- **Data layout**: ND and NZ fractal.
- **Buffer policy**: single and double buffer.
- **Cross-engine synchronization**: `tile.set_flag`, `tile.wait_flag` and `tile.pipe_barrier`.
- **Asynchronous compute**: `tile.cube_launch` and `tile.cube_wait`.

Two types carry the data:

|Type|Meaning|
|---|---|
|`!tile.buf<[shape], dtype, space>`|A mutable buffer allocated in a specific memory space.|
|`!tile.tensor<[shape], dtype, space>`|An immutable view of data in a memory space, typically the result of `tile.to_tensor` or `tile.load`.|

The dialect carries the following operations:

|Operation|Purpose|
|---|---|
|`tile.alloc`|Allocate a buffer in a specific memory space.|
|`tile.subview`|Extract a sub-view from a buffer.|
|`tile.gm_offset`|Compute a global-memory offset with multi-dimensional strides.|
|`tile.copy`|Copy between memory regions, with optional layout conversion.|
|`tile.load` / `tile.store`|Load from global memory to local memory, and store back.|
|`tile.to_tensor` / `tile.store_tensor`|Convert a buffer to a ranked tensor value, and store a tensor value into a buffer.|
|`tile.vec_fill`|Fill a buffer with a scalar value on the Vector engine.|
|`tile.cube_launch` / `tile.cube_wait`|Launch an asynchronous matrix multiply on the Cube engine, and wait for it.|
|`tile.reduce` / `tile.elemwise` / `tile.broadcast` / `tile.cast`|Reduce along an axis, element-wise math, broadcast and type conversion.|
|`tile.set_flag` / `tile.wait_flag` / `tile.pipe_barrier`|Cross-engine flags and the intra-engine pipeline barrier.|
|`tile.set_layout`|Require a layout for a tensor value.|

Each backend converts Common IR into its own dialect before its normal pipeline continues:

|Backend|Conversion|
|---|---|
|GPU builds|`CommonIRToTTGIR` turns `tile.alloc` into `ttg.local_alloc` with a `!ttg.memdesc` result and resolves the temporary buffer bridges; see the "Optional GPU Common IR lowering" section below.|
|Ascend|`CommonIRToHIVM` rewrites `tile.alloc` to `memref.alloc`, `tile.copy` to `hivm.copy`, `tile.load` / `tile.store` to `hivm.load` / `hivm.store`, and the synchronization operations to HIVM synchronization.|
|MetaX|Common IR passes for explicit layouts, asynchronous-copy coalescing, asynchronous-group lowering and shared-layout optimization run before the TTGIR pipeline.|

FEP-0095 is `Implemented` for the Ascend 910B/910C proof of concept on the Triton 3.5 line, which connects `tle.dsa` to Common IR, to linalg IR and to the NPU binary. It does not establish a production-quality unified DSA/GPGPU path. The Ascend and MetaX optimization work of FEP-0166 is `Provisional`; see [FLIR: Unified intermediate layer](flir.md). For how to enable Common IR and write kernels against it, see [Use Common IR](../../user_guide/use-common-ir.md).

## Optional GPU Common IR lowering

Each backend decides at build time whether the TLE GPU lowering goes through Common IR. In a Common IR build the frontend first keeps structured buffer operations as Common IR TileIR and then converts them to native TTGIR:

```{code-block} text
tle.gpu.* -> tile.* / !tile.buf -> CommonIRToTTGIR -> native TTGIR
```

This path makes frontend buffer semantics explicit without changing the IR contract the NVIDIA backend finally receives. The `CommonIRToTTGIR` pass must eliminate all `tile.*`, `!tile.buf`, and temporary buffer-to-memdesc bridges before entering the subsequent TTGIR pipeline.

The `enflame`, `hcu`, `iluvatar`, `metax` and `mthreads` builds automatically download [FLIR](https://github.com/flagos-ai/flir) into `third_party/flir` and compile Common IR support by default; the `ascend` and `tsingmicro` builds also use FLIR. The NVIDIA and AMD builds do not compile Common IR by default. To opt in on NVIDIA, enable it at install time:

```{code-block} bash
FLAGTREE_COMMON_IR=1 python -m pip install -e . --no-build-isolation
python test/CommonIR/native_matmul_gpu.py
```

The `FLAGTREE_COMMON_IR` environment variable sets the internal CMake variable `FLAGTREE_COMMON_IR_ENABLED`. When enabled, the C++ build defines `__FLAGTREE_COMMON_IR__`, exposes a unified capability-query interface to Python, and registers the Common IR dialect and conversion pass only in this build. Do not set `FLAGTREE_BACKEND` at the same time. The variable has both a build-time and a run-time effect. At build time, `FLAGTREE_COMMON_IR=0` skips compiling Common IR support, which is already the default for NVIDIA and AMD. At run time, a build that includes Common IR support uses the Common IR path by default; export `FLAGTREE_COMMON_IR=0` before starting a process to fall back to the native TTGIR path. A build without Common IR support always uses the native path and the variable has no effect. Turning compiled support on or off still requires rebuilding FlagTree, since it is not a per-kernel option. NVIDIA's Common IR adaptation is still in progress and is not enabled by default.

The supported GPU buffer forms are as follows:

|TLE / front-end form|Common IR form|Native TTGIR result|
|---|---|---|
|`tle.gpu.alloc` (SMEM; alias is not supported by Common IR)|`tile.alloc` / `!tile.buf<..., #shared>`|`ttg.local_alloc` / `!ttg.memdesc`|
|`tle.gpu.copy` (pointer copy of a whole buffer)|`tile.copy`|Synchronous or asynchronous TTGIR copy ops|
|`buf.load()`|`tile.to_tensor`|`ttg.local_load`|
|`buf.store(value)`|`tile.store_tensor`|`ttg.local_store`|
|buffered-tensor slot / view|`tile.subview`|memdesc subview|
|`tle.gpu.local_ptr` on a local buffer|Temporary `!tile.buf` to `!ttg.memdesc` bridge|Existing TLE local-pointer ops|
|Shared-memory operands of `tle.gpu.wgmma`, including transposes|buffer-to-memdesc bridge|Existing descriptor views and WGMMA lowering|

`buf` is a `tle.gpu.buffered_tensor`; its `load()` / `store(value)` methods are written identically in native and Common IR builds. The native build implements them through `tle.gpu.local_ptr` and `tl.load` / `tl.store`; the Common IR build keeps whole-buffer TileIR operations until the conversion stage. The former experimental interfaces `tle.gpu.to_tensor(buf)` / `tle.gpu.store_tensor(value, buf)` have been replaced by these two methods, with no legacy aliases retained.

TMA descriptor copies keep the existing TMA operations after the buffer-to-memdesc bridge. GM-to-shared TMA copies additionally preserve the user-provided completion barrier and expected byte count, and barrier argument validation follows the native path.

The Common IR build currently reports explicit frontend errors for the following forms instead of silently bypassing Common IR:

- `tle.gpu.alloc` buffers with alias;
- `tle.gpu.copy` with a mask, or completion barriers used outside GM-to-shared TMA copies;
- remote-buffer `tle.gpu.local_ptr`;
- ordinary pointer copies carrying offsets (the offset should be added to the pointer operand itself instead).

After building, run the following targeted checks:

```{code-block} bash
python -m pytest -q test/CommonIR/test_gpu_semantics.py
python -m pytest -q test/CommonIR/test_gpu_wgmma_bridge.py python/test/tle/integration/test_tle_tma_copy.py
python -m pytest -q python/test/tle/unit/test_tle_whitelist.py
python -m pytest -q python/test/tle/unit/test_tle_gpu_buffer_access.py
lit -sv --filter='gpu-tileir' build/cmake.*/test
```

The lit cases check both the intermediate TileIR contract and the absence of Common IR operations or un-eliminated bridge casts in the final TTGIR.
