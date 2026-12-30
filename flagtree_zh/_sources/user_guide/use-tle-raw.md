# 使用 TLE-Raw

本节介绍如何使用 TLE-Raw。TLE-Raw 在 `triton_v3.6.x` 分支上可用；昇腾后端目前在 `triton_v3.5.x` 上运行。

TLE Raw 为 Triton 提供了低级扩展接口，用户可以通过注册自己的方言来填补能力空白并获得细粒度控制：厂商可以在自己的 GPU 方言中暴露线程级调度、同步与内存访问。用户可以根据目标硬件与工具链成熟度，在可移植性与可组合优化（通过 MLIR 方言集成）与最大细粒度控制（通过厂商自有方言）之间进行选择。

## 支持的后端

FlagTree 0.8.0 在五个国产后端上完成了 TLE-Raw 原语支持，平头哥在 Triton 3.6 分支上也提供 TLE-Raw。最终代码生成仍由厂商编译器负责，TLE-Raw 只提供下文描述的内联区域与参数桥接。

|后端|厂商|2.3 中的设备支持|
|:---|:---|:---------------|
|[enflame](/getting_started/multi-backend-prebuilt-docker-image-install/install-enflame.md)|燧原|GCU400|
|[iluvatar](/getting_started/multi-backend-prebuilt-docker-image-install/install-iluvatar.md)|天数智芯|BI150|
|[ascend](/getting_started/multi-backend-prebuilt-docker-image-install/install-ascend.md)|华为昇腾|910B|
|[hcu](/getting_started/multi-backend-prebuilt-docker-image-install/install-hcu.md)|海光|BW1000|
|[xpu](/getting_started/multi-backend-prebuilt-docker-image-install/install-xpu.md)|昆仑芯|P800|
|[ppu](/getting_started/multi-backend-prebuilt-docker-image-install/install-ppu.md)|平头哥|PPU|
|[nvidia](/getting_started/multi-backend-prebuilt-docker-image-install/install-nv.md)|NVIDIA|H100 / H800|

TLE-Raw 的分布式能力是该表的一个例外：设备侧通信接口通过 NVSHMEM 提供，仅存在于 NVIDIA GPU。其他后端请使用 TLE-Lite 与 TLE-Struct 的分布式原语，它们经 FlagCX 完成跨设备通信（参见[使用 TLE-Lite](use-tle-lite.md)）。

每个后端通过自己的接口提供 Raw，能力范围各不相同。下表说明 Raw 调用在各目标上能做什么；它定义的是各后端的接口范围，而不是要求所有后端具备完全相同的能力。

|后端 / 目标|2.3 中的 Raw 接口|
|:---------------|:--------------------|
|燧原 GCU400|TOPS 设备函数，支持指针/标量与张量参数，并按 GCU400 做延迟编译。|
|天数智芯 BI150|通过 `call`/`call_smem` 调用 CoreX 设备函数，支持张量返回值、共享内存缓冲，以及 eager/延迟编译。|
|华为昇腾 910B|通过 `cann` 方言与 `tle_raw.call` 调用 AscendC 设备函数，支持 UB 缓冲与显式输出操作数。|
|海光 BW1000|通过 `call`/`call_smem` 调用 HIP/MLIR 设备代码，支持共享内存缓冲，以及 eager/延迟编译。|
|昆仑芯 P800|XPU3 设备代码，支持指针/标量参数，并可通过 XPU 后端链接源码或预编译目标文件载荷。|

在后端支持的情况下，`call_smem` 将结果保留在共享内存缓冲中；参数降级与输出别名遵循后端 ABI。eager/延迟描述的是 Raw 代码的编译时机，不是 kernel 的 eager/graph 执行方式。Raw 用于在需要厂商原生代码的 workload 中补充 TLE；对周边 kernel 的 layout 与流水优化不在其范围内。

## 已验证的后端与测试入口

下表记录 2.3 的 TLE-Raw 测试在各后端上实际运行的设备、所需的代码分支或 CI 工作流，以及测试入口脚本。

