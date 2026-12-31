# CLI 参考

`flagmega` 是编译器的公共命令行接口（`python -m flagmega` 与之等价）。使用 `--json` 可输出单行机器可读的 JSON 外壳（envelope）。

> 加载 checkpoint 会执行其中的 Python 构建代码。请仅加载受信任的 checkpoint。

<a id="output-contract"></a>
## 输出契约

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

失败时：

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "stage_error", "message": "...", "stage": "...", "node_id": null}}
```

| 输出模式 | 成功 | 失败 |
| --- | --- | --- |
| `--json` | 在 stdout 输出单个 JSON 对象 | 在 stdout 输出单个 JSON 对象 |
| 默认 | 在 stdout 输出格式化 JSON 或命令专属文本 | 在 stderr 输出错误消息 |

退出码属于契约的一部分：

| 退出码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 10 | 无效的 IR 或 checkpoint（`IRSchemaError`、`IRVerificationError`、`CheckpointError`） |
| 20 | 不支持的决策选择（`UnsupportedSelectionError`） |
| 30 | 需要人工审阅（`ReviewRequired`） |
| 40 | 代码生成失败（`CodegenError`） |
| 50 | Artifact 失败（`ArtifactError`） |
| 60 | 运行时契约违规（`RuntimeContractError`） |
| 1 | 其他 `FlagMegaError` 或内部错误 |

<a id="commands"></a>
## 命令一览

| 命令 | 用途 |
| --- | --- |
| `verify` | 加载并校验 Python IR checkpoint。 |
| `inspect` | 显示模块摘要、元数据、recipe 与决策点。 |
| `schedule` | 显示已完成 bufferize 的 IR 的物理调用调度。 |
| `diff` | 从语义层面比较两个 checkpoint。 |
| `candidates` | 列出决策点及候选项。 |
| `select` | 写出决策覆盖计划。 |
| `import` | 将模型 checkpoint 导入为可编辑的 Python IR。 |
| `stage` | 仅运行一个具名编译阶段。 |
| `compile` | 导入或加载 IR，并端到端执行编译。 |
| `resume` | 从 Python checkpoint 继续编译。 |
| `replay` | `resume` 的别名，行为完全一致。 |
| `artifact verify` | 校验 artifact 目录。 |
| `artifact compact-sources` | 导出可供推理服务的 artifact，并剥离 `assets/sources/` 中未被引用的原始 checkpoint 字节。 |
| `artifact build-hexagon` | 将 GGUF 模型 recipe 编译为单个链接后的 Hexagon program 库以及逐分片 `ggml-flagos` manifest。 |
| `artifact export-serve` | 导出精简的纯服务二进制 artifact（`flagmega.serve-artifact/v1` 或 `flagmega.hexagon-ggml-serve/v1`）。 |
| `artifact precompile-cubins` | 预编译并将 Triton kernel 二进制（`.cubin`/`.hsaco`）打包进 `assets/cubins/`，实现零 JIT 启动。 |
| `artifact publish` | 打包纯服务 artifact 并按每变体独立分支的布局发布至 Hugging Face。 |
| `artifact refresh-codegen` | 基于已校验的只读资产重新构建 Triton 代码。 |
| `artifact run` | 在设备上运行可执行 artifact；可选导出 TTGIR。 |
| `analyze` | 分析 artifact 中的每个 kernel；采集固定的 TTGIR 证据。 |
| `lint` | 检查源码架构、分类规范、代码风格与技术债预算。 |
| `query` | 查询源码定义、依赖关系、放置规范与变更 recipe。 |
| `opt` | 驱动优化运行（任务契约、循环、作业、门禁与图表）。 |
| `serve` | 从模型仓库拉取与硬件匹配的 artifact，并提供兼容 Ollama 的 HTTP API。 |

<a id="shared-compiler-options"></a>
## 共享编译选项

以下选项由 `stage`、`compile`、`resume` 和 `replay` 共同支持：

| 选项 | 含义 |
| --- | --- |
| `--target NAME` | 目标名称；默认为 `nvidia-sm90`（包含面向 Ascend 910B/910C 的 `ascend-910`）。 |
| `--topology PROFILE` | 设备拓扑预设（`auto` 探测首块可见 NPU/CUDA 设备；NVIDIA 要求计算能力精确匹配）。未提供 `--placement` 时更新默认协作放置。参见[目标后端](../vendors/index.md#device-topology)。 |
| `--placement SPEC` | 显式物理放置规格，例如 `cyx=4x8x16/cbb`；目标必须支持该规格。 |
| `--work-dir DIR` | 转储/诊断输出目录；设置转储标志时必须提供。 |
| `--bufferize-opt-level {fast,optimized}` | 内存分配策略；必须在 bufferize 之前设置。 |
| `--dump-flags FLAGS` | 逗号分隔的标志：`pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`。 |
| `--emit-every-stage` | 兼容性别名，相当于添加 `compile` 转储标志。 |
| `--require-review` | 遇到决策点时停止并返回退出码 30。 |
| `--shape-bucket-segment N` | 在第 N 个分段处特化已声明的 shape bucket（`resume` 时亦接受符号化 `packed` checkpoint）。 |
| `--require-adapter-free` | 要求在打包/分布后运行时不存在表示适配器（representation adapter）。 |
| `--json` | 输出单行 JSON。 |

Codegen 选项：

| 选项 | 含义 |
| --- | --- |
| `--codegen-backend {triton,cpp}` | 选择后端专属 pass、提案与可执行源码生成后端。在 `compile`/`resume`/`replay` 上，ESP32-P4、`cpu-aarch64` 和 Hexagon（`hexagon-v73`、`hexagon-v81`）默认 `cpp`，其余内置目标默认 `triton`；在 `stage` 上省略时保持 `None` 以沿用目标阶段默认行为。 |
| `--cpp-operator-profile {...}` | 独立 eager 诊断时间戳（不可用于常规性能计时），适用于受支持的 GPU C++ 目标（`compile`/`resume`/`replay`）。 |
| `--cpp-max-registers N` | 在 `compile`/`resume`/`replay` 生成可执行产物时，可选设置 NVIDIA C++ 每线程最大寄存器数（1–255）。 |

CPU 执行选项（仅限 `compile`，且目标为 `cpu-aarch64`）：

| 选项 | 含义 |
| --- | --- |
| `--execution-policy {emulated-grid/v1,cpu-worker/v1}` | `cpu-worker/v1`（默认）运行 OpenMP 工作线程组；`emulated-grid/v1` 保留模拟 CTA 作为测试参考（oracle）。 |
| `--worker-count N` | `cpu-worker/v1` 工作线程数（1–1024；默认为宿主机核数）。要求 `cpu-worker/v1`。 |
| `--weight-quantization {bf16,int8}` | 权重存储方式（默认 `bf16`；`int8` 为仅权重按行对称 int8 量化，要求 `cpu-worker/v1` 与 `cpp`）。 |

## verify

```sh
flagmega verify INPUT [--expect-stage STAGE] [--expect-dialect DIALECT] [--json]
```

加载并校验 checkpoint，输出阶段、方言、语义哈希、入口、节点/函数数、常量阶段、recipe 与决策点统计。`--expect-stage` 与 `--expect-dialect` 拒绝不匹配的边界。

## inspect

```sh
flagmega inspect INPUT [--json]
```

在 `verify` 基础上补充模块元数据、常量 recipe 与完整决策点信息（id、kind、owner、default、selected、alternatives）。

## diff

```sh
flagmega diff LHS RHS [--json]
```

基于语义（而非文本）比较两个 checkpoint，报告 `equal`、增删改的节点与常量 recipe 以及两者的语义哈希。

## candidates

```sh
flagmega candidates INPUT [--json]
```

列出每个决策点及其候选项，并给出建议执行的 `select` 命令。

## select

```sh
flagmega select INPUT --point POINT --candidate CANDIDATE --output PLAN.json \
  [--rationale TEXT] [--json]
