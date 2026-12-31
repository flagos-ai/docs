# CLI 参考

`flagmega` 是编译器的公开接口，等价于 `python -m flagmega`。
使用 `--json` 可获得单行的机器可读外壳。

> 加载 checkpoint 会执行其中的 Python builder。请只加载可信的 checkpoint。

## 输出契约

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

失败时：

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "stage_error", "message": "...", "stage": "...", "node_id": null}}
```

| 流 | 成功 | 失败 |
| --- | --- | --- |
| `--json` | stdout 上一个 JSON 对象 | stdout 上一个 JSON 对象 |
| 默认 | stdout 上格式化的 JSON 或命令特定的文本 | stderr 上错误信息 |

退出码也是契约的一部分：

| 码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 10 | IR 或 checkpoint 无效（`IRSchemaError`、`IRVerificationError`、`CheckpointError`） |
| 20 | 不支持的选择（`UnsupportedSelectionError`） |
| 30 | 需要评审（`ReviewRequired`） |
| 40 | codegen 失败（`CodegenError`） |
| 50 | artifact 失败（`ArtifactError`） |
| 60 | 运行时契约违规（`RuntimeContractError`） |
| 1 | 其他 `FlagMegaError` 或内部错误 |

## 命令

| 命令 | 用途 |
| --- | --- |
| `verify` | 加载并校验一个 Python IR checkpoint。 |
| `inspect` | 显示模块摘要、metadata、recipe 与 selection。 |
| `schedule` | 显示 bufferized IR 的物理调用调度。 |
| `diff` | 在语义层面比较两个 checkpoint。 |
| `candidates` | 列出 selection point 与候选方案。 |
| `select` | 写出一个 selection 覆盖 plan。 |
| `import` | 把 checkpoint 导入为可编辑的 Python IR。 |
| `stage` | 精确运行一个具名阶段。 |
| `compile` | 导入或加载，然后端到端编译。 |
| `resume` | 从 Python checkpoint 续跑。 |
| `replay` | `resume` 的别名，行为完全相同。 |
| `artifact verify` | 校验一个 artifact 目录。 |
| `artifact compact-sources` | 导出一个可直接服务的 artifact，并从 `assets/sources/` 中剥离未被引用的原始 checkpoint 字节。 |
| `artifact build-hexagon` | 把一个 GGUF 模型 recipe 编译成一个链接好的 Hexagon 程序库，以及每个分片的 `ggml-flagos` manifest。 |
| `artifact export-serve` | 导出一个最小的仅服务二进制 artifact（`flagmega.serve-artifact/v1` 或 `flagmega.hexagon-ggml-serve/v1`）。 |
| `artifact precompile-cubins` | 预编译 Triton kernel 二进制（`.cubin`/`.hsaco`）并打包进 `assets/cubins/`，实现零 JIT 启动。 |
| `artifact publish` | 压缩一个仅服务 artifact，并按「每个变体一个分支」的布局发布到 Hugging Face。 |
| `artifact refresh-codegen` | 基于已校验的只读 asset 重新生成 Triton 代码。 |
| `artifact run` | 在设备上运行可执行 artifact；可选地 dump TTGIR。 |
| `analyze` | 分析 artifact 的每个 kernel；收集钉住的 TTGIR 证据。 |
| `lint` | 检查源码架构、分类体系与风格。 |
| `query` | 查找源码定义、依赖、放置位置与修改 recipe。 |
| `opt` | 驱动一次优化运行（任务契约、循环、job、门禁、图表）。 |
| `serve` | 从模型 hub 拉取与硬件匹配的 artifact，并提供 Ollama 兼容的 HTTP API。 |

## 共享编译器选项

`stage`、`compile`、`resume` 与 `replay` 都接受：

| 选项 | 含义 |
| --- | --- |
| `--target NAME` | 目标 target；默认 `nvidia-sm90`。可选值包括用于 Ascend 910B 与 910C 的 `ascend-910`。 |
| `--topology PROFILE` | 为目标平台选择设备拓扑预设。`auto` 会探测第一块可见的 Ascend NPU，或第一块可见的 NVIDIA CUDA 设备。NVIDIA 检测要求 compute capability 精确匹配。预设名称见[目标](../vendors/index.md#device-topology)。除非同时给出 `--placement`，否则拓扑会更新默认的协作放置。 |
| `--placement SPEC` | 显式的物理放置，例如 `cyx=4x8x16/cbb`；target 必须支持它。 |
| `--work-dir DIR` | dump/诊断目录；设置了 dump 标志时必填。 |
| `--bufferize-opt-level {fast,optimized}` | 分配策略；必须在 bufferize 之前设置。 |
| `--dump-flags FLAGS` | 逗号分隔的 `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`。 |
| `--emit-every-stage` | 兼容别名，等价于加上 compile dump 标志。 |
| `--require-review` | 在 selection point 处停下，退出码 30。 |
| `--shape-bucket-segment N` | 在第 N 段特化一个已声明的 shape bucket。续跑时也接受符号化的 `packed` checkpoint。 |
| `--require-adapter-free` | 要求打包/分布之后运行时表示适配器为零。 |
| `--json` | 单行 JSON 输出。 |

codegen 选项：

| 选项 | 含义 |
| --- | --- |
| `--codegen-backend {triton,cpp}` | 选择后端，用于后端特定的 pass 与提案，以及在需要生成可执行源码时使用。在 `compile`、`resume` 与 `replay` 上，ESP32-P4、`cpu-aarch64` 与 Hexagon（`hexagon-v73`、`hexagon-v81`）默认 `cpp`，其他内置 target 默认 `triton`。在 `stage` 上，省略该标志会让 `codegen_backend` 保持未设置（`None`），并保留 target 定义的阶段默认值。 |
| `--cpp-operator-profile {...}` | 把不适合普通计时的 eager 诊断时间戳分离出来。在受支持的 GPU C++ target 上可用于 `compile`、`resume` 与 `replay`。ESP32-P4 示例通过其板级 runner 采集算子耗时。 |
| `--cpp-max-registers N` | 在 `compile`、`resume` 或 `replay` 上生成可执行文件时，可选的 NVIDIA C++ 每线程寄存器上限（1–255）。 |

CPU 执行选项（仅 `compile`，`cpu-aarch64` target）：

| 选项 | 含义 |
| --- | --- |
| `--execution-policy {emulated-grid/v1,cpu-worker/v1}` | CPU 执行策略。`cpu-worker/v1`（默认）运行一个 OpenMP worker 组；`emulated-grid/v1` 保留仿真 CTA 作为测试基准。 |
| `--worker-count N` | `cpu-worker/v1` 的组大小（1–1024）。省略时默认为每个主机核一个 worker。需要 `--execution-policy cpu-worker/v1`。 |
| `--weight-quantization {bf16,int8}` | 权重存储。默认 `bf16`；`int8` 是仅权重的逐行对称 int8，需要 `cpu-worker/v1` 与 C++ 后端。 |

## verify

```sh
flagmega verify INPUT [--expect-stage STAGE] [--expect-dialect DIALECT] [--json]
```

加载 checkpoint，运行结构校验，并打印 stage、dialect、semantic hash、entry、
节点/函数数量、常量阶段、recipe 以及 selection 数量。`--expect-stage`
与 `--expect-dialect` 会拒绝错误的边界。

## inspect

```sh
flagmega inspect INPUT [--json]
```

额外给出模块 metadata、常量 recipe，以及完整的 selection point（id、kind、owner、
default、selected、alternatives）。

## diff

```sh
flagmega diff LHS RHS [--json]
```

报告 `equal`、新增/删除/变更的节点、新增/删除/变更的常量 recipe，以及两边的
semantic hash。它比较的是语义，不是文本。

## candidates

```sh
flagmega candidates INPUT [--json]
```

列出每个 selection point、它的候选方案，以及建议的 `select` 命令。

## select

```sh
flagmega select INPUT --point POINT --candidate CANDIDATE --output PLAN.json \
  [--rationale TEXT] [--json]
