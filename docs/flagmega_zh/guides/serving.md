# 服务部署（Serving）

FlagMega 可直接服务经过校验的全词表 decoder artifact：既提供支持自动硬件匹配下载（Hugging Face、
ModelScope 或本地目录）的 HTTP 服务器（`flagmega serve`），也提供独立交互式对话 CLI
（`python -m flagmega.serving.chat_cli`）与 Python `ContinuousBatchEngine`。多桶
`flagmega.artifact/v3` 可执行产物支持分块 prefill、单 token CUDA Graph decode 和连续批处理；
旧版单 token artifact 通过因果 token 扫描处理 prompt。

## 启动 `flagmega serve`

服务默认监听 `http://127.0.0.1:11434`。客户端下载的每个 artifact 在缓存到
`~/.cache/flagmega/models`（或 `FLAGMEGA_MODELS_DIR`）前，都会校验 manifest、显卡型号与全部
section 摘要：

```sh
# 查看检测到的硬件型号与 FlagMega target
flagmega serve --show-hardware --json

# 从 Hugging Face 或 ModelScope 拉取匹配硬件的 artifact（可附带 :quantization）
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega --fast-load
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:iq4_xs --hardware nvidia-rtx5060ti
flagmega serve https://modelscope.cn/models/flagos/Qwen4-35B-A3B-FlagMega --hardware amd-r9700

# 服务本地已编译 artifact，或启动空服务通过 /api/pull 动态拉取
flagmega serve "$ARTIFACT" --checkpoint "$CHECKPOINT" --name my-model
flagmega serve --host 0.0.0.0 --port 11434
```