```

写出绑定候选标识的决策覆盖计划，不修改 IR；通过 `stage --decisions` 消费。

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
| `--layer N` / `--full-model` | `--layer 0` | 单层导入 vs 完整解码器（互斥）。 |
| `--buckets RANGES` / `--no-shape-bucket` | 模型预设 | 闭区间列表（如 `1,2-16`）或 ShapeBucket/v2 JSON；或保留完整有界动态区间。 |
| `--max-batched-tokens N` | 2048（文本） | 单次调用最大输入 token 数（提供 `--buckets` 时默认取其上界）。 |
| `--max-num-seqs N` | 64（文本） | 限制活跃序列数与选中 logits 行数。 |
| `--fixed-tokens N` | 未设置 | 静态 decode、投机验证或固定分块 prefill 的固定 token 数（仅 `qwen4_moe`；须不超过 KV cache 容量）。 |
| `--context-tokens N` | 模型默认 | KV cache 容量（仅 `qwen4_moe`；须为 KV 块大小 256 的正整数倍）。 |
| `--qsa-query-block N` | 1（精确） | 可选 prefill 分块 QSA query 块大小（仅 `qwen4_moe`；须整除 `--fixed-tokens`）。 |
| `--entry NAME` / `--bucket ID` | 模型/声明默认 | 选择具名入口或单个桶（按 ID 或 0 基索引）。 |
| `--numerical-profile` | `nncase` | 导入数值契约，记录于元数据中。 |
| `--in-place-gguf` | 关闭 | 通过 `InPlaceGGUFCheckpoint` 原地加载 GGUF，直接引用磁盘上的量化权重字节区间。 |

写出 `FILE.py` 及其可读伴随文件。参见[模型导入指南](../guides/import.md)。

## stage

```sh
flagmega stage STAGE --input PATH --output PATH \
  [--decisions PLAN.json] [--codegen-backend {triton,cpp}] [compiler options]