```

写出一个绑定到候选身份的 plan。它不会修改 IR。用 `stage --decisions` 消费这个 plan。

## import

```sh
flagmega import --model PATH [--revision REV] [--numerical-profile NAME]
  [--layer N | --full-model] [--entry NAME] [--bucket ID]
  [--buckets RANGES | --no-shape-bucket] [--max-batched-tokens N] [--max-num-seqs N]
  [--fixed-tokens N] [--context-tokens N] [--qsa-query-block N]
  [--in-place-gguf] --output FILE.py [--json]
```

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `--layer N` | 0 | 一层。 |
| `--full-model` | off | 完整 decoder。实际上与 `--layer` 互斥。 |
| `--buckets RANGES` | 模型预设 | 逗号分隔的闭区间，例如 `1,2-16`，或一个 ShapeBucket/v2 JSON 文件。 |
| `--no-shape-bucket` | off | 保留完整的有界动态区间。 |
| `--max-batched-tokens N` | 文本 decoder 为 2048 | 限定单次调用的输入 token 总数。省略该选项时，由范围列表提供其上界。 |
| `--max-num-seqs N` | 文本 decoder 为 64 | 限定活跃序列数与被选中的 logits 行数。 |
| `--fixed-tokens N` | 未设置 | 静态 decode、投机校验或定长分块 prefill 导入时每次调用的固定 token 数（仅 `qwen4_moe`；必须能放进 KV cache）。 |
| `--context-tokens N` | 模型默认 | KV cache 容量（以 token 计；仅 `qwen4_moe`；必须是 KV block 大小 256 的正整数倍）。 |
| `--qsa-query-block N` | 1（逐行精确） | 可选的 QSA query block 大小，用于 prefill 分块上的共享稀疏注意力选择（仅 `qwen4_moe`；必须整除 `--fixed-tokens`）。 |
| `--entry NAME` | 模型默认 | 在多 entry 模块中选择一个具名 entry。 |
| `--bucket ID` | 声明默认值 | 按 id 或从零开始的索引记录单个 bucket 选择。 |
| `--numerical-profile` | `nncase` | 导入契约；记录在 metadata 中。 |
| `--in-place-gguf` | off | 通过 `InPlaceGGUFCheckpoint` 就地加载 GGUF checkpoint，而不是默认的 GGUF checkpoint 加载器，从而保留磁盘上被引用的原始量化权重区间。 |

写出 `FILE.py` 及其可读伴生文件。

## stage

```sh
flagmega stage STAGE --input FILE.py --output FILE.py \
  [--decisions PLAN.json] [--codegen-backend {triton,cpp}] [compiler options]
```

精确运行一个阶段。`STAGE` 必须是已注册的阶段名。`--decisions` 在消费该 plan 的
阶段应用 selection plan。输出是该阶段输出状态下已校验的 checkpoint。省略
`--codegen-backend` 会让 `codegen_backend` 保持未设置（`None`），并保留 target 的
阶段默认值，其中可能包含后端特定的重写。例如，`nvidia-sm90` 在后端未设置时可以
形成 DSA attention。在该 target 上显式给出 `--codegen-backend cpp` 会跳过这一重写。

## compile

```sh
flagmega compile (--model PATH | --input FILE.py) --output DIR \
  [--full-model | --layer N] [--entry NAME] [--bucket ID]
  [--buckets RANGES | --no-shape-bucket] [--max-batched-tokens N] [--max-num-seqs N]
  [--fixed-tokens N] [--context-tokens N] [--qsa-query-block N]
  [--numerical-profile NAME] [--revision REV] [--in-place-gguf]
  [--checkpoint PATH] [--stop-after BOUNDARY] [--emit-executable]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [--execution-policy POLICY] [--worker-count N] [--weight-quantization MODE]
  [codegen options] [compiler options]
