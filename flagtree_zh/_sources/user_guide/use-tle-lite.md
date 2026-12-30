# 使用 TLE-Lite

本节介绍如何使用 TLE-Lite。TLE-Lite 在 `triton_v3.6.x` 分支上可用。

## 内存管理

您可以使用以下操作来管理内存。

### tle.load

- 签名：`tle.load(ptr, mask=None, other=None, is_async=False)`
- 保留 `tl.load` 的语义，并追加异步调度提示。
- 对结果会在计算密集区域复用的全局内存读取，使用 `is_async=True`。
- 边界瓦片上显式给出 `mask` 与 `other`，避免越界通道读到未定义值。

```{code-block} python
offs = base + tl.arange(0, BLOCK)
mask = offs < n_elements
x = tle.load(x_ptr + offs, mask=mask, other=0.0, is_async=True)
```

```{code-block} python
for k in tl.range(0, K, BK, num_stages=2):
    a = tle.load(a_ptr + k * stride_a, is_async=True)
    b = tle.load(b_ptr + k * stride_b, is_async=True)
    acc = tl.dot(a, b, acc)
```

## 张量切片

根据指定的子切片形状将输入张量分割为子切片网格，并提取给定坐标处的子切片。
GPU：支持提取到寄存器和共享内存中。

### tle.extract_tile

根据指定的子切片形状将输入张量分割为子切片网格，并提取给定坐标处的子切片。

支持提取到寄存器和共享内存中。

```{code-block} python
# x 是 [4, 4]
# z 是 [2, 2]
# 将 x 分割为 shape=[2, 2] 的子切片网格，并提取 [0, 0] 处的子切片
z = x.extract_tile(index=[0, 0], shape=[2, 2])
```

### tle.insert_tile

根据子切片形状将输入张量分割为子切片网格，并用新的切片更新指定坐标处的子切片。

支持从寄存器和共享内存进行更新。

```{code-block} python
# x 是 [4, 4]，y 是 [2, 2]，z 是 [4, 4]
# 将 x 分割为 shape=[2, 2] 的子切片，用 y 更新 [0, 0] 子切片，并返回完整的 [4, 4] 张量
z = x.insert_tile(y, index=[0, 0])
```

### 张量视图

三种视图构造函数在全局内存张量上描述瓦片网格，内核按索引选择瓦片，不必自己计算地址。`tle.tile_load(view, index)` 加载 `index` 选中的瓦片。

- `tle.make_partition_view(ptr, shape, strides, tile, padding_value=...)`：常规分块视图，张量形状为 `shape`、元素步长为 `strides`，按 `tile` 切成瓦片；`padding_value` 决定越界瓦片读到什么值。
- `tle.make_strided_view(ptr, shape, strides, tile, traversal_strides=...)`：分块视图，瓦片起点按 `traversal_strides` 推进，而不是按瓦片尺寸推进。
- `tle.make_gather_scatter_view(ptr, shape, strides, tile, sparse_dim=..., padding_value=..., bounds_check=...)`：分块视图，沿 `sparse_dim` 的索引在每次加载时给出，用于收集与分散模式。

```{code-block} python
# 常规分块视图
p_view = tle.make_partition_view(
    x_ptr, shape=(M, N), strides=(N, 1), tile=(BM, BN), padding_value="zero"
)
tile = tle.tile_load(p_view, index=(pid_m, pid_n))

# 起点按步长推进的分块视图
s_view = tle.make_strided_view(
    x_ptr, shape=(M, N), strides=(N, 1),
    tile=(BM, BN), traversal_strides=(SM, SN),
)

# 行维度上的收集与分散视图
gs_view = tle.make_gather_scatter_view(
    x_ptr, shape=(M, N), strides=(N, 1),
    tile=(BM, BN), sparse_dim=(0,),
    padding_value="zero", bounds_check=True,
)
gathered = tle.tile_load(gs_view, index=(row_indices, pid_n))
```

## 扫描和排序操作

扫描和排序操作提供了部分张量原语，如前缀、排名和选择，适用于基于直方图的 top-k、流压缩以及块级排序和分桶场景。

TLE-Lite 将这些操作保持为高级语义，而不是将其绑定到特定的硬件实现：用户描述扫描和排序意图，后端根据硬件选择寄存器或共享内存的下层策略。

### tle.cumsum

`tle.cumsum(input, axis=0, reverse=False, dtype=None)` 在一次操作中沿 `axis` 维度计算排他性累积和与总和。

- **签名**: `tle.cumsum(input, axis=0, reverse=False, dtype=None)`
- **用途**: 使用单个语义扫描操作同时计算块张量的排他性前缀/后缀和与总和。
- **返回值**: `(exclusive_sum, total_sum)`。
- **典型场景**: top-k、直方图前缀、流压缩以及需要部分排名/偏移的块级分区逻辑。
- `exclusive` 与 `input` 形状相同；`total` 是扫描块的标量和。
- `reverse=True` 表示反向排他性和，适用于降序基数/top-k 选择中的后缀计数。
- `dtype` 可以显式控制累加/结果类型。默认情况下，窄整数提升为 32 位整数，bfloat16 提升为 float32。
- 对于包含性累积和，使用 `exclusive_sum + input`。
- 对无效通道使用显式掩码加载，并将非活动通道设置为 0，确保 `total_sum` 仅计算有效元素。
- 支持的作用域是 `axis=0` 的静态秩-1 块张量；这涵盖了 TLE top-k 内核已使用的直方图和基数选择工作负载。

简单示例：