```

运行单个已注册编译阶段并写出已校验的输出 checkpoint；`--decisions` 在消费阶段应用决策计划。省略 `--codegen-backend` 会保留目标阶段默认行为（如 `nvidia-sm90` 上的 DSA attention；指定 `--codegen-backend cpp` 则跳过）。`emit-code` 接收已同步 checkpoint 与输出目录（需打包只读权重时加 `--checkpoint PATH`）；`package` 接收 artifact 目录（原地复用输出目录即执行校验）。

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
| `--model PATH` / `--input FILE.py` | 一步完成导入与编译，或编译已有 checkpoint。 |
| `--checkpoint PATH` | 使用 `--input --emit-executable` 且含只读数据时必需。 |
| `--stop-after BOUNDARY` | 宏观阶段名或 checkpoint 状态（运行前校验）。 |
| `--emit-executable` | 生成可执行 kernel（多桶输出 `flagmega.artifact/v3`；否则为 `compiler_ir`）。 |
| `--dump-stages all\|none\|STAGE,...` | 控制 `opt` 作业中的阶段边界 IR 捕获。 |
| `--revision REV` / `--in-place-gguf` | 透传导入版本；对 `--model` 或 `--checkpoint` 启用原地 GGUF 加载。 |
| `--numerical-profile` | 与 `--input` 共用时须与已保存 IR 一致。 |
| `--entry NAME` / `--bucket ID` | 选择具名入口或细化单个桶（`stage`/`resume`/`replay` 亦可用）。 |
| `--execution-policy`、`--worker-count`、`--weight-quantization` | `cpu-aarch64` 选项；参见[共享编译选项](#shared-compiler-options)。 |

`--fixed-tokens`、`--context-tokens`、`--qsa-query-block` 需在 `import` 或 `compile --model` 时指定；`compile --input` 直接从 IR 读取。

## resume / replay

```sh
flagmega resume --input FILE.py --output DIR \
  [--stop-after BOUNDARY] [--checkpoint PATH] [--in-place-gguf] [--emit-executable | --emit-source]
  [--dump-stages all|none|STAGE,...]
  [--checkpoint-integrity-report FILE] [--rdata-cache-dir DIR | --no-rdata-cache]
  [codegen options] [compiler options]