|后端|设备|分支 / CI 工作流|测试入口|
|:---|:---|:---------------|:-------|
|燧原|GCU400|`main`（`enflame3.6-gcu400-build-and-test.yml`）|`python3 third_party/enflame/python/test/tle/raw/tops/01-vector-add.py`|
|天数智芯|BI150|`main`（`iluvatar3.6-tle-build-and-test.yml`）|`python3 python/tutorials/tle/raw/cuda/01-vector-add.py`|
|昇腾|910B|`triton_v3.5.x`（`ascend3.5-dist-test.yml`）|`source /usr/local/Ascend/ascend-toolkit/set_env.sh`，然后 `python3 python/tutorials/tle/custom/test_custom_ops.py`|
|海光|BW1000|`main`（`hcu3.6-build-and-test.yml`）|`python3 third_party/hcu/python/tutorials/tle/raw/hip/01-vector-add.py`|
|昆仑芯|P800|FlagGems + `flagtree==0.5.1+xpu3.0`（`backend-test.yaml`）|算子级验证，例如 `export XPU_EVENT_KL3_ENABLE=1`，然后 `pytest -q tests/test_reflection_pad1d.py -m reflection_pad1d`|

昆仑芯 P800 走的是 FlagGems 算子测试而非 TLE-Raw 教程脚本，需使用上述 FlagTree wheel 对应的 FlagGems 环境，不要使用 FlagTree wiki 的 Docker 镜像。

## 为厂商后端接入 TLE-Raw

希望在自己后端中支持 TLE-Raw 的厂商，遵循与 NVIDIA 集成相同的四步：

1. 在 `@dialect(name=..., file=..., extern_func_name=...)` 中注册厂商语言名，并保持 LLVM 结构体参数声明与 Triton 指针转换一一对应。
2. 提供能把源码输出为 LLVM IR 文本的编译器（厂商自己的前端），使 `make_llvm()` 能产出可插入 Triton builder 的 module。
3. 复用或改造 TTGIR 与 LLIR 阶段的 pass：`TleConvertArgToMemDesc` 负责张量参数与结果，`TleDSLRegionInline` 负责把区域重新接回控制流。
4. 在 `third_party/<backend>/backend/compiler.py` 中实现后端钩子，把上述 pass 插入该后端管线的正确阶段。

## 将 MLIR 方言集成到 LLVM 中以实现可移植性和可组合优化

以下是 MLIR（多级中间表示）的示例。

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

TLE-raw 由以下部分组成：

- 方言声明（装饰器）
  - 装饰器: @tle.raw.language(name="mlir")
  - 说明: 此装饰器将函数 vector_add_tile 标记为直接用 MLIR 方言编写的代码块。它告诉编译器（具体通过 FlagTree EDSL（嵌入式领域特定语言）），该函数体应使用 MLIR 操作（如 nvvm、arith 和 tensor）来解释和下层，而不是标准的 Python 或 Triton 操作。
- 函数实现
  - 函数: vector_add_tile(...)
  - 说明: 这是使用低级 MLIR Python 绑定编写的计算内核的实际实现。它定义了将由硬件执行的具体操作（线程索引、内存加载、浮点加法和内存存储）。
- 函数调用
  - 调用: tle_raw.call(vector_add_tile, args=[x, y, output])
  - 说明: 此行从高级 Triton 内核（add_kernel）中调用已声明的 MLIR 函数（vector_add_tile）。它传递输入张量 x、y 和输出缓冲区。关键是，它提供了硬件映射提示（定义线程数量）和内存布局规范（定义张量驻留在"shared"内存中并具有特定顺序）。这使得编译器能够弥合高级 tl.load/tl.store 操作与低级 MLIR IR 生成之间的差距。

## 将厂商 GPU 方言集成到 LLVM 中以实现最大细粒度控制

下文以 NVIDIA CUDA 方言作为参考实现；其他厂商沿用同样的步骤，换用自己的方言名与前端。

TLE-Raw 通过 LLVM 内联路径支持厂商 GPU 内核。接入 TLE-Raw 的厂商应评估：

- 厂商前端是否能生成 LLVM IR 并将其序列化为文本
- TTGIR 相关的 pass 操作是否可以重用或适配


### LLVM 路线