```

| 选项 | 说明 |
| --- | --- |
| `--model PATH` | 一步完成导入与编译。 |
| `--input FILE.py` | 编译一个已有的 checkpoint。 |
| `--checkpoint PATH` | 编译被编辑过的 IR 时，用于具象化 rdata 的源权重。 |
| `--stop-after BOUNDARY` | 阶段名、阶段组名或输出状态。在运行前校验。 |
| `--emit-executable` | 生成 kernel；否则 artifact 为 `compiler_ir`。 |
| `--dump-stages all\|none\|STAGE,...` | 在 `opt` job 中，保留所有阶段边界、选择若干阶段名或输出状态，或关闭捕获。 |
| `--revision REV` | 传给导入器。 |
| `--in-place-gguf` | 通过 `InPlaceGGUFCheckpoint` 就地加载 GGUF 的 `--model` 或 `--checkpoint`，而不是默认的 GGUF 加载器。 |
| `--numerical-profile` | 与 `--input` 一起使用时，必须与保存的 IR 匹配。 |
| `--bucket ID` | 按 id 或索引细化一个 bucket。在 `stage`、`resume` 与 `replay` 上也可用。 |
| `--entry NAME` | 编译模型或已导入 IR 时选择一个具名 entry。 |
| `--execution-policy POLICY` | `cpu-aarch64` 执行策略（`emulated-grid/v1` 或 `cpu-worker/v1`）；见 [CPU 执行选项](#shared-compiler-options)。 |
| `--worker-count N` | `cpu-worker/v1` 组大小（1–1024）；默认为每个主机核一个 worker。 |
| `--weight-quantization MODE` | `cpu-aarch64` 权重存储（`bf16` 或 `int8`）；`int8` 需要 `cpu-worker/v1` 与 C++ 后端。 |

启用多个 bucket 的可执行编译会生成 `flagmega.artifact/v3`。只选择一个 bucket 或关闭
分桶即可生成单个包。

在 `import` 或 `compile --model` 时设置 `--fixed-tokens`、`--context-tokens` 与
`--qsa-query-block`。`compile --input` 从保存的 IR 中获取这些设置。

当 `--input` 与 `--emit-executable` 一起使用时，如果 plan 含有只读数据，则必须提供
`--checkpoint`。

## resume / replay

```sh
flagmega resume --input FILE.py --output DIR \
  [--stop-after BOUNDARY] [--checkpoint PATH] [--in-place-gguf] [--emit-executable | --emit-source]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [codegen options] [compiler options]
```

从 checkpoint 续跑。它不会重放历史，而是运行剩余阶段。`--emit-source` 会把带哈希的
生成 Triton 源码包含进 bufferized 的 `compiler_ir` artifact 中，供检查与发布使用。
它不需要 checkpoint。当 `--checkpoint` 是应当通过 `InPlaceGGUFCheckpoint` 打开的 GGUF
文件时，请传 `--in-place-gguf`。`replay` 是同一命令的第二个名字。

## artifact verify

```sh
flagmega artifact verify PATH [--json]
```

加载 manifest 与最终 IR，检查 artifact/schema 版本，并校验已记录的 section。它不会
重新运行 codegen。

对于带 `arm-ggml.json` 的 CIX P1 bundle，把 `FLAGMEGA_ARM_MANIFEST_SHA256` 设为可信的
manifest 摘要，把 `FLAGMEGA_ARM_GGUF` 设为原始 GGUF 的绝对路径。校验会检查 C++ serve
描述符、全部五个程序库、共享镜像、provider 模板以及外部 GGUF。

## artifact precompile-cubins

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

在 `--device` 上编译所有 bucket 中的每个 kernel 特化，并把得到的 `.cubin` 二进制、
metadata JSON 以及直接 CUDA Driver 启动 ABI 打包成一个 2 文件的已校验 bundle
（`PATH/assets/cubins/kernels.bin` 与 `manifest.json`）。服务机器直接通过
`libcuda.so.1` 执行这些 cubin，无需安装 Triton，也无需运行冷启动 JIT 编译。

## artifact export-serve

```sh
flagmega artifact export-serve PATH --output DIR [--prefill-artifact DIR ...] \
  [--precompile-cubins] [--device cuda:0] [--fast-load] \
  [--dflash2-checkpoint DIR] [--dflash2-vocab FILE] \
  [--hardware SKU] [--quantization DTYPE] [--gguf FILE] [--gguf-sha256 HEX] \
  [--model-family NAME] [--parameter-size SIZE] [--hardlink-gguf | --no-hardlink-gguf] [--json]
```

导出一个最小的仅服务二进制 artifact，只包含运行时必需的文件：

- 对于已编译的 FlagMega artifact（`artifact.json`），生成 `flagmega.serve-artifact/v1`：一个紧凑的
  `artifact.json`、一个把所有源张量烘焙进去的扁平稠密 `assets/rdata.bin`，以及所需的
  已打包专家库与主机 staging 表。Triton 使用 2 文件的 `assets/cubins/`
  bundle，C++ 使用其编译好的共享库。仅编译期文件（`programs/*.py`、`buckets/*/ir/final.py`、`final.script`、`*_abi.json`、`assets/sources/`）会
  被剥离，其余每个二进制文件都做 SHA-256 校验。带冷 NVFP4 专家的包还会包含
  `assets/host_kernels/cpu_nvfp4_experts.c`。在有本地 C 编译器与 Triton 的情况下，
  运行时可以在服务主机上编译这个可选的 CPU 辅助部分；GPU 冷专家 cubin
  仍然在同一个包内可用。
  主机 staging 的 C++ 构建可以通过重复 `--prefill-artifact DIR` 打包定长 token 程序。
  该 bundle 共享 `assets/rdata_leading.bin`，并单独存放每个程序的 `rdata_tail.bin`
  与共享库。把一个已有的 C++ bundle 作为 `PATH` 传入，会为它追加更多
  prefill bucket。
  对于带投机校验 bucket 的 SM120 Triton artifact，`--dflash2-checkpoint`
  会打包本地 drafter 与目标 checkpoint 的 BF16 LM head。draft 词表
  默认取 drafter 目录下的 `draft_vocab.txt`，也可用 `--dflash2-vocab` 指定。输出会声明
  provider，并与其余部分一起校验其 asset。
- 对于未打包的 Hexagon `ggml-flagos` 运行时 bundle（有 `release.json` 但没有 `artifact.json`），生成
  `flagmega.hexagon-ggml-serve/v1`，包含 `artifact.json` 与 `assets/` 布局。它会在所有已编译的
  `decode-s*/assets/ggml/manifest.txt` 上推导并校验 KV 上下文长度、`kv_layout=llama`、target
  与 `block_count`，从 `release.json` 取 `--quantization` 的默认值（若同时传了 `--quantization` 且两者
  不一致则拒绝；只有两边都未提供时才回退到 `q4_k_m`），
  校验所有 launcher/provider 二进制、DSP 骨架、catalog 以及每个分片的 asset
  （`manifest.txt`、`derived.bin`、`init.bin`），对所有打包文件（包括 `--gguf`）做哈希，并原子替换
  输出目录。

## artifact build-hexagon

```sh
flagmega artifact build-hexagon --model RECIPE.json --target TARGET --gguf MODEL.gguf \
  --out DIR [--context N] [--force] [--keep-weights] [--json]