```{code-block} python
exclusive, total = tle.cumsum(x, axis=0)
inclusive = exclusive + x
```

## 流水线

### tle.range

`tle.range` 是 TLE 的循环范围控制器：接受 `range` 与 `tl.range` 的参数，并追加循环调度提示。

- 签名：`tle.range(arg1, arg2=None, step=None, num_stages=None, loop_unroll_factor=None, disallow_acc_multi_buffer=False, flatten=False, warp_specialize=False, disable_licm=False, reorder=False, loop_vectorize_factor=None)`
- `num_stages`：循环的软件流水级数。
- `loop_unroll_factor`：作用于循环体的展开因子。
- `disallow_acc_multi_buffer`：禁止累加器多缓冲。
- `flatten`：把嵌套循环折叠为单个循环。
- `warp_specialize`：为循环启用线程束专用化执行。
- `disable_licm`：关闭循环不变量外提。
- `reorder`：按给定深度重排循环体。
- `loop_vectorize_factor`：作用于循环的向量化因子。

```{code-block} python
for k in tle.range(0, K, BK, num_stages=2, loop_unroll_factor=4, reorder=1):
    a = tl.load(a_ptr + k * stride_a)
    acc += a
```

### 管道与阶段

`tle.pipe` 描述了生产者与一个或多个消费者之间的显式数据流边。它同时记录持有逻辑块的共享内存阶段以及使该块对消费者可见所需的同步，使得 CTA 级别的加载/计算重叠和线程束专用的生产者/消费者代码能够使用类型化描述符，而不是手动编写多个屏障。

- **签名**: `tle.pipe(*, capacity, scope="cta", name=None, readers=None, one_shot=False, **fields)`
- **用途**: 创建一个类型化管道，用于显式描述 CTA 级别的生产者/消费者数据流、环形缓冲区阶段重用和同步边。
- **参数**:
  - `capacity`: 编译时常量正整数，表示管道阶段的数量；每个负载字段的第一维必须等于 `capacity`。
  - `scope`: 支持的值为 `"cta"`。
  - `name`: 可选的管道名称，用于 IR/诊断；如果提供，必须是字符串。
  - `readers`: 可选的读取器名称列表；省略表示默认的 SPSC 读取器；对于 SPMC，传入 `("left", "right")`。
  - `one_shot`: 是否为单次就绪/完成边；适用于启动数据广播。`one_shot=True` 不支持 `close`。
  - `**fields`: 一个或多个负载缓冲区，必须是由 `tle.gpu.alloc(..., scope=tle.gpu.smem)` 返回的共享内存缓冲张量，秩 >= 2。
- **命名规则**:
  - 管道字段名称和读取器名称必须是有效的 Python 标识符。
  - 名称不能以 `_` 开头。
  - `fields` 和 `readers` 是保留名称。
- `tle.pipe(...)` 返回一个管道描述符。它拥有分阶段的负载字段，并通过 `writer()` 和 `reader(...)` 创建生产者/消费者端点。
- `capacity` 个阶段形成一个环形缓冲区。`iter` 映射到 `stage = iter % capacity`，使用相位位来区分重用轮次。

### 生产者

生产者持有 `pipe.writer()`。它获取一个可写阶段，为逻辑块填充所有必要的字段，然后提交该块，使数据对消费者可见。

- `pipe_value.writer()` → `pipe_writer`: 为当前管道创建单个写入器端点。
- 写入器始终可以看到所有负载字段。
- `writer.acquire(iter)` → `pipe_slot`: 获取一个生产者可写的阶段，返回一个移除了前导 `capacity` 维度的槽位。
- 用户应在 `writer.acquire(iter)` 和 `writer.commit(iter)` 之间生成字段数据。
- `writer.commit(iter)` → `None`: 将阶段标记为就绪，对订阅的消费者可见。同一逻辑块的所有字段写入必须在提交之前完成。
- `writer.close(iter)` → `None`: 发布一个关闭的阶段，供感知关闭的消费者循环退出或切换状态。`one_shot=True` 的管道不支持 `close`。
- 提交是生产者侧的可见性边界。

### 消费者

消费者持有 `pipe.reader(...)`。它等待已发布的块，读取返回的槽位，并在所有读取完成后释放阶段。

- `pipe_value.reader(name=None, fields=None)` → `pipe_reader`: 创建一个消费者端点。
- 对于 SPSC 管道（`readers=None`），必须省略 `name`。
- 对于 SPMC 管道（例如 `readers=("mma", "epilogue")`），必须传入 `name` 并匹配已声明的读取器。
- `fields` 可以是编译时常量的非空元组/列表，包含唯一的负载字段名称；省略表示订阅所有字段。
- 字段子集的消费者仅缩小端点视图和 `wait().slot`；它们不会创建新管道。
- `reader.wait(iter)` → `pipe_wait_result`: 等待阶段就绪或关闭，返回槽位和关闭标志。
- 标准消费路径读取 `wait_result.slot`；仅在处理关闭时检查 `wait_result.is_closed`。
- `reader.release(iter)` → `None`: 消费后释放阶段，允许生产者重用。应在所有 `wait(iter).slot` 读取完成后调用。
- 等待是消费者侧的可见性边界；释放是消费者侧的释放信号。

### 负载字段