```

从 checkpoint 继续执行剩余阶段（`replay` 为其别名）。`--emit-source` 在无需 `--checkpoint` 的情况下将带哈希的 Triton 源码嵌入 `compiler_ir` artifact。当 `--checkpoint` 需以 `InPlaceGGUFCheckpoint` 打开时传入 `--in-place-gguf`。

## artifact verify

```sh
flagmega artifact verify PATH [--json]
```

校验 manifest、最终 IR、schema 版本及所有记录 section，不重新运行 codegen。对于含 `arm-ggml.json` 的 CIX P1 产物包，需设置 `FLAGMEGA_ARM_MANIFEST_SHA256` 与 `FLAGMEGA_ARM_GGUF` 以校验 C++ 服务描述符、program 库、共享镜像、provider 模板与外部 GGUF。参见[Artifact 指南](../guides/artifacts.md)。

## artifact precompile-cubins

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

在 `--device` 上预编译各桶全部 kernel 特化版本，打包为经校验的直连 CUDA Driver 双文件包（`PATH/assets/cubins/kernels.bin` 与 `manifest.json`），无需 Triton 即可零 JIT 启动。

## artifact export-serve

```sh
flagmega artifact export-serve PATH --output DIR [--prefill-artifact DIR ...] \
  [--precompile-cubins] [--device cuda:0] [--fast-load] \
  [--dflash2-checkpoint DIR] [--dflash2-vocab FILE] \
  [--hardware SKU] [--quantization DTYPE] [--gguf FILE] [--gguf-sha256 HEX] \
  [--model-family NAME] [--parameter-size SIZE] [--hardlink-gguf | --no-hardlink-gguf] [--json]
```

导出剥离编译态文件且逐文件 SHA-256 校验的精简纯服务二进制 artifact：

- **编译态 FlagMega artifact（`artifact.json`）** → `flagmega.serve-artifact/v1`，含扁平 `assets/rdata.bin`、打包 expert bank / 主机暂存表以及 `assets/cubins/`（Triton）或共享库（C++）。主机暂存 C++ 构建支持重复 `--prefill-artifact DIR`（或扩展已有 C++ 包）；SM120 Triton 投机验证构建支持 `--dflash2-checkpoint` 与 `--dflash2-vocab`。参见[Artifact 指南](../guides/artifacts.md)。
- **Hexagon `ggml-flagos` 运行时包（`release.json`）** → `flagmega.hexagon-ggml-serve/v1`，校验 KV 上下文、`kv_layout=llama`、目标、`block_count`、`--quantization`、launcher/DSP/分片资产与 `--gguf` 后原子替换 `--output`。参见[Hexagon 指南](../guides/hexagon.md)。

## artifact build-hexagon

```sh
flagmega artifact build-hexagon --model RECIPE.json --target TARGET --gguf MODEL.gguf \
  --out DIR [--context N] [--force] [--keep-weights] [--json]
```

将 JSON 描述的 GGUF 解码器 recipe（`flagmega.hosting.hexagon_build`）编译为单个链接后的 Hexagon 库（`DIR/<library>`）、逐分片 `ggml-flagos` manifest（`DIR/decode-s*/assets/ggml/`）与 `DIR/parts.txt`，并在复用缓存或清理临时 `rdata.bin`（`--keep-weights` 可保留）前校验各分片与 `build_inputs.json`。参见[Hexagon 指南](../guides/hexagon.md)。

## artifact publish

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO]
  [--prefill-artifact DIR ...] [--min-vram-gb GB] [--flagtree-ref SHA]
  [--private | --no-private] [--endpoint URL] [--token TOKEN | --token-file FILE]
  [--staging-dir DIR] [--workers N] [--device cuda:0] [--dry-run] [--json]
```

对编译态 artifact 自动导出并按需在 `--device` 预编译 Triton cubin，逐文件校验 SHA-256 后上传至变体分支（默认 `<hardware>-<quantization>`、`--private`），并更新 `main` 分支的 `flagmega-hub.json` 与 `README.md`。支持 C++ `--prefill-artifact DIR` 与 `flagmega.hexagon-ggml-serve/v1`。参见[Artifact 指南](../guides/artifacts.md)与[推理服务](../guides/serving.md)。

## artifact refresh-codegen

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

基于既有已校验的只读资产重新渲染可执行 Triton artifact（须匹配 `--target`）。多桶 artifact 复用原桶 IR；单桶 v2 artifact 支持传入替换 `bufferized_tir` `--input`，同时保持只读 recipe、主机暂存与 checkpoint 标识不变。

## artifact run

```sh
flagmega artifact run PATH --input FILE.pt [--input FILE.pt ...] \
  --output FILE.pt [--device cuda:0] [--steps N] [--dump-ttgir DIR] [--json]
```