```

把一个用 JSON 描述的 GGUF decoder 模型 recipe（`flagmega.hosting.hexagon_build`）编译成
单个链接好的 Hexagon 程序库（`DIR/<library>`）、每个分片的 `ggml-flagos` manifest
（`DIR/decode-s*/assets/ggml/{manifest.txt,derived.bin,init.bin}`）以及 `DIR/parts.txt`。在删除
临时的 `rdata.bin` 副本之前（传 `--keep-weights` 可保留它们），会先校验每个新渲染的分片
artifact；在复用缓存分片之前，会校验 `build_inputs.json`——以及设置了 `--keep-weights` 时
被保留的分片 artifact 与 `rdata.bin` 载荷。

## artifact publish

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO]
  [--prefill-artifact DIR ...] [--min-vram-gb GB] [--flagtree-ref SHA]
  [--private | --no-private] [--endpoint URL] [--token TOKEN | --token-file FILE]
  [--staging-dir DIR] [--workers N] [--device cuda:0] [--dry-run] [--json]
```

发布一个 `flagmega.serve-artifact/v1` bundle 或一个已导出的
`flagmega.hexagon-ggml-serve/v1` artifact。它校验每个文件的 SHA-256，把运行时文件上传到
变体分支（默认为 `<hardware>-<quantization>`），并更新 `main` 上的 `flagmega-hub.json`
与 `README.md`。已编译的 FlagMega artifact 会在发布过程中导出。需要时会在 `--device`
上预编译 Triton cubin。对于已编译的 C++ artifact 与 C++ serve bundle，重复
`--prefill-artifact DIR` 可在 `T=1` decode 程序之外追加定长 token 的 prefill 程序。
默认为 `--private`。

## artifact refresh-codegen

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

使用现有已校验的只读 asset 重新渲染一个可执行 Triton artifact。
多 bucket artifact 会复用其现有的 bucket IR 与共享只读 asset。
对于单 bucket 的 v2 artifact，替换的 `bufferized_tir` checkpoint 可以改变
临时分配与启动边界，同时保留只读 recipe、主机 staging 与 checkpoint 身份。
target 必须与现有 artifact 匹配。

## artifact run

```sh
flagmega artifact run PATH --input FILE.pt [--input FILE.pt ...] \
  --output FILE.pt [--device cuda:0] [--steps N] [--dump-ttgir DIR] [--json]
```

加载 `torch.save` 张量文件并运行可执行 artifact。有状态 artifact 会保存
一个输出字典。只有一个输入时，`--steps N` 会复用它 N 次。有 N 个输入时，
每个输入是一步。其他数量会被拒绝。原始无状态 TIR 调用图按 ABI 顺序
为每个外部参数取一个文件（包括由调用方分配的结果缓冲区），并保存
这些结果缓冲区组成的元组。需要 PyTorch。

`--dump-ttgir DIR` 会在开启 Triton IR dump 的情况下编译每个程序，把原始
dump 写到 `DIR/raw/` 之下，并把它们钉进 `DIR/manifest.json`（每个程序
entry 一份带哈希的 TTGIR，并针对 artifact target 校验）。外壳中的 `ttgir` 字段
就是这份 manifest。

## analyze

```sh
flagmega analyze --artifact PATH [--ttgir-evidence DIR] [--pack NAME ...] \
  [--rule NAME ...] [--format json|markdown] [--output PATH] [--skip-rdata-verify] [--json]
flagmega analyze ttgir --artifact PATH --dump-dir DIR --output DIR [--json]
flagmega analyze cubin --cache-dir DIR [--artifact DIR] [--target TARGET] [--disassemble] \
  [--pack NAME ...] [--rule NAME ...] [--format json|markdown] [--output FILE] [--skip-rdata-verify] [--json]
flagmega analyze diff --lhs FILE --rhs FILE [--format json|markdown] [--output FILE] [--json]
```

分析对象是可执行 artifact：其启动图中的每个程序都是一个算子。
默认的 `kernel-v1` pack 会报告整个工作量都是逐点算术或
一次归约的程序，以及任何具象化了 concat 或 slice 的 kernel。结果是
确定性的：每一条都给出它的规则、位置、结构性证据，以及由该证据推导出的
指纹。`--pack`/`--rule` 选择子集；pack 会指明它分析的对象
（`artifact`、`ttgir` 或 `cubin`），把它用在错误的对象上或使用未知名称会以 20 退出。
`--skip-rdata-verify` 读取大 artifact 时不重新哈希其打包权重。

`--ttgir-evidence DIR` 读取一个钉住的 TTGIR 证据目录，并把它的发现并入
artifact 分析：`triton-ttgir-v1` pack 会对每个 TTGIR 中含有
`ttg.convert_layout`（即编译器在布局之间搬运数据）的程序给出警告。证据必须
来自同一次构建（相同的 `artifact.json` sha256），否则命令以 50 退出。外壳会多出一个
`ttgir` section，带自己的分析文档与报告；使用 `--output` 时，JSON 文件保存
`{"artifact": ..., "ttgir": ...}`，Markdown 文件则渲染两份报告。当在有证据的情况下传入
`--pack triton-ttgir-v1` 时，`analysis` 只包含 TTGIR 分析。未显式指定 pack 时，
命令同时返回 artifact 与 TTGIR 两份分析。

