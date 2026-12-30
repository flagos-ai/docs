# 服务化部署

FlagMega 可直接服务全词表文本解码器产物——既支持 Ollama 兼容的 HTTP 服务（`flagmega serve`），可从 Hugging Face、ModelScope 或直链自动下载与硬件匹配的产物，也支持独立的交互式聊天 CLI（`python -m flagmega.serving.chat_cli`）。多桶 `flagmega.artifact/v3` 可执行产物支持分块预填充（chunked prefill）、单 token CUDA Graph 解码以及连续批处理。旧版单 token 产物仍可通过编译后的因果 token 扫描提供提示词服务。

## Ollama 兼容 HTTP 服务（`flagmega serve`）

启动服务（默认 `http://127.0.0.1:11434`），自动检测硬件：

```sh
# 查看检测到的硬件型号与 FlagMega target
flagmega serve --show-hardware --json

# 从 Hugging Face 拉取与硬件匹配的产物并启动服务
flagmega serve flagos/Qwen4-35B-A3B-FlagMega

# 从完整 Hugging Face 或 ModelScope URL 拉取，或显式指定具体显卡型号
flagmega serve https://huggingface.co/flagos/Qwen4-35B-A3B-FlagMega --hardware nvidia-rtx5060ti
flagmega serve https://modelscope.cn/models/flagos/Qwen4-35B-A3B-FlagMega --hardware amd-r9700

# 服务已编译完成的本地产物目录
flagmega serve "$ARTIFACT" --checkpoint "$CHECKPOINT" --name my-model

# 启动空服务，通过 /api/pull 动态拉取模型
flagmega serve --host 0.0.0.0 --port 11434
```

服务同时支持 Ollama（`/api/chat`、`/api/generate`）、OpenAI（`/v1/chat/completions`）以及 Anthropic Messages（`/v1/messages`、`/v1/messages/count_tokens`）三类 API——三者均支持结构化工具调用（`tools`、`tool_use` / `tool_calls`、`tool_result`）以及分离的思考/推理输出：

```sh
curl http://127.0.0.1:11434/api/pull -d '{"model": "FlagRelease/Qwen4-35B-A3B-FlagMega"}'
curl http://127.0.0.1:11434/api/tags
curl http://127.0.0.1:11434/api/chat -d '{
  "model": "FlagRelease/Qwen4-35B-A3B-FlagMega",
  "messages": [{"role": "user", "content": "用一句话解释分页注意力。"}],
  "stream": false
}'
```

### 接入 Claude Code（`/v1/messages`）

使用支持工具调用的模型启动 `flagmega serve`，然后将 Claude Code 指向本地服务：

```sh
# 终端 1：启动 FlagMega 服务
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega --fast-load

# 终端 2：将 Claude Code 指向 FlagMega
ANTHROPIC_BASE_URL=http://127.0.0.1:11434 \
ANTHROPIC_API_KEY=local \
ANTHROPIC_MODEL=FlagRelease/Qwen4-35B-A3B-FlagMega \
claude
```

当 Claude Code 使用 Anthropic 模型名（如 `claude-haiku-*`）发送后台请求时，`/v1/messages` 与 `/v1/messages/count_tokens` 会自动回退到当前正在服务的模型。上下文溢出时返回结构化 HTTP 400 错误（绝不静默截断对话历史），使 Claude Code 等客户端能够干净地触发自身的上下文压缩流程。

### Hub 仓库布局（每变体一分支）

Hugging Face 或 ModelScope 仓库使用「每变体一分支」的布局发布预编译 FlagMega 产物：

- **索引分支**（Hugging Face 为 `main`，ModelScope 为 `master`）：存放 `README.md`（模型卡片 + 硬件/精度矩阵）、`flagmega-hub.json`（`flagmega.hub-index/v1`），以及可选的共享 `tokenizer/` 目录。
- **变体分支**（每个 `<显卡型号>-<精度>` 一个分支）：每个分支根目录直接包含 `artifact.json`，以及编译后的 kernel、ABI 文件与打包权重（`assets/rdata.bin`）。

```json
{
  "schema": "flagmega.hub-index/v1",
  "model": "Qwen4-35B-A3B",
  "default_tokenizer_path": "tokenizer",
  "tokenizer_repo": "Qwen/Qwen4-35B-A3B",
  "variants": [
    {
      "id": "nvidia-rtx5060ti-nvfp4",
      "hardware": ["nvidia-rtx5060ti"],
      "target": "nvidia-sm120",
      "quantization": "nvfp4",
      "revision": "nvidia-rtx5060ti-nvfp4",
      "min_vram_gb": 16,
      "backend": "triton"
    },
    {
      "id": "nvidia-rtx5060ti-iq4_xs",
      "hardware": ["nvidia-rtx5060ti"],
      "target": "nvidia-sm120",
      "quantization": "iq4_xs",
      "revision": "nvidia-rtx5060ti-iq4_xs",
      "min_vram_gb": 16,
      "backend": "triton"
    },
    {
      "id": "nvidia-h800-sxm-bf16",
      "hardware": ["nvidia-h800-sxm"],
      "target": "nvidia-sm90",
      "quantization": "bf16",
      "revision": "nvidia-h800-sxm-bf16",
      "min_vram_gb": 80,
      "backend": "triton"
    }
  ]
}
```

同一显卡型号存在多种精度时，推荐默认项列在首位；用户可通过 `:精度` 选择其他精度（例如 `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:iq4_xs`）。仅下载匹配的变体分支与分词器文件，所有下载的产物在注册到本地存储（`~/.cache/flagmega/models` 或 `FLAGMEGA_MODELS_DIR`）之前都会针对 manifest、显卡型号与分段摘要进行校验。

### 发布最小化预编译服务产物（无需 Triton）