- `**fields` 定义了每个阶段携带的数据。每个字段通过名称在 `pipe_slot` 上暴露，例如 `slot.q` 或 `slot.scale`。
- `pipe_slot` 还暴露 `fields: dict[str, tle.gpu.buffered_tensor]`。
- `pipe_wait_result` 包含 `slot: pipe_slot` 和 `is_closed: tl.tensor`。
- 一个管道可以携带一个或多个字段。拆分管道时，按逻辑生命周期和读取器协议拆分，而不是按底层传输拆分。
- 同一槽位中的不同字段可以通过不同的机制生成，例如 TMA 复制、cp.async 风格的复制或 `tle.gpu.local_ptr` + `tl.store`。用户仍然在为该逻辑块生成所有字段后调用一次 `writer.commit(iter)`。
- 每个字段的传输方式由编译器从生产者侧 IR 推断；它不是用户填写的管道属性，也不应编码到管道名称、字段名称或额外的用户属性中。
- 当读取器仅消费字段的子集时，使用 `pipe.reader(name, fields=(...))` 缩小读取器视图；这不会创建新的令牌。
- 保持管道字段来源可见。不透明的共享内存指针逃逸、未跟踪的共享存储或无法证明安全的重叠写入将直接报错，不会静默回退。
- NVIDIA 下层将 CTA 作用域的 SMEM 管道映射到 NVWS/mbarrier 同步。多字段负载需要在管道字段根粒度上证明负载窗口、字段所有权、参与者数量和源顺序安全性。

### 生命周期

- SPSC 管道表示一个生产者向一个默认消费者发布数据。
- SPMC 管道表示一个生产者向多个命名消费者发布相同的逻辑块，例如 `("mma", "epilogue")`。
- `iter` 是逻辑块 ID。在同一块内，生产者和所有参与的消费者应使用相同的 `iter`。
- 标准循环生命周期为 `writer.acquire(iter)` → 生成字段 → `writer.commit(iter)` → `reader.wait(iter)` → 消费字段 → `reader.release(iter)`。
- `one_shot=True` 表示单次就绪/完成边，通常与 `capacity=1` 一起使用；在此模式下不要依赖环形重用或 `close`。

### 简单示例

自动软件流水线仍然可以通过 `tl.range(..., num_stages=...)` 触发。显式管道适用于需要在程序中可见生产者/消费者拆分的场景。

```{code-block} python
stage_buf = tle.gpu.alloc([2, BLOCK], dtype=tl.float32, scope=tle.gpu.smem)
pipe = tle.pipe(capacity=2, scope="cta", name="x_pipe", x=stage_buf)
writer = pipe.writer()
reader = pipe.reader()
offs = tl.arange(0, BLOCK)

slot = writer.acquire(k)
tl.store(tle.gpu.local_ptr(slot.x), tl.load(x_ptr + k * BLOCK + offs))
writer.commit(k)

ready = reader.wait(k)
x = tl.load(tle.gpu.local_ptr(ready.slot.x))
reader.release(k)
```

## 分布式

Triton 分布式 API 由四个核心部分组成：设备网格定义、分片规范描述、同步和远程访问（点对点通信）。

跨卡/跨节点的底层通信在不同层级上提供：TLE-Lite 和 TLE-Struct 的分布式原语通过 FlagCX 完成跨设备通信；TLE-Raw 则更底层，与 Raw 处于同一级别，通过 NVSHMEM 直接提供设备端通信接口（见[使用 TLE-Raw](use-tle-raw.md)），且 NVSHMEM 仅用于 NVIDIA 卡。

### 跨后端的分布式原语

由于 TLE-Lite 与 TLE-Struct 的分布式原语走 FlagCX 而不是某个厂商私有传输，同一份内核源码可以同时到达 NVIDIA 与国产硬件。在 FlagTree 0.8.0 中，分布式原语集已支持至少四个国产后端。目标集合为天数智芯、海光、昆仑芯和达摩院；0.8.0 验证了天数智芯、海光与昆仑芯，因为验证环境中没有达摩院的机器。每个已验证后端覆盖至少三个通算融合算子，其性能与等价的 PyTorch 实现对比测量，而不是对比理论峰值。

构成这套能力的原语即下文所述的：`tle.device_mesh`（拓扑）、`tle.sharding`（分布状态）、`tle.remote`（点对点访问）、`tle.signal` / `tle.signal_wait`（信令）以及 `tle.distributed_barrier`（子网格同步）。实现了这些原语的后端，在内核层面提供与 NVIDIA 相同的契约，只是底层硬件支持程度不同。

### 分布式内核的自动调优

分布式内核也参与自动调优：搜索覆盖内核的可调参数（块与瓦片尺寸、流水深度、通信阶段的启动几何），并按形状记录最优配置。搜索既可由图模式（`torch.compile` 下）触发，也可由即时模式触发，因此先在即时模式下运行、随后被编译的内核会保留已调优的配置，而不会退回默认值。

自动调优按内核选择启用：未配置自动调优的内核保持静态启动参数，这对配置已由外层调度固定的内核是正确的选择。

自动调优本身由 `flagtree.tune.autotune` 提供。它包装一个 Python 函数，函数的关键字参数即可调参数，因此同一个包装器既覆盖单次内核启动，也覆盖由多次启动组成的融合算子：

```{code-block} python
from flagtree.tune import autotune, to_hashable

@autotune(
    config_space=[{"block_size": 32}, {"block_size": 64}],
    key_fn=lambda x: to_hashable(x),
    prune_fn=lambda config, x: config["block_size"] <= x.numel(),
)
def operation(x, block_size):
    ...  # 用 block_size 启动 kernel
```