在 `torch.save` 张量输入上运行可执行 artifact（需 PyTorch）。有状态 artifact 保存输出字典（1 个输入复用 `--steps N` 步，或 N 个输入各跑 1 步）；无状态 TIR 图按 ABI 顺序接收含结果缓冲区在内的每个参数并保存结果元组。`--dump-ttgir DIR` 将原始 Triton IR 写入 `DIR/raw/` 并在外壳 `ttgir` 字段中固定目标校验后的 `DIR/manifest.json`。

## analyze

```sh
flagmega analyze --artifact PATH [--ttgir-evidence DIR] [--pack NAME ...] \
  [--rule NAME ...] [--format json|markdown] [--output PATH] [--skip-rdata-verify] [--json]
flagmega analyze ttgir --artifact PATH --dump-dir DIR --output DIR [--json]
flagmega analyze cubin --cache-dir DIR [--artifact DIR] [--target TARGET] [--disassemble] \
  [--pack NAME ...] [--rule NAME ...] [--format json|markdown] [--output FILE] [--skip-rdata-verify] [--json]
flagmega analyze diff --lhs FILE --rhs FILE [--format json|markdown] [--output FILE] [--json]
flagmega analyze trace --artifact PATH [--device cuda:0] [--input FILE.pt ...] \
  [--prompt-tokens IDS | --prompt-file FILE [--workload NAME] | --prompt-len N] \
  [--check-nan] [--max-calls N] [--trust-verified] [--format json|markdown] [--output FILE] [--json]
```

- **默认（`artifact`）**：`kernel-v1` 报告纯逐点/归约 program 以及物化 concat/slice 的 kernel，并输出带指纹的确定性发现。未知或对象不匹配的 `--pack`/`--rule` 退出 20；`--skip-rdata-verify` 跳过打包权重哈希校验。
- **`--ttgir-evidence DIR`**：合并同次构建固定 TTGIR 证据的 `triton-ttgir-v1` 发现（`ttg.convert_layout` 告警；哈希不匹配退出 50）。
- **`analyze ttgir`**：将 `TRITON_KERNEL_DUMP=1` 转储归集为目标校验的固定证据目录（`opt profile capture` 默认一并采集此证据与 `graph-trace.json`）。
- **`analyze cubin`**：递归解析 Triton 缓存元数据/PTX/SASS（`--disassemble` 可调用 `cuobjdump`）；`triton-cubin-v1` 报告 `cubin/register-spill`、`cubin/low-occupancy`（SM89/SM90/SM120）、`cubin/narrow-global-loads` 与 `cubin/asymmetric-pdl`。
- **`analyze diff`**：按发现指纹与指标变化对比两份同对象类型的 `flagmega.analysis/v1` JSON 文档。
- **`analyze trace`**：通过 `DeviceHal` 逐 kernel 同步执行可执行 artifact（输出 `flagmega.analysis-trace/v1`），精确定位触发 `illegal memory access`、`device_assert` 或资源契约失败的调用序号/kernel/IR 算子与源码路径，并支持 `--check-nan` 定位首个产生 `NaN/Inf` 的 kernel。

## schedule

```sh
flagmega schedule INPUT [--function NAME] [--json]
```

要求输入为 `bufferized_tir` checkpoint，打印所选函数的物理调用调度与运行时绑定。

## lint

```sh
flagmega lint [--changed-only] [--pack arch|taxonomy|static|style|budget|ratchet] [--rule RULE] [--json]
```

在安装了 `test` extra 的 FlagMega 源码检出目录中运行。默认执行 **6 个规则包共 28 条规则**（无豁免；可重复 `--pack`/`--rule` 筛选；`--changed-only` 仅限定路径级检查，跨文件、核心接口面与技术债账本仍扫描全树）。发现问题时返回 `ok: false`、错误码 `lint_error`、退出码 1。

