# Artifact

artifact 是一个目录，包含加载并运行已编译模型所需的全部内容：最终 IR、生成的源码、带哈希
section 的 manifest，以及打包好的只读权重。它是编译与运行之间的交接点。

## 布局

```text
artifact/
├── artifact.json            # manifest: schema, target, stage, sections, hashes
├── ir/
│   ├── final.py             # executable Python IR checkpoint
│   └── final.script         # readable text IR companion
├── generated_kernels.py     # Triton source (default backend)
├── assets/
│   ├── rdata.bin            # packed read-only weights
│   └── rdata.index.json     # image layout and digests
└── ...                      # program sources, C++ library, expert-bank files
```

确切的 section 集合取决于 codegen 后端与模型。manifest 是权威；不要因为别的 artifact 有某
个文件就假设它存在。

| 状态 | 含义 |
| --- | --- |
| `compiler_ir` | 停下的或不可执行的编译。含 IR 与 manifest，没有 kernel，没有打包权重。 |
| `executable` | 完整编译。含生成的源码；当模型有只读权重时，还含打包镜像。 |

`artifact.json` 记录 `target`、`entry`、`dialect`、`stage`、`semantic_hash`、`abi`、
`selections`、`metadata`、`codegen_backend`，以及每个 section 的 kind、size 与 SHA-256。
**section** 是运行时可能读取的任何文件；verification 覆盖全部 section。

## 运行前先 verify

```sh
flagmega artifact verify "$ARTIFACT"
```

Verification 加载 manifest 与最终 IR，检查 artifact 版本与 schema，并确认每个记录的 section
都存在且摘要匹配。它不会重跑 codegen。在这些时刻做：

- 编译之后、第一次运行之前；
- 把 artifact 复制到另一台机器之后；
- 在 CI 中，作为 benchmark 之前的门禁；
- 任何本应产出新 artifact 的工具链变更之后。

`--json` 给出机器形式：

```sh
flagmega artifact verify "$ARTIFACT" --json
```

verification 失败是硬停止。不要通过改 manifest 来「修」它；重新生成 artifact。

## 运行

```sh
flagmega artifact run "$ARTIFACT" --input input.pt --device cuda:0 --output output.pt
```

| 标志 | 含义 |
| --- | --- |
| `--input PATH` | 一个 `torch.save` 张量文件。多步时重复传入。 |
| `--device` | `cuda:0`（默认）或后端接受的另一个设备。 |
| `--steps N` | 有状态 artifact 的 decode 步数。必须为正。 |
| `--output PATH` | 输出字典保存到哪里。 |

对于有状态 artifact：

- 一个输入配 `--steps N`，每一步都复用同一个张量；
- N 个输入配 `--steps N`，每步用一个张量；
- 其他数量一律被拒绝。

保存的输出包含 `logits`、`next_token`，以及 artifact 声明的步契约对应的 KV/state 张量。
CLI 在序列化前会同步设备。

## 运行时检查什么

运行时不信任目录。加载时它会：

- 检查 artifact 与 schema 版本；
- 从 manifest 与 IR 重建入口绑定；
- verify 它映射的 section；
- 拒绝过期或被手改的生成源码或 C++ 库（两者都是被哈希的 section）；
- 按记录的 codegen 后端分派，而不是按调用进程。

只读数据有自己的一层层完整性检查。镜像索引在写入时对有界 chunk 记录摘要，包括对齐空隙与
owner padding；审计 verify 所有 chunk，而运行时映射 verify 它读取的那一段。目录型 checkpoint
可以使用 source-layout 索引，存储字节地址映射加源快照；即使原 checkpoint 被删除，artifact
仍可工作。

## Provenance

artifact 是一条链，而不是一张快照：

- `semantic_hash` 标识最终 module。
- IR 中的 `PARENT_SEMANTIC_HASH` 指向前一个 checkpoint。
- `provenance` 记录每个阶段的输出状态与产出者。
- `selections` 记录选中的候选与 rationale。
- `metadata` 记录导入模式、token 范围与数值契约。

这就是为什么被编辑的 artifact 可审计：改动体现在 IR、哈希链与 selection 记录里。这也是为什么
你应该重新生成而不是 patch：被 patch 的文件会破坏链与 section 摘要。

## 无 adapter 构建

```sh
flagmega compile ... --require-adapter-free
```

这会检查打包与分布没有留下任何运行时表示 adapter。如果模型需要 adapter，编译会在 adapter
checkpoint 处失败，而不是静默带一个。当 artifact 必须不含运行时布局转换时使用它。

## 搬运与缓存

- **搬运：** artifact 自带源快照与打包权重。移动目录就够了；运行时不需要原 checkpoint。
- **缓存：** `--rdata-cache-dir` 在多次构建间复用打包镜像。缓存 key 覆盖源身份、分布、布局、
  stride 与物化 ABI；大小相同但 shape 不同的分片不共享条目。
- **重建：** 改 codegen 就重新生成。`refresh_artifact_codegen` 用于在保留封闭只读快照的同时
  重新渲染 kernel，但它是自带契约的高级入口；常规路径是全新编译。

## 下一步

- [Artifact 格式参考](../reference/artifact-format.md) —— manifest 字段与 section kind。
- [服务](serving.md) —— 把 artifact 跑成 chat 会话。
- [基准测试](benchmarking.md) —— 在不污染结果的前提下测量它。