使用 `flagmega artifact publish` 预编译直启 `.cubin` 二进制（打包为 2 文件 `assets/cubins/` 束），将 `assets/sources/` 烘焙为单个扁平致密的 `assets/rdata.bin`，剥离所有仅编译期需要的文件（`programs/*.py`、`buckets/*/ir/`、`*_abi.json`、`assets/sources/`），校验每个文件的 SHA-256，然后将最小化的 `flagmega.serve-artifact/v1` 二进制包推送到 Hugging Face 变体分支（默认为私有）。终端用户通过 `libcuda.so.1` 直接运行 `flagmega serve`，零 Triton 依赖、零冷启动 JIT 编译：

```sh
flagmega artifact publish /path/to/compiled-artifact \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware nvidia-rtx5060ti \
  --quantization nvfp4 \
  --checkpoint /path/to/tokenizer-checkpoint \
  --private
```

## 交互式聊天 CLI

```sh
python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" \
  --checkpoint "$CHECKPOINT" \
  --n-predict 128 \
  --metrics-file .local/chat.jsonl
```

使用以下命令为 RTX 5060 Ti 编译并验证一个多桶可执行产物。

```sh
flagmega compile --model "$CHECKPOINT" --full-model --target nvidia-sm120 \
  --buckets 1,2-16,17-64 --max-num-seqs 8 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

按上述桶区间，聊天 CLI 会以最多 64 token 为一块消费提示词。运行时将每个实际块长度分派到匹配的桶。20 token 的提示词使用 `[17, 64]` 桶并选中一行 logit，后续每个解码步在 CUDA 上使用 `[1, 1]` CUDA Graph 桶。纯注意力模型复用下一回合精确缓存的前缀并预填充剩余后缀；混合模型重放提示词以重建循环状态。编译单 token 产物时使用 `--bucket decode`。

## 选项

| 选项 | 含义 |
| --- | --- |
| `--artifact PATH` | 已编译的产物目录。 |
| `--checkpoint PATH` | 用于分词器/配置文件的检查点。 |
| `--n-predict N` | 最大生成 token 数。 |
| `--prompt TEXT` | 使用该提示词运行一轮，除非指定 `--interactive` 否则运行后退出。 |
| `--interactive` | 首轮之后继续交互。 |
| `--metrics-file PATH` | 以 JSONL 追加每轮响应指标。 |
| `--no-cuda-graph` | 使用 eager 执行而非 CUDA Graph（默认使用 CUDA Graph）。 |

采样遵循 llama.cpp CLI 约定：默认贪心，或使用带随机种子的 temperature/top-k/top-p 配置。支持 EOS 处理与显式上下文长度限制。**不存在隐式历史截断或上下文移位**；上下文满时运行停止，而不是静默改写对话。

## 交互模式

| 命令 | 动作 |
| --- | --- |
| `/reset` | 清空对话状态。 |
| `/stats` | 打印当前会话统计。 |
| `/help` | 显示命令列表。 |
| `/exit` | 退出会话。 |

多行输入以反斜杠（`\`）结尾。系统提示与检查点的聊天模板均会被遵循。

```text
> /help
Commands: /reset, /stats, /help, /exit
Multiline input ends with \
> 用一段话解释分页注意力。
...
```

## 指标

每次响应可追加一条 JSONL 记录，包含：

| 分组 | 字段 |
| --- | --- |
| 准备 | 加载、JIT、图准备时间 |
| 提示词 | 提示词评估时间、缓存 token 数、首 token 时间（TTFT） |
| 解码 | 每 token 延迟的均值/中位数/p95；解码吞吐量 |
| 总计 | 总生成时间与输出吞吐量 |
| 上下文 | 内存使用、产物与服务来源标识 |

对比数值时两条约定很重要：

- **解码计数排除预填充产生的首个输出 token**。那是预填充结果，不是解码步。
- **包含交互回调时间；不包含人类输入等待与准备时间。**

指标文件为 JSONL，每条响应一条记录，可跨会话追加并分析，无需解析 stdout。

## 连续批处理

使用 `ContinuousBatchEngine` 配合已加载的 Ragged 文本运行时，可在一个主循环中服务多个 token 提示词。每一步先打包解码 token，再将预填充块装入剩余预算。运行时接收紧凑的 token 与序列元数据，仅对该步产出 token 的序列计算 logits。完全由中间预填充块组成的批次会选中一行 logit 以满足产物下界，然后丢弃该行。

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

`step()` 运行一个批次并返回按请求 ID 发射的 token ID。可在步间排队更多请求，或对使用相同生成设置的一组提示词使用 `generate_batch()`。回调同步运行。设置 `chunk_size` 可将每步总 token 数限制在编译 token 上限之下。

引擎在请求间共享一个 KV 池，存在时共享一个循环状态池。纯注意力模型复用完全匹配的 KV 页，最终提示词 token 被评估以产生 logits。循环模型为每个活跃请求分配独立的状态槽。`buckets_used` 统计分派次数，`prefix_cache_hits` 统计复用页数。完成的请求释放其页与循环槽。缓存页在需要空间时被驱逐，`reset()` 清空请求与前缀缓存。

## 一次稳妥的首次会话

```sh
ARTIFACT=.local/trials/full64/artifact
CHECKPOINT=/path/to/model

python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" --checkpoint "$CHECKPOINT" \
  --prompt "用一句话写编译器 IR。" \
  --n-predict 32 --metrics-file .local/chat.jsonl

python -m json.tool .local/chat.jsonl | tail -40
```

从小处开始。32 token 的采样足以验证通路；不足以评判吞吐量。

## 下一步

- [CLI 参考](../references/cli.md) — `flagmega serve` 选项与产物子命令。
- [目标平台](targets.md) — 支持的硬件 target 与代码生成后端。
