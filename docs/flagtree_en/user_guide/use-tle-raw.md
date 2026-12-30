# Use TLE-Raw

This section introduces how to use TLE-Raw. TLE-Raw is available on the `triton_v3.6.x` branch; the Ascend backend currently runs it on `triton_v3.5.x`.

TLE Raw provides a low-level extension interface for Triton, letting users fill capability gaps and gain fine-grained control by registering their own dialect: a vendor can expose thread-level scheduling, synchronization, and memory access from its own GPU dialect. Users can choose between portability and composable optimization (via MLIR dialect integration) and maximum fine-grained control (via a vendor-specific dialect) based on the target hardware and toolchain maturity.

## Supported backends

FlagTree 0.8.0 completes TLE-Raw primitive support on five domestic backends, and T-Head also carries TLE-Raw on the Triton 3.6 branch. The vendor compiler stays in charge of the final code generation; TLE-Raw only supplies the inline region and the parameter bridging described below.

|Backend|Vendor|Device support in 2.3|
|:------|:-----|:--------------------|
|[enflame](/getting_started/multi-backend-prebuilt-docker-image-install/install-enflame.md)|Enflame (燧原)|GCU400|
|[iluvatar](/getting_started/multi-backend-prebuilt-docker-image-install/install-iluvatar.md)|Iluvatar (天数智芯)|BI150|
|[ascend](/getting_started/multi-backend-prebuilt-docker-image-install/install-ascend.md)|Huawei Ascend (华为昇腾)|910B|
|[hcu](/getting_started/multi-backend-prebuilt-docker-image-install/install-hcu.md)|HYGON (海光)|BW1000|
|[xpu](/getting_started/multi-backend-prebuilt-docker-image-install/install-xpu.md)|KLX (昆仑芯)|P800|
|[ppu](/getting_started/multi-backend-prebuilt-docker-image-install/install-ppu.md)|T-Head (平头哥)|PPU|
|[nvidia](/getting_started/multi-backend-prebuilt-docker-image-install/install-nv.md)|NVIDIA|H100 / H800|

The distributed side of TLE-Raw is the exception to this table: device-side communication interfaces are provided through NVSHMEM, which exists only for NVIDIA GPUs. On every other backend, use the distributed primitives of TLE-Lite and TLE-Struct, which go through FlagCX (see [Use TLE-Lite](use-tle-lite.md)).

Each backend exposes Raw through its own interface, and the scope differs per backend. The table below states what a Raw call can do on each target; it defines each backend's interface scope rather than requiring identical capabilities across backends.

|Backend / target|Raw interface in 2.3|
|:---------------|:--------------------|
|Enflame GCU400|TOPS device functions with pointer/scalar and tensor arguments, and deferred compilation targeting GCU400.|
|Iluvatar BI150|CoreX device functions through `call`/`call_smem`, with tensor results, shared-memory buffers and eager/deferred compilation.|
|Huawei Ascend 910B|AscendC device functions through the `cann` dialect and `tle_raw.call`, with UB buffers and explicit output operands.|
|HYGON BW1000|HIP/MLIR device code through `call`/`call_smem`, with shared-memory buffers and eager/deferred compilation.|
|KLX P800|XPU3 device code with pointer/scalar arguments, and source or precompiled-object payloads linked through the XPU backend.|

`call_smem` keeps results in shared buffers where the backend supports it, and argument lowering and output aliasing follow the backend ABI. Eager/deferred describes when the Raw code is compiled, not eager/graph execution of the kernel. Raw supplements TLE where a workload needs vendor-native code; layout and pipeline optimization of the surrounding kernel is outside its scope.

## Verified backends and test entry points

The following table records what the 0.8.0 TLE-Raw tests actually run on each backend, with the branch or CI workflow the test needs and the entry script to start from.

