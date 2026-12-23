# 快速上手

本页完整跑通一个算子：把一幅 4x2 的 8 位图像在 GPU 上水平翻转，再拷回并打印结果。程序使用已安装的包、由 `flagcv::setDevice` 选择的便捷入口，以及由调用方持有的 CUDA 分配。

示例面向 `nvidia` 后端。FlagCV 的调用在所有后端上完全一致；只有分配与拷贝调用来自对应平台的运行时 API。

## 1. 创建工程

```{code-block} text
flip_demo/
  CMakeLists.txt
  main.cpp
```

`CMakeLists.txt` 查找已安装的 FlagCV 包与平台工具链：

```{code-block} cmake
cmake_minimum_required(VERSION 3.23)
project(flip_demo LANGUAGES CXX)

find_package(FlagCV REQUIRED)
find_package(CUDAToolkit REQUIRED)

add_executable(flip_demo main.cpp)
target_link_libraries(flip_demo PRIVATE FlagCV::flagcv CUDA::cudart)
```

## 2. 编写程序

```{code-block} cpp
#include <flagcv/flagcv.hpp>
#include <cuda_runtime.h>
#include <cstdio>

int main() {
  const int width = 4, height = 2;
  unsigned char host[] = {1, 2, 3, 4,
                          5, 6, 7, 8};

  cudaSetDevice(0);  // 为调用方的分配选择 CUDA 设备。
  flagcv::setDevice("nvidia", 0);  // 选择 FlagCV 的逻辑设备。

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

两处设备选择是刻意分开的。`cudaSetDevice(0)` 设置 `cudaMalloc`、`cudaMemcpy` 与默认 stream 所使用的 CUDA 当前设备；`flagcv::setDevice("nvidia", 0)` 选择该线程上便捷重载所使用的 FlagCV `Handle`。两者必须指向同一设备，因为缓冲区与 stream 必须属于与该 `Handle` 兼容的上下文。

`flagcv::GpuMat` 是非拥有视图：它接收一个指针、以像素计的宽与高、一个 `Depth`、一个通道数，以及可选的以字节计的行 pitch。pitch 为零（本例通过省略该参数隐式使用）表示各行紧密排列。

## 3. 构建并运行

针对安装前缀配置使用方，然后构建并运行：

```{code-block} shell
cmake -B build -DCMAKE_PREFIX_PATH=/opt/flagcv
cmake --build build
./build/flip_demo
```

## 4. 检查输出

```{code-block} text
4 3 2 1 8 7 6 5
```

翻转码 `1` 在每一行内翻转列，因此 `1 2 3 4` 变成 `4 3 2 1`，`5 6 7 8` 变成 `8 7 6 5`。翻转码 `0` 翻转行，取负值则同时翻转行列。

给定操作数布局的第一次调用会通过进程外 Triton 编译器编译内核；之后签名相同的调用直接启动缓存中的内核。这就是首次运行可能明显比第二次慢的原因。

## 5. 使用显式的 Handle 与 stream

如果需要显式管理设备与 stream，可以构造一个 `Handle` 并作为第一个参数传入。两种接口共用同一套运行时与内核实现。这段代码沿用上一步的 `in` 与 `out` 视图，以及调用方已在同一设备上创建好的 `cudaStream_t`。

```{code-block} cpp
flagcv::Handle handle("nvidia", 0);
flagcv::flip(handle, in, out, 1, stream);
cudaStreamSynchronize(stream);
```

一个 `Handle` 绑定一个后端与一个设备，并拥有该组合的已编译内核缓存。它不是线程安全的：每个宿主线程、每个后端与设备组合都应使用各自的 `Handle`。`Handle` 析构时会释放其模块，因此请让它保持存活，直到 stream 完成已排队的 FlagCV 工作。

```{note}
调用只在给定的原生 stream 上排队并立即返回，不做同步。读取结果前请先同步 stream，并在已排队的工作完成前保持缓冲区、stream 与 `Handle` 存活。
```

## 下一步

- 操作数、掩码与别名规则：[C++ 算子接口](../user_guide/cpp-operators.md)。
- 各算子支持的范围：[受支持的算子与硬件](../overview/operators.md)。
- 正确性测试与设备验证：[测试指南](../user_guide/testing.md)。
- 从调用到内核之间发生了什么：[架构](../overview/architecture.md#compile-and-launch-path)。
