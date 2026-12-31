# Artifact 格式

Artifact 是一个目录，包含 manifest（`artifact.json`）、最终 IR、生成的源码以及打包好的只读数据。单包 artifact 使用 `flagmega.artifact/v2`。关于 `flagmega.artifact/v3`，参见[多桶可执行产物](#multi-bucket-executables)。manifest 记录了后端与模型运行所需的全部文件。

<a id="directory"></a>
## 目录结构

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
├── program_sources/              # 独立拆分的 Triton program 源码（默认后端）
└── ...                           # C++ 源码与共享库（cpp 后端）
```

`compiler_ir` 类型的 artifact 可能仅包含 `artifact.json` 与 `ir/`。可执行的 C++ artifact 包含 C++ 源码和编译生成的共享库，两者均作为 section 记录在 manifest 中。

<a id="manifest-fields"></a>
## Manifest 字段

| 字段 | 含义 |
| --- | --- |
| `flagmega_artifact_version` | `2`。加载时校验。 |
| `schema` | `flagmega.artifact/v2`。加载时校验。 |
| `status` | `executable` 或 `compiler_ir`。 |
| `target` | 编译所使用的目标名称。 |
| `entry` | 入口函数名称。 |
| `dialect` | 最终 IR 方言（通常为 `bufferized_tir`）。 |
| `stage` | 最终 IR 阶段。 |
| `semantic_hash` | 最终模块的语义哈希。 |
| `abi` | 模块的 ABI 描述符。 |
| `package_abi` | 内置 Triton 与 C++ 可执行产物必需的 `abi.package` section 引用。 |
| `sections` | 每个运行时可读文件的名称、类型（kind）、大小与摘要。 |
| `final_ir` | 指向 Python checkpoint 的相对路径。 |
| `final_text` | 指向文本伴随文件的相对路径。 |
| `selections` | 已选定的候选项及理由。 |
| `metadata` | shape-bucket 绑定、数值契约与阶段元数据。 |
| `rdata` | 打包镜像描述符：索引、镜像、大小与摘要类型。 |
| `host_staging` | 主机暂存 decode 必需的 `flagmega.host-staging/v1` 描述符。 |
| `codegen` | 后端描述符：源码、program 源码、共享库以及可选 trace。 |
| `codegen_backend` | `triton` 或 `cpp`，即使在 `compiler_ir` 下也必须声明。 |
| `expert_bank` | 可选的 SM120 expert-bank 描述符。 |

<a id="section-kinds"></a>
## Section 类型

| 类型（Kind） | 内容 |
| --- | --- |
| `ir.python/v1` | `ir/final.py`，可执行 checkpoint。 |
| `ir.text/v1` | `ir/final.script`，可读文本伴随文件。 |
| `abi.package/v1` | `package_abi.json`，共享执行包描述符。 |
| `abi.programs/v1` | `program_abi.json`，后端 launch 事实与最终 IR 语义哈希。 |
| `codegen.triton-program/v1` | 独立拆分的 Triton program 源码（`program_sources/<symbol>.py` 或内容寻址的 `programs/<sha256>.py`）。 |
| `codegen.cpp-source/v1` | C++ 源码。 |
| `codegen.cpp-library/v1` | 编译后的共享库。 |
| `rdata.index/v1` | `assets/rdata.index.json`。 |
| `rdata.image/v1` … `v3` | `assets/rdata.bin`，取决于索引/摘要方案。 |
| `rdata.source/v1` | 字节地址布局所使用的源快照。 |
| `host_staging.source/v1` | 主机暂存 decode 读取的源快照。 |
| program-source 类型 | 内嵌的 kernel/program 源码。 |
| `flagmega.triton-readonly-layout/v1` | 可选的只读布局描述符。 |
| `diagnostic.trace-*` | 可选的 trace 配置或字典。 |

任何运行时可能读取的文件都属于 section，因此校验会覆盖全部 section。过期或被手工编辑过的生成源码、共享库或数据镜像会被直接拒绝，而不会被继续使用。

每个 v2 artifact 都必须声明非空的 `codegen_backend`。内置 Triton 与 C++ 可执行产物要求具备 `package_abi: "abi.package"`、一个 `abi.package/v1` section、一个 `abi.programs/v1` section 以及 `codegen.launch_contract_sha256`。外部后端自行声明其必需的 section。

读取器会从 `ir/final.py` 推导出执行包描述符，并与持久化副本进行比对。launch 摘要同时标识规范的后端 launch 事实与最终 IR 语义哈希。读取器会对照最终 IR 校验 launch 几何、运行时绑定与 program 调度。Triton 还会校验生成源码中的 launch 声明。拆分后的 Triton 源码使用 `flagmega.triton-program-sources/v2`。

<a id="bounded-dynamic-shapes"></a>
## 有界动态形状

包含自由维度的可执行产物会在函数运行时 ABI 中记录有序的 `runtime_dim_symbols`、对应的 `dim_bounds` 以及 `external_dim_bindings`。外部绑定描述逻辑轴、容量与物理步幅。运行时从外部张量形状获取符号值，并使用同一组值校验派生轴。当步幅与编译期布局匹配时，带动态前导轴的紧凑张量可直接绑定。运行时按解析出的逻辑形状确定输出缓冲区大小；工作区偏移与容量则来自编译好的缓冲区规划。

带有符号化任务计数的独立 program 会在 launch ABI 中保存 `dynamic_grid_expressions`。其主机端 launcher 会在每次调用时求值 grid，并将运行时整数维度传入 kernel。Triton 会对这些维度禁用参数特化。对运行时步骤执行 CUDA Graph 捕获要求入口具备固定形状。

<a id="ragged-state-bindings"></a>
### 不规则（Ragged）状态绑定

不规则引用由固定大小的缓存或循环状态池，以及面向当前批次的紧凑调度张量组成。先用状态工厂一次性分配池，然后在每个 step 使用调度张量调用 `bind_batch`。绑定后的状态共享原始状态池。对于动态调用图入口，将具名模型输入与绑定状态对象传给 `runtime.bind_inputs(inputs)`，再将返回的元组传给 `runtime.run(*args)`。调度器为分页状态提供更新后的 `seq_lens` 与逐 token 的 `slot_mapping`，为循环状态提供唯一的 `state_slots`。每种状态都使用 `query_start_loc` 界定每个序列的活跃 token 行范围。

<a id="multi-bucket-executables"></a>
## 多桶可执行产物

当导入声明包含多个启用的桶且编译选择完整声明时，`flagmega compile --emit-executable` 会输出 v3。`--bucket decode` 输出单 token 包；`--no-shape-bucket` 输出单个有界动态包。

`Compiler.compile_buckets` 会编译 `flagmega.shape-bucket/v2` 所声明的区间。可按桶 ID 或索引选择子集。编译器在形状绑定边界（位于单元素特化重写之前）细化原始符号 checkpoint。它会先编译一个锚点（anchor）桶，并将其芯片级常量切分与只读偏移复用到其余各桶。块级切分视图可随桶变化。每个区间保留其自由运行时维度，并按自身上界规划 scratch 空间。

`write_multi_bucket_artifact` 写出 `flagmega.artifact/v3` 可执行产物。其 manifest 记录有序的桶列表、锚点桶以及内存包络（envelope）。`assets/rdata.bin` 与 `assets/rdata.index.json` 描述唯一的只读镜像。每个 `buckets/<id>/` 目录存放该桶的最终 IR 与 ABI 文件。生成的源码按内容寻址存放在 `programs/` 下。`multi_bucket_abi.json` 记录共享的外部形状。`flagmega artifact verify` 会逐桶校验 section、源码与 launch ABI，然后对照锚点桶检查只读布局、偏移量以及常量 recipe 指纹。

对于 v3，`flagmega.runtime.load` 返回 `MultiBucketCallGraphRuntime`。按入口参数顺序向 `run(*inputs)` 传入张量，返回输出元组；使用 `run_into(*inputs, *outputs)` 可由调用方提供输出缓冲区。输入形状用于匹配对应桶并设置其运行时维度。CUDA Graph 模式支持静态桶，以及具有单个 `tokens` 维度且上界不超过 64 的有界动态桶。回放时的 token 数与参数地址必须与捕获时一致。各子桶共享同一份设备端只读镜像，以及按最大桶组合工作区池尺寸分配的一块 scratch 内存。

SM120 DFlash2 配置对 1–16 个 token 使用事务型 `small_t` 桶，对 17–2048 个 token 使用 eager `prefill` 桶。被其他桶覆盖的传统 8-token 验证点仍保留用于显式验证。

<a id="read-only-data"></a>
## 只读数据

打包镜像由索引文件描述。索引携带物理布局与摘要信息，运行时据此映射所读取的区段。随着演进，该格式提供了更严格的覆盖校验：

| 索引 / 摘要 | 覆盖范围 |
| --- | --- |
| v1/v2 | 整镜像与逐条目摘要。 |
| v3 | 区段（segment）摘要。 |
| v4 (`sha256-chunks/v1`) | 按写入时的有界分块计算哈希，包含对齐空隙与 owner 填充；每张表必须完整覆盖其所属芯片区段，无空洞且无重叠。 |
| v5 (`sha256-source-layout/v1`) | 字节地址映射表加上独立源快照，用于保字节视图/concat/Pack/Permute；数值运算仍会物化。 |

旧格式仍保持可读。新写入会选择适用的最强格式：单芯片镜像保持 v3；多芯片镜像使用分块格式；可表示为字节地址映射的目录 checkpoint 使用 v5。

<a id="source-snapshots-digest-coverage-and-caching"></a>
### 源快照、摘要覆盖与缓存

v4 镜像 SHA-256 标识一个带域分隔的有序分块表及其几何信息。哈希在字节写出时覆盖所有空隙与填充。artifact 审计会检查全部分块，而运行时映射仅检查所选芯片区段。v5 审计会对照常量 recipe 与缓冲区规划校验源 SHA-256、已物化分块、字节地址映射以及完整的目标覆盖范围。CUDA 加载从已注册的只读主机页汇聚拷贝至设备池；CPU 参考加载应用同样的已验证映射。

快照创建在支持时使用 reflink，否则采用有界拷贝。Linux 文件系统别名在重映射前要求 inode 身份一致。受信任的 `--checkpoint-integrity-report` 必须覆盖同一 checkpoint 并包含成功的 SHA-256 记录。摘要复用会校验设备号、inode、大小、mtime 与 ctime。若未提供报告，每个源文件会在首次快照时计算一次哈希。相互独立的封闭 recipe 可在活跃字节数上限内并发打包。仅当代码生成与打包均成功后才发布 manifest。

Pack-cache v2 键包含源身份、recipe 指纹、物化 ABI、分布方案、底层存储布局、步幅与 owner 步幅。不可变缓存命中会直接克隆可复用负载，而无需重新读取模型权重。大小相同的连续布局与循环布局对应不同的缓存项。每个 recipe 使用独立的节点/类型命名空间。

<a id="triton-program-sources"></a>
### Triton program 源码

每个独立 program 除完整的检视源码外，还拥有一个带哈希的源码 section。共享同一入口的 program 会解析到同一个 JIT 对象。刷新 codegen 会保留已验证的只读数据，并为发生变化的 program 源码赋予新的内容标识。修改单个 program 不会影响无关源码位置与缓存键；但共享 helper 依赖的变更仍会使依赖它的 program 失效。命名空间只需准备一次，随后复用于其独立源码与完整检视源码。替换描述符回调时，应保留已注册的 preparer 与 renderer 行为。

<a id="host-staged-decode"></a>
## 主机暂存 Decode

`host_staging` 描述符记录 token 哈希参数、行存储类型、表分片字节范围，以及查找行与历史记录在入口 ABI 中的位置。源路径相对于 artifact 目录，且必须与 manifest 中的源 section 一致。artifact 校验与运行时加载都会核验源摘要。artifact 本身包含运行时所需的源快照。

<a id="verification-behavior"></a>
## 校验行为

`flagmega artifact verify PATH` 按以下步骤执行：

1. 读取并对 `artifact.json` 执行 schema 校验。
2. 加载 `final_ir`，按其阶段/方言校验模块。
3. 核查每个 section 的存在性、大小与摘要。
4. 交叉核验可执行 ABI，并运行已注册后端的校验钩子。
5. 输出 manifest 与模块摘要。

当存在 Q8_0 调度时，Triton 钩子会在内存中重新渲染 Q8_0 program 源码。校验过程原地读取 artifact。

<a id="what-is-not-in-the-manifest"></a>
## Manifest 中不包含的内容

- 新的可执行 artifact 会打包运行时所需的快照与打包数据。
- 未被选中的编译器候选方案不会保存。提案本身不再保留，仅保留最终选择及其理由。
- 生成的源码只是 section，而非可编辑的单一事实来源。如需修改，请编辑 IR 并重新生成。

<a id="compatibility"></a>
## 兼容性

`ARTIFACT_VERSION` 与 `ARTIFACT_SCHEMA` 均执行精确匹配校验。来自不同 FlagMega 版本的运行时可能会直接拒绝旧 artifact，而不是冒险误读。升级时请按以下步骤操作：

1. 按固定版本重新安装 FlagTree 与 FlagMega。
2. 重新生成 artifact，切勿跨不兼容版本复用同一目录。
3. 重新运行 `artifact verify` 与数值门禁。

<a id="next"></a>
## 下一步

- [Artifact 指南](../guides/artifacts.md) — 如何使用 artifact 目录。
- [CLI 参考](cli.md) — `artifact verify` 与 `artifact run`。
- [ABI 与运行时设计](../design/04-abi-artifacts-and-runtime.md) — 存储与执行契约。