`analyze ttgir` 把 Triton 的 TTGIR dump（`TRITON_KERNEL_DUMP=1`、
`TRITON_DUMP_DIR=...`）收集到一个钉住的证据目录：artifact 启动的每个程序
entry 都必须有一份 dump，其 `ttg.target` 与 artifact target 匹配。kernel
优化只从这份钉住的证据中读取 `ttg.convert_layout`，绝不从贴进提示词或 issue 的
dump 中读取。`opt profile capture` 默认会把同样的证据钉在 profile 旁边，
并附带一步 decode 的设备图 trace（`graph-trace.json`）：围绕每个已 prepare 的
启动放置一对 CUDA event，并以该步的第一个启动为基准重定时。该 trace 记录
实际运行了什么、何时运行，因此图计划推理的是实际发布的 artifact，而不是
一段贴上来的时间线。缺少 profile 与它的 trace 时，循环无法离开 PROFILE。

`analyze cubin` 递归读取 Triton 缓存 metadata、PTX 与 SASS。用
`--artifact` 把扫描限制在匹配的程序 entry 上并推断
target，或用 `--target` 过滤一个独立的缓存。`--disassemble` 会对没有
缓存 SASS 的 cubin 调用 `cuobjdump`。该工具不可用时，PTX 与 metadata 提供回退
事实。提供 artifact 时，`--skip-rdata-verify` 会跳过打包权重
载荷的校验。

默认的 `triton-cubin-v1` pack 会报告 `cubin/register-spill`、
`cubin/low-occupancy`、`cubin/narrow-global-loads` 与
`cubin/asymmetric-pdl`。占用率一列在 NVIDIA SM89、SM90 与 SM120 上
根据寄存器、共享内存与 warp 数估算每个 SM 的常驻 CTA 数。
用 `--format markdown` 获得按程序排列的表格，用 `--output FILE` 保存
报告或分析文档。

`analyze diff` 接受两份 subject kind 相同的 `flagmega.analysis/v1`
文档。使用通过 `--output` 保存的 JSON 文件，或从 CLI JSON 中取出 `analysis`
字段。对于合并了 artifact 与 TTGIR 的文件，从每个文件中取出同一个
subject。结果按指纹记录发现的新增与移除，并在 Markdown 中只展示
发生变化的程序指标。

## schedule

```sh
flagmega schedule INPUT [--function NAME] [--json]
```

需要一个 `bufferized_tir` checkpoint。打印所选函数的物理调用调度与运行时绑定。

## lint

```sh
flagmega lint [--changed-only] [--pack arch|taxonomy|static|style] [--rule RULE] [--json]
```

在安装了 `test` extra 的 FlagMega 源码检出中运行。默认情况下，
该命令运行全部 16 条规则。重复 `--pack` 或 `--rule` 可选择多项
检查。`--changed-only` 报告已暂存、未暂存与未跟踪
路径上的发现。跨文件检查仍会读取整棵树。

| pack | 规则 |
| --- | --- |
| `arch` | `arch/layer-dag`, `arch/core-purity`, `arch/plugin-isolation`, `arch/runtime-isolation`, `arch/module-hygiene` |
| `taxonomy` | `taxonomy/platform-vocab`, `taxonomy/platform-placement`, `taxonomy/no-redundant-affix`, `taxonomy/dtype-vocab`, `taxonomy/max-flat-files`, `taxonomy/file-extension-and-partials`, `taxonomy/transform-verb-prefix` |
| `static` | `static/jinja-ast`, `static/stubs-and-types`, `static/safety` |
| `style` | `style/ruff` |

Ruff 使用 `pyproject.toml` 中的配置检查整个 `src/flagmega/`。
taxonomy pack 检查平台与 dtype 词汇、命名与放置、
包大小、源码扩展名以及 Jinja partial 引用。

`flagmega.cli/v1` JSON 外壳包含所选规则与发现。
每条发现都带有仓库相对路径、行号、规则 ID 与消息。
有发现时 `ok` 被置为 `false`，并以退出码 1、错误码 `lint_error` 结束。

在记录优化 artifact 之前，先在构建 worktree 中运行 `flagmega lint --json`。
`flagmega opt loop artifact` 会再次检查源码 lint，并把结果记录为不可豁免的
`architecture` 门禁。

## query

在 FlagMega 源码检出中运行。这些查询读取 Python 语法及相关文件。
它们只依赖标准库与一份源码检出即可在 CPU 上工作。注册表描述
该检出声明的内置项。

| 命令 | 结果 |
| --- | --- |
| `query op NAME` | 算子定义、参数与属性。包含在 evaluator、rule、pass、codegen 与测试中的源码引用。接受精确的 op ID 或子串。 |
| `query artifact DIR [--kernel NAME] [--section summary\|source\|ir] [--max-lines N]` | 检查 artifact metadata 与 kernel 启动选项，切片一个生成的函数，或显示匹配的最终 IR 调用。 |
| `query kernel NAME [--artifact DIR]` | 把一个 kernel、热点或算子名追踪到编译器定义、pass、策略、codegen、模板、测试与示例基准。artifact 匹配项会给出生成的源码区间与语义查找词。 |
| `query target [NAME]` | 内置 target 列表，或某个 target 的详情，包括策略、catalog、pass、HAL、平台 kernel 与 asset，以及测试。 |
| `query stage [NAME]` | 按顺序列出流水线阶段，或按名称/别名给出一个阶段。包含输入与输出状态、dialect、selection 标志与可执行 pass 引用。 |
| `query ext [PROTOCOL]` | 扩展契约、方法签名、具体子类、结构化实现与内置注册。 |
| `query where --role ROLE [--platform VENDOR/ARCH] [--category CATEGORY] [--dtype FORMAT]` | 规范目录、文件名约定、所在层、允许的导入层，以及校验命令。 |
| `query recipe [TASK]` | 可用 recipe，或某个 recipe 的有序步骤、示例与校验命令。 |
| `query deps TARGET` | 按层与领域划分的对外内部导入、入向依赖方，以及内部与跨子包的边。 |
| `query symbols TARGET` | 类基类、字段、方法、顶层函数与导入，附带源码行号与复杂度。 |
| `query radar [--top N]` | fan-out、fan-in、LOC、函数复杂度与跨子包边的排名。同时列出至少含 14 个 Python 文件的目录。默认排名长度为 15。 |

