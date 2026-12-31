# 服务

FlagMega 直接服务全词表文本 decoder artifact —— 既通过兼容 Ollama 的 HTTP 服务器
（`flagmega serve`，自动从 Hugging Face、ModelScope 或直接 URL 下载匹配硬件的构建），也通过
独立的交互式 chat CLI（`python -m flagmega.serving.chat_cli`）。多 bucket 的
`flagmega.artifact/v3` 可执行产物支持分块 prefill、单 token CUDA Graph decode 与连续批处理。
旧的单 token artifact 仍通过已编译的 causal token scan 服务 prompt。

## 兼容 Ollama 的 HTTP 服务（`flagmega serve`）

启动服务器（默认 `http://127.0.0.1:11434`），自动检测硬件：

```sh
# Inspect detected hardware model and FlagMega target
flagmega serve --show-hardware --json

# Pull a hardware-matched artifact from Hugging Face and serve it
flagmega serve flagos/Qwen4-35B-A3B-FlagMega

# Pull from a full Hugging Face or ModelScope URL, or specify an exact card model explicitly
flagmega serve https://huggingface.co/flagos/Qwen4-35B-A3B-FlagMega --hardware nvidia-rtx5060ti
flagmega serve https://modelscope.cn/models/flagos/Qwen4-35B-A3B-FlagMega --hardware amd-r9700

# Serve an already-compiled local artifact directory
flagmega serve "$ARTIFACT" --checkpoint "$CHECKPOINT" --name my-model

# Start an empty server and pull models dynamically via /api/pull
flagmega serve --host 0.0.0.0 --port 11434
```

用 Ollama（`/api/chat`、`/api/generate`）、OpenAI（`/v1/chat/completions`）或 Anthropic
Messages（`/v1/messages`、`/v1/messages/count_tokens`）API 查询服务器 —— 三者都支持结构化
工具调用（`tools`、`tool_use` / `tool_calls`、`tool_result`）与分离的思考/推理输出：

```sh
curl http://127.0.0.1:11434/api/pull -d '{"model": "FlagRelease/Qwen4-35B-A3B-FlagMega"}'
curl http://127.0.0.1:11434/api/tags
curl http://127.0.0.1:11434/api/chat -d '{
  "model": "FlagRelease/Qwen4-35B-A3B-FlagMega",
  "messages": [{"role": "user", "content": "Explain paged attention in one sentence."}],
  "stream": false
}'
```

### 接入 Claude Code（`/v1/messages`）

用支持工具的模型启动 `flagmega serve`，然后把 Claude Code 指向本地服务器：

```sh
# Terminal 1: start FlagMega server
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega --fast-load

# Terminal 2: launch Claude Code against FlagMega
ANTHROPIC_BASE_URL=http://127.0.0.1:11434 \
ANTHROPIC_API_KEY=local \
ANTHROPIC_MODEL=FlagRelease/Qwen4-35B-A3B-FlagMega \
claude
```

当 Claude Code 使用 Anthropic 模型名（如 `claude-haiku-*`）发送后台请求时，`/v1/messages`
与 `/v1/messages/count_tokens` 会自动回退到正在服务的模型。上下文溢出返回结构化 HTTP 400
错误（绝不静默截断对话历史），让 Claude Code 这类客户端能干净地触发自己的 compaction。

### 推测解码