- `config_space` 为候选配置，每个候选是一个关键字参数字典；每个字典都必须能作为被包装函数的一次调用。
- `key_fn` 返回可哈希的工作负载键值，例如 `to_hashable(tensor)`，它返回形状、步长与数据类型。可调参数在算出键值之后才注入。
- `prune_fn` 为可选过滤器，用于剔除当前工作负载无法运行的候选。
- `cache_dir` / `cache_version` 指定调优缓存位置与失效键。缓存默认取 `FLAGTREE_AUTOTUNE_CACHE_DIR`（若已设置），否则为 `<Triton 缓存目录>/autotune`；拓扑变化时应修改 `cache_version`，避免复用上一拓扑的缓存条目。
- 调用侧可传 `autotune=False` 表示不调优、直接运行第一个配置；传 `autotune_allow_arg_overwrite=True` 允许显式参数覆盖被调优的参数。

分布式调优按调用通过 `autotune_pg` 选择，它是参与各进程号共享的 `torch.distributed` 进程组：

```{code-block} python
operation(x, autotune_pg=autotune_group)
```

- 每个参与的进程号都必须是 `autotune_pg` 的成员，且 `torch.distributed` 已初始化。
- 各进程号先各自裁剪候选，再只对交集按相同顺序调优，因此所有进程号评估的是同一组候选。
- 某候选的延迟取组内最大值，即最慢的进程号决定选型。由组内进程号 0 查询缓存并广播选中的配置，调优结果由每个节点的本地进程号 0 写入调优缓存。
- 所有进程号必须使用相同的 `autotune` 设置。设置不一致、公共候选为空，或任一进程号准备失败时，会在每个进程号上抛出 `ValueError`，而不是让其他进程号继续等待。
- 每个候选先跑 5 次预热，再跑 10 次计时，最后执行选中的配置以产生结果。


### 设备网格

#### tle.device_mesh

`tle.device_mesh` 定义物理设备的拓扑结构。它是所有分布式操作的基础上下文。

```{code-block} python
class device_mesh:
    def __init__(self, topology: dict):
        """
        初始化 DeviceMesh。

        Args:
            topology (dict): 描述硬件层次结构的字典。
                             键是层级名称；值可以是整数（用于 1D）
                             或元组列表（用于多维层级）。
        """
        self._physical_ids = ...  # 内部存储：扁平化的物理 ID 列表 (0..N-1)
        self._shape = ...         # 当前逻辑视图的形状，例如 (2, 2, 4, 2, 2, 4)
        self._dim_names = ...     # 当前维度的名称
        # 初始化和解析逻辑...

    @property
    def shape(self):
        """返回当前网格的逻辑形状。"""
        return self._shape

    @property
    def ndim(self):
        """返回维度数量。"""
        return len(self._shape)

    def flatten(self):
        """
        将网格展平为 1D。通常用于基于环的通信模式。
        """
        return self.reshape(prod(self._shape))

    def __getitem__(self, key):
        """
        支持切片操作并返回子网格。
        支持标准切片（slice 对象）和整数索引。
        """
        # 计算切片后的新形状和选定的物理 ID
        # ...
        return sub_mesh

    def __repr__(self):
        return f"DeviceMesh(shape={self._shape}, names={self._dim_names})"


# 定义复杂的硬件层次结构
topology = {
    # 节点间层级（2x2 = 4 个节点）
    "node": [("node_x", 2), ("node_y", 2)],
    # 节点内 GPU（4 个设备）
    "device": 4,
    # GPU 内集群（2x2）
    "block_cluster": [("cluster_x", 2), ("cluster_y", 2)],
    # 每个集群内的块（4 个块）
    "block": 4
}

# mesh.shape -> (2, 2, 4, 2, 2, 4)
# 总大小 = 256
mesh = tle.device_mesh(topology=topology)
```

### 分片规范

`tle.sharding` 用于声明张量在设备网格上的当前分布状态。分割列表描述了张量的每个维度如何在网格上分区，而部分和列表指示张量是否处于部分和状态。任何未显式提及的网格轴被视为广播（复制）。

- `tle.S(axis)`：分割——表示张量维度沿指定的网格轴分区。
- tle.B: 广播/复制 — 表示张量维度沿任何未显式引用的网格轴完全复制（即不分割）。
- `tle.P(axis)`：部分——表示张量仅持有部分值（例如部分和），必须沿指定的网格轴归约以获得完整结果。

```{code-block} python
def sharding(tensor, splits, partials):
    """
    注解：仅用于标注张量的布局状态。
    它不生成任何运行时代码，但指导编译器进行后续优化或正确性检查。
    """
    return tensor


# 定义一个分片规范，其中：
# - 轴 0 沿 "cluster" 维度分割（具体为 ["cluster_x", "cluster_y"]），
# - 轴 1 沿 "device" 维度分割，
# - 张量沿 "block" 维度处于部分状态（需要归约来解析）。
x_shard = tle.sharding(
    mesh,
    split=[["cluster_x", "cluster_y"], "device"],
    partial=["block"]
)

# 使用上述分片规范创建分片张量
x = tle.make_sharded_tensor(x_ptr, sharding=x_shard, shape=[4, 4])
```

### 同步

在复杂的分布式算子中——例如 Ring-AllReduce 或具有独立行/列通信的流水线执行——我们通常只需要同步同一"行"或"列"内的线程块，而不是整个集群。全局同步会引入不必要的等待开销。
此 API 支持子网格同步，这意味着在大型物理集群中，我们可以定义多个逻辑"通信组"，并在每个组内独立执行同步。

```{code-block} python
def distributed_barrier(mesh):
    """
    如果传入子网格，则仅同步该子网格内的设备。
    子网格外的设备应将此指令视为空操作
    （或者编译器应确保其控制流永远不会到达此点）。
    """
    pass
```