基本流程：把厂商内核源码转换为 LLVM IR，然后应用现有的 LLVM 内联 pass。

![alt text](../assets/images/cuda-to-vllm-line-pass.png)

### 使用示例

- 参考: `python/tutorials/tle/raw/cuda/01-vector-add.py`

- Triton 侧: 提供内核源码路径和函数声明。其他厂商可以注册自己的语言名称作为 `name` 参数的值。
 ![alt text](../assets/images/triton-side.png)


- 内核侧: 实现厂商内核。LLVM 结构体参数声明仍然保留（因为后续内联需要处理 Triton ptr 到 LLVM 的转换，目前留给用户进行一对一映射）。其他厂商应根据自己的语言自定义映射。 

 ![alt text](../assets/images/cuda-side.PNG)


### 使用 NVSHMEM 进行多卡通信

NVSHMEM 是 NVIDIA 提供的 PGAS（Partitioned Global Address Space）通信库，为多卡/多节点程序提供统一地址空间：每张 GPU 上的一块内存（对称内存）既可以被本卡访问，也可以被其他 GPU 直接访问，因此跨卡通信可以用普通的 load/store 或 put/get 语义表达，而不必显式编写点对点收发逻辑。它提供主机端与设备端两套 API，设备端接口可在 kernel 内部直接调用，常用于 all-gather、all-reduce、GEMM + 通信融合等场景。NVSHMEM 仅用于 NVIDIA 卡；TLE-Lite 和 TLE-Struct 的分布式原语走的是 FlagCX，不使用 NVSHMEM。

`@dialect` 在上述集成的基础上新增 `library` 与 `compiler` 参数，用于把 NVSHMEM 设备端接口直接内联进 TLE-Raw kernel：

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

- `library="nvshmem"`：启用 NVSHMEM 设备端 bitcode 链接（`libnvshmem_device.bc`，NVSHMEM 3.7 及以上按 SM 拆分时自动选择对应 `.bc`），并在 kernel 上注册 NVSHMEM cumodule init hook，使设备端 NVSHMEM 调用可以正常初始化。
- `compiler="clang"`：使用 clang 以 `--cuda-device-only` 编译 `file` 指定的 `.cu` 源文件。
- `file` / `extern_func_name`：与上面的集成一致，分别指定设备端源文件与其中的函数符号。

调用方式与上述集成相同，通过 `tle_raw.call` 从 Triton kernel 中调用：

```{code-block} python
@triton.jit
def simple_shift_kernel(destination_ptr):
    tle_raw.call(simple_shift, [destination_ptr])
```

NVSHMEM 相关的 host 侧准备工作由 `triton.experimental.tle.raw.nvshmem.utils` 提供：

- `init_torch_distributed()` / `init_nvshmem_by_torch_pg(common, group)`：基于 PyTorch 进程组初始化 torch.distributed 与 NVSHMEM。
- `load_host(source)` / `load_common_host(source=None)`：编译并加载 host 侧 `.cu`（含 `nvshmem.h`、`nvshmemx.h`），返回可直接调用其中 `extern "C"` 函数的库对象。
- `tensor_from_pointer(pointer, shape, dtype, device)`：在 CUDA 显存上创建非拥有的 Torch tensor 视图。
- `copy_on_stream(dst_ptr, src_ptr, nbytes, stream)`、`set_signal_cuda_ptr(signal_ptr, signal, stream)`：流上的拷贝与 signal 指针设置。
- `print_perf(...)` / `print_perf_mean(...)`：按 rank 汇总打印性能数据。
- `enable_nvshmem_device_bc(enabled=True)` / `is_nvshmem_device_bc_enabled()` / `get_nvshmem_extern_libs(arch=None)`：设备端 bitcode 链接开关与外部库查询（`library="nvshmem"` 会自动开启）。

使用前需要满足：

- 设置 `NVSHMEM_HOME` 环境变量（或通过 `triton.knobs.nvidia.nvshmem_home` 指定），用于解析 `libnvshmem_host.so` 与设备端 bitcode。
- 示例面向 sm90 及以上架构，且要求 `world_size >= 2`；多卡启动时通过 `RANK`、`LOCAL_RANK`、`WORLD_SIZE`、`LOCAL_WORLD_SIZE` 传入拓扑。