用 [`--dflash2-checkpoint`](../reference/cli.md#artifact-export-serve) 导出的 SM120 bundle
包含 drafter、它的词表，以及目标模型的 BF16 LM head。`flagmega serve` 对这类 bundle 要求
`temperature=0`，并对落在其验证窗口内的请求使用打包的 provider。它同时支持流式与工具调用。
draft kernel 在服务主机上使用 FlagTree/Triton。用 `--no-speculative-decoding` 以标准 greedy
解码服务该 bundle。已加载模型在 `/api/show` 中报告 `flagmega.speculative_decoding` 与
`flagmega.speculative_requests`。推测生效时，Ollama 响应会报告方法以及 drafted 与 accepted
token 数。

### 复用对话前缀

host-staged 多 bucket 运行时在指定时使用后端要求的 chunk 大小。动态后端在 artifact 的最大
prefill 大小上使用完整 block，然后用半大小 block 与最多 2,048 和 512 token 的短 chunk 填满
剩余部分。服务器在每种 block 大小上保留最近的 checkpoint。匹配的前缀会保留其 KV page 并恢复
其循环与 draft state。当更长的请求补齐了一个此前被切成更小 chunk 的 block 时，prefill 从该
block 的起点继续。冷请求与缓存请求使用相同边界。前缀不匹配或解码模式变化会开始一次干净的
prefill。

Ollama 响应报告 `cached_prompt_tokens` 与 `prefill_token_count`。Anthropic usage 把复用的
token 报告为 `cache_read_input_tokens`，把新求值的 token 报告为 `input_tokens`。

### Hub 仓库布局（每个变体一个分支）

Hugging Face 或 ModelScope 仓库用「每个变体一个分支」的布局发布预编译的 FlagMega artifact：

- **索引分支（Hugging Face 上的 `main`，ModelScope 上的 `master`）**：存放 `README.md`
  （model card + 硬件/dtype 矩阵）、`flagmega-hub.json`（`flagmega.hub-index/v1`），以及
  可选的共享 `tokenizer/` 目录。
- **变体分支（每个 `<card-model>-<dtype>` 一个分支）**：每个分支根目录直接放
  `artifact.json`，旁边是它编译出的 kernel、ABI 文件与打包权重（`assets/rdata.bin`）。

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
    },
    {
      "id": "amd-ryzen-ai-max-395-int4-gs32",
      "hardware": ["amd-ryzen-ai-max-395"],
      "target": "amd-gfx1151",
      "quantization": "int4-gs32",
      "revision": "amd-ryzen-ai-max-395-int4-gs32",
      "min_vram_gb": 48,
      "backend": "cpp"
    },
    {
      "id": "qualcomm-x2-elite-extreme-q4_k_m",
      "hardware": ["qualcomm-x2-elite-extreme"],
      "target": "hexagon-v81",
      "quantization": "q4_k_m",
      "revision": "qualcomm-x2-elite-extreme-q4_k_m",
      "min_vram_gb": 48,
      "backend": "hexagon-ggml"
    },
    {
      "id": "spacemit-k3-q4-k-m",
      "hardware": ["spacemit-k3"],
      "target": "spacemit-k3",
      "quantization": "q4_k_m",
      "revision": "spacemit-k3-q4-k-m",
      "min_vram_gb": 32,
      "backend": "cpp"
    }
  ]
}
```

同一个 card model 存在多种数据类型时，把推荐的默认项放在最前面；用户可以用 `:quantization`
选择另一种数据类型（例如
`flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:iq4_xs`）。只有匹配的变体分支与
tokenizer 文件会被下载，并且每个下载的 artifact 在注册进本地 store
（`~/.cache/flagmega/models` 或 `FLAGMEGA_MODELS_DIR`）之前，都会针对它的 manifest、
card model 与 section 摘要做 verification。

### 发布最小化的预编译 serve artifact（无 Triton）

用 `flagmega artifact publish` 预编译直接启动的 `.cubin` 二进制（打成 2 个文件的
`assets/cubins/` bundle），把 `assets/sources/` 烘焙成单个扁平稠密的 `assets/rdata.bin`，
剥掉所有仅编译期需要的文件（`programs/*.py`、`buckets/*/ir/`、`*_abi.json`、
`assets/sources/`），verify 每个文件的 SHA-256，并把最小的
`flagmega.serve-artifact/v1` 二进制包推到 Hugging Face 变体分支（默认私有）。终端用户直接
通过 `libcuda.so.1` 运行 `flagmega serve`，零 Triton 依赖、零冷启动 JIT 编译：

```sh
flagmega artifact publish /path/to/compiled-artifact \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware nvidia-rtx5060ti \
  --quantization nvfp4 \
  --checkpoint /path/to/tokenizer-checkpoint \
  --private
