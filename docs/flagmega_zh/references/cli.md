# CLI 参考

`flagmega` 是编译器的公开接口。`python -m flagmega` 等价。每条命令输出 JSON 信封；`--json` 选择单行机器可读形式。

> 加载检查点会执行其 Python builder。只加载可信检查点。

## 输出契约（`flagmega.cli/v1`）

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
| 默认 | stdout 上美化 JSON | stderr 上 `flagmega: <code>: <message>` |

## 退出码

| 码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 10 | IR 或检查点无效（`IRSchemaError`、`IRVerificationError`、`CheckpointError`） |
| 20 | 不支持的选择（`UnsupportedSelectionError`） |
| 30 | 需要审阅（`ReviewRequired`） |
| 40 | 代码生成失败（`CodegenError`） |
| 50 | 产物失败（`ArtifactError`） |
| 60 | 运行时契约违反（`RuntimeContractError`） |
| 1 | 其他 `FlagMegaError` 或内部错误 |

## 命令总览

| 命令 | 用途 |
| --- | --- |
| `verify` | 加载并验证 Python IR 检查点。 |
| `inspect` | 展示模块摘要、metadata、recipes 与选择点。 |
| `schedule` | 展示 bufferized IR 的物理调用调度。 |
| `diff` | 语义比较两个检查点。 |
| `candidates` | 列出选择点与候选项。 |
| `select` | 写出选择覆盖方案。 |
| `import` | 将检查点导入为可编辑 Python IR。 |
| `stage` | 精确运行一个命名阶段。 |
| `compile` | 导入或加载，然后端到端编译。 |
| `resume` / `replay` | 从 Python 检查点继续。 |
| `artifact verify` | 验证产物目录。 |
| `artifact compact-sources` | 导出可直接服务的产物，剥离 `assets/sources/` 中未引用的原始检查点字节。 |
| `artifact precompile-cubins` | 预编译并打包 Triton kernel 二进制（`.cubin`/`.hsaco`）到 `assets/cubins/`，实现零 JIT 启动。 |
| `artifact export-serve` | 导出最小化仅服务二进制产物（`flagmega.serve-artifact/v1`）。 |
| `artifact publish` | 压缩仅服务产物并以「每变体一分支」布局发布到 Hugging Face。 |
| `artifact refresh-codegen` | 针对已验证的只读资产重建 Triton 代码。 |
| `artifact run` | 在设备上运行可执行产物；可选导出 TTGIR。 |
| `analyze` | 分析产物的每个 kernel；收集已固定的 TTGIR 证据、cubin 反汇编与构建间源码级 diff。 |
| `lint` | 检查源码架构、分类与风格。 |
| `query` | 查询源码定义、依赖、placement 与变更 recipes。 |
| `opt` | 驱动优化运行（任务契约、循环、作业、关口、图表）。 |
| `serve` | 从模型 Hub 拉取与硬件匹配的产物并启动 Ollama 兼容 HTTP API。 |

## 共享编译选项

`stage`、`compile`、`resume`、`replay` 均接受：

| 选项 | 含义 |
| --- | --- |
| `--target NAME` | target；默认 `nvidia-sm90`。可选值包含面向昇腾 910B/910C 的 `ascend-910`。 |
| `--topology {auto,nvidia-h20-sxm,nvidia-h800-sxm,nvidia-rtx4090,nvidia-rtx5060ti,nvidia-rtx5090}` | 选择 NVIDIA 设备拓扑 profile。`auto` 探测第一个可见 CUDA 设备。 |
| `--placement SPEC` | 显式物理 placement，例如 `cyx=4x8x16/cbb`；target 必须支持。 |
| `--work-dir DIR` | dump/诊断目录；设置 dump 标志时必填。 |
| `--bufferize-opt-level {fast,optimized}` | 分配策略；必须在 bufferize 之前设置。 |
| `--dump-flags FLAGS` | 逗号分隔的 `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`。 |
| `--emit-every-stage` | 兼容别名，添加 compile dump 标志。 |
| `--require-review` | 在选择点处停止并返回退出码 30。 |
| `--shape-bucket-segment N` | 在段 N 特化已声明的 shape 桶。resume 时也接受符号化 `packed` 检查点。 |
| `--require-adapter-free` | 要求打包/分布之后运行时表示适配器数量为零。 |
| `--json` | 单行 JSON 输出。 |