完整示例见 `python/tutorials/tle/raw/nvshmem/`：

- `01-simple-shift`：最小的 NVSHMEM 设备端 put 示例，演示 dialect 声明与 host/device 两侧的配合。
- `02-allgather-gemm`：基于 NVSHMEM 的 all-gather GEMM（含 benchmark）。
- `03-gemm-allreduce`：基于 NVSHMEM multimem 的 GEMM + all-reduce。
- `04-cuda-ipc-allreduce`：基于 CUDA IPC 的 all-reduce（含 benchmark）。

### 处理流程

#### 前端: 厂商内核到 LLVM 的集成（Triton 前端与运行时）

| 步骤 | 模块 | 关键 Pass 开发 |
|---|---|---|
| 方言注册入口（dialect 装饰器） | `python/triton/experimental/tle/raw/runtime.py` | - 维护 `registry = {"cuda": CUDAJITFunction, "mlir": MLIRJITFunction}`。<br>- `dialect(name="cuda", ...)` 构造 `CUDAJITFunction` 对象。 |
| TTIR 扩展: `Tle_DSLRegionOp` | `FlagTree/third_party/tle/dialect/include/IR/TleOps.td` | - 接受 Triton 参数；<br>- 将 LLVM IR 包装到 region 字段中。 |
| 内核运行时: 实际调用编译器的位置 | `python/triton/experimental/tle/raw/cuda/runtime.py` | - `CUDAJITFunction` 在初始化时读取 `.cu` 源文本。<br>- `make_llvm()` 直接调用 `subprocess.run(clang ...)` 生成 LLVM IR。<br>- `parse_llvm_ir(...)` 将文本转换为可插入 Triton builder 的模块。<br>![alt text](../assets/images/make_llvm.PNG) |


#### 中端: Python 到 C++，MLIR pass 关系和 pass 继承

| 步骤 | 模块 | 关键 Pass 开发 |
|---|---|---|
| 将 LLVM 函数附加到 `dsl_region` | `python/triton/experimental/tle/language/raw/core.py` | - `call()` 获取 builder 上下文。<br>- 触发 `func.make_llvm(context)`。<br>- 调用 `create_tle_raw_region_by_llvm_func(...)` 生成 `dsl_region` op。<br>![alt text](../assets/images/dsl_region_op.PNG) |
| C++ 桥接: IR 注入和类型桥接 | `third_party/tle/triton_tle.cc` | - `third_party/tle/triton_tle.cc` 为 `create_tle_raw_region_by_llvm_func` 和 raw passes 暴露 Python 绑定。<br>- `third_party/tle/triton_tle_raw.cc` 实现 `createTLERawRegionByLLVMFunc`: 解析函数，将其克隆到当前模块，执行参数/返回类型映射，并创建 `tle::DSLRegionOp` + `tle::YieldOp`。 |


#### 后端: LLVM IR 转换 — 参数处理和 Triton/TLE-Raw 数据桥接

| 步骤 | 模块 | 关键 Pass 开发 |
|---|---|---|
| 后端 pass 注册 | `third_party/nvidia/backend/compiler.py` | - `make_ttgir()` 插入 `tle.raw_passes.add_tle_convert_arg_to_memdesc(pm)`，将 `dsl_region` 张量参数转换为 memdesc 形式。<br>- `make_llir()` 插入 `tle.raw_passes.add_tle_dsl_region_inline(pm)`，在 LLVM 转换之前将 `dsl_region` 内联到主控制流中。<br>![alt text](../assets/images/make_ttgir_and_make_llir.png) |
| 参数桥接 | `TleConvertArgToMemDesc`（TTGIR 阶段） | - 将 `dsl_region` 中的张量参数/结果转换为 memdesc 语义，添加本地存储和同步。<br>- 关键操作:<br>&nbsp;&nbsp;- 张量操作数 → `LocalAlloc` + `LocalStore`；<br>&nbsp;&nbsp;- `dsl_region` 结果张量 → `LocalLoad` 读回；<br>&nbsp;&nbsp;- 必要时插入 `NVVM::Barrier0Op`；<br>&nbsp;&nbsp;- 处理 pack 相关的新类型。 |
| LLVM 内联准备 | `TleDSLRegionInline`（LLIR 阶段） | - 从 region op 内联 `tle.dsl_region`。<br>- 关键操作:<br>&nbsp;&nbsp;- 拆分块，创建延续；<br>&nbsp;&nbsp;- 将 yield 重写为到延续的分支；<br>&nbsp;&nbsp;- 替换原始 `dsl_region` 结果的使用；<br>&nbsp;&nbsp;- 删除 `dsl_region` op。 |


