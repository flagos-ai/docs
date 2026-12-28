# 使用 Common IR

本节介绍如何使用 Common IR。Common IR 不是独立的用户侧语言：您通过 TLE 前端使用它，kernel 源码仍然是 TLE，由构建决定 TLE 的 lowering 是否经过 Common IR。

## 检查构建是否包含 Common IR

`triton._common_ir` 同时给出编译期能力与实际生效的开关：

```{code-block} python
from triton._common_ir import AVAILABLE, ENABLED

print(AVAILABLE, ENABLED)
```

- 仅当 CommonIR 插件被编译进当前 `libtriton` 时，`AVAILABLE` 为 `True`。
- 仅当插件已编译进构建**且**运行期开关未被关闭时，`ENABLED` 为 `True`。TLE 前端与后端转换 pass 读取的都是这个开关。

## 在构建期启用 Common IR

`enflame`、`hcu`、`iluvatar`、`metax`、`mthreads` 构建默认自动下载 [FLIR](https://github.com/flagos-ai/flir) 到 `third_party/flir` 并编译 CommonIR 支持；`ascend` 与 `tsingmicro` 构建同样使用 FLIR。NVIDIA 与 AMD 构建默认不编译 CommonIR；在 NVIDIA 上需在安装时显式开启：

```{code-block} bash
FLAGTREE_COMMON_IR=1 python -m pip install -e . --no-build-isolation
python test/CommonIR/native_matmul_gpu.py
```

不要同时设置 `FLAGTREE_BACKEND`。开启或关闭编译支持仍需重新构建 FlagTree，因为它不是逐 kernel 的选项。NVIDIA 的 CommonIR 适配仍在进行中，尚未默认启用。

## 在运行期关闭 Common IR 路径

含 CommonIR 支持的构建默认走 CommonIR 路径。在启动进程前导出 `FLAGTREE_COMMON_IR=0` 可回退到原生路径：

```{code-block} bash
FLAGTREE_COMMON_IR=0 python your_script.py
```

不含 CommonIR 支持的构建始终走原生路径，该变量不起作用。

## 在 GPU 上编写 kernel

无需改动 kernel。按通常写法使用 buffer 操作，由构建选择路径：

```{code-block} python
buf = tle.gpu.alloc([BLOCK_M, BLOCK_K], dtype=tl.float16, scope=tle.gpu.smem, nv_mma_shared_layout=False)
tle.gpu.copy(a_tile, buf, [BLOCK_M, BLOCK_K])
values = buf.load()
buf.store(values)
```

`buf` 是 `tle.gpu.buffered_tensor`，其 `load()` / `store(value)` 在原生与 CommonIR 构建中写法相同。CommonIR 构建保留整个 buffer 的 TileIR 操作直到 conversion 阶段，并对不支持的形式给出明确的前端错误，而不是静默绕过 CommonIR：

- 带 alias 的 `tle.gpu.alloc` buffer；
- 带 mask 的 `tle.gpu.copy`，或在 GM 到 shared 的 TMA 拷贝之外使用完成屏障；
- remote-buffer `tle.gpu.local_ptr`；
- 普通指针拷贝携带 offsets（应改为对指针操作数本身添加偏移）。

前端形式、CommonIR 形式与原生 TTGIR 结果的完整对应见[TLE-Lite、TLE-Struct 和 TLE-Raw](../FlagTree_overview/compilation_architecture/features-tle.md)。

## 在昇腾上编写 kernel

在昇腾上，共享的 `tle.dsa` 接口面由 CommonIR 前端提供，并直接暴露 tile 粒度的原语：

|原语|签名|
|---|---|
|`tle.dsa.tile_alloc`|`tile_alloc(shape, dtype, mem_addr_space)`|
|`tle.dsa.tile_copy`|`tile_copy(src, dst, shape, inter_no_alias=None)`|
|`tle.dsa.tile_subview`|`tile_subview(src, offsets, sizes, strides)`|
|`tle.dsa.tile_to_tensor`|`tile_to_tensor(memref, writable=True, target_shape=None)`|
|`tle.dsa.tile_gm_offset`|`tile_gm_offset(base, indices, strides)`|
|`tle.dsa.tile_set_flag`|`tile_set_flag(producer_pipe, consumer_pipe, event_id)`|
|`tle.dsa.tile_wait_flag`|`tile_wait_flag(producer_pipe, consumer_pipe, event_id)`|
|`tle.dsa.tile_pipe_barrier`|`tile_pipe_barrier(pipe)`|
|`tle.dsa.tile_cube_launch`|`tile_cube_launch(a, b, acc, stage_a, stage_b, dst, transpose_a=False, transpose_b=False, init=False, mma="")`|
|`tle.dsa.tile_cube_wait`|`tile_cube_wait()`|
|`tle.dsa.workspace`|`workspace(base, capacity, shape, dtype, strides=None, stage_stride=None)`|

`tle.dsa.workspace` 返回一个基于调用方提供的全局内存环形 buffer 的 `Workspace`，`slot(stage)` 返回其中一个 stage 的指针。存储空间使用昇腾的地址空间（`tle.dsa.ascend.UB`、`L1`、`L0A`、`L0B`、`L0C`），流水与事件枚举来自 `tle.dsa.ascend.PIPE`。

## 验证 CommonIR 构建

```{code-block} bash
python -m pytest -q test/CommonIR/test_gpu_semantics.py
python -m pytest -q test/CommonIR/test_gpu_wgmma_bridge.py python/test/tle/integration/test_tle_tma_copy.py
python -m pytest -q python/test/tle/unit/test_tle_whitelist.py
python -m pytest -q python/test/tle/unit/test_tle_gpu_buffer_access.py
lit -sv --filter='gpu-tileir' build/cmake.*/test
```

lit 用例同时检查中间 TileIR 约定，以及最终 TTGIR 中不存在 CommonIR 操作或未消除的桥接 cast。