#### tle.distributed_barrier

`tle.distributed_barrier` 仅同步与给定网格或子网格对应的设备集合。

从相邻分片读取（环式交换）。

```{code-block} python
node_rank = tle.shard_id(mesh, "node")
device_rank = tle.shard_id(mesh, "device")
next_device = (device_rank + 1) % mesh.shape[1]
remote_x = tle.remote(x, shard_id=(node_rank, next_device), scope=mesh)
tle.distributed_barrier(mesh)
neighbor_vals = tl.load(remote_x)
```

### 远程访问

`tle.remote` 用于获取位于另一设备上的张量的句柄。这对应于点对点通信或直接内存访问（例如 RDMA/NVLink 加载）。它使内核能够显式地从特定分片访问数据。

```{code-block} python
def remote(tensor, shard_id, scope):
    """
    获取驻留在特定设备分片上的远程张量的句柄。

    :param tensor: 逻辑分布式张量（已用 tle.sharding 标注）。
    :param shard_id: tuple。目标设备在设备网格中的坐标。
                     例如，如果 mesh=(2,4) 且 shard_id=(0, 3)，则指节点 #0 上的 GPU #3。
    :return: RemoteTensor。支持 load、store 等操作。
    """
```

`tle.remote`: 显式读取或写入远程分片。

```{code-block} python
node_rank = tle.shard_id(mesh, "node")
device_rank = tle.shard_id(mesh, "device")
next_device = (device_rank + 1) % mesh.shape[1]
remote_x = tle.remote(x, shard_id=(node_rank, next_device), scope=mesh)
tle.distributed_barrier(mesh)
neighbor_vals = tl.load(remote_x)
```

### 设备网格坐标与重分片

#### tle.shard_id

- 签名：`tle.shard_id(mesh, axis)`
- 含义：返回当前程序在指定网格轴上的坐标。
- `axis` 可以是轴名称（如 `"node"`、`"device"`、`"cluster_x"`）或轴序号。
- 典型用途：构造环交换、分阶段全规约、簇协同计算中的对端分片标识。

```{code-block} python
mesh = tle.device_mesh({"node": 2, "device": 4})
node_rank = tle.shard_id(mesh, "node")      # 0..1
device_rank = tle.shard_id(mesh, "device")  # 0..3
```

#### tle.reshard

分布状态转换。该接口在当前版本中仍为预留入口，尚未实现（调用会抛出 `NotImplementedError`）。推荐流程：用 `tle.device_mesh` 定义拓扑，用 `tle.sharding` 标注分布状态，用 `tle.reshard` 做分布状态转换，计算内核始终保持逻辑张量视角。

```{code-block} python
x_full = tle.reshard(x, spec=tle.sharding(mesh, split=[], partial=[]))
```

#### tle.distributed_dot

在当前线程块簇范围内执行分布式矩阵乘。在 NVIDIA Hopper（H100）及更新架构上，一组 CTA 可以通过 DSMEM 进行高带宽、低延迟的数据交换；`tle.distributed_dot` 旨在利用该能力，使跨块矩阵乘无需手动处理 DSMEM 屏障与数据搬运。其行为取决于输入张量 `a` 与 `b` 在簇网格上的分片规格。

```{code-block} python
def distributed_dot(a, b, c=None):
    """
    在当前线程块簇范围内执行分布式矩阵乘。

    参数：
        a (Tensor)：左操作数，需带簇级分片标注。
        b (Tensor)：右操作数，需带簇级分片标注。
        c (Tensor，可选)：累加器。

    返回：
        Tensor：计算结果，分布状态由输入推导。
    """
```

该接口在当前版本中仍为预留入口，尚未实现（调用会抛出 `NotImplementedError`）。

### 远程访问的目标域

`tle.remote` 获取其他设备上数据分片的访问句柄，对应点对点通信或直接内存访问（RDMA/NVLink 加载）。当前实现按 `space` 区分三种目标域：

```{code-block} python
def remote(tensor, shard_id, scope=None, space="cluster", dtype=None,
           offset=None, coopkind=None, context_id=0, mode=None):
    ...
```

- `tensor`：必填。簇路径为共享内存指针或 buffered_tensor；设备 / 节点路径为 `tle.create_dist_tensor` 返回的 `DistributedRtContext`。
- `shard_id`：必填。编译期整数或运行期 32 位整数标量；簇路径为目标块标识，设备路径为节点内对端进程号，节点路径为全局进程号。编译期网格坐标必须配合 `scope`。
- `scope`：`device_mesh`；使用网格坐标形式的 `shard_id` 时必填。
- `space`：`"cluster"`（缺省）、`"device"` 或 `"node"`。
- `dtype`：簇路径可选，省略时从输入推导；设备 / 节点路径必填。
- `offset`：设备路径必填；簇 / 节点路径不支持。
- `coopkind`：FlagCX 写入/读取可选，节点路径可用，设备路径在选用复制模式时也可用；取值为 `"thread"` / `"warp"` / `"block"` 或 `GroupKind`，缺省为 `GroupKind.BLOCK`。
- `context_id`：FlagCX 写入/读取可选；选择预创建的 FlagCX 网络上下文，必须是 `[0, INT32_MAX]` 范围内的编译期整数，缺省为 `0`。
- `mode`：`"copy"` 为设备路径显式选择 FlagCX 写入/读取。

#### 簇路径（簇内通信，DSMEM）

面向同一线程块簇（CTA 簇）内跨块的共享内存访问（Hopper 及以上架构的 DSMEM），`space` 缺省时即此路径。输入支持两种：