`deps` 与 `symbols` 接受限定或简短的模块名、包前缀，或
源码路径。放置角色包括 `op`、`dialect-op`、`evaluator`、`rule`、`pass`、
`target`、`target-pass`、`renderer`、`microkernel`、`candidate`、`catalog`、`template`、
`cuda-asset`、`runtime-kernel`、`hal`、`importer` 与 `test`。CUDA asset 使用
`nvidia/<arch>` 平台。量化格式会出现在 microkernel 与平台特定 renderer 的文件名提示中，
对可移植 renderer 则出现在目录名中。对于 `runtime-kernel` 与 `hal`，`allowed_import_domains`
列出 L4 内允许的运行时 artifact 读取模块。架构 lint 门禁会检查适用的导入限制。

在任何子命令后加 `--json`，可得到一个 `flagmega.cli/v1` 对象：`command` 为
`query`，带 `subcommand` 名称、一个 `ok` 布尔值，载荷放在 `result` 下。
未知 subject 与无效的放置值会以退出码 1 结束，并返回一个
`error` 对象，其 `code` 为 `query_error` 并带 `message`。

`query artifact` 接受可执行 artifact，以及在 `published.json` 中有匹配条目的
轻量发布产物。它把源码与 IR 当作文本和语法来读取。`source` 与 `ir`
section 需要 `--kernel`。精确 entry 匹配优先于大小写不敏感的子串匹配。
`--max-lines` 默认为每个生成函数 200 行，或跨 IR 片段共 200 行。
设为 0 可取消限制。

```sh
flagmega query op nn.rms_norm --json
flagmega query target nvidia-sm120 --json
flagmega query stage lower-tir
flagmega query ext DeviceHal
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
flagmega query recipe add-importer
flagmega query deps targets.nvidia.sm120 --json
flagmega query symbols src/flagmega/targets/nvidia/sm120/target.py --json
flagmega query radar --top 5 --json
```

## flagmega opt

```sh
flagmega opt SUBCOMMAND [--work-dir DIR] [--json] ...
```

