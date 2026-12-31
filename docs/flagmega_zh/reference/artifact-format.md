# Artifact 格式

一个 artifact 是一个目录，其中包含 manifest（`artifact.json`）、最终 IR、生成的源码，
以及打包好的只读数据。单包 artifact 使用 `flagmega.artifact/v2`。
关于 `flagmega.artifact/v3`，见[多 bucket 可执行文件](#multi-bucket-executables)。
manifest 记录了后端和模型所需的文件。

## 目录

```text
artifact/
├── artifact.json
├── package_abi.json              # executable package ABI
├── program_abi.json              # executable launch ABI
├── ir/
│   ├── final.py
│   └── final.script
├── assets/
│   ├── rdata.bin
│   ├── rdata.index.json
│   ├── host_tables/              # optional host lookup snapshots
│   └── <source snapshots>
├── generated_kernels.py          # triton backend
└── ...                           # program sources, C++ source + library
```

一个 `compiler_ir` artifact 可能只包含 `artifact.json` 和 `ir/`。可执行的 C++
artifact 包含 C++ 源码和编译好的共享库，两者都记录为 section。

## Manifest 字段

| 字段 | 含义 |
| --- | --- |
| `flagmega_artifact_version` | `2`。加载时校验。 |
| `schema` | `flagmega.artifact/v2`。加载时校验。 |
| `status` | `executable` 或 `compiler_ir`。 |
| `target` | 本次编译使用的目标名。 |
| `entry` | 入口函数名。 |
| `dialect` | 最终 IR 的 dialect（通常是 `bufferized_tir`）。 |
| `stage` | 最终 IR 的阶段。 |
| `semantic_hash` | 最终模块的哈希。 |
| `abi` | 模块的 ABI 描述符。 |
| `package_abi` | 内置 Triton 与 C++ 可执行文件所需的 `abi.package` section 引用。 |
| `sections` | 运行时可读的每个文件，含名称、kind、大小和摘要。 |
| `final_ir` | 指向 Python checkpoint 的相对路径。 |
| `final_text` | 指向文本伴随文件的相对路径。 |
| `selections` | 选定的候选及其理由。 |
| `metadata` | shape-bucket 绑定、数值契约和阶段 metadata。 |
| `rdata` | 打包镜像描述符：索引、镜像、大小、摘要类型。 |
| `host_staging` | host-staged decode 所需的 `flagmega.host-staging/v1` 描述符。 |
| `codegen` | 后端描述符：源码、program 源码、库、可选 trace。 |
| `codegen_backend` | `triton` 或 `cpp`，即使是 `compiler_ir` 也会声明。 |
| `expert_bank` | 可选的 SM120 expert-bank 描述符。 |

## Section 类型

| Kind | 内容 |
| --- | --- |
| `ir.python/v1` | `ir/final.py`，可执行的 checkpoint。 |
| `ir.text/v1` | `ir/final.script`，可读的伴随文件。 |
| `abi.package/v1` | `package_abi.json`，共享的执行包描述符。 |
| `abi.programs/v1` | `program_abi.json`，后端启动事实与最终 IR 语义哈希。 |
| `codegen.triton-python/v1` | `generated_kernels.py`。 |
| `codegen.cpp-source/v1` | C++ 源码。 |
| `codegen.cpp-library/v1` | 编译好的共享库。 |
| `rdata.index/v1` | `assets/rdata.index.json`。 |
| `rdata.image/v1` … `v3` | `assets/rdata.bin`，取决于索引/摘要方案。 |
| `rdata.source/v1` | 字节寻址布局使用的源码快照。 |
| `host_staging.source/v1` | host-staged decode 读取的源码快照。 |
| program-source kinds | 内嵌的 kernel/program 源码。 |
| `flagmega.triton-readonly-layout/v1` | 可选的 readonly 布局描述符。 |
| `diagnostic.trace-*` | 可选的 trace 配置/字典。 |

section 是运行时可能读取的任何东西，因此校验会覆盖全部 section。过期或
被手工编辑过的生成源码、库或数据镜像会被拒绝，而不是被使用。

每个 v2 artifact 都声明一个非空的 `codegen_backend`。内置的 Triton 与 C++
可执行文件要求 `package_abi: "abi.package"`、一个 `abi.package/v1` section、一个
`abi.programs/v1` section，以及 `codegen.launch_contract_sha256`。外部后端
自行声明它们所需的 section。

读取方从 `ir/final.py` 推导出执行包描述符，并
与持久化的副本做比对。launch 摘要标识规范的
后端启动事实以及最终 IR 语义哈希。读取方会对照最终 IR 检查
启动几何、运行时绑定和 program 调度。
Triton 还会校验生成源码中的启动声明。拆分的
Triton 源码使用 `flagmega.triton-program-sources/v2`。

## 有界动态形状

带自由维度的可执行文件会在函数运行时 ABI 中记录有序的 `runtime_dim_symbols`、它们的
`dim_bounds` 以及 `external_dim_bindings`。这些
外部绑定描述逻辑轴、容量和物理 stride。
运行时从外部 tensor 形状取得符号，并使用相同的值检查派生轴。
带动态首轴的紧凑 tensor 在其 stride 与编译布局匹配时
可以直接绑定。运行时按解析出的逻辑形状为分配的
输出定尺寸。workspace 偏移与容量来自编译好的 buffer plan。

带符号化任务计数的独立 program 会在 launch ABI 中存放 `dynamic_grid_expressions`。
它们的 host launcher 为每次调用求值 grid，
并把运行时整数维度传给 kernel。Triton 会对这些维度关闭实参
特化。运行时步骤的 CUDA Graph 捕获
要求入口形状固定。

### Ragged 状态绑定

Ragged 引用拥有固定的 cache 或 recurrent state 池，以及为当前 batch 准备的
紧凑调度 tensor。先用 state factory 分配一个池，然后
每一步用调度 tensor 调用 `bind_batch`。绑定后的状态
共享原来的池。对于动态调用图入口，把具名的模型输入
和绑定的状态对象传给 `runtime.bind_inputs(inputs)`，再把返回的
元组传给 `runtime.run(*args)`。调度方为 paged state 提供更新后的 `seq_lens`
和 per-token `slot_mapping`，为 recurrent state 提供唯一的 `state_slots`。
每个状态都用 `query_start_loc` 划定每个序列当前活跃的 token
行。

## 多 bucket 可执行文件

当导入的声明启用了多个 bucket、且编译选中了完整声明时，
`flagmega compile --emit-executable` 产出 v3。`--bucket decode` 产出
单 token 包。`--no-shape-bucket` 产出一个有界动态包。

`Compiler.compile_buckets` 编译 `flagmega.shape-bucket/v2` 声明的各个区间。
可以按 bucket ID 或索引选择子集。编译器会在 shape 绑定边界上、
即 singleton 专用重写之前，细化原始的符号化 checkpoint。它先编译一个 anchor
bucket，并把它的 chip 级常量分片和 readonly 偏移用于其他
bucket。block 级分片视图可以因 bucket 而异。每个区间保留自己的自由
运行时维度，并为自身上界规划 scratch。

`write_multi_bucket_artifact` 产出一个 `flagmega.artifact/v3` 可执行文件。它的 manifest 记录
有序的各个 bucket、anchor 以及内存包络。`assets/rdata.bin` 和
`assets/rdata.index.json` 描述单个只读镜像。每个 `buckets/<id>/` 目录
存放该 bucket 的最终 IR 与 ABI 文件。生成的源码按内容寻址存放在
`programs/` 下。`multi_bucket_abi.json` 记录共享的外部形状。
`flagmega artifact verify` 会检查每个 bucket 的 section、源码和 launch ABI，然后
对照 anchor 检查只读布局、偏移和常量 recipe 指纹。

对 v3，`flagmega.runtime.load` 返回一个 `MultiBucketCallGraphRuntime`。按
入口参数顺序把 tensor 传给 `run(*inputs)`，它返回一个输出元组。使用
`run_into(*inputs, *outputs)` 可以提供输出 buffer。形状会选中匹配的 bucket
并设置它的运行时维度。CUDA Graph 模式支持静态 bucket，以及
只有单个 `tokens` 维度且上界不超过 64 的有界动态 bucket。
重放使用与捕获时相同的 token 数和实参地址。子运行时
共享一份设备只读镜像和一份按最大 bucket 的
合并 workspace 池定尺寸的 scratch 分配。

SM120 DFlash2 profile 对 1–16 token 使用事务式的 `small_t` bucket，
对 17–2048 token 使用 eager 的 `prefill`。被另一个 bucket 覆盖的
旧版八 token 校验点仍可用于显式校验。

## 只读数据

打包镜像由一个索引描述。索引携带物理布局和摘要；
运行时映射它要读的那一段。随着时间推移，该格式获得了更严格的覆盖范围：

| 索引 / 摘要 | 覆盖范围 |
| --- | --- |
| v1/v2 | 整镜像与逐条目摘要。 |
| v3 | 段摘要。 |
| v4 (`sha256-chunks/v1`) | 有界 chunk 按写入方式哈希，包含对齐间隙和 owner padding；每张表都必须完整覆盖其 chip 段，没有间隙或重叠。 |
| v5 (`sha256-source-layout/v1`) | 字节寻址映射，加上用于保字节视图/concat/Pack/Permute 的独立源码快照；数值操作仍然会物化。 |

旧格式仍可读取。新的写入会选择可用的最强形式。单 chip
镜像保持 v3；多 chip 镜像使用 chunked 形式；可以表示为
字节寻址映射的目录 checkpoint 使用 v5。

### 源码快照、摘要覆盖与缓存

v4 镜像的 SHA-256 标识一张域分离的有序 chunk 表及其几何。
哈希在字节写入时把间隙和 padding 一并计入。artifact 审计会检查所有 chunk，
而运行时映射检查选中的 chip 段。v5 审计会对照
常量 recipe 和 buffer plan 校验源码 SHA-256、物化后的 chunk、
字节寻址映射以及完整的目标覆盖。CUDA 加载会从已注册的只读 host
页收集到设备池中。CPU 参考加载应用同一套已校验的映射。

快照在可用时使用 reflink，否则使用有界拷贝。Linux 文件系统
别名在重映射前要求 inode 身份一致。受信任的 `--checkpoint-integrity-report`
必须覆盖同一个 checkpoint 并带有成功的 SHA-256 记录。摘要复用会检查
设备、inode、大小、mtime 和 ctime。没有报告时，每个源码在
第一次快照时会被哈希一次。相互独立的封闭 recipe 可以在
存活字节数受限的前提下并发打包。只有在产出与打包都成功时才发布 manifest。

Pack-cache v2 的键包含源码身份、recipe 指纹、物化
ABI、分布、底层布局、stride 以及 owner stride。不可变缓存命中会
克隆可复用的载荷，而不会重新读取模型权重。等长的连续
布局与循环布局拥有不同的缓存条目。每个 recipe 使用自己的 node/type
命名空间。

### Triton program 源码

每个独立 program 都有一个带哈希的源码 section，同时配有完整的检视
源码。共享同一入口的 program 解析到同一个 JIT 对象。刷新 codegen
会保留已校验的只读数据，并给发生变化的 program 源码新的内容身份。
改动一个 program 不会影响无关的源码位置和缓存键。
共享的 helper 依赖仍会使依赖它的 program 失效。命名空间只准备
一次，随后复用于它的独立源码和完整检视源码。替换
描述符回调时，请保留已注册的 preparer 与 renderer 行为。

## Host-staged decode

`host_staging` 描述符记录 token 哈希参数、行存储类型、
表分片的字节范围，以及查找行与历史的入口 ABI 位置。源码路径
相对 artifact，且必须与 manifest 中的源码 section 一致。
artifact 校验和运行时加载都会检查源码摘要。artifact
包含运行时所需的源码快照。

## 校验行为

`flagmega artifact verify PATH`：

1. 读取并做 `artifact.json` 的 schema 检查。
2. 加载 `final_ir`，并在其阶段/dialect 上校验模块。
3. 检查每个 section 的存在性、大小和摘要。
4. 交叉检查可执行 ABI，并运行已注册后端的校验钩子。
5. 报告 manifest 与模块摘要。

当存在 Q8_0 调度时，Triton 钩子会在内存中重新渲染 Q8_0 program 源码。
校验是就地读取 artifact 的。

## manifest 里没有什么

- 新的可执行 artifact 会打包运行时所需的快照和打包数据。
- 未被选中的编译器决策不会被存储。提议已经消失；选择
  及其理由保留下来。
- 生成源码是一个 section，不是可编辑的事实来源。编辑 IR 并重新生成。

## 兼容性

`ARTIFACT_VERSION` 和 `ARTIFACT_SCHEMA` 会被精确校验。来自不同
FlagMega 修订版的运行时可能拒绝一个 artifact，而不是误读它。升级时：

1. 按固定的修订版重新安装 FlagTree 和 FlagMega。
2. 重新生成 artifact；不要跨不兼容版本复用目录。
3. 重新运行 `artifact verify` 和数值门禁。

## 下一步

- [Artifact 指南](../guides/artifacts.md) —— 如何使用这个目录。
- [CLI 参考](cli.md) —— `artifact verify` 和 `artifact run`。
- [ABI 与运行时设计](../design/04-abi-artifacts-and-runtime.md) —— 存储与执行契约。