- 共享内存指针（标量或张量）：直接返回簇地址空间的远端指针，可参与 `tl.load` / `tl.store`，输入为块张量时保留形状；
- tle buffered_tensor：返回带远端标记的缓冲区，再用 `tle.gpu.local_ptr(...)` 物化远端指针视图。

`shard_id` 是簇内目标块的标识；传 `scope` 时由网格线性化坐标，并会按网格推断启动簇维度（要求 `num_ctas=1`，一个程序映射一个块）。对已是簇内共享空间的指针，`shard_id=0` 时直接返回本地访问。

```{code-block} python
# 此处 smem 是 buffered_tensor，例如由 tle.gpu.alloc 返回
remote_smem = tle.remote(smem, shard_id=(node_rank, next_device), scope=mesh)
remote_ptr = tle.gpu.local_ptr(remote_smem, (rows, cols))
vals = tl.load(remote_ptr)
```

#### 设备路径（节点内跨 GPU 通信，NVLink 点对点传输）

面向同一节点内 GPU 之间、经 FlagCX 注册窗口（对称内存）的直接内存访问（NVLink P2P）。与节点路径类似，`tensor` 传 `create_dist_tensor` 返回的 `DistributedRtContext`，但返回的是普通全局地址空间的远端指针，`offset` 参数必填——指定远端窗口内的元素偏移（Python 整数或标量整数张量，内部归一为 i64）。

与节点路径的关键区别：设备路径的远端指针就是普通全局指针，后续 `tl.load` / `tl.store` 支持任意的分块 / 多维访存，没有"仅连续传输"的限制；偏移基准由 `offset` 一次固定，之后的指针运算按普通全局指针处理。

```{code-block} python
remote_base = tle.remote(scatter_ctx, space="device",
                         dtype=input_ptr.dtype.element_ty,
                         shard_id=target_rank,
                         offset=SCATTER_NODE_SLICE_OFFSET_ELEMS + source_slot_offset_elems)
scatter_ptrs = (remote_base +
                (scatter_row + row_offs[:, None]) * N + input_col + col_offs[None, :])
tl.store(scatter_ptrs, values, mask=scatter_row_mask & col_mask)
```

在 NVIDIA 后端，设置 `FLAGCX_LOAD=ON` 或显式传入 `mode="copy"`，可将 `space="device"` 上配对的 `tl.load` / `tl.store` 编译为节点内 FlagCX 写入/读取。此时 `shard_id` 使用节点内进程号，元素偏移加在返回的指针上；该拷贝遵循下文节点路径的连续区间和加载/存储配对约束。

两条设备路径中，整数 `shard_id` 都表示节点内进程号，元组则是 `scope` 中的坐标。例如主机侧创建 `scope=tle.device_mesh({"device": 4})[2:4]` 时，`shard_id=(0,)` 选中本地进程号 2，而 `shard_id=0` 仍选中本地进程号 0。

#### 节点路径（节点间通信，FlagCX/RDMA）

面向跨节点点对点传输，数据面基于 FlagCX 注册内存（对称窗口）。

**HCU 后端：通信接口选择与环境连通性。** 在 HCU 后端使用 FlagCX/RDMA 通信时，应确保各进程号所选的 SHCA 接口之间具备任务所需的网络连通性。在采用网络平面隔离的部署环境中，仅按 GPU 就近选择通信接口，可能选到无法互通的 SHCA，从而导致通信失败。遇到此类问题时，应先核实实际所选接口之间的连通性，再调整接口选择或检查网络配置；接口编号与分组必须以实际环境为准，这种分组是特定部署的行为，并非 HCU 后端的通用限制。

例如，在配置了网络隔离的本地测试环境中，`{shca_0, shca_3}` 与 `{shca_1, shca_2}` 各自组内互通、组间不通。下表行为发送方、列为接收方（`PASS`：可达；`FAIL`：不可达）。

| 发送方 / 接收方 | `shca_0` | `shca_1` | `shca_2` | `shca_3` |
| --- | --- | --- | --- | --- |
| `shca_0` | PASS | FAIL | FAIL | PASS |
| `shca_1` | FAIL | PASS | PASS | FAIL |
| `shca_2` | FAIL | PASS | PASS | FAIL |
| `shca_3` | PASS | FAIL | FAIL | PASS |

当前版本仅支持连续数据传输，使用前请注意：

- 主机侧必须先用 `tle.create_dist_tensor(comm_buf)` 把通信缓冲区注册到 FlagCX 对称内存窗口，返回的 `DistributedRtContext` 作为内核参数传入；设备间分散写入与节点间点对点传输可共用同一注册窗口。本地侧使用的缓冲区必须是该上下文所注册的同一个缓冲区，并作为全局指针参数直接传给内核。
- `dtype` 必填；不支持 `offset` 参数——偏移要加在返回的指针上。
- 传输形状受限：标量拷贝一次传一个元素；张量拷贝两侧必须复用同一个连续区间 `tl.arange(0, N)`，掩码只支持无掩码或复用同一个共享前缀掩码 `offsets < valid_n`（`1 <= valid_n <= N`）。
- 单次传输的数据量受编译器张量大小限制：一次传输的元素个数 N 必须是 2 的幂且不超过 `33554432`（2^25），超出会在编译期直接报错。要传输更多数据，需要把数据拆成多块，用循环多次调用加载/存储，每次传输一块。
- 加载的结果必须直接且仅供配对的存储使用；二者必须位于同一基本块，加载在前、存储在后，期间不能插入访存、原子操作、屏障或其他通信操作；并且恰好一侧使用节点远端指针。
- 不支持稀疏访问、多维分块加载/存储、带步长访问、非零起点区间、两侧范围不一致——编译期直接拒绝，动态违规则触发设备断言。
- `coopkind` 支持 `thread` / `warp` / `block`，默认 `block`（整个 CTA 收敛地发出一次传输）；`context_id` 选择预创建的 FlagCX 网络上下文，其用户层含义与 `tle.distributed_barrier` 中的 `context_id` 相同：它既不是对端进程号，也不是传输/屏障序号，而是以 `i32` 操作属性而非运行时操作数发出；编译器校验它是 `[0, INT32_MAX]` 范围内的编译期整数，所选上下文还必须存在于运行时通信组中，且对应对端必须使用兼容的上下文分配，缺省为上下文 `0`。
- 设备侧没有 `rank()` / `num_ranks()`，拓扑由主机以编译期常量传入内核；`shard_id` 推荐直接传主机预计算的全局进程号整数，也可以传网格坐标元组 + `scope`（经 `physical_ids` 解析为全局进程号）。节点路径下 `scope` 不影响启动配置。