优化流程把事件日志（`state/events.jsonl`）、修复后的快照
（`state/run.json`）、冻结的任务契约（`task.frozen.yaml`）、job 目录（`jobs/`）
与派生图表（`figures/`）都放在 run 目录中。改变状态的命令要么记录
事件，要么给出理由拒绝。
[开发者 skill](../agents/skill.md) 描述了该流程；
[`references/workflow.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/references/workflow.md)
详述每个阶段。

`opt init` 依次使用 `--work-dir`、`$FLAGMEGA_OPT_WORK_DIR`，最后是当前目录。
对一次新的 run，它会创建 `.local/optimize/`，其中包含契约草稿，以及 state、
job 与派生图表的目录。它把 `/.local` 加入工作目录的 `.gitignore`，并创建
`artifacts/`（带 `.gitkeep`）、`benchmark/`（含 `benchmark/kernels/`）与
`figures/`，用于整理过的脚本与发布输出。`init` 会把 `/artifacts/**/*.py` 与 `/figures/**/*.json`
加入工作目录的 `.gitignore`。发布仍会写出完整的 bundle 供本地校验。
传 `--apply` 可冻结已回答的契约。

其他命令依次使用 `--work-dir`、`$FLAGMEGA_OPT_WORK_DIR`，然后是项目指针
（若存在），否则是最近的、含 `.local/optimize/task.yaml` 的祖先目录。
JSON 输出使用 `flagmega.optimize.cli/v1` 外壳。改变 run 的命令会以
「下一步动作」结尾。

默认情况下，`opt dispatch` 使用高 Codex 推理强度（`--effort high`）。派发的 Codex
job 以 worker 的访问权限在无沙箱（`danger-full-access`）下运行，
`FLAGMEGA_CODEX_SANDBOX` 可以覆盖该模式。

| 子命令 | 用途 |
| --- | --- |
| `init [--answers JSON\|@FILE] [--apply] [--force]` | 创建工作目录布局、起草带 `ASK` 字段的任务，或冻结已回答的契约。`--force` 会重写草稿。 |
| `brief [--hook]` | 当前阶段、数字，以及唯一的下一步动作（`--hook`：没有活跃 run 时保持静默）。 |
| `status`, `devices` | run 状态摘要；GPU、租约，以及哪些与任务设备匹配。 |
| `measure --kind K --run V --run V ...` | 记录一次测量，其值为各次 run 的统计量。已校验的测量会引用成功的 job（`--job`），其 `runs.json` 保存这些 run。用 `--runs-document` 可按相对于 job 目录的路径引用另一个计时 JSON 文件。 |
| `start` | 通过基线门禁并进入阶段 1。 |
| `loop start\|advance --to S\|attempt --kernel K\|replan\|artifact --path P\|close` | 大循环。`artifact` 会校验 artifact、检查编译器泛化性，并记录摘要与门禁汇总。 |
| `profile capture --artifact D --input F [--input F ...] [--device DEVICE]`, `profile --file F --job J` | 在 job 内采集工具自持的 profile，并为本次循环记录已校验的文档。按顺序为每个运行时 `prepare` 槽位传一个 `--input`，或把整个 bundle 放进单个 dict 或 tuple 的 `.pt` 文件中传入。capture 还会写出 `graph-trace.json`，其中记录一步 decode 中每个程序边界处的设备事件计时。用 `--no-graph` 可省略该 trace。PROFILE 需要该 trace 才能推进到 GRAPH_PLAN。 |
| `kernel trace --kernel K --artifact D --input F [--input F ...] [--program P] [--device DEVICE]` | 把 kernel `K` 的各程序在一步 decode 中的设备事件计时写入派发该 job 内的 `kernel-trace.json`。`--program` 默认取计划中的 `covers`。输入的绑定方式与 `profile capture` 相同。在 job 成功后记录该 trace。 |
| `kernel record --file F --job J` | 在 job `J` 成功后，钉住 `kernel trace` 写出的 trace 文件，并把它绑定到 artifact。拆分后的程序名匹配计划中的程序前缀，例如 `flagmega_main` 匹配 `flagmega_main_program_2_gemv_0`。每个被接受的 kernel 在 INTEGRATE 之前都需要一条；只有用户的回答才能豁免它（`unblock --waive-trace K`）。 |
| `analyze [--artifact D] [--ttgir-evidence D]` | 在循环将要发布的 artifact 上运行阶段 1 冻结的规则 pack，把 `analysis/<loop>/<subject>.{json,md}` 写入 run 目录，并记录发现（除非另有指定，`TTGIR` 来自 profile 钉住的证据）。 |
| `plan --file F` | 记录本次循环的图计划，把每条未处理的发现处置为 `fix` 或 `accept`（附理由）。 |
| `gate --stage S [--record]`, `decide` | 评估某个门禁或循环决策，但不改变 run。 |
| `dispatch --kind codex\|command ... [--resume-job ID]`, `wait [--any] [--job ID ...] [--with-brief]` | 启动一个可带 GPU 租约的分离式 job，或阻塞直到 job 结束。 |
| `job summary ID` | 读取一份有界的回执，含状态、结果摘要、Codex thread ID 与已记录的 token 用量。 |
| `schema plan\|result\|profile\|task\|kernel-trace` | 展示一个紧凑的 JSON 骨架及其约束。 |
| `validate --kind plan\|result --file PATH` | 检查一份文档。在有活跃 run 时，会针对当前状态试跑计划覆盖度与发现处置。超过 16 KiB 的结果字段会产生警告。 |
| `context-pack --role graph-expert\|kernel-expert\|executor [--kernel NAME] [--artifact DIR] [--cache-dir DIR] [--output FILE]` | 构建一份 run 快照，含循环历史、热点、未处理的发现、可选的 cubin 事实与 kernel 源码指针，以及该角色的输出 schema。 |
| `eval --artifact DIR [--gates LIST] [--cache-dir DIR] [--numerics-cmd CMD] [--bench-cmd CMD] [--log-dir DIR] [--continue-on-error]` | 运行选定的构建后检查，并为每个门禁给出一份紧凑回执。 |
| `scale --max-parallel-jobs N --reason R` | 调整并发上限，并记录一条事件说明原因。 |
| `worktree prepare [--slots N] [--sync-dirty]` | 准备分离的 `slot-N` worktree；可选地同步 `src/` 与 `tests/` 中的脏路径。 |
| `block`, `unblock`, `waive` | 询问用户并暂停计时；记录回答（可选地用 `--waive-finding FP=REASON` 豁免发现，用 `--waive-trace K` 豁免已接受 kernel 的 swimlane）；豁免具名的失败检查。 |
| `verify-measurement --id I --status S` | 提升或质疑一次测量（被阻塞时也可接受）。 |
| `figures collect\|render\|publish [--clean]` | 从状态派生图表与仪表盘（`history`、`comparison`、`operator-latency`、`graph-trace`、`kernel-*`、`kernel-swimlane-*`），绘制单一来源，或把一个干净的自包含 bundle 发布到 `DIR/figures/`。用 `publish --output DIR` 覆盖目标位置，或用 `--no-clean` 保留已有文件。 |
| `artifact publish [--artifact D] [--subdir S] [--stage-checkpoint STAGE=PATH] [--supersedes-artifact-sha256 SHA256]` | 把轻量、可评审的 IR/TIR checkpoint 与 `generated_kernels.py`（不含二进制权重 `.bin` 文件、`.gitkeep` 或 `__pycache__`）导出到 `DIR/artifacts/`，并在 `published.json` 中用 SHA-256 钉住每个导出文件。可选的 supersedes 摘要必须匹配同一条目此前的 artifact 摘要，或其已校验的历史摘要。发布会检查此前导出的 kernel 文件与其记录的 SHA-256 以及新的 kernel 字节是否匹配，然后把 `supersedes_kernels_sha256` 与历史 artifact 摘要一并记录。 |
| `finish --reason R`, `report --file F` | 按用户要求停止；记录最终报告，刷新派生与已发布的图表，并校验内嵌的 `figures/*.svg` 链接。 |
| `check --action A` | 针对当前状态试跑一个动作。被拒绝的动作会列出每一条缺失的要求以及记录它的命令。 |

`dispatch --resume-job ID` 使用 `done.json` 或 job 日志中的 thread ID 继续一个
Codex 会话。此前的 worktree、模型与推理强度作为默认值。传 `--worktree`、
`--model` 或 `--effort` 可覆盖它们。与新 job 一样，通过 `--prompt` 或
`--prompt-file` 提供续跑内容。`wait --with-brief` 会在 job 结束时带上
`job_summaries` 与 run 的 `brief`。brief 会指明下一步动作。

`context-pack` 默认打印 Markdown。带 `--json` 时，外壳
包含 `context_pack`。`--output` 保存 Markdown 或 JSON 载荷。
省略 `--artifact` 时，pack 会使用当前循环的 artifact，或在可用时使用
已记录的最佳 artifact。

`eval` 按以下顺序运行选定的门禁：`verify,lint,generalization,cubin,numerics,bench`。
默认包含前三项，以及任何传入了输入标志的可选门禁。cubin 需要 `--cache-dir`。
numerics 与 benchmark 门禁在工作目录中运行给定的 shell 命令，不在 run 内时
则在当前目录运行。命令状态非零会让该门禁失败，显式的 JSON
`ok: false` 或 `pass: false` 也一样。`--log-dir` 为每个子进程分别写出完整的
stdout 与 stderr 日志。默认在第一个失败的门禁处停止。带
`--continue-on-error` 时，会运行所有选定的门禁。所有选定门禁都通过时评估以 0
退出，artifact 校验失败时以 50 退出，其他门禁失败时以 1 退出。评估不会
改动 run 状态。

对 `opt profile capture` 与 `opt kernel trace`，`--device` 在 Ascend 任务上默认为
`npu:0`，其他情况默认为 `cuda:0`。图与 kernel trace 在 Ascend 上使用 NPU
event，在 GPU 上使用 CUDA event。当没有出现设备行，或其总和低于「已 profile 步骤
时间中位数 × 步数」的 5% 时，profile capture 会在关闭设备图重放的情况下重试原生
profiler。如果归因仍然偏低，capture 会回退到逐次启动的设备事件。两个计时
窗口使用相同的执行模式。在 Ascend 上，capture 会在可用时使用 CANN profiler，
否则使用逐次启动的 NPU event。

profile capture 会在会产出 TTGIR 的 GPU target 上为已编译程序采集 TTGIR。
在这些 target 上用 `--no-ttgir` 可省略它。在 Ascend 上，capture 会自动省略 TTGIR。

`flagmega opt gate --stage done` 与 `flagmega opt brief` 要求当前的
`artifact_sha256` 与实测最佳构建匹配。归档检查可以用
`verify_published(..., allow_superseded=True)` 选择启用历史匹配。存储的
历史 kernel 哈希必须与当前生成的 kernel 导出的 SHA-256 匹配。

`opt loop artifact` 会运行一次源码卫生扫描，并在 CPU 上为 SM90 与 SM120 各编译两个
合成投影 shape。泛化失败返回退出码 10。记录下来的泛化检查在两个优化阶段中都
不可豁免。

在派发的 job 中用 `compile`、`resume` 或 `replay` 产生的可执行构建，会把到达的
分布提案（`distribution_candidates`）、自动分布输出（`distributed`）与最终的
`bufferized_tir` IR 保存到 `$FLAGMEGA_JOB_DIR/ir/`。这些路径使用
[编译器输出状态](stages.md)。manifest 记录 artifact 摘要，以及每个边界的 stage、
dialect、semantic hash，和 `final.py` 及其 `.il` 或 `.script` 伴生文件的相对文件名。
同一 job 中之后的捕获会得到自己的 `ir-*` 目录。`opt loop artifact` 与 `opt analyze`
在有匹配 manifest 时都会报告它。捕获只写 IR 与证据 manifest。

在构建命令上用 `--dump-stages all` 可包含其输入以及它到达的每个边界。用
`--dump-stages auto-distributed,bufferized_tir` 可要求这两个边界，或用
`--dump-stages none` 关闭捕获。续跑的构建可以捕获它的起始 checkpoint 以及从那里
运行的各个阶段。

阶段转换、循环决策与报告同样受证据门禁约束：拒绝时的错误码是
`optimize_evidence_missing`（退出码 1），并携带完整的要求列表，这样一次回答就能
告诉编排者它还需要记录什么。

退出码：0 成功，1 被状态拒绝，10 任务或输入无效，30 需要用户做出的决定，
40 图表未通过校验，50 artifact 校验失败，60 job 或资源失败。

## serve

```sh
flagmega serve [MODEL] [--name ALIAS] [--checkpoint DIR]
  [--host ADDR] [--port PORT]
  [--hardware SKU | auto] [--device DEV | auto]
  [--hub auto|huggingface|modelscope|local] [--revision REV] [--token TOKEN]
  [--models-dir DIR] [-c CTX] [--cuda-graph | --no-cuda-graph]
  [--speculative-decoding | --no-speculative-decoding]
  [--fast-load] [--warmups N] [--keep-alive DURATION] [--max-loaded-models N]
  [--preload | --no-preload] [--auto-pull]
  [--pull-only | --list-models | --remove-model NAME | --show-hardware] [--json]
```

启动一个由已校验的 FlagMega 可执行 artifact 支撑的 Ollama 兼容 HTTP 服务器
（默认 `127.0.0.1:11434`）。当 `MODEL` 是 Hugging Face 仓库（`owner/repo`、
`owner/repo:dtype`、`hf://owner/repo`、`https://huggingface.co/owner/repo`）或 ModelScope
仓库（`ms://owner/repo`、`https://modelscope.cn/models/owner/repo`）时，`flagmega serve`
会从索引分支读取 `flagmega-hub.json`（`flagmega.hub-index/v1`），探测确切的
加速卡型号（或使用显式的 `--hardware`，例如 `nvidia-rtx5060ti`、
`nvidia-h800-sxm` 或 `amd-r9700`），只下载匹配的变体分支（其根目录含
`artifact.json`）与 tokenizer 文件，校验 artifact section 与 manifest，并把它
缓存到 `--models-dir`（默认 `~/.cache/flagmega/models`）下。诸如 `nvidia-sm120` 的
纯架构名会被拒绝，因为 FlagMega artifact 是按卡型号特化的。

当已校验的 artifact 声明了 provider 且启用了 CUDA graph 时，会为符合条件的
greedy 请求启用投机解码。捆绑的 DFlash2 要求 `temperature=0`。用
`--no-speculative-decoding` 可退回标准 greedy 解码。

支持的 HTTP 端点包括 Ollama 的 `/`、`/api/version`、`/api/tags`、`/api/ps`、
`/api/show`、`/api/pull`、`/api/delete`、`/api/generate` 与 `/api/chat`，以及
`/api/hardware` 和 OpenAI 兼容的 `/v1/models`、`/v1/chat/completions` 与
`/v1/completions`。Hub 仓库布局细节见[服务](../guides/serving.md)。

## 示例

```sh
# Inspect a checkpoint
flagmega verify imported.py --expect-stage imported --json

# Stop before distribution commits
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK/candidates"

# Apply a selection and continue
flagmega stage auto-distributed --input "$WORK/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK/selection.json" --output "$WORK/distributed.py"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact"

# Run two steps, reusing one input tensor
flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

## 下一步

- [阶段](stages.md) —— `stage` 与 `--stop-after` 接受的名称。
- [Artifact 格式](artifact-format.md) —— `artifact verify` 检查什么。
- [环境](environment.md) —— 影响安装与测试的变量。
