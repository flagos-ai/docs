# Quick Start

This page runs one operator end to end: a 4x2 8-bit image is flipped horizontally on the GPU, copied back and printed. The program uses the installed package, the convenience entry point selected by `flagcv::setDevice`, and caller-owned CUDA allocations.

The example is written for the `nvidia` backend. The FlagCV calls are identical on every backend; only the allocation and copy calls come from that platform's runtime API.

## 1. Create the project

```{code-block} text
flip_demo/
  CMakeLists.txt
  main.cpp
```

`CMakeLists.txt` finds the installed FlagCV package and the platform toolkit:

```{code-block} cmake
cmake_minimum_required(VERSION 3.23)
project(flip_demo LANGUAGES CXX)

find_package(FlagCV REQUIRED)
find_package(CUDAToolkit REQUIRED)

add_executable(flip_demo main.cpp)
target_link_libraries(flip_demo PRIVATE FlagCV::flagcv CUDA::cudart)
```

## 2. Write the program

```{code-block} cpp
#include <flagcv/flagcv.hpp>
#include <cuda_runtime.h>
#include <cstdio>

int main() {
  const int width = 4, height = 2;
  unsigned char host[] = {1, 2, 3, 4,
                          5, 6, 7, 8};

  cudaSetDevice(0);  // Select the CUDA device for the caller's allocations.
  flagcv::setDevice("nvidia", 0);  // Select FlagCV's logical device.

  void *src = nullptr, *dst = nullptr;
  cudaMalloc(&src, sizeof(host));
  cudaMalloc(&dst, sizeof(host));
  cudaMemcpy(src, host, sizeof(host), cudaMemcpyHostToDevice);

  flagcv::GpuMat in(src, width, height, flagcv::Depth::k8U, 1);
  flagcv::GpuMat out(dst, width, height, flagcv::Depth::k8U, 1);

  flagcv::flip(in, out, 1);

  cudaMemcpy(host, dst, sizeof(host), cudaMemcpyDeviceToHost);
  for (unsigned char v : host)
    std::printf("%d ", v);
  std::printf("\n");

  cudaFree(src);
  cudaFree(dst);
}
```

The two device selections are separate on purpose. `cudaSetDevice(0)` sets the CUDA current device used by `cudaMalloc`, `cudaMemcpy` and the default stream; `flagcv::setDevice("nvidia", 0)` selects the FlagCV `Handle` that the convenience overloads use on this thread. They must name the same device, because the buffers and the stream must belong to a context compatible with that `Handle`.

`flagcv::GpuMat` is a non-owning view: it takes a pointer, the width and height in pixels, a `Depth`, a channel count and an optional row pitch in bytes. A zero pitch, which this example uses implicitly by omitting the argument, means densely packed rows.

## 3. Build and run

Configure the consumer against the install prefix, then build and run:

```{code-block} shell
cmake -B build -DCMAKE_PREFIX_PATH=/opt/flagcv
cmake --build build
./build/flip_demo
```

## 4. Check the output

```{code-block} text
4 3 2 1 8 7 6 5
```

The flip code `1` reverses columns within each row, so `1 2 3 4` becomes `4 3 2 1` and `5 6 7 8` becomes `8 7 6 5`. A code of `0` reverses rows, and a negative code reverses both.

The first call for a given operand layout compiles the kernel through the out-of-process Triton compiler; later calls with the same signature launch the cached kernel. That is why a first run can take noticeably longer than the second.

## 5. Use an explicit Handle and stream

For explicit device and stream management, construct a `Handle` and pass it as the first argument. Both interfaces share the same runtime and kernel implementation. This snippet assumes the `in` and `out` views from the previous step and a `cudaStream_t` the caller has already created on the same device.

```{code-block} cpp
flagcv::Handle handle("nvidia", 0);
flagcv::flip(handle, in, out, 1, stream);
cudaStreamSynchronize(stream);
```

A `Handle` binds one backend and device and owns the compiled-kernel cache for that pair. It is not thread-safe: use one `Handle` per host thread, and a separate `Handle` for each backend and device. The handle's modules are released when it is destroyed, so keep it alive until the stream has finished its enqueued FlagCV work.

```{note}
Calls enqueue on the supplied native stream and return without synchronizing. Synchronize the stream before reading results, and keep the buffers, the stream and the `Handle` alive until the queued work completes.
```

## Next steps

- Operand, mask and aliasing rules: [C++ Operator Interfaces](../user_guide/cpp-operators.md).
- What each operator supports: [Supported Operators and Hardware](../overview/operators.md).
- Correctness and device validation: [Testing Guide](../user_guide/testing.md).
- What happens between the call and the kernel: [Architecture](../overview/architecture.md#compile-and-launch-path).