```

发布会在暂存导出之前，把声明的量化与 `--quantization` 做检查。MR100 G32 示例使用 W4A16
权重，包括其 routed 输出使用 BF16 的情况。通过 serving 导出发布默认的 direct-cubin bundle。
可选的 MMA 库仅属于该示例本地。

对于 AMD Ryzen AI Max+ 395（`amd-gfx1151`，C++ HIP 后端），把定长 token 的 prefill chunk 与
decode program 去重成一个共享 `assets/rdata_leading.bin` 的多 program
`flagmega.serve-artifact/v1` bundle，然后发布到 `amd-ryzen-ai-max-395-int4-gs32`：

```sh
flagmega artifact export-serve /path/to/s1 \
  --prefill-artifact /path/to/s256 \
  --prefill-artifact /path/to/s1024 \
  --prefill-artifact /path/to/s4096 \
  --output /path/to/serve-bundle

flagmega artifact publish /path/to/serve-bundle \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware amd-ryzen-ai-max-395 \
  --quantization int4-gs32 \
  --checkpoint /path/to/amd-qwen4-onnx-checkpoint \
  --min-vram-gb 48
```

对于 Qualcomm Snapdragon X2 Elite Extreme（Hexagon v81，Windows 11 ARM64），把解包的
`ggml-flagos` Hexagon 运行时 bundle 导出成 `flagmega.hexagon-ggml-serve/v1` artifact，并
发布到匹配的变体分支（`qualcomm-x2-elite-extreme-q4_k_m`）：

```sh
flagmega artifact export-serve /path/to/unpacked-hexagon-runtime \
  --output /path/to/hexagon-serve-artifact \
  --hardware qualcomm-x2-elite-extreme \
  --quantization q4_k_m \
  --gguf /path/to/Qwen4-35B-A3B-Q4_K_M.gguf

flagmega artifact publish /path/to/hexagon-serve-artifact \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware qualcomm-x2-elite-extreme \
  --quantization q4_k_m \
  --branch qualcomm-x2-elite-extreme-q4_k_m \
  --min-vram-gb 48
