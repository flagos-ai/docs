# 架构

FlagCV 对外提供 C++ API，并使用由调用方管理的图像缓冲区。每次调用都把算子提交到调用方拥有的原生 stream 上。运行时在缓存未命中时触发编译。

## 分层

```{code-block} text
include/flagcv/        public C++ API
      |
src/core/              operator-family entry points
      |
src/lowering           operands + params -> LoweredOp (validation lives here)
      |
src/runtime            cache lookup, compile on miss, launch
      |-- compiler/             out-of-process Triton compiler (Python)
      `-- backends/<platform>/  dlopen'd plugin: context, module load, launch
```

每个箭头都是单向的。核心库既不链接厂商 SDK，也不链接 Python：它只通过外部编译进程访问工具链，只通过后端插件访问设备。

(kernel-resolution)=
## 内核解析

依次查询两个注册表：

1. `backends/<platform>/kernels/registry.json`
2. `kernels/registry.json`（通用 Triton 内核）

平台注册表优先，失败时直接向调用方报告。平台自己的 `compiler.py` 会在编译前检查内核约束，例如 depth、通道数与对齐。

(compile-and-launch-path)=
## 编译与启动路径

```{code-block} text
flagcv::flip(handle, src, dst, code)
  lower_flip()                       validate, build LoweredOp
  launch()                           cache key -> Handle's kernel cache
    miss: resolve_kernel()           platform registry, then common
          CompilerClient::request()  JSON line to the compiler process
            python3 -m flagcv_codegen.main     (started once, kept alive)
              backends/<platform>/compiler.py  choose blocks/warps/grid
              triton.compile(target from the plugin)
              -> artifact file + launch metadata
          plugin.load(artifact bytes)
    plugin.launch(grid, args, stream)  no compiling, no synchronizing