| 规则包 | 规则 |
| --- | --- |
| `arch` | `arch/layer-dag`、`arch/core-purity`、`arch/plugin-isolation`、`arch/runtime-isolation`、`arch/module-hygiene`、`arch/no-runtime-kernels`、`arch/no-cross-backend-templates`、`arch/no-hardcoded-model-magic`、`arch/no-opaque-adapters-or-run-artifacts`、`arch/no-post-codegen-fusion`、`arch/ftt-arch-boundary`、`arch/abi-and-core-purity`、`arch/portable-template-purity`、`arch/schedule-config-purity` |
| `taxonomy` | `taxonomy/platform-vocab`、`taxonomy/platform-placement`、`taxonomy/no-redundant-affix`、`taxonomy/dtype-vocab`、`taxonomy/max-flat-files`、`taxonomy/file-extension-and-partials`、`taxonomy/transform-verb-prefix` |
| `static` | `static/jinja-ast`、`static/stubs-and-types`、`static/safety` |
| `style` | `style/ruff` |
| `budget` | `budget/file-and-dir-size`、`budget/core-surface-cap` |
| `ratchet` | `ratchet/debt-ledger-monotonic` |

架构与门禁原理参见[数值与质量门禁](../design/05-numerics-and-gates.md)。

## query

在源码检出目录中仅依赖 Python 标准库在 CPU 上运行。任意子命令后加 `--json` 返回位于 `result` 下的 `flagmega.cli/v1` 负载；未知主题或无效参数以退出码 1 返回 `query_error`。

| 命令 | 返回结果 |
| --- | --- |
| `query op NAME` | 算子定义、参数属性及在求值器、规则、pass、codegen 与测试中的源码引用（精确 ID 或子串）。 |
| `query artifact DIR [--kernel NAME] [--section summary\|source\|ir] [--max-lines N]` | 检查可执行 artifact 或 `published.json` 轻量包；`source`/`ir` 需 `--kernel`（`--max-lines` 默认 200，0 为不限）。 |
| `query kernel NAME [--artifact DIR]` | 将 kernel/热点/算子追踪至编译器定义、pass、策略、codegen、模板、测试与基准。 |
| `query target [NAME]` | 列出内置目标或查看单目标硬件 TOML 档案（`compute`、`calibration`、`schedule_rules`）、策略、catalog、pass、HAL、平台 kernel/资产与测试。 |
| `query schedule [--target TARGET] [--variant VARIANT] [--op-kind OP] [--weight-encoding ENC] [--dtype DT] [--m M] [--n N] [--k K] [--nbytes B] [--elements E] [--allowed-variants V1,V2] [--format text\|table\|tree\|mermaid]` | 按目标/变体/算子/量化格式查询各目标 TOML 硬件上限、标定参数、`[policy_thresholds]`（含 `extends` 基线继承）及 `[[schedule_rules]]`（含 `FLAGMEGA_SCHEDULE_TUNING_FILE` 外部覆写规则），支持形状/字节数求解，并可输出紧凑分表、ASCII 决策树或 Mermaid 流程图。 |
| `query fusion [--target TARGET] [--pattern PATTERN] [--action ACTION]` | 按目标/模式/动作查询各目标 TOML `[fusion]` 策略、`disabled_graph_rewrites` 及 `[[fusion_rules]]`（含 `FLAGMEGA_FUSION_TUNING_FILE` 外部覆写规则）。 |
| `query stage [NAME]` | 按序展示管线阶段，或查看单阶段/别名详情（状态、方言、决策标志、pass 引用）。 |
| `query ext [PROTOCOL]` | 扩展协议、方法签名、具体/结构化实现与内置注册项。 |
| `query where --role ROLE [--platform VENDOR/ARCH] [--category CATEGORY] [--dtype FORMAT]` | 规范目录、命名约定、层级、允许导入层与验证命令。 |
| `query recipe [TASK]` | 列出变更 recipe，或查看单任务的有序步骤、示例与验证命令。 |
| `query deps TARGET` | 按层级/域分组的对外内部导入、入向依赖方与子包内/跨子包依赖边。 |
| `query symbols TARGET` | 类基类、字段、方法、顶层函数与导入（含行号与复杂度）。 |
| `query radar [--top N]` | 扇出、扇入、LOC、复杂度、跨子包边数 Top-N（默认 15）及含 ≥14 个 Python 文件的目录。 |

`deps` 与 `symbols` 接受模块名、包前缀或源码路径。合法 `--role`：`op`、`dialect-op`、`evaluator`、`rule`、`pass`、`target`、`target-pass`、`renderer`、`microkernel`、`candidate`、`catalog`、`template`、`cuda-asset`、`runtime-kernel`、`hal`、`importer`、`test`。