```

对于 SpacemiT K3（`spacemit-k3`，原生 RISC-V C++/FTT 后端，64K 上下文，4 KiB 对齐的
`assets/rdata.bin` 与 NVMe 暂存的 `assets/host_tables/*.bin`），把双 bucket
`flagmega.serve-artifact/v1` bundle 直接导出并发布到 `spacemit-k3-q4-k-m`，然后在板子上
不带任何额外标志直接服务：

```sh
flagmega artifact publish /path/to/k3-compiled-artifact \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware spacemit-k3 \
  --quantization q4_k_m \
  --device cpu \
  --min-vram-gb 32

# On SpacemiT K3:
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega
```

## 交互式 chat CLI

```sh
python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" \
  --checkpoint "$CHECKPOINT" \
  --n-predict 128 \
  --metrics-file .local/chat.jsonl
```

用下面这些命令为 RTX 5060 Ti 编译并 verify 一个多 bucket 可执行产物。

```sh
flagmega compile --model "$CHECKPOINT" --full-model --target nvidia-sm120 \
  --buckets 1,2-16,17-64 --max-num-seqs 8 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

在这些区间下，chat CLI 以最多 64 token 的 chunk 消费 prompt。运行时把每个实际 chunk 长度
分派到匹配的 bucket。20 token 的 prompt 使用 `[17, 64]` 并选中一行 logit，之后每一步 decode
在 CUDA 上使用 `[1, 1]` CUDA Graph bucket。纯注意力模型会复用下一轮中完全匹配的缓存前缀，
并 prefill 剩余后缀。host-staged 多 bucket 模型也可以复用匹配的 prompt checkpoint。没有
匹配 state 的混合模型会重放 prompt。编译单 token artifact 时使用 `--bucket decode`。

## 标志

| 标志 | 含义 |
| --- | --- |
| `--artifact PATH` | 已编译的 artifact 目录。 |
| `--checkpoint PATH` | 用于 tokenizer/config 文件的 checkpoint。 |
| `--n-predict N` | 最多生成多少 token。 |
| `--prompt TEXT` | 用该 prompt 跑一轮后退出，除非加了 `--interactive`。 |
| `--interactive` | 第一轮之后继续。 |
| `--metrics-file PATH` | 以 JSONL 追加每次响应的指标。 |
| `--no-cuda-graph` | 使用 eager 执行而非 CUDA Graph（默认：CUDA Graph）。 |

采样遵循 llama.cpp CLI 的惯例：默认 greedy，或带种子的 temperature/top-k/top-p 配置。支持
EOS 处理与显式上下文上限。**没有隐式的历史截断或上下文平移**；上下文满了就停止，而不是
静默改写你的对话。

## 交互模式

| 命令 | 动作 |
| --- | --- |
| `/reset` | 清空对话状态。 |
| `/stats` | 打印当前会话统计。 |
| `/help` | 显示命令列表。 |
| `/exit` | 退出会话。 |

多行输入以反斜杠（`\`）结尾。系统提示与 checkpoint 的 chat 模板都会被遵守。

```text
> /help
Commands: /reset, /stats, /help, /exit
Multiline input ends with \
> Explain paged attention in one paragraph.
...
```

## 指标

每次响应可以追加一条 JSONL 记录，包含：

| 分组 | 字段 |
| --- | --- |
| Preparation | 加载、JIT 与图准备时间 |
| Prompt | prompt 求值时间、缓存 token 数、首 token 时间（TTFT） |
| Decode | 每 token 延迟的均值、中位数与 p95；decode 吞吐 |
| Total | 总生成时间与输出吞吐 |
| Context | 内存占用、artifact 与 serving 源身份 |

比较数字时有两条惯例很重要：

- **decode 计数不含 prefill 产生的第一个输出 token。** 那是 prefill 的结果，不是 decode 的一步。
- **交互回调时间计入；等待人类输入与准备时间不计入。**

指标文件是 JSONL，每次响应一条记录，所以可以跨会话追加，并且无需解析 stdout 即可分析。

## 连续批处理

用 `ContinuousBatchEngine` 配合已加载的 Ragged 文本运行时，从一个 host 循环服务多个 token
prompt。每一步先打包 decode token，再把 prefill chunk 填进剩余预算。运行时接收紧凑的 token
与 sequence metadata，并只为该步要输出的 sequence 计算 logits。完全由中间 prefill chunk
组成的 batch 会选中一行 logit 以满足 artifact 的下界，然后丢弃该行。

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

`step()` 运行一个 batch 并返回按 request ID 输出的 token ID。在步与步之间继续排入请求，或用
`generate_batch()` 处理一组生成设置相同的 prompt。回调同步执行。设置 `chunk_size` 可把每步
总 token 数压到已编译 token 上限以下。

引擎在请求之间共享一个 KV pool，以及（如果存在）一个循环 state pool。纯注意力模型复用完全
匹配的 KV page，并求值最后一个 prompt token 以产出 logits。循环模型为每个活跃请求分配独立
的 state slot。`buckets_used` 统计分派次数，`prefix_cache_hits` 统计复用的 page。完成的
请求释放其 page 与循环 slot。缓存的 page 在空间不足时被驱逐，`reset()` 清空请求与前缀缓存。

## 一个合理的第一次会话

```sh
ARTIFACT=.local/trials/full64/artifact
CHECKPOINT=/path/to/model

python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" --checkpoint "$CHECKPOINT" \
  --prompt "Write one sentence about compiler IRs." \
  --n-predict 32 --metrics-file .local/chat.jsonl

python -m json.tool .local/chat.jsonl | tail -40
```

从短的开始。32 token 的样本足以确认路径可用；不足以判断吞吐。要给性能数字，用
[基准测试](benchmarking.md)里的匹配方法。

## 下一步

- [基准测试](benchmarking.md) —— 测量 decode 而不欺骗自己。
- [Artifact](artifacts.md) —— 服务之前先 verify artifact。
- [示例 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) —— 带 MTP 的已服务量化模型。