#### 语义对象映射

| 语义对象 | Triton 侧 | TLE-Raw 侧 | LLVM 侧 |
|---|---|---|---|
| 标量参数 | `i32`/`f32`/... | 直接作为 `Tle_ArgType` | LLVM 标量参数 |
| 指针参数 | `tt.ptr<T>` | 直接传递或提取为 LLVM ptr | `attribute((address_space(N))) T*` |
| 张量输入 | `tensor<...>` | 转换为 `ttg.memdesc` / `dsl_region` 操作数 | 展开为 allocated/aligned/offset/sizes/strides |
| 张量输出 | `tensor<...>` | `dsl_region` 结果 + `tle.pack`/yield | LLVM 结构体或多返回字段，然后重新打包 |

## TLE-Raw 内核契约与代码生成

MLIR 后端是 TLE-Raw 的实验性实现。

### 设计与结构

MLIR 路线分两个阶段编译：编译器先编译 TLE-Raw 内核并把生成的代码提取为字符串，再由一条独立的流水线把该字符串注入原始的 Triton IR。触发内核编译的入口是 `python/triton/experimental/tle/raw/runtime.py` 中的 `dialect` 函数，它构造一个 `MLIRJITFunction` 对象来保存内核元数据与编译状态。`MLIRCodeGenerator` 定义在 `python/triton/experimental/tle/raw/mlir/codegen.py` 中，规定前端解析规则以及如何把 Python 代码下降为对应的 MLIR；随后 `MLIRJITFunction` 施加预定义的编译流水线，产物是「大体基于 `LLVM Dialect`」的 MLIR，被提取为字符串交给注入阶段。

#### 函数参数类型

函数参数必须带注解，分两类：`InOut` 表示参数可能在函数内被修改，`Input` 表示参数只读、不得修改。标注为 `InOut` 的参数会在生成的 MLIR 中被自动返回，以便用 SSA 分析 Triton 侧的值变化。注解需按 MLIR 文本格式给出 shape 与类型信息，该文本会被解析为 MLIR 类型，用于构建后续 LLVM 下降所需的函数签名。

#### Triton 内核调用

在 Triton kernel 中，TLE-Raw 内核通过 `tle_raw.call` 调用，实现在 `python/triton/experimental/tle/language/raw/core.py`。该 API 接受三个参数：被调用的内核对象、输出列表与输入列表。输出列表与输入列表按顺序拼接，构成 `DSLRegionOp` 的操作数，输出列表的类型则定义结果类型。

在 `DSLRegionOp` 的 region 内部，`SignaturePattern::apply` 插入协议操作（如 `ExtractOp`），把 Triton 侧操作数映射到 LLVM 被调用函数的签名，内核调用落成 `LLVM::CallOp`；返回值由 `ReturnPattern::apply` 转换回，并经 `tle::YieldOp` 传播到外层作用域。

### 下降

下降的关键组件实现在 `third_party/tle/dialect/lib/Conversion/TleToLLVM` 与 `third_party/tle/dialect/lib/Transforms` 中。其中三点最为重要：`DSLRegionOp` 的张量操作数与结果会被转换为 `TritonGPU` 方言中的 `MemDesc`；`DSLRegionOp` 由 TLE 的 pass 与转换下降并消除；以及为 `ExtractOp` 与 `PackOp` 定义下降转换规则。

#### 共享内存分配