使用方式：先用 `tle.remote` 拿到指向对端节点的远端指针，再用一对加载/存储完成传输，传输方向由加载/存储的位置决定：

- **PUT（本地 → 远程）**：先从本地缓冲区加载，再存储到远端指针，数据即从本节点写入远程节点。
- **GET（远程 → 本地）**：写法与 PUT 完全对称，方向相反——从远端指针加载，再存储进本地缓冲区，数据即从远程节点读回本地。

```{code-block} python
# PUT：本地 load + 远端 store
remote_dst = tle.remote(ctx, space="node", dtype=DTYPE,
                        shard_id=remote_rank, coopkind=tle.GroupKind.BLOCK, context_id=0)
offsets = tl.arange(0, BLOCK_SIZE)
mask = offsets < nelems
vals = tl.load(comm_buf + src_offset + offsets, mask=mask)
tl.store(remote_dst + dst_offset + offsets, vals, mask=mask)

# GET：远端 load + 本地 store
remote_src = tle.remote(ctx, space="node", dtype=DTYPE,
                        shard_id=remote_rank, coopkind=tle.GroupKind.BLOCK, context_id=0)
vals = tl.load(remote_src + src_offset + offsets, mask=mask)
tl.store(comm_buf + dst_offset + offsets, vals, mask=mask)
```

常见错误写法：

```{code-block} python
# 错：多维 / tiled 访问
vals = tl.load(remote_dst + rows[:, None] * N + cols[None, :])  # 编译期拒绝
# 原因：node 路径把 load/store 对整体 lowering 为一次 RDMA put/get，
# 接口只支持连续数据（1D 线性区间），无法表达 2D tile 的离散地址。

# 错：把偏移传给 remote
remote_dst = tle.remote(ctx, space="node", dtype=DTYPE, shard_id=r, offset=1024)  # 报错
# 原因：node 路径下 tle.remote 只负责解析目标 peer，返回的是指向对端
# 窗口基址的指针；源/目的偏移由后续 load/store 时的 src_offset / dst_offset 表达。

# 错：两侧区间不一致，或 mask 不是共享前缀
vals = tl.load(local + tl.arange(0, N), mask=mask)
tl.store(remote + tl.arange(0, M), vals, mask=mask2)  # 拒绝
# 原因：传输长度和两侧偏移是从 load/store 的指针表达式共同推导的，
# 两侧 range / mask 不一致时，传多少、从哪传到哪无法确定，编译期拒绝。
```

#### tle.signal

`tle.signal` 原子更新远端对端的同步槽位。该原语仅发送信号，不传输数据，也不在接收端等待完成。

```{code-block} python
def signal(device_dptr, peer, slot_id, value=None, op="inc",
          space="intra_node", group_kind="block", context_idx=0,
          scope="system"):
    ...
```

`op="inc"` 将目标信号槽位加一；`op="add"` 将 `value` 加到目标信号槽位，此时必须提供 `value`，前者必须省略。`space` 选择通信范围（`intra_node`、`inter_node` 或 `world`），`peer` 是该范围内的进程号。`context_idx` 选择预分配的网络上下文。`scope` 控制信号操作对节点上线程的可见性：`"system"` 表示对所有设备上的所有线程可见，`"device"` 表示仅对当前设备上的线程可见；`"device"` 仅在单节点场景下有意义，大多数情况下 `"system"` 是正确选择。`group_kind="block"`（默认）时，CTA 内所有线程必须收敛执行该操作；整个组集合发出一次远端更新。

#### tle.signal_wait

`tle.signal_wait` 等待本地同步槽位达到目标值。

```{code-block} python
def signal_wait(device_dptr, slot_id, wait_kind, target=None,
               group_kind="block", context_idx=0, order="acquire"):
    ...
```

`wait_kind` 选择等待模式：`"signal"` 等待槽位值达到 `target`；`"counter"` 等待槽位中的计数器达到 `target`；`"shadow"` 从运行时本地维护的影子缓冲区读取目标值，因此必须省略 `target`。`slot_id` 与 `tle.signal` 共享同一信号槽位命名空间。`group_kind` 和 `context_idx` 的语义与 `tle.signal` 一致。`order` 约束等待操作的内存序，由于 `tle.signal_wait` 是读取操作，仅允许 `"relaxed"` 和 `"acquire"`，大多数情况下默认值 `"acquire"` 是正确的选择。

### 组合示例

#### 异步过滤与压缩

