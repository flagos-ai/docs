# C++ Operator Interfaces

The C++ API is declared in [core.hpp](https://github.com/flagos-ai/FlagCV/blob/main/include/flagcv/core.hpp) and exported through `<flagcv/flagcv.hpp>`. See the declarations for each operator's argument order, layout requirements and numerical semantics.

## Operands and streams

`GpuMat` is a non-owning view of caller-allocated device memory. Inputs and destination must satisfy the operator's extent, depth and channel requirements. Each operand may have an independent byte pitch and a base offset aligned to its element size. Lowering validates layout and operand compatibility before compilation or launch.

The listed operators accept exact source/destination aliasing and disjoint views. Lowering rejects partial pixel overlap. Add, subtract, AND and NOT accept an 8U single-channel mask and preserve existing destination pixels wherever it is zero, so initialize the destination before a masked call. See the [operator inventory](../overview/operators.md#operators) for the supported depth/channel matrix.

Both C++ forms follow the OpenCV CUDA argument order:

```{code-block} cpp
multiply(src1, src2, dst, scale = 1.0, dtype = -1, stream = nullptr);
```

`dtype=-1` uses the input depth. An explicit OpenCV depth code must match the operands because FlagCV currently supports only same-depth multiplication. Only 32F accepts a finite non-unit scale representable within the 32F range.

A zero after `dst` is a scale of zero. To pass a stream for unit-scale multiplication, use `multiply(src1, src2, dst, 1.0, -1, stream)`.

Calls enqueue on the supplied native stream (default `nullptr`). The caller owns the stream and buffers in a compatible device context and synchronizes before reading results or releasing storage. The caller retains the `Handle` until the stream has finished its enqueued FlagCV work. One `Handle` binds one backend and device. Use distinct `Handle` objects for simultaneous calls on different host threads.

## Explicit and convenience calls

These examples assume `src` and `dst` are views of caller-managed CUDA buffers on device 0 and `stream` is a caller-created `cudaStream_t` for the same device and primary context. Choose either form.

With an explicit `Handle`:

```{code-block} cpp
flagcv::Handle handle("nvidia", 0);
flagcv::flip(handle, src, dst, 1, stream);
cudaStreamSynchronize(stream);
```

With the thread's selected device:

```{code-block} cpp
flagcv::setDevice("nvidia", 0);
flagcv::flip(src, dst, 1, stream);
cudaStreamSynchronize(stream);
```

`setDevice` selects the backend and device for subsequent convenience calls on this thread. It does not set the SDK current device or affect explicit `Handle` objects; a failed selection leaves the previous selection intact. A successful selection is required before convenience calls. The thread retains a `Handle` and its loaded modules for each selected pair until thread exit. Complete work before that exit (or before destroying an explicit `Handle`), then release the stream and buffers yourself.

## Call path

Convenience overloads forward to explicit overloads using the selected `Handle`. See [Architecture](../overview/architecture.md#compile-and-launch-path) for lowering, compilation, caching and dispatch, and [Operator Development](../development/operator-development.md) for how to add an operator.

## Signature conventions

Every operator family follows the same shape, so a declaration added to `core.hpp` keeps the OpenCV name and argument order:

```{code-block} cpp
void add(Handle& handle,
         const GpuMat& src1,
         const GpuMat& src2,
         const GpuMat& dst,
         Stream stream = nullptr);
```

`handle` leads because it carries the backend and the kernel cache; `stream` trails with a default so the common call reads like OpenCV. A mask overload inserts the mask before the stream. `flip` takes its `flip_code` in the position OpenCV CUDA uses, so `flagcv::flip(handle, src, dst, code, stream)` maps directly onto `cv::cuda::flip(src, dst, flipCode, stream)`.

`Stream` is an opaque native stream: a `cudaStream_t` on NVIDIA, for example. A null value means the backend's default stream. The caller owns it and keeps it alive until the enqueued work completes.

`GpuMat::row_pitch()` returns bytes per row, resolving a zero pitch to the densely packed value, while `GpuMat::row_stride()` returns the same row counted in elements. The public API stays in bytes; the kernel sees elements. See [Units: pitch vs stride](../overview/architecture.md#units-pitch-vs-stride).
