# C++ 算子接口

C++ API 声明在 [core.hpp](https://github.com/flagos-ai/FlagCV/blob/main/include/flagcv/core.hpp) 中，并通过 `<flagcv/flagcv.hpp>` 导出。各算子的参数顺序、布局要求与数值语义请参考这些声明。

(operands-and-streams)=
## 操作数与 stream

`GpuMat` 是对调用方已分配设备内存的非拥有视图。输入与目标必须满足算子的尺寸、depth 与通道要求。每个操作数可以有独立的字节 pitch，以及按其元素大小对齐的基址偏移。降级阶段会在编译或启动之前校验布局与操作数的兼容性。

上述算子支持源与目标的完全别名，也支持互不相交的视图。降级阶段会拒绝部分像素重叠。add、subtract、AND 与 NOT 接受 8U 单通道掩码，并在掩码为零的位置保留目标图像原有像素，因此带掩码的调用之前需要初始化目标图像。支持的 depth/通道组合见[算子清单](../overview/operators.md#operators)。

两种 C++ 调用形式都遵循 OpenCV CUDA 的参数顺序：

```{code-block} cpp
multiply(src1, src2, dst, scale = 1.0, dtype = -1, stream = nullptr);
```

`dtype=-1` 使用输入的 depth。显式给出的 OpenCV depth 码必须与操作数一致，因为 FlagCV 目前只支持同 depth 的乘法。只有 32F 支持在 32F 范围内可表示的有限非单位缩放。

`dst` 之后的零表示缩放为 0。若要在单位缩放的乘法中传入 stream，请使用 `multiply(src1, src2, dst, 1.0, -1, stream)`。

调用会排入给定的原生 stream（默认 `nullptr`）。调用方在兼容的设备上下文中拥有该 stream 与缓冲区，并在读取结果或释放存储之前自行同步。调用方需要让 `Handle` 保持存活，直到 stream 完成其排队的 FlagCV 工作。一个 `Handle` 绑定一个后端与一个设备。不同宿主线程上的并发调用应使用各自独立的 `Handle`。

(explicit-and-convenience-calls)=
## 显式调用与便捷调用

以下示例假设 `src` 与 `dst` 是设备 0 上由调用方管理的 CUDA 缓冲区的视图，`stream` 是调用方为该设备与主上下文创建的 `cudaStream_t`。两种形式任选其一。

使用显式 `Handle`：

```{code-block} cpp
flagcv::Handle handle("nvidia", 0);
flagcv::flip(handle, src, dst, 1, stream);
cudaStreamSynchronize(stream);
```

使用线程已选择的设备：

```{code-block} cpp
flagcv::setDevice("nvidia", 0);
flagcv::flip(src, dst, 1, stream);
cudaStreamSynchronize(stream);
```

`setDevice` 为该线程后续的便捷调用选择后端与设备。它不设置 SDK 的当前设备，也不影响显式的 `Handle` 对象；选择失败时保留之前的选择。便捷调用之前必须先有一次成功的选择。线程会为每个已选择的组合保留一个 `Handle` 及其已加载模块，直到线程退出。请在该退出（或析构显式 `Handle`）之前完成工作，然后自行释放 stream 与缓冲区。

## 调用路径

便捷重载使用已选择的 `Handle` 转发到显式重载。降级、编译、缓存与派发的说明见[架构](../overview/architecture.md#compile-and-launch-path)，新增算子的流程见[算子开发](../development/operator-development.md)。

## 签名约定

每个算子族都遵循同一形式，因此加入 `core.hpp` 的声明会保留 OpenCV 的名称与参数顺序：

```{code-block} cpp
void add(Handle& handle,
         const GpuMat& src1,
         const GpuMat& src2,
         const GpuMat& dst,
         Stream stream = nullptr);
```

`handle` 放在首位，因为它携带后端与内核缓存；`stream` 放在末尾并带默认值，使常见调用读起来像 OpenCV。带掩码的重载把掩码插在 stream 之前。`flip` 的 `flip_code` 位于 OpenCV CUDA 所使用的位置，因此 `flagcv::flip(handle, src, dst, code, stream)` 可以直接对应到 `cv::cuda::flip(src, dst, flipCode, stream)`。

`Stream` 是不透明的原生 stream，例如 NVIDIA 上的 `cudaStream_t`。空值表示该后端的默认 stream。它由调用方拥有，并需保持存活直到已排队的工作完成。

`GpuMat::row_pitch()` 返回以字节计的行 pitch，pitch 为零时解析为紧密排列的取值；`GpuMat::row_stride()` 返回以元素计的同一行跨度。公开 API 始终以字节为单位，内核看到的是元素。参见[单位：pitch 与 stride](../overview/architecture.md#units-pitch-vs-stride)。