在 Triton 中张量通常分配在寄存器里，这使 TLE-Raw 内核内部的不同线程无法访问张量的任意元素。因此在进入 `DSLRegionOp` 之前，张量操作数会被转换为共享内存 `MemDesc`：先分配本地内存，再把张量值写入其中；`DSLRegionOp` 之后再把数据读回张量，用于替换后续引用。对应实现在 `third_party/tle/dialect/lib/Transforms/ConvertArgToMemDesc.cpp`。

对每个张量操作数，通过 `LocalAllocOp` 分配一块共享内存区域，由 `LocalStoreOp` 填充，并用 `LocalDeallocOp` 释放；对张量结果，在 `DSLRegionOp` 之后插入 `LocalLoadOp`。此外，转换时会在该区域之前插入块级 `NVVM::Barrier0Op`。布局方面，共享内存描述符禁用 swizzling（使用 `(1, 1, 1)` 参数），同时保留 Triton 编码中的张量顺序。

#### 消除 `DSLRegionOp`

在 `third_party/tle/dialect/lib/Transforms/DSLRegionInline.cpp` 中，`DSLRegionOp` 通过把 region 的控制流改写为显式 LLVM 分支（`LLVM::BrOp`）、并把 `tle::YieldOp` 替换为跳转到续块的分支来内联。在后续 LLVM 转换中，`DSLRegionOp` 也由 `third_party/tle/dialect/lib/Conversion/TleToLLVM/DSLRegionOpToLLVM.cpp` 处理。

#### `ExtractOp` 下降

`ExtractOp` 在 `third_party/tle/dialect/lib/Conversion/TleToLLVM/ExtractOpToLLVM.cpp` 中按转换后的操作数形态（`MemDesc` 或 LLVM 值）下降，当前策略为：

- `ExtractAllocatedPtrOp` 下降为共享内存分配的指针。
- `ExtractAlignedPtrOp` 下降为共享内存分配的指针。
- `ExtractOffsetOp` 下降为常量 0。
- `ExtractSizesOp` 下降为由 memdesc shape 导出的常量。
- `ExtractStridesOp` 按 memdesc shape 与内存序计算逐维 stride。

## 环境准备：带 Python 绑定的 LLVM

MLIR 路线依赖一份提供 Python 绑定的定制 `llvm-project` 构建。开发版本仍不稳定，建议装在虚拟环境里以免影响系统环境。有两条路径。

### 路径 A：从源码构建 llvm-project

```bash
git clone https://github.com/flagos-ai/llvm-project.git
git checkout triton_3.6.x
```

在已装好编译 `llvm-project` 所需依赖的前提下构建：

```bash
cmake -G Ninja -B build -S llvm -DLLVM_ENABLE_PROJECTS="mlir;llvm;lld" -DLLVM_TARGETS_TO_BUILD="host;NVPTX;AMDGPU" -DCMAKE_BUILD_TYPE=Debug -DCMAKE_EXPORT_COMPILE_COMMANDS=ON -DCMAKE_C_COMPILER=clang -DCMAKE_CXX_COMPILER=clang++ -DLLVM_ENABLE_LLD=ON -DMLIR_ENABLE_BINDINGS_PYTHON=ON
cmake --build build
```

Python 产物落在 `build/tools/mlir/python_packages/mlir_core/mlir/`。让解释器找到它有两种方式：设置环境变量，或在确认不影响宿主环境后软链进 site-packages：

```bash
export PYTHONPATH=<LLVM_PROJECT_PREFIX_PATH>/build/tools/mlir/python_packages/mlir_core/mlir/:${PYTHONPATH}
ln -s <LLVM_PROJECT_PREFIX_PATH>/build/tools/mlir/python_packages/mlir_core/mlir/ <PYTHON_PREFIX_PATH>/lib64/python3.10/site-packages/mlir
```

### 路径 B：构建 LLVM wheel

```bash
apt install clang
git clone --recursive https://github.com/flagos-ai/flagtree_mlir.git
cd llvm-wheel
python -m build -w
pip install ./dist/llvm_wheel-0.1.0-cp{}-cp{}-linux_x86_64.whl --force-reinstall
```

该 wheel 构建器把对应版本的 LLVM 打包，默认 LLVM 源为 `https://github.com/flagos-ai/llvm-project/tree/triton_v3.6.x`。装好 wheel 后再构建 FlagTree 自身：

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