```

编译进程在第一次缓存未命中时启动，并为宿主进程中的每个 `Handle` 服务，因此 Python 与 Triton 的导入开销在每个进程中只付一次，而不是每次编译都付。它从不初始化设备：编译目标（例如 `cuda:90:32`）由插件上报，所以编译器不导入任何框架，也不需要 GPU。协议为每行一个 JSON 对象；其说明见 [compiler/flagcv_codegen/main.py](https://github.com/flagos-ai/FlagCV/blob/main/compiler/flagcv_codegen/main.py)。

运行时使用编译器已校验过的参数布局启动编译好的 Triton 内核。受支持的内核不需要额外的临时缓冲区。

每次与编译器交互，读和写都遵循同一个单调时钟截止时间。`FLAGCV_COMPILER_TIMEOUT_MS` 默认为 120000 ms。超时会丢弃协议连接、终止编译器的进程组并尝试有界回收；之后的请求可以在回收完成后启动新的编译器。关闭 `Handle` 会释放它加载的模块。进程退出时，共享编译器会先获得一段短暂的 EOF 宽限期，然后再被终止。

(selecting-a-device)=
### 选择设备

`flagcv::setDevice(backend, ordinal)` 为当前调用线程上的便捷重载选择 `Handle`。每个线程按后端与序号各自保留一个 `Handle` 及其已加载模块，直到线程退出。选择失败时保留该线程之前的选择。便捷调用必须先完成一次成功的选择。显式传入 `Handle` 的调用与线程选择无关。

设备选择会保留调用线程的 SDK 设备与上下文。缓冲区与原生 stream 必须属于与所选 `Handle` 兼容的上下文。NVIDIA 使用设备的主上下文。请保持缓冲区与 stream 存活，并在拥有它们的线程退出前完成已排队的工作。

**已加载的模块。** 每个 `Handle` 在它所绑定设备的上下文中拥有一个缓存。缓存按内核名称以及操作数/参数签名匹配，包括 depth、通道数、16 字节基址对齐、constexpr 取值与运行时参数类型。运行时的图像尺寸与 stride 在类型相同、且所有 `add_hinted_param` 的可整除类别都匹配时，可以复用同一个模块。运行时对每个后端在每个进程中只查询一次编译器身份。

```{warning}
修改已注册的内核、提供方或编译器设置后，请重启进程。编译器身份对每个后端在每个进程中只查询一次，运行中的进程会继续使用它首次看到的身份。
```

**文件。** 编译产物写入 `$FLAGCV_CACHE_DIR/artifacts/<backend>/<hash>/`（默认缓存根目录为 `~/.cache/flagcv`），每个 FlagCV 后端有独立命名空间，按 Triton 的编译产物哈希分目录。该哈希反映目标、编译器、选项、签名与 JIT 依赖。Triton 自己的缓存（`~/.triton/cache`）保存中间 IR。新进程会启动新的编译进程，并可能复用 Triton 产物。每个 `Handle` 仍然加载自己的设备模块，并在上下文销毁前释放它们。

**位置与覆盖。** `FLAGCV_PYTHON` 选择编译进程使用的解释器（默认 `python3`）。内核、编译器与平台提供方依次在 `FLAGCV_DATA_DIR`、相对于 `libflagcv` 的安装数据目录、构建时所用的源码树中查找。插件依次在 `FLAGCV_PLUGIN_DIR`、`libflagcv` 同级的 `flagcv/` 目录、构建树中查找。完整的环境变量列表见[环境变量](../reference/environment-variables.md)。

(units-pitch-vs-stride)=
## 单位：pitch 与 stride

公开 API 的 `row_pitch` 以**字节**为单位，因为成像硬件会为 DMA 在行尾填充，而该填充与 `width * channels * depth_size` 无关。内核指针按像素 depth 定型，其算术以**元素**为单位推进。

`GpuMat::row_stride()` 是唯一进行该换算的地方。公开 API 之下的一切 - `ImageSpec::row_stride`、`LoweredOp` 携带的参数、内核参数 - 都以元素为单位。

## 掩码

掩码为零的位置，目标图像保持其原有的字节内容不变。内核通过把掩码并入 store 谓词来实现这一点，绝不使用 `tl.where(mask, result, 0)`。

```{note}
因此带掩码的调用要求 `dst` 已初始化。只要掩码可能为零，就必须在调用前初始化目标图像。
```

## 内存所有权

`flagcv::GpuMat` 以视图方式引用由调用方负责分配与释放的图像缓冲区。请保持所有缓冲区、stream 与 `Handle` 存活，直到已排队的工作完成。来自不同宿主线程的并发调用应使用各自独立的 `Handle`。重叠与操作数规则见 [C++ 算子接口](../user_guide/cpp-operators.md)。

## 插件边界

插件使用 `backends/backend.hpp` 中的 ABI，可以共用 `backends/common` 中的内部辅助代码。它们以纯数据形式接收操作数布局与参数，不包含核心内部头文件。

基于模块的驱动可以共用[驱动辅助代码](https://github.com/flagos-ai/FlagCV/blob/main/backends/common/driver_backend.hpp)来完成上下文绑定、模块加载与启动。AMD 与 Hygon 共用内部 HIP 驱动辅助代码，但各自独立解析 SDK，并保留各自的后端名、提供方、注册表与产物路径。

插件还会上报编译目标（`cuda:90:32`、`hip:gfx936:64` 等）与 Triton 后端名，这正是编译进程能够为它从未接触过的设备进行编译的原因。每个平台提供方定义自己的产物格式、Triton 后端名、元素块上限与产物校验方式。

[平台清单](operators.md#hardware-support)区分了插件可用性、离线 ABI 检查与设备实测证据。SDK 与提供方的实际定义见[后端源码](https://github.com/flagos-ai/FlagCV/tree/main/backends)。

运行时与提供方的拆分方式沿用 FlagDNN 的做法。Python 算子评测保留 FlagGems 使用的用例、候选实现与 JSON 接口。参见 [FlagDNN](https://github.com/flagos-ai/FlagDNN) 与 [FlagGems](https://github.com/flagos-ai/FlagGems)。