```sh
flagmega query op nn.rms_norm --json
flagmega query target nvidia-sm120 --json
flagmega query schedule --target nvidia-sm120 --op-kind matmul --weight-encoding nvfp4 --m 64 --n 4096 --k 4096 --allowed-variants sm120_nvfp4_mma,sm120_nvfp4_gemv,local --json
flagmega query schedule --target nvidia-sm120 --format table
flagmega query schedule --target nvidia-sm120 --op-kind matmul --format tree
flagmega query schedule --target nvidia-sm120 --op-kind matmul --format mermaid
flagmega query fusion --target amd-gfx1151 --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query deps targets.nvidia.sm120 --json
flagmega query symbols src/flagmega/compiler/targets/nvidia/sm120/target.py --json
```

## flagmega opt

```sh
flagmega opt SUBCOMMAND [--work-dir DIR] [--json] ...
```

驱动有状态优化工作流（`state/events.jsonl`、`state/run.json`、`task.frozen.yaml`、`jobs/`、`figures/`）。JSON 使用 `flagmega.optimize.cli/v1` 外壳；工作目录依次解析 `--work-dir` → `$FLAGMEGA_OPT_WORK_DIR` → 项目指针或最近含 `.local/optimize/task.yaml` 的祖先目录（`init` 默认当前目录）。退出码：`0` 成功、`1` 状态机拒绝（`optimize_evidence_missing`）、`10` 任务/输入无效、`30` 需用户决策、`40` 图表校验失败、`50` artifact 校验失败、`60` 作业/资源失败。完整阶段契约、证据门禁与目录布局参见[开发者 skill](../agents/skill.md)。

核心循环：

```sh
flagmega opt init --work-dir DIR
flagmega opt brief --work-dir DIR
flagmega opt dispatch --work-dir DIR --kind codex --gpu auto --prompt-file PROMPT.md
flagmega opt wait --work-dir DIR --any --with-brief
```