|Backend|Device|Branch / CI workflow|Test entry|
|:------|:-----|:-------------------|:---------|
|Enflame|GCU400|`main` (`enflame3.6-gcu400-build-and-test.yml`)|`python3 third_party/enflame/python/test/tle/raw/tops/01-vector-add.py`|
|Iluvatar|BI150|`main` (`iluvatar3.6-tle-build-and-test.yml`)|`python3 python/tutorials/tle/raw/cuda/01-vector-add.py`|
|Ascend|910B|`triton_v3.5.x` (`ascend3.5-dist-test.yml`)|`source /usr/local/Ascend/ascend-toolkit/set_env.sh`, then `python3 python/tutorials/tle/custom/test_custom_ops.py`|
|HYGON|BW1000|`main` (`hcu3.6-build-and-test.yml`)|`python3 third_party/hcu/python/tutorials/tle/raw/hip/01-vector-add.py`|
|KLX|P800|FlagGems + `flagtree==0.5.1+xpu3.0` (`backend-test.yaml`)|Operator-level check, for example `export XPU_EVENT_KL3_ENABLE=1`, then `pytest -q tests/test_reflection_pad1d.py -m reflection_pad1d`|

On KLX P800 the check runs as a FlagGems operator test against the FlagTree wheel above rather than through the TLE-Raw tutorial, so use the FlagGems environment rather than the FlagTree wiki Docker image.

## Adding TLE-Raw to a vendor backend

A vendor that wants TLE-Raw in its own backend follows the same four steps as the NVIDIA integration:

