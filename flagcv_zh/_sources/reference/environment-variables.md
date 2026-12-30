# 环境变量

FlagCV 从环境变量读取运行时配置。所有变量都是可选的：每个变量要么有明确的默认值，要么有一套无需设置即可解析的查找顺序。

## 运行时变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `FLAGCV_PYTHON` | `python3` | 用于编译内核的 Python 解释器。 |
| `FLAGCV_CACHE_DIR` | `~/.cache/flagcv` | 已编译内核的缓存目录。 |
| `FLAGCV_DATA_DIR` | 安装前缀或源码树 | 内核与编译器资源。 |
| `FLAGCV_PLUGIN_DIR` | 安装前缀或构建树 | 后端插件。 |
| `FLAGCV_COMPILER_TIMEOUT_MS` | `120000` | 编译请求超时，单位毫秒。 |

## 查找顺序

**数据：`FLAGCV_DATA_DIR`。** 设置后，内核、编译器与平台提供方都从 `FLAGCV_DATA_DIR` 获取。否则运行时使用相对于 `libflagcv` 的安装数据目录，若仍找不到，则使用构建时所用的源码树。

**插件：`FLAGCV_PLUGIN_DIR`。** 设置后，后端插件从 `FLAGCV_PLUGIN_DIR` 加载。否则运行时先查找 `libflagcv` 同级的 `flagcv/` 目录，若仍找不到，则回退到构建树。

**缓存：`FLAGCV_CACHE_DIR`。** 编译产物写入 `$FLAGCV_CACHE_DIR/artifacts/<backend>/<hash>/`，每个 FlagCV 后端有独立命名空间，每个 Triton 编译产物哈希对应一个目录。该哈希反映目标、编译器、选项、签名与 JIT 依赖。Triton 自己的缓存（`~/.triton/cache`）保存中间 IR，不受该变量影响。

**解释器：`FLAGCV_PYTHON`。** 唯一的编译进程在第一次缓存未命中时用该解释器启动。它必须能够导入目标后端对应的 FlagTree 发行版；当默认的 `python3` 不是该解释器时请显式设置。

**超时：`FLAGCV_COMPILER_TIMEOUT_MS`。** 每次与编译器交互都用它作为读与写的单调时钟截止时间。超时会丢弃协议连接、终止编译器的进程组并尝试有界回收，之后的请求可以启动新的编译器。非正数取值会作为配置错误被拒绝。

```{note}
这些变量由运行时读取，因此作用于调用 FlagCV 的进程，而不是构建它的进程。请在运行算子的应用程序、容器或作业的环境中导出它们。
```

## 基准测试与测试变量

以下变量由测试与基准测试工具读取，而不是由运行时读取。

| 变量 | 用途 |
| --- | --- |
| `FLAGCV_OPENCV_LIBRARY` | 已构建的 OpenCV CUDA 桥接（`libflagcv_opencv_cuda.so`）路径，用作原生对比方案。参见 [OpenCV CUDA 桥接](../user_guide/benchmarking.md#opencv-cuda-bridge)。 |
| `GEMS_VENDOR` | pytest 驱动使用的厂商名，用于取代对已安装加速器的自动探测。显式给出的 `--device` 必须与该厂商的设备类型（`cuda`、`npu` 等）一致，未知取值会被拒绝。 |
| `OpenCV_DIR` | C++ 设备测试与桥接所使用的 OpenCV 构建的 CMake 包目录。 |

## 参见

- [架构：编译与启动路径](../overview/architecture.md#compile-and-launch-path)：编译进程如何使用这些设置。
- [安装 FlagCV](../getting_started/install.md)：这些默认值所解析到的安装布局。