完整参数见 [`flagmega serve`](../reference/cli.md#serve)。常用启动参数：

| 参数 | 作用 |
| --- | --- |
| `--hardware SKU` | 显式覆盖自动检测到的显卡型号（如 `nvidia-rtx5060ti`、`amd-r9700`）。 |
| `--checkpoint DIR` | 服务本地 artifact 时提供 tokenizer 与 config 的目录。 |
| `--name ALIAS` | 在 `/api/tags`、`/v1/models` 及生成端点中对外暴露的模型名。 |
| `--fast-load` | 在 bundle 支持时启用快速加载。 |
| `--no-cuda-graph` | 关闭 CUDA Graph decode，改用 eager 模式执行。 |
| `--no-speculative-decoding` | 在投机解码 bundle 上强制退回标准贪心解码。 |
| `--models-dir DIR` | 覆盖本地模型缓存目录（默认 `~/.cache/flagmega/models`）。 |

## 协议与端点矩阵

三套生成接口均支持结构化工具调用（`tools`、`tool_use` / `tool_calls`、`tool_result`）以及
分离的思考/推理内容输出。

| 协议 | 端点 | 说明 |
| --- | --- | --- |
| Ollama | `GET /`、`/api/version`、`/api/tags`、`/api/ps`、`/api/hardware`；`POST /api/show`、`/api/pull`、`/api/generate`、`/api/chat`；`DELETE /api/delete` | 原生拉取与检查；响应返回 `cached_prompt_tokens`、`prefill_token_count` 与投机解码计数。 |
| OpenAI | `GET /v1/models`；`POST /v1/chat/completions`、`/v1/completions` | 标准 OpenAI 对话/补全协议，支持 SSE 流式输出（`"stream": true`）。 |
| Anthropic | `POST /v1/messages`、`/v1/messages/count_tokens` | 兼容 Claude Code；usage 字段返回 `cache_read_input_tokens` 与 `input_tokens`。 |

### 流式请求示例

```sh
curl -N http://127.0.0.1:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "FlagRelease/Qwen4-35B-A3B-FlagMega",
    "messages": [{"role": "user", "content": "Explain paged attention in one sentence."}],
    "stream": true
  }'
```

### 协议差异说明（Anthropic 与 Ollama）

- **接入 Claude Code（`/v1/messages`）**：设置 `ANTHROPIC_BASE_URL=http://127.0.0.1:11434`、
  `ANTHROPIC_API_KEY=local` 与 `ANTHROPIC_MODEL=<served-model>` 即可指向 `flagmega serve`。
  客户端使用 Anthropic 模型名（如 `claude-haiku-*`）发起后台请求时会自动回退到当前服务模型；
  上下文溢出时返回结构化 HTTP 400（绝不静默截断历史），便于客户端触发自身压缩机制。
- **Ollama（`/api/chat`、`/api/generate`、`/api/show`）**：支持 `/api/pull` 与 `/api/tags`
  模型管理流程；`/api/show` 上报 `flagmega.speculative_decoding` 与
  `flagmega.speculative_requests`，生成响应在启用缓存或投机解码时附带对应计数。

## 前缀复用与投机解码

- **对话前缀复用**：宿主机分阶段多桶运行时在后端指定了必需 chunk 大小时直接采用；动态后端先按
  artifact 最大 prefill 大小切分整块，再依次用半块以及最多 2,048 与 512 token 的短块补齐余量，
  并为每个块大小保留最近一次 checkpoint。命中前缀会保留 KV 页并恢复循环与 draft 状态；冷启动与
  命中缓存采用一致边界，前缀不匹配或解码模式变化则重新执行干净的 prefill。
- **投机解码**：通过 [`--dflash2-checkpoint`](../reference/cli.md#artifact-export-serve)
  导出的 SM120 bundle 打包了 drafter、其词表及目标模型 BF16 LM head。`flagmega serve` 对落入
  验证窗口且 `temperature=0` 的请求自动启用（兼容流式与工具调用；draft kernel 在宿主机通过
  FlagTree/Triton 运行）。传入 `--no-speculative-decoding` 可切回标准贪心解码。

## 服务导出、后端与 Hub 布局

发布前应预编译并剥离仅编译期文件（`programs/*.py`、`buckets/*/ir/`、`*_abi.json`、
`assets/sources/`），生成全文件 SHA-256 校验的最小化二进制 bundle。Hub 仓库采用**按变体分分支**
布局：`main`（Hugging Face）或 `master`（ModelScope）存放 `README.md`、`flagmega-hub.json`
（`flagmega.hub-index/v1`，同卡默认精度排在最前）与可选共享 `tokenizer/`；每个
`<hardware>-<quantization>` 分支根目录直接放置 `artifact.json`、已编译 kernel 与打包权重。

| 后端 / 硬件 | 导出产物与 Schema | 关键参数 |
| --- | --- | --- |
| NVIDIA CUDA（如 `nvidia-rtx5060ti`、`nvidia-h800-sxm`） | `flagmega.serve-artifact/v1`，含双文件 `assets/cubins/` 与扁平 `assets/rdata.bin`（无 Triton，`libcuda.so.1` 直启） | `artifact publish --hardware SKU --quantization DTYPE --checkpoint DIR`（默认私有） |
| AMD HIP（`amd-ryzen-ai-max-395`、`amd-gfx1151`） | 共享 `assets/rdata_leading.bin` 的多程序 `flagmega.serve-artifact/v1` | `artifact export-serve /path/to/s1 --prefill-artifact /path/to/s256 ... --output DIR` |
| Qualcomm Hexagon（`qualcomm-x2-elite-extreme`、`hexagon-v81`） | 由解包 `ggml-flagos` 运行时导出的 `flagmega.hexagon-ggml-serve/v1` | `artifact export-serve DIR --hardware SKU --quantization q4_k_m --gguf MODEL.gguf` |
| SpacemiT K3（`spacemit-k3`，RISC-V C++/FTT） | 双桶 `flagmega.serve-artifact/v1`（4 KiB 对齐 `assets/rdata.bin` + NVMe `assets/host_tables/*.bin`） | `artifact publish DIR --hardware spacemit-k3 --quantization q4_k_m --device cpu` |

```sh
# 示例：导出多程序 C++ 服务 bundle 并发布到 Hub
flagmega artifact export-serve /path/to/s1 \
  --prefill-artifact /path/to/s256 --prefill-artifact /path/to/s1024 \
  --output /path/to/serve-bundle

flagmega artifact publish /path/to/serve-bundle \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware amd-ryzen-ai-max-395 --quantization int4-gs32 \
  --checkpoint /path/to/checkpoint --min-vram-gb 48
```

发布前会校验 artifact 声明的量化格式与 `--quantization` 是否一致（例如 MR100 G32 在路由输出为
BF16 时仍使用 W4A16 权重；可选 MMA 库仅限示例本地使用）。完整参数与后端能力矩阵见
[`artifact export-serve`](../reference/cli.md#artifact-export-serve)、
[`artifact publish`](../reference/cli.md#artifact-publish) 与
[特性支持矩阵](../features/index.md)。

## 连续批处理（Continuous Batching）

将 `ContinuousBatchEngine` 与已加载的 Ragged 文本运行时搭配，即可在单个宿主机循环内并发服务
多条 prompt。每步优先打包 decode token，再用 prefill 分块填满余量，且只对本步产出 token 的
序列计算 logits（纯中间 prefill 批次会选中并丢弃 1 行 logit 以满足 artifact 下界）：

```python
from flagmega.runtime import load
from flagmega.serving import ContinuousBatchEngine

with load(artifact_path, device="cuda:0") as runtime:
    engine = ContinuousBatchEngine(runtime, max_batched_tokens=64)
    first = engine.submit(first_prompt_ids, max_new_tokens=32, on_token=print)
    second = engine.submit(second_prompt_ids, max_new_tokens=16)
    results = engine.run_until_complete()
    print(results[first].token_ids, results[second].metrics)
```

可通过 `step()` 在步间穿插新请求、通过 `generate_batch()` 批量执行相同参数请求，并用
`chunk_size` 限制单步 token 上限。引擎在请求间共享一个 KV 池（纯注意力模型复用匹配的完整 KV 页
并按需驱逐）与循环状态池（活跃请求独占槽位）；`buckets_used` 与 `prefix_cache_hits` 分别统计
分发次数与页复用次数，`reset()` 清空请求与前缀缓存。

## 交互式对话 CLI

编译多桶可执行产物（单 token 使用 `--bucket decode`）后启动独立对话 CLI：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --target nvidia-sm120 \
  --buckets 1,2-16,17-64 --max-num-seqs 8 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"

python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" --checkpoint "$CHECKPOINT" \
  --prompt "Write one sentence about compiler IRs." \
  --n-predict 32 --metrics-file .local/chat.jsonl
```

| 参数 | 含义 |
| --- | --- |
| `--artifact PATH` | 已编译的 artifact 目录。 |
| `--checkpoint PATH` | 提供 tokenizer 与 config 文件的 checkpoint 目录。 |
| `--n-predict N` | 单轮最多生成的 token 数。 |
| `--prompt TEXT` | 以该 prompt 执行一轮后退出（除非同时传入 `--interactive`）。 |
| `--interactive` | 首轮结束后继续保持交互会话。 |
| `--metrics-file PATH` | 将每次响应指标以 JSONL 格式追加写入该文件。 |
| `--no-cuda-graph` | 使用 eager 模式替代默认的 CUDA Graph 执行。 |

- **交互命令**：`/reset`、`/stats`、`/help`、`/exit`；多行输入以 `\` 结尾。完整保留系统提示词
  与对话模板；采用 llama.cpp 风格贪心或带种子 temperature/top-k/top-p 采样；上下文满时显式停止，
  不做隐式截断。
- **JSONL 指标**：每次响应追加一行，记录准备阶段、Prompt（求值耗时、缓存 token、TTFT）、
  Decode（均值/中位数/p95 延迟与吞吐）、总耗时/吞吐及上下文/身份信息。Decode 计数不包含 prefill
  产出的首个输出 token；计入回调耗时，不计入人工等待与初始化耗时。

## 下一步

- [性能基准测试](benchmarking.md) —— 采用对齐对照方法评测 decode 吞吐。
- [Artifact 产物](artifacts.md) —— 校验与编程式加载 artifact。
- [特性支持矩阵](../features/index.md) —— 已支持的 target、后端与服务能力。
- [示例 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) —— 带 MTP 的量化模型服务部署实例。