| 子命令 | 用途 |
| --- | --- |
| `init [--answers JSON\|@FILE] [--apply] [--force]` | 创建目录布局与 `.gitignore` 条目、起草含 `ASK` 字段的契约，或冻结契约（`--apply`）。 |
| `brief [--hook]` | 显示当前阶段、关键指标与唯一后续动作（`--hook`：无活跃运行时静默）。 |
| `status`、`devices` | 查看运行摘要；列出 GPU、租约与任务设备匹配情况。 |
| `measure --kind K --run V ... [--job ID] [--runs-document PATH]` | 记录多次运行的测量统计（已验证测量需引用成功 `--job`）。 |
| `start` | 通过基线门禁并进入阶段 1。 |
| `loop start\|advance --to S\|attempt --kernel K\|replan\|artifact --path P\|close` | 驱动优化循环；`artifact` 校验产物、源码 lint（`architecture` 门禁）与 SM90/SM120 泛化检查（失败退出 10）。 |
| `profile capture --artifact D --input F ... [--device DEV] [--no-graph] [--no-ttgir]`、`profile --file F --job J` | 在作业内采集 profile、`graph-trace.json` 与 GPU TTGIR 并记录（`--device` 在 Ascend 默认 `npu:0`，其余默认 `cuda:0`）。 |
| `kernel trace --kernel K --artifact D --input F ... [--program P] [--device DEV]`、`kernel record --file F --job J` | 采集并固定绑定到 artifact 的单 kernel `kernel-trace.json` 泳道计时。 |
| `analyze [--artifact D] [--ttgir-evidence D]` | 运行阶段 1 冻结的规则包，写出 `analysis/<loop>/<subject>.{json,md}` 并记录发现。 |
| `plan --file F` | 记录本轮图优化计划，并对每条未决发现给出 `fix` 或 `accept` 处置。 |
| `gate --stage S [--record]`、`decide` | 在不修改状态的前提下评估门禁或循环决策。 |
| `dispatch --kind codex\|command ... [--resume-job ID]`、`wait [--any] [--job ID ...] [--with-brief]` | 启动后台作业（Codex 默认 `--effort high`、`danger-full-access`，可用 `FLAGMEGA_CODEX_SANDBOX` 覆盖）或阻塞等待完成。 |
| `job summary ID` | 读取有界作业回执（状态、摘要、Codex 线程 ID、token 用量）。 |
| `schema plan\|result\|profile\|task\|kernel-trace` | 展示精简 JSON 骨架与约束。 |
| `validate --kind plan\|result --file PATH` | 校验文档格式、计划覆盖度与发现处置。 |
| `context-pack --role graph-expert\|kernel-expert\|executor [--kernel NAME] [--artifact DIR] [--cache-dir DIR] [--output FILE]` | 生成按角色裁剪的 Markdown/JSON 运行快照（历史、热点、发现、可选 cubin/源码指针）。 |
| `eval --artifact DIR [--gates LIST] [--cache-dir DIR] [--numerics-cmd CMD] [--bench-cmd CMD] [--log-dir DIR] [--continue-on-error]` | 执行只读构建后门禁（`verify,lint,generalization,cubin,numerics,bench`；退出码 0/50/1）。 |
| `scale --max-parallel-jobs N --reason R` | 调整并行上限并记录原因。 |
| `worktree prepare [--slots N] [--sync-dirty]` | 准备分离的 `slot-N` 工作树（可选同步 `src/` 与 `tests/` 未提交改动）。 |
| `block`、`unblock`、`waive` | 暂停并向用户提问；记录回复（`--waive-finding FP=REASON`、`--waive-trace K`）；豁免具名失败项。 |
| `verify-measurement --id I --status S` | 提升或质疑测量结果（阻塞状态下亦可执行）。 |
| `figures collect\|render\|publish [--clean\|--no-clean] [--output DIR]` | 派生、渲染或发布自包含 SVG 图表与仪表盘。 |
| `artifact publish [--artifact D] [--subdir S] [--stage-checkpoint STAGE=PATH] [--supersedes-artifact-sha256 SHA256]` | 导出可审阅的 IR/TIR 与 `generated_kernels.py`（不含 `.bin`）并在 `published.json` 中固定哈希。 |
| `tuning validate --file PATH [--target TARGET]`、`tuning export ...`、`tuning export-fusion --target TARGET --pattern PATTERN --action A --rationale R [--output PATH \| --append-target-toml]` | 校验或导出经资源检查的声明式 `[[schedule_rules]]` 与 `[[fusion_rules]]`（JSON/TOML 或 `targets/<vendor>/<arch>.toml`）。 |
| `finish --reason R`、`report --file F` | 应用户要求结束运行；记录最终报告、刷新图表并校验 `figures/*.svg` 链接。 |
| `check --action A` | 空跑检查某项操作并列出缺失前置条件及对应记录命令。 |

派发作业中的构建会自动将阶段 IR 捕获至 `$FLAGMEGA_JOB_DIR/ir/`（可用 `--dump-stages all|none|STAGE,...` 控制）。`flagmega opt gate --stage done` 与 `flagmega opt brief` 要求 `artifact_sha256` 与已测得的最佳构建一致。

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

启动基于已校验 artifact 的 Ollama 兼容 HTTP 服务（默认 `127.0.0.1:11434`，缓存目录 `--models-dir` 默认 `~/.cache/flagmega/models`）。支持通过 Hugging Face 或 ModelScope 的 `flagmega-hub.json` 拉取按具体加速卡型号匹配的变体分支（拒绝如 `nvidia-sm120` 等仅架构名值）。提供 Ollama 端点（`/`、`/api/{version,tags,ps,show,pull,delete,generate,chat,hardware}`）与 OpenAI 端点（`/v1/{models,chat/completions,completions}`）。启用 CUDA Graph 时，符合条件的贪婪请求（DFlash2 需 `temperature=0`）会自动启用投机解码；传入 `--no-speculative-decoding` 可关闭。完整工作流与 Hub 布局参见[推理服务](../guides/serving.md)。

<a id="examples"></a>
## 示例

```sh
flagmega verify imported.py --expect-stage imported --json
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode --target nvidia-sm120 --stop-after distribute --output "$WORK/candidates"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact" && flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

端到端演练参见[快速开始](../start/quickstart.md)与[编辑并继续编译](../guides/edit-and-resume.md)。

<a id="next"></a>
## 下一步

- [编译阶段](stages.md) — `stage` 与 `--stop-after` 接受的阶段名称。
- [Artifact 格式](artifact-format.md) — `artifact verify` 的校验内容。
- [环境变量](environment.md) — 影响安装与测试的环境变量。