## 代码生成选项

| 选项 | 含义 |
| --- | --- |
| `--codegen-backend {triton,cpp}` | 后端相关 pass 与可执行源码的后端。`compile`/`resume`/`replay` 默认 `triton`；ESP32-P4 默认 `cpp`。在 `stage` 上省略该标志会留空并保留 target 默认值。 |
| `--cpp-operator-profile {...}` | 独立的 eager 诊断时间戳（仅 C++ 可执行产物）。 |
| `--cpp-max-registers N` | 可选的 NVIDIA C++ 每线程寄存器上限，1–255（仅 C++ 可执行产物）。 |

## 常用形式

```sh
# 验证导入的检查点
flagmega verify imported.py --expect-stage imported --json

# 在分布提交前停止
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK/candidates"

# 应用选择并继续
flagmega stage auto-distributed --input "$WORK/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK/selection.json" --output "$WORK/distributed.py"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact"

# 运行两步，复用同一个输入 tensor
flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

## `flagmega opt`

优化工作流将事件日志（`state/events.jsonl`）、修复后的快照（`state/run.json`）、冻结的任务契约（`task.frozen.yaml`）、作业目录（`jobs/`）与派生图表（`figures/`）保存在运行目录中。关键子命令包括：`init`、`brief`、`status`、`measure`、`start`、`loop`、`profile capture`、`kernel trace`、`kernel record`、`analyze`、`plan`、`gate`、`dispatch`、`wait`、`figures`、`artifact publish`、`finish`、`report`。JSON 输出使用 `flagmega.optimize.cli/v1` 信封。

## 产物子命令

### `artifact compact-sources`

```sh
flagmega artifact compact-sources PATH [--output DIR] [--json]
```

导出可直接服务的产物，剥离 `assets/sources/` 中未引用的原始检查点字节。结果目录保留运行时所需文件，移除已烘焙到 `assets/rdata.bin` 的源张量。

### `artifact precompile-cubins`

```sh
flagmega artifact precompile-cubins PATH [--device cuda:0] [--fast-load] [--json]
```

在 `--device` 上为所有桶编译每个 kernel 特化，将生成的 `.cubin` 二进制、metadata JSON 与直接 CUDA Driver 启动 ABI 打包为一个经过校验的 2 文件束（`PATH/assets/cubins/kernels.bin` 与 `manifest.json`）。服务机器通过 `libcuda.so.1` 直接执行这些 cubin，无需安装 Triton 或进行冷启动 JIT 编译。

### `artifact export-serve`

```sh
flagmega artifact export-serve PATH --output DIR [--precompile-cubins] [--device cuda:0] [--fast-load] [--json]
```

导出最小化仅服务二进制产物（`flagmega.serve-artifact/v1`），仅包含运行时所需文件：精简的 `artifact.json`、单个扁平致密的 `assets/rdata.bin`（所有 `assets/sources/` 张量已烘焙在内）、打包的专家 bank 与主机暂存表，以及 2 文件 `assets/cubins/` 束。所有仅编译期需要的文件（`programs/*.py`、`buckets/*/ir/final.py`、`final.script`、`*_abi.json`、`assets/sources/`）均被剥离，每个剩余二进制文件均经过 SHA-256 校验。

### `artifact publish`

```sh
flagmega artifact publish PATH --repo OWNER/REPO --hardware SKU --quantization DTYPE \
  [--model-name NAME] [--branch BRANCH] [--checkpoint DIR] [--tokenizer-repo REPO] \
  [--min-vram-gb GB] [--flagtree-ref SHA] [--private | --no-private] \
  [--endpoint URL] [--token TOKEN | --token-file FILE] [--staging-dir DIR] \
  [--workers N] [--device cuda:0] [--dry-run] [--json]