组合 `tle.load` 和 `tle.cumsum`：先用带掩码的异步加载读入一个瓦片，再根据谓词生成有效标志，最后用 `tle.cumsum` 生成紧凑写回偏移和当前块的有效总数。

```{code-block} python
pid = tl.program_id(0)
offs = pid * BLOCK + tl.arange(0, BLOCK)
mask = offs < n_elements

x = tle.load(x_ptr + offs, mask=mask, other=0.0, is_async=True)
keep = (x > threshold) & mask
active = keep.to(tl.int32)

write_offsets, active_total = tle.cumsum(active, axis=0)
block_base = tl.load(block_offsets_ptr + pid)

tl.store(out_ptr + block_base + write_offsets, x, mask=keep)
tl.store(block_counts_ptr + pid, active_total)
```

#### 流水化瓦片后处理

组合 `tle.pipe`、共享内存指针视图和张量切片。生产者把全局瓦片分阶段写入共享内存；消费者读取就绪阶段，对其中一个子瓦片做局部变换，再把更新后的完整瓦片写回输出。

```{code-block} python
tile_buf = tle.gpu.alloc([2, BM, BN], dtype=tl.float32, scope=tle.gpu.smem)
pipe = tle.pipe(capacity=2, scope="cta", name="post_pipe", tile=tile_buf)
writer = pipe.writer()
reader = pipe.reader()

rows = tl.arange(0, BM)[:, None]
cols = tl.arange(0, BN)[None, :]

for t in tl.range(0, n_tiles):
    slot = writer.acquire(t)
    vals = tle.load(x_ptr + tile_offset(t, rows, cols), mask=tile_mask(t, rows, cols), other=0.0, is_async=True)
    tl.store(tle.gpu.local_ptr(slot.tile, (rows, cols)), vals)
    writer.commit(t)

for t in tl.range(0, n_tiles):
    ready = reader.wait(t)
    tile = tl.load(tle.gpu.local_ptr(ready.slot.tile, (rows, cols)))
    sub = tile.extract_tile(index=[0, 0], shape=[BM // 2, BN // 2])
    sub = tl.maximum(sub, 0.0)
    tile = tile.insert_tile(sub, index=[0, 0])
    tl.store(out_ptr + tile_offset(t, rows, cols), tile, mask=tile_mask(t, rows, cols))
    reader.release(t)
```

#### 多字段管道与选择性读取器

组合多字段管道负载和读取器字段子集。一条管道槽位同时承载 TMA 产生的瓦片和本地写入的缩放向量；矩阵乘读取器只订阅瓦片，尾声读取器同时消费瓦片和缩放。

```{code-block} python
q = tle.gpu.alloc([PIPE_CAPACITY, BM, BK], dtype=tl.float16, scope=tle.gpu.smem)
scale = tle.gpu.alloc(
    [PIPE_CAPACITY, BM],
    dtype=tl.float32,
    scope=tle.gpu.smem,
    nv_mma_shared_layout=False,
)

pipe = tle.pipe(
    capacity=PIPE_CAPACITY,
    scope="cta",
    name="multi_field_inputs",
    readers=("mma", "epilogue"),
    q=q,
    scale=scale,
)

writer = pipe.writer()
mma_reader = pipe.reader("mma", fields=("q",))
epilogue_reader = pipe.reader("epilogue", fields=("q", "scale"))

slot = writer.acquire(k)
tle.gpu.copy(q_desc, slot.q, [BM, BK], [q_block, k_block])
tl.store(tle.gpu.local_ptr(slot.scale, (tl.arange(0, BM),)), scale_values)
writer.commit(k)

q_ready = mma_reader.wait(k).slot
q_tile = tl.load(tle.gpu.local_ptr(q_ready.q))
mma_reader.release(k)

epilogue_ready = epilogue_reader.wait(k).slot
q_for_epilogue = tl.load(tle.gpu.local_ptr(epilogue_ready.q))
scale_tile = tl.load(tle.gpu.local_ptr(epilogue_ready.scale, (tl.arange(0, BM),)))
epilogue_reader.release(k)
```

#### 分布式交换与重分片

组合 `tle.device_mesh`、`tle.sharding`、`tle.shard_id`、`tle.remote`、`tle.distributed_barrier` 和 `tle.reshard`。当前分片读取相邻设备的瓦片完成环风格交换，然后构造复制的视图进入本地计算。

```{code-block} python
mesh = tle.device_mesh({"node": 2, "device": 4})
x_spec = tle.sharding(mesh, split=["device"], partial=[])
x = tle.make_sharded_tensor(x_ptr, sharding=x_spec, shape=[M, K])

node_rank = tle.shard_id(mesh, "node")
device_rank = tle.shard_id(mesh, "device")
next_device = (device_rank + 1) % mesh.shape[1]

neighbor_x = tle.remote(x, shard_id=(node_rank, next_device), scope=mesh)
tle.distributed_barrier(mesh)
neighbor_vals = tl.load(neighbor_x)

x_full = tle.reshard(x, spec=tle.sharding(mesh, split=[], partial=[]))
acc = local_compute(x_full, neighbor_vals)
```

## 与 `tle.gpu.local_ptr` 交互的原语

以下 API 与 `tle.gpu.local_ptr` 一起使用。更多信息请参见 [使用 TLE-Struct](use-tle-struct.md)。

- `tl.load`（用于 local_ptr）
- `tl.store`（用于 local_ptr）
- `tl.atomic_add`/`and`/`cas`/`max`/`min`/`or`/`xchg`/`xor`（用于 local_ptr）