1. Register the vendor language name in `@dialect(name=..., file=..., extern_func_name=...)`, and keep the LLVM struct parameter declarations one-to-one with the Triton pointer conversion.
2. Provide a compiler that emits LLVM IR as text (the vendor's own front end), so `make_llvm()` can produce a module that is plugged into the Triton builder.
3. Reuse or adapt the TTGIR and LLIR passes: `TleConvertArgToMemDesc` for tensor operands and results, and `TleDSLRegionInline` for splicing the region back into the control flow.
4. Implement the backend hooks under `third_party/<backend>/backend/compiler.py` so the passes above are inserted at the right stage of that backend's pipeline.

## Integrate MLIR dialect into LLVM for portability and composable optimization

The following is an example of MLIR (Multi-Level Intermediate Representation).

```{code-block} python
from typing_extensions import Literal as L

from mlir import ir
from mlir.dialects import arith, llvm, nvvm, scf
import torch
import triton
import triton.language as tl
from triton.experimental.tle.raw import dialect, Input
import triton.experimental.tle.language.raw as tle_raw

DEVICE = triton.runtime.driver.active.get_active_torch_device()

@dialect(name="mlir")
def vector_add_tile(
    output: Input[L["!llvm.ptr<1>"]],
    x: Input[L["!llvm.ptr<1>"]],
    y: Input[L["!llvm.ptr<1>"]],
    n_elements: Input[L["i32"]],
):
    tidx = nvvm.read_ptx_sreg_tid_x(ir.IntegerType.get_signless(32))
    bdimx = nvvm.read_ptx_sreg_ntid_x(ir.IntegerType.get_signless(32))
    gdimx = nvvm.read_ptx_sreg_nctaid_x(ir.IntegerType.get_signless(32))
    bidx = nvvm.read_ptx_sreg_ctaid_x(ir.IntegerType.get_signless(32))
    tidx = arith.index_cast(ir.IndexType.get(), tidx)
    bdimx = arith.index_cast(ir.IndexType.get(), bdimx)
    gdimx = arith.index_cast(ir.IndexType.get(), gdimx)
    bidx = arith.index_cast(ir.IndexType.get(), bidx)
    idx = arith.addi(arith.muli(bidx, bdimx), tidx)
    step = arith.muli(bdimx, gdimx)
    n_elements = arith.index_cast(ir.IndexType.get(), n_elements)
    for i in scf.for_(idx, n_elements, step):
        i = arith.index_cast(ir.IntegerType.get_signless(32), i)
        ptrty = ir.Type.parse("!llvm.ptr<1>")
        f32ty = ir.Type.parse("f32")
        xptr = llvm.getelementptr(ptrty, x, [i], [-2147483648], f32ty, 0)
        yptr = llvm.getelementptr(ptrty, y, [i], [-2147483648], f32ty, 0)
        xval = llvm.load(f32ty, xptr)
        yval = llvm.load(f32ty, yptr)
        outval = arith.addf(xval, yval)
        outptr = llvm.getelementptr(ptrty, output, [i], [-2147483648], f32ty, 0)
        llvm.store(outval, outptr)
        scf.yield_([])

@triton.jit
def add_kernel(
    x_ptr,
    y_ptr,
    output_ptr,
    n_elements,
    BLOCK_SIZE: tl.constexpr,
):
    tle_raw.call(vector_add_tile, [output_ptr, x_ptr, y_ptr, n_elements])

def add(x: torch.Tensor, y: torch.Tensor):
    output = torch.empty_like(x)
    assert x.device == DEVICE and y.device == DEVICE and output.device == DEVICE
    n_elements = output.numel()
    grid = lambda meta: (triton.cdiv(n_elements, meta["BLOCK_SIZE"]), )
    add_kernel[grid](x, y, output, n_elements, BLOCK_SIZE=1024)
    return output

if __name__ == "__main__":
    x = torch.randn(2048, device=DEVICE)
    y = torch.randn(2048, device=DEVICE)
    z = add(x, y)
    assert torch.allclose(x + y, z), (x + y, z)
```

TLE-raw consists of the following parts:

- Dialect declaration (decorator)
  - Decorator: @tle.raw.language(name="mlir")
  - Explanation: This decorator marks the function vector_add_tile as a block of code written directly in the MLIR dialect. It tells the compiler, specifically through the FlagTree EDSL (Embedded Domain Specific Language), that the body of this function should be interpreted and lowered using MLIR operations (such as nvvm, arith, and tensor), rather than standard Python or Triton operations.
- Function implementation
  - Function: vector_add_tile(...)
  - Explanation: This is the actual implementation of the computation kernel written using low-level MLIR Python bindings. It defines the specific operations (thread indexing, memory loading, floating-point addition, and memory storing) that will be executed by the hardware. 
- Function call
  - Invocation: tle_raw.call(vector_add_tile, args=[x, y, output])
  - Explanation: This line invokes the declared MLIR function (vector_add_tile) from within the high-level Triton kernel (add_kernel). It passes the input tensors x, y, and the output buffer. Crucially, it provides hardware mapping hints (defining the number of threads) and memory layout specifications (defining the tensors as residing in "shared" memory with a specific order). This allows the compiler to bridge the gap between the high-level tl.load/tl.store operations and the low-level MLIR IR generation.

## Integrate a vendor GPU dialect into LLVM for maximum fine-grained control

The NVIDIA CUDA dialect is used below as the reference implementation; other vendors follow the same steps with their own dialect name and front end.

TLE-Raw supports a vendor GPU kernel through the LLVM inline path. Vendors integrating TLE-Raw should evaluate:

- Whether the vendor front end can generate LLVM IR and serialize it as text
- Whether TTGIR-related pass operations can be reused or adapted


### LLVM route

Basic flow: translate the vendor kernel source into LLVM IR, then apply the existing LLVM inline pass.

![alt text](../assets/images/cuda-to-vllm-line-pass.png)

### Usage example

- Reference: `python/tutorials/tle/raw/cuda/01-vector-add.py`

- Triton side: provide the kernel source path and function declaration. Other vendors could register their own language name as the value of the `name` parameter.
 ![alt text](../assets/images/triton-side.png)


- Kernel side: implement the vendor kernel. LLVM struct parameter declarations are still retained (because subsequent inlining requires handling the Triton ptr-to-LLVM conversion, which is currently left to the user for one-to-one mapping). Other vendors should customize the mapping based on their own language. 

 ![alt text](../assets/images/cuda-side.PNG)


### Multi-GPU communication with NVSHMEM

NVSHMEM is NVIDIA's PGAS (Partitioned Global Address Space) communication library for multi-GPU and multi-node programs. It gives every rank a unified address space: a region of memory on each GPU (symmetric memory) is reachable both from the local GPU and directly from other GPUs, so cross-GPU communication can be expressed with ordinary load/store or put/get semantics instead of hand-written point-to-point send/receive logic. It provides both host-side and device-side APIs, and the device-side interfaces can be called from inside a kernel, which makes it a natural fit for all-gather, all-reduce, and fused GEMM-plus-communication patterns. NVSHMEM is used only for NVIDIA GPUs; the distributed primitives of TLE-Lite and TLE-Struct use FlagCX instead of NVSHMEM.

`@dialect` extends that integration with the `library` and `compiler` parameters so that NVSHMEM device-side interfaces can be inlined directly into a TLE-Raw kernel:

```{code-block} python
@dialect(
    name="cuda",
    library="nvshmem",
    compiler="clang",
    file=(Path(__file__).parent / "simple-shift-device.cu"),
    extern_func_name="simple_shift",
)
def simple_shift(*args, **kwargs):
    ...
```

- `library="nvshmem"`: enables linking of the NVSHMEM device bitcode (`libnvshmem_device.bc`; for NVSHMEM 3.7 and later with per-SM bitcode the matching `.bc` is selected automatically) and registers the NVSHMEM cumodule init hook on the kernel so that device-side NVSHMEM calls initialize correctly.
- `compiler="clang"`: compiles the `.cu` source given by `file` with clang using `--cuda-device-only`.
- `file` / `extern_func_name`: the same as in the integration above — the device-side source file and the function symbol inside it.

Calling follows the same pattern, using `tle_raw.call` from a Triton kernel:

```{code-block} python
@triton.jit
def simple_shift_kernel(destination_ptr):
    tle_raw.call(simple_shift, [destination_ptr])
```

The NVSHMEM-related host-side setup is provided by `triton.experimental.tle.raw.nvshmem.utils`:

- `init_torch_distributed()` / `init_nvshmem_by_torch_pg(common, group)`: initialize torch.distributed and NVSHMEM from a PyTorch process group.
- `load_host(source)` / `load_common_host(source=None)`: compile and load a host-side `.cu` (with `nvshmem.h` and `nvshmemx.h`) and return a library object whose `extern "C"` functions can be called directly.
- `tensor_from_pointer(pointer, shape, dtype, device)`: create a non-owning Torch tensor view over CUDA memory.
- `copy_on_stream(dst_ptr, src_ptr, nbytes, stream)` and `set_signal_cuda_ptr(signal_ptr, signal, stream)`: on-stream copies and signal pointer setup.
- `print_perf(...)` / `print_perf_mean(...)`: aggregate and print performance data per rank.
- `enable_nvshmem_device_bc(enabled=True)` / `is_nvshmem_device_bc_enabled()` / `get_nvshmem_extern_libs(arch=None)`: device bitcode linking switch and external-library query (`library="nvshmem"` enables it automatically).

Prerequisites:

- Set the `NVSHMEM_HOME` environment variable (or `triton.knobs.nvidia.nvshmem_home`) so that `libnvshmem_host.so` and the device bitcode can be resolved.
- The examples target sm90 and newer and require `world_size >= 2`; multi-GPU launches pass the topology through `RANK`, `LOCAL_RANK`, `WORLD_SIZE`, and `LOCAL_WORLD_SIZE`.

Full examples are in `python/tutorials/tle/raw/nvshmem/`:

- `01-simple-shift`: the minimal NVSHMEM device-side put example, showing the dialect declaration and how host and device sides cooperate.
- `02-allgather-gemm`: all-gather GEMM over NVSHMEM (with a benchmark).
- `03-gemm-allreduce`: GEMM plus all-reduce over NVSHMEM multimem.
- `04-cuda-ipc-allreduce`: all-reduce over CUDA IPC (with a benchmark).

### Processing flow

#### Frontend: vendor kernel to LLVM integration in the Triton frontend and runtime

| Step | Module | Key Pass Development |
|---|---|---|
| Dialect registration entry (dialect decorator) | `python/triton/experimental/tle/raw/runtime.py` | - Maintains `registry = {"cuda": CUDAJITFunction, "mlir": MLIRJITFunction}`.<br>- `dialect(name="cuda", ...)` constructs a `CUDAJITFunction` object. |
| TTIR extension: `Tle_DSLRegionOp` | `FlagTree/third_party/tle/dialect/include/IR/TleOps.td` | - Accepts Triton parameters;<br>- Wraps LLVM IR into the region field. |
| Kernel runtime: where the compiler is actually invoked | `python/triton/experimental/tle/raw/cuda/runtime.py` | - `CUDAJITFunction` reads the `.cu` source text at initialization.<br>- `make_llvm()` directly calls `subprocess.run(clang ...)` to produce LLVM IR.<br>- `parse_llvm_ir(...)` converts the text into a module that can be plugged into the Triton builder.<br>![alt text](../assets/images/make_llvm.PNG) |


#### Middle-End: Python to C++, MLIR pass relationship and pass inheritance

| Step | Module | Key Pass Development |
|---|---|---|
| Attach LLVM function to `dsl_region` | `python/triton/experimental/tle/language/raw/core.py` | - `call()` obtains the builder context.<br>- Triggers `func.make_llvm(context)`.<br>- Calls `create_tle_raw_region_by_llvm_func(...)` to generate the `dsl_region` op.<br>![alt text](../assets/images/dsl_region_op.PNG) |
| C++ bridge: IR injection and type bridging | `third_party/tle/triton_tle.cc` | - `third_party/tle/triton_tle.cc` exposes Python bindings for `create_tle_raw_region_by_llvm_func` and raw passes.<br>- `third_party/tle/triton_tle_raw.cc` implements `createTLERawRegionByLLVMFunc`: parses the function, clones it into the current module, performs parameter/return type mapping, and creates `tle::DSLRegionOp` + `tle::YieldOp`. |


#### Backend: LLVM IR conversion — parameter handling and Triton/TLE-Raw data bridging

| Step | Module | Key Pass Development |
|---|---|---|
| Backend pass registration | `third_party/nvidia/backend/compiler.py` | - `make_ttgir()` inserts `tle.raw_passes.add_tle_convert_arg_to_memdesc(pm)`, which converts `dsl_region` tensor parameters into memdesc form.<br>- `make_llir()` inserts `tle.raw_passes.add_tle_dsl_region_inline(pm)`, which inlines `dsl_region` into the main control flow before LLVM conversion.<br>![alt text](../assets/images/make_ttgir_and_make_llir.png) |
| Parameter bridging | `TleConvertArgToMemDesc` (TTGIR stage) | - Converts tensor parameters/results in `dsl_region` to memdesc semantics, adding local storage and synchronization.<br>- Key actions:<br>&nbsp;&nbsp;- tensor operand → `LocalAlloc` + `LocalStore`;<br>&nbsp;&nbsp;- `dsl_region` result tensor → `LocalLoad` readback;<br>&nbsp;&nbsp;- inserts `NVVM::Barrier0Op` when necessary;<br>&nbsp;&nbsp;- handles pack-related new types. |
| LLVM inline preparation | `TleDSLRegionInline` (LLIR stage) | - Inlines `tle.dsl_region` from a region op.<br>- Key actions:<br>&nbsp;&nbsp;- splits block, creates continuation;<br>&nbsp;&nbsp;- rewrites yield as a branch to continuation;<br>&nbsp;&nbsp;- replaces original `dsl_region` result uses;<br>&nbsp;&nbsp;- erases `dsl_region` op. |


#### Semantic object mapping

| Semantic Object | Triton Side | TLE-Raw Side | LLVM Side |
|---|---|---|---|
| Scalar parameter | `i32`/`f32`/... | Directly as `Tle_ArgType` | LLVM scalar parameter |
| Pointer parameter | `tt.ptr<T>` | Passed directly or extracted as LLVM ptr | `attribute((address_space(N))) T*` |
| Tensor input | `tensor<...>` | Converted to `ttg.memdesc` / `dsl_region` operand | Expanded to allocated/aligned/offset/sizes/strides |
| Tensor output | `tensor<...>` | `dsl_region` result + `tle.pack`/yield | LLVM struct or multi-return fields, then repacked |

## TLE-Raw kernel contract and code generation

The MLIR backend is the experimental implementation of TLE-Raw.

### Design and structure

The main compilation pipeline of TLE-Raw is divided into two parts: the compiler compiles the TLE-Raw kernel and extracts the generated code as a string, and a separate pipeline injects that string into the original Triton IR. The entry point that triggers kernel compilation is the `dialect` function in `python/triton/experimental/tle/raw/runtime.py`, which constructs an `MLIRJITFunction` that stores the kernel metadata and compilation state. `MLIRCodeGenerator`, defined in `python/triton/experimental/tle/raw/mlir/codegen.py`, specifies the frontend parsing rules and how Python code is lowered to the corresponding MLIR; `MLIRJITFunction` then applies a predefined compilation pipeline, and the result is MLIR largely based on the `LLVM Dialect`, extracted as a string for the injection stage.

#### Function argument types

Function parameters require annotations and fall into two categories: `InOut`, which may be modified inside the function, and `Input`, which is read-only and must not be modified. A parameter annotated `InOut` is returned automatically in the generated MLIR, so that value changes on the Triton side can be analyzed with SSA. The annotations carry shape and type information in MLIR text format; that text is parsed as MLIR types and used to build the function signature for the subsequent LLVM lowering.

#### Triton kernel invocation

In Triton kernels, TLE-Raw kernels are invoked through `tle_raw.call`, implemented in `python/triton/experimental/tle/language/raw/core.py`. The API takes three arguments: the kernel object being invoked, the output list, and the input list. The output list and the input list are concatenated in order to form the operands of `DSLRegionOp`, and the types of the output list define the result types.

Inside the `DSLRegionOp` body, `SignaturePattern::apply` inserts the protocol operations (such as `ExtractOp`) that map Triton-side operands onto the LLVM callee signature, and the kernel call is materialized as `LLVM::CallOp`. Return values are converted back by `ReturnPattern::apply` and propagated to the outer scope through `tle::YieldOp`.

### Lowering

The key components of the lowering are implemented in `third_party/tle/dialect/lib/Conversion/TleToLLVM` and `third_party/tle/dialect/lib/Transforms`. Three aspects matter most: the tensor operands and results of `DSLRegionOp` are converted to `MemDesc` in the `TritonGPU` dialect; `DSLRegionOp` is lowered and eliminated through the TLE passes and conversions; and conversion rules are defined for lowering `ExtractOp`s and `PackOp`.

#### Shared memory allocation

In Triton, tensors are often allocated in registers, which prevents different threads inside a TLE-Raw kernel from accessing arbitrary elements of a tensor. Before entering `DSLRegionOp`, tensor operands are therefore converted to shared-memory `MemDesc` by allocating local memory and storing the tensor values into it; after `DSLRegionOp`, the data is loaded back into tensors and used to replace subsequent references. The implementation is in `third_party/tle/dialect/lib/Transforms/ConvertArgToMemDesc.cpp`.

For each tensor operand a shared-memory region is allocated with `LocalAllocOp`, populated by `LocalStoreOp`, and released with `LocalDeallocOp`; for tensor results, `LocalLoadOp` is inserted after `DSLRegionOp`. A block-level `NVVM::Barrier0Op` is inserted before the region. For layout, shared-memory descriptors disable swizzling (using `(1, 1, 1)` parameters) while preserving the tensor order from the Triton encoding.

#### `DSLRegionOp` elimination

In `third_party/tle/dialect/lib/Transforms/DSLRegionInline.cpp`, `DSLRegionOp` is inlined by rewriting the region control flow into explicit LLVM branches (`LLVM::BrOp`) and replacing `tle::YieldOp` with branches to continuation blocks. In the later LLVM conversion, `DSLRegionOp` is also handled by `third_party/tle/dialect/lib/Conversion/TleToLLVM/DSLRegionOpToLLVM.cpp`.

#### `ExtractOp` lowering

`ExtractOp` operations are lowered from the converted operand forms (`MemDesc` or LLVM values) in `third_party/tle/dialect/lib/Conversion/TleToLLVM/ExtractOpToLLVM.cpp`. The current strategies are:

- `ExtractAllocatedPtrOp` is lowered to the pointer of the shared memory allocation.
- `ExtractAlignedPtrOp` is lowered to the pointer of the shared memory allocation.
- `ExtractOffsetOp` is lowered to a constant zero.
- `ExtractSizesOp` is lowered to constants derived from the memdesc shape.
- `ExtractStridesOp` computes per-dimension strides from the memdesc shape and memory order.

## Setup: LLVM with Python bindings

The MLIR route depends on a customized `llvm-project` build that provides Python bindings. The development build is still unstable, so install it inside a virtual environment to avoid affecting your system setup. Two routes are available.

### Route A: build llvm-project from source

```bash
git clone https://github.com/flagos-ai/llvm-project.git
git checkout triton_3.6.x
```

Then build it, with the dependencies required to compile `llvm-project` already installed:

```bash
cmake -G Ninja -B build -S llvm -DLLVM_ENABLE_PROJECTS="mlir;llvm;lld" -DLLVM_TARGETS_TO_BUILD="host;NVPTX;AMDGPU" -DCMAKE_BUILD_TYPE=Debug -DCMAKE_EXPORT_COMPILE_COMMANDS=ON -DCMAKE_C_COMPILER=clang -DCMAKE_CXX_COMPILER=clang++ -DLLVM_ENABLE_LLD=ON -DMLIR_ENABLE_BINDINGS_PYTHON=ON
cmake --build build
```

The Python artifacts land in `build/tools/mlir/python_packages/mlir_core/mlir/`. Make them visible to the interpreter either through an environment variable, or by linking them into site-packages when you are confident it will not affect the host environment:

```bash
export PYTHONPATH=<LLVM_PROJECT_PREFIX_PATH>/build/tools/mlir/python_packages/mlir_core/mlir/:${PYTHONPATH}
ln -s <LLVM_PROJECT_PREFIX_PATH>/build/tools/mlir/python_packages/mlir_core/mlir/ <PYTHON_PREFIX_PATH>/lib64/python3.10/site-packages/mlir
```

### Route B: build the LLVM wheel

```bash
apt install clang
git clone --recursive https://github.com/flagos-ai/flagtree_mlir.git
cd llvm-wheel
python -m build -w
pip install ./dist/llvm_wheel-0.1.0-cp{}-cp{}-linux_x86_64.whl --force-reinstall
```

The wheel builder packages the matching LLVM version; the default LLVM source is `https://github.com/flagos-ai/llvm-project/tree/triton_v3.6.x`. Once the wheel is installed, build FlagTree itself:

```bash
git clone --branch triton_v3.6.x https://github.com/flagos-ai/flagtree.git
cd flagtree
apt install zlib1g zlib1g-dev libxml2 libxml2-dev  # Ubuntu
cd python
python3 -m pip install -r requirements.txt
```

```bash
cd flagtree
python3 -m pip install . --no-build-isolation -v
```