```

导出预编译的最小化仅服务二进制产物（`flagmega.serve-artifact/v1`，若尚无可执行 cubin 则在 `--device` 上预编译），校验每个文件的 SHA-256，仅将最小化二进制文件推送到「每变体一分支」布局中的变体分支（默认为 `<hardware>-<quantization>`），并在 `main` 分支更新 `flagmega-hub.json` 与 `README.md`。默认为 `--private`。

### `artifact refresh-codegen`

```sh
flagmega artifact refresh-codegen PATH --target TARGET --codegen-backend triton \
  [--input BUFFERIZED.py] [--json]
```

使用已有的已验证只读资产重新渲染可执行 Triton 产物。多桶产物复用现有桶 IR 与共享只读资产。对于单桶 v2 产物，替换的 `bufferized_tir` 检查点可改变瞬态分配与启动边界，同时保留只读 recipes、主机暂存与检查点身份。target 必须与现有产物一致。

## `flagmega serve`

```sh
flagmega serve [MODEL] [--name ALIAS] [--checkpoint DIR] \
  [--host ADDR] [--port PORT] \
  [--hardware SKU | auto] [--device DEV | auto] \
  [--hub auto|huggingface|modelscope|local] [--revision REV] [--token TOKEN] \
  [--models-dir DIR] [-c CTX] [--cuda-graph | --no-cuda-graph] \
  [--fast-load] [--warmups N] [--keep-alive DURATION] [--max-loaded-models N] \
  [--preload | --no-preload] [--auto-pull] \
  [--pull-only | --list-models | --remove-model NAME | --show-hardware] [--json]
```

启动 Ollama 兼容 HTTP 服务器（默认 `127.0.0.1:11434`），后端为已验证的 FlagMega 可执行产物。当 `MODEL` 为 Hugging Face 仓库（`owner/repo`、`owner/repo:dtype`、`hf://owner/repo`、`https://huggingface.co/owner/repo`）或 ModelScope 仓库（`ms://owner/repo`、`https://modelscope.cn/models/owner/repo`）时，`flagmega serve` 从索引分支读取 `flagmega-hub.json`（`flagmega.hub-index/v1`），检测精确的加速卡型号（或使用显式 `--hardware`，如 `nvidia-rtx5060ti`、`nvidia-h800-sxm`、`amd-r9700`），仅下载匹配的变体分支（根目录包含 `artifact.json`）与分词器文件，校验产物分段与 manifest，并缓存到 `--models-dir` 下（默认 `~/.cache/flagmega/models`）。裸架构名（如 `nvidia-sm120`）会被拒绝，因为 FlagMega 产物按显卡型号特化。

支持的 HTTP 端点包括 Ollama 的 `/`、`/api/version`、`/api/tags`、`/api/ps`、`/api/show`、`/api/pull`、`/api/delete`、`/api/generate`、`/api/chat`，以及 `/api/hardware` 和 OpenAI 兼容的 `/v1/models`、`/v1/chat/completions`、`/v1/completions`。Hub 仓库布局与客户端集成细节见[服务化部署](../user_guide/serving.md)。

相关环境变量：

| 变量 | 默认值 | 含义 |
| --- | --- | --- |
| `FLAGMEGA_SERVE_HOST` | `127.0.0.1` | `flagmega serve` 默认绑定主机（或 `host:port`）；也会回退到 `OLLAMA_HOST`。 |
| `FLAGMEGA_SERVE_PORT` | `11434` | `flagmega serve` 默认绑定端口。 |
| `FLAGMEGA_HUB` | `huggingface` | 简短 `owner/repo` 引用的默认模型 Hub（`huggingface` 或 `modelscope`）。 |
| `FLAGMEGA_MODELS_DIR` | `~/.cache/flagmega/models` | 本地模型缓存目录。 |

## 下一步

- [Pipeline](../user_guide/pipeline.md) — 阶段顺序与边界。
- [Agent 指南](../user_guide/agent.md) — agent 如何驱动 CLI。
- [Targets](../user_guide/targets.md) — `--target` 选择的内容。
- [服务化部署](../user_guide/serving.md) — Ollama 兼容 HTTP 服务与交互式聊天。
