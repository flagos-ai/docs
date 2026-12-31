# Artifact 产物

Artifact 是一个包含加载并运行已编译模型所需全部内容的目录：最终 IR、生成的源码、带哈希校验的分区 manifest，以及打包后的只读权重。它是编译阶段与运行阶段之间的交接点。

## 目录结构

```text
artifact/
├── artifact.json            # manifest: schema, target, stage, sections, hashes
├── ir/
│   ├── final.py             # executable Python IR checkpoint
│   └── final.script         # readable text IR companion
├── program_sources/         # 独立拆分的 Triton program 源码（默认后端）
├── assets/
│   ├── rdata.bin            # packed read-only weights
│   └── rdata.index.json     # image layout and digests
└── ...                      # program sources, C++ library, expert-bank files
```

具体的 section 集合取决于 codegen 后端与模型。manifest 是唯一权威依据；不要因为其他 artifact 里有某个文件就假定当前 artifact 中也存在它。

| 状态 | 含义 |
| --- | --- |
| `compiler_ir` | 中途停止或非可执行编译产物。仅包含 IR 和 manifest，不含 kernel 和打包权重。 |
| `executable` | 完整编译产物。包含生成源码；当模型存在只读权重时，还包含打包后的权重镜像。 |

`artifact.json` 记录了 `target`、`entry`、`dialect`、`stage`、`semantic_hash`、`abi`、`selections`、`metadata`、`codegen_backend`，以及每个 section 的类型、大小和 SHA-256 摘要。**section** 指运行时可能读取的任意文件；校验会覆盖全部 section。

## 运行前先校验

```sh
flagmega artifact verify "$ARTIFACT"
```

校验会加载 manifest 与最终 IR，检查 artifact 版本和 schema，并确认每个已记录的 section 均存在且与摘要一致。它不会重新运行 codegen。在以下时机都应执行校验：

- 编译完成后、首次运行之前；
- 将 artifact 复制到另一台机器之后；
- 在 CI 中作为基准测试前的门禁；
- 在任何理应生成新 artifact 的工具链变更之后。

使用 `--json` 可输出机器可读格式：

```sh
flagmega artifact verify "$ARTIFACT" --json
```

校验失败即硬性阻断。不要试图通过修改 manifest 来“修复”它；请重新生成 artifact。

## 运行

```sh
flagmega artifact run "$ARTIFACT" --input input.pt --device cuda:0 --output output.pt
```

| 参数 | 含义 |
| --- | --- |
| `--input PATH` | 通过 `torch.save` 保存的张量文件。可重复指定用于多步运行。 |
| `--device` | `cuda:0`（默认）或后端支持的其他设备。 |
| `--steps N` | 有状态 artifact 的 decode 步数。必须为正整数。 |
| `--output PATH` | 输出字典的保存路径。 |

对于有状态的 artifact：

- 提供 1 个输入并配合 `--steps N`，每一步都会复用同一个张量；
- 提供 N 个输入并配合 `--steps N`，每一步使用对应的一个张量；
- 其他数量组合均会被拒绝。

保存的输出包含 `logits`、`next_token`，以及 artifact 所声明步进契约对应的 KV/状态张量。CLI 会在序列化前同步设备。

## 运行时检查内容

运行时不会盲目信任目录内容。在加载时会执行以下检查：

- 检查 artifact 版本和 schema 版本；
- 根据 manifest 和 IR 重建入口绑定；
- 校验其映射的各 section；
- 拒绝过期或手工修改过的生成源码或 C++ 库（两者均为带哈希校验的 section）；
- 依据 manifest 中记录的 codegen 后端进行分发，而非依据调用进程。

只读数据（read-only data）具备独立的完整性层级。镜像索引会在写入时对有界分块（含对齐间隙和属主填充）记录摘要；审计会校验所有分块，而运行时映射会校验其读取的区段。目录形式的 checkpoint 可以使用源布局索引，记录字节地址映射及源码快照；即使原始 checkpoint 已被删除，该 artifact 仍可正常工作。

## 溯源链（Provenance）

Artifact 是一条完整的溯源链，而非孤立的快照：

- `semantic_hash` 标识最终模块。
- IR 中的 `PARENT_SEMANTIC_HASH` 指向上一个 checkpoint。
- `provenance` 记录每个 stage 的输出状态与生成者。
- `selections` 记录已选候选及其理由。
- `metadata` 记录导入模式、token 范围与数值契约。

因此，任何经过修改的 artifact 都是可审计的：变更会清晰体现在 IR、哈希链和选择记录中。这也是为何应当重新生成而非直接打补丁：直接修改文件会破坏溯源链与 section 摘要。

## 无适配器构建（Adapter-free builds）

```sh
flagmega compile ... --require-adapter-free
```

该选项用于检查权重打包与分布式切分后，不会残留任何运行时表示适配器（representation adapter）。如果模型需要适配器，编译会在适配器检查点直接失败，而不是静默产出带适配器的产物。当 artifact 必须避免运行时布局转换时，请启用此选项。

## 迁移与缓存

- **迁移：** artifact 自带源码快照与打包权重。直接移动整个目录即可，运行时不再依赖原始 checkpoint。
- **缓存：** `--rdata-cache-dir` 可在多次构建之间复用打包镜像。缓存键覆盖源标识、分布方案、布局、步幅（stride）以及物化 ABI；大小相同但形状不同的分片不会共享同一个缓存项。
- **重建：** 修改 codegen 后重新生成即可。虽然存在 `refresh_artifact_codegen` 可在保留封闭只读快照的前提下重新渲染 kernel，但它是带有自身契约的高级入口；常规路径始终是全新编译。

## 下一步

- [Artifact 格式参考](../reference/artifact-format.md) —— manifest 字段与 section 类型说明。
- [服务部署（Serving）](serving.md) —— 将 artifact 作为对话服务运行。
- [性能基准测试（Benchmarking）](benchmarking.md) —— 在不污染测量结果的前提下进行评测。
