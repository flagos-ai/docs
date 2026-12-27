# Use Common IR

This section introduces how to use Common IR. Common IR is not a separate user-facing language: you reach it through the TLE front ends, so the kernel source stays TLE and the build decides whether the TLE lowering passes through Common IR.

## Check whether the build has Common IR

`triton._common_ir` reports both the compiled-in capability and the effective switch:

```{code-block} python
from triton._common_ir import AVAILABLE, ENABLED

print(AVAILABLE, ENABLED)
```

- `AVAILABLE` is `True` only when the Common IR plugin is built into this `libtriton`.
- `ENABLED` is `True` only when the plugin is built in **and** the run-time gate is not disabled. It is the switch both the TLE front end and the backend conversion pass read.

## Enable Common IR at build time

The `enflame`, `hcu`, `iluvatar`, `metax` and `mthreads` builds download [FLIR](https://github.com/flagos-ai/flir) into `third_party/flir` and compile Common IR support by default; the `ascend` and `tsingmicro` builds also use FLIR. The NVIDIA and AMD builds do not compile Common IR by default. To opt in on NVIDIA, enable it at install time:

```{code-block} bash
FLAGTREE_COMMON_IR=1 python -m pip install -e . --no-build-isolation
python test/CommonIR/native_matmul_gpu.py
```

Do not set `FLAGTREE_BACKEND` at the same time. Turning compiled support on or off requires rebuilding FlagTree, because it is not a per-kernel option. NVIDIA's Common IR adaptation is still in progress and is not enabled by default.

## Disable the Common IR path at run time

A build that includes Common IR support uses the Common IR path by default. Export `FLAGTREE_COMMON_IR=0` before starting the process to fall back to the native path:

```{code-block} bash
FLAGTREE_COMMON_IR=0 python your_script.py
```

A build without Common IR support always uses the native path, and the variable has no effect.

## Write kernels on GPU

No kernel change is needed. Write the buffer operations as usual and let the build pick the path:

```{code-block} python
buf = tle.gpu.alloc([BLOCK_M, BLOCK_K], dtype=tl.float16, scope=tle.gpu.smem, nv_mma_shared_layout=False)
tle.gpu.copy(a_tile, buf, [BLOCK_M, BLOCK_K])
values = buf.load()
buf.store(values)
```

`buf` is a `tle.gpu.buffered_tensor`; `load()` and `store(value)` are spelled identically in native and Common IR builds. A Common IR build keeps the whole-buffer TileIR operations until the conversion stage, and reports an explicit front-end error for the forms it does not support instead of silently bypassing Common IR:

- `tle.gpu.alloc` buffers with alias;
- `tle.gpu.copy` with a mask, or completion barriers used outside global-to-shared TMA copies;
- remote-buffer `tle.gpu.local_ptr`;
- ordinary pointer copies carrying offsets (add the offset to the pointer operand instead).

The full front-end form to Common IR-form to native-TTGIR mapping is in [TLE-Lite, TLE-Struct, and TLE-Raw](../FlagTree_overview/compilation_architecture/features-tle.md).

## Write kernels on Ascend

On Ascend the shared `tle.dsa` surface is provided by the Common IR front end, which also exposes the tile-granularity primitives directly:

|Primitive|Signature|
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
|`tle.dsa.hint`|`hint(**kwargs)`|

`with tle.dsa.hint(...)` declares hints that stay active until the end of the block. `tle.dsa.workspace` returns a `Workspace` over a caller-provided global-memory ring buffer; `slot(stage)` returns the pointer of one stage. The memory spaces are the Ascend ones (`tle.dsa.ascend.UB`, `L1`, `L0A`, `L0B`, `L0C`), and the pipe and event enumerations come from `tle.dsa.ascend.PIPE`.

## Verify a Common IR build

```{code-block} bash
python -m pytest -q test/CommonIR/test_gpu_semantics.py
python -m pytest -q test/CommonIR/test_gpu_wgmma_bridge.py python/test/tle/integration/test_tle_tma_copy.py
python -m pytest -q python/test/tle/unit/test_tle_whitelist.py
python -m pytest -q python/test/tle/unit/test_tle_gpu_buffer_access.py
lit -sv --filter='gpu-tileir' build/cmake.*/test
```

The lit cases check both the intermediate TileIR contract and the absence of Common IR operations or un-eliminated bridge casts in the final TTGIR.
