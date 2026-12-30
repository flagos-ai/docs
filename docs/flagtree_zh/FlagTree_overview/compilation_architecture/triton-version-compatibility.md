# Triton 3.6 到 3.7 兼容性

FlagTree 0.8.0 跟随 Triton 3.7。本页汇总 3.6 与 3.7 两个发布分支之间会影响「面向 Triton 编写的代码」的差异，便于在升级前检查既有 kernel、插件或 IR 工具。这是一份兼容性摘要，不是完整变更清单。

## 对比范围

对比使用两个发布快照（`v3.6.0` 与 `v3.7.1`），二者从同一基线分叉：3.6 分支在基线之后有 6 个提交，3.7 分支有 408 个。快照差异约 706 个文件、新增 55,540 行、删除 18,530 行，因此按最终源码快照对比，而不是把 `v3.6.0..v3.7.1` 当作线性提交区间。

3.7 的主要方向：

1. Python 稳定 API 以增量扩展为主：新增 `tl.squeeze`、`tl.unsqueeze`，公开 `tl.to_tensor`，完善 `tl.cat`，Tensor Descriptor 增加显式 TF32 舍入。
2. Python 兼容性风险主要在实验性 Gluon、AOT 工具、Proton 与独立的 `triton_kernels` 包。
3. 新增完整的树外 TTIR/TTGIR dialect、pass 与 op 插件体系。
4. NVIDIA 侧重点是 Blackwell/Thor、TMA im2col、tcgen05 multicast、`ld.red` 与 Warp Specialization。
5. AMD 侧重点是 gfx1250、TDM scatter/gather、Warp Pipeline 与 Specialization、multi-CTA WMMA 与 MIR 调试。
6. TTGIR 的多 CTA 布局接口从 CTA 统一改名为 CGA，对直接处理 IR 或编写 pass 的下游代码有破坏性。
7. LLVM 升级到 `1f126a6`，Blackwell 的 CUDA 工具链升级到 13.1。

## 需优先处理的兼容性变化

| 用法 | 3.7 中的变化 |
|---|---|
| `tl.make_block_ptr` | 每次调用都发出弃用警告；应迁移到 `tl.make_tensor_descriptor` 或 `triton.tools.tensor_descriptor.TensorDescriptor` |
| Gluon `thread_barrier()` | 已删除并改名为 `barrier(*, cluster=False)` |
| `triton.tools.ragged_tma` | `batch_offset`、`batch_size` 改名为 `slice_off`、`slice_size`，关键字调用会失效 |
| AOT | specialization 后缀与生成符号名改变，CUDA 与 HIP 共用链接类型；3.6 生成物不能与 3.7 混用，必须重新编译与链接 |
| TTGIR 与原生 pass | `CTAEncodingAttr`、`CTALayout`、`getCTALayout()` 分别迁移到 `CGAEncodingAttr`、`CGALayout`、`getCGALayout()` |
| `triton_kernels` | `matmul_ogs` 整套 API 重构为 `matmul`，路由、布局与分布式接口均有破坏性变化 |
| JIT preload | specialization 数据绑定编译 target；跨 target preload 会抛出 `RuntimeError` |
| 自定义 JIT cache hook | hook 收到的 specialization JSON 新增 target，调用链内部也新增 `target` 参数 |

## 升级清单

普通 Triton Python 用户：

- 搜索 `make_block_ptr`，规划迁移到 Tensor Descriptor。
- 检查 `tl.cat` 测试，尤其是过去依赖未定义或可重排结果顺序的代码。
- 精度敏感的 TF32 路径考虑 `round_f32_to_tf32=True`。
- 若使用 preload，确保 specialization 与当前后端 target 一致。
- 升级后删除或隔离旧 JIT cache。

Gluon 用户：

- `thread_barrier` 改为 `barrier`。
- 检查 `barrier(cluster=True)` 与 cluster arrive/wait 语义。
- 检查直接构造的 AMD/NVIDIA experimental layout。
- 对新 verifier 重新运行全部 kernel 编译测试。

AOT 用户：

- 使用 3.7 的 compile/link 工具全量重建。
- 不复用 3.6 的头文件、C 文件、对象文件或共享库。
- 若支持 HIP，改用 `TT_ResultTy` / `TT_StreamTy` 抽象。

插件、后端与 IR 工具作者：

- 把 CTA/CTALayout API 迁移到 CGA/CGALayout。
- 手写 TTGIR 中的 `ttg.local_barrier` 改为 `ttg.barrier`。
- 自定义 `add_stages_inspection_hook` 需同时兼容零参数的 cache-key 调用与五参数的 stage-inspection 调用。
- 使用 `TRITON_PLUGIN_API_VERSION == 2` 的 `PluginInfo`。
- 构建宿主时启用 `TRITON_EXT_ENABLED=1`。
- 设置 `TRITON_PLUGIN_PATHS` 并处理版本校验。
- 用新的 LLVM revision 重建全部 native 扩展。

AMD 用户：

- 对 gfx1250、TDM 与 Warp Specialization 内核做性能与数值回归。
- 不假设 async copy 默认开启；需要时显式设置。
- 若用 MIR 调试，检查 `TRITON_DUMP_MIR` 与 `TRITON_SWAP_MIR`。

NVIDIA 与 Blackwell 用户：

- 验证 ptxas 13.1 对现有 kernel 的寄存器分配与性能影响。
- 检查 TMA descriptor 所需的驱动能力。
- 对 tcgen05 multicast、2CTA 与 `ld.red` 路径做目标架构上的测试。

Proton 用户：

- 评估 `triton.profiler.data.*` 下的内存内与 phase API。
- 使用 `deactivate(flushing=...)` 时显式传值，不依赖有冲突的 docstring。
- Blackwell hardware trace 需在创建 CUDA context 之前启动。

`triton_kernels` 用户：

- 按新的 `matmul` API 重写 import、路由与 scale 参数。
- 迁移 Tensor、layout instance 与 dtype API。
- 使用显式的 `Mesh` 与 `SymmetricMemoryPool`。
- 检查 reduce autograd 与 MX scale 路径。
