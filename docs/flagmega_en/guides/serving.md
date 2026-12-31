# Serving

FlagMega serves full-vocabulary text decoder artifacts directly — both through an
Ollama-compatible HTTP server (`flagmega serve`) with automatic hardware-matched downloads
from Hugging Face, ModelScope, or direct URLs, and through a standalone interactive chat
CLI (`python -m flagmega.serving.chat_cli`). Multi-bucket `flagmega.artifact/v3` executables
support chunked prefill, single-token CUDA Graph decode, and continuous batching. Legacy
single-token artifacts still serve prompts through the compiled causal token scan.

## Ollama-compatible HTTP serving (`flagmega serve`)

Start the server (default `http://127.0.0.1:11434`) with automatic hardware detection:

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

Query the server with Ollama (`/api/chat`, `/api/generate`), OpenAI (`/v1/chat/completions`),
or Anthropic Messages (`/v1/messages`, `/v1/messages/count_tokens`) APIs — all three support
structured tool calling (`tools`, `tool_use` / `tool_calls`, `tool_result`) and separated
thinking/reasoning output:

```sh
curl http://127.0.0.1:11434/api/pull -d '{"model": "FlagRelease/Qwen4-35B-A3B-FlagMega"}'
curl http://127.0.0.1:11434/api/tags
curl http://127.0.0.1:11434/api/chat -d '{
  "model": "FlagRelease/Qwen4-35B-A3B-FlagMega",
  "messages": [{"role": "user", "content": "Explain paged attention in one sentence."}],
  "stream": false
}'
```

### Connecting Claude Code (`/v1/messages`)

Start `flagmega serve` with a tool-capable model, then point Claude Code at the local server:

```sh
# Terminal 1: start FlagMega server
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega --fast-load

# Terminal 2: launch Claude Code against FlagMega
ANTHROPIC_BASE_URL=http://127.0.0.1:11434 \
ANTHROPIC_API_KEY=local \
ANTHROPIC_MODEL=FlagRelease/Qwen4-35B-A3B-FlagMega \
claude
```

When Claude Code sends background requests using Anthropic model names (such as
`claude-haiku-*`), `/v1/messages` and `/v1/messages/count_tokens` automatically fall back
to the model being served. Context overflows return structured HTTP 400 errors (never
silently truncating conversation history), allowing clients like Claude Code to trigger
their own compaction cleanly.

### Speculative decoding

An SM120 bundle exported with [`--dflash2-checkpoint`](../reference/cli.md#artifact-export-serve)
includes the drafter, its vocabulary, and the target model's BF16 LM head.
`flagmega serve` requires `temperature=0` for these bundles and uses the bundled
provider for requests that fit its verification window. This works with streaming
and tool calls. Draft kernels use FlagTree/Triton on the serving host.
Use `--no-speculative-decoding` to serve the bundle with standard greedy decoding.
The loaded model reports
`flagmega.speculative_decoding` and `flagmega.speculative_requests` in `/api/show`.
Ollama responses report the method and drafted and accepted token counts when speculation runs.

### Reusing a conversation prefix

The host-staged multi-bucket runtime uses the backend's required chunk size when
specified. Dynamic backends use complete blocks at the artifact's maximum
prefill size, then use half-size blocks and short chunks of up to 2,048 and 512
tokens to fit the remainder. The server keeps the most recent checkpoint at
each block size. A matching prefix retains its KV pages and restores its
recurrent and draft state. When a longer request completes a block that was
previously split into smaller chunks, prefill resumes from the block's start.
Cold and cached requests use the same boundaries. A prefix mismatch or decoding
mode change starts a clean prefill.

Ollama responses report `cached_prompt_tokens` and `prefill_token_count`. Anthropic
usage reports reused tokens as `cache_read_input_tokens` and newly evaluated tokens as
`input_tokens`.

### Hub repository layout (branch-per-variant)

A Hugging Face or ModelScope repository publishes precompiled FlagMega artifacts using a
branch-per-variant layout:

- **Index branch (`main` on Hugging Face, `master` on ModelScope)**: holds `README.md`
  (model card + hardware/dtype matrix), `flagmega-hub.json` (`flagmega.hub-index/v1`), and
  optionally a shared `tokenizer/` folder.
- **Variant branches (one branch per `<card-model>-<dtype>`)**: each branch has
  `artifact.json` directly at the branch root alongside its compiled kernels, ABI files,
  and packed weights (`assets/rdata.bin`).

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

When multiple data types exist for the same card model, list the recommended default first;
users can select another data type with `:quantization` (for example
`flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:iq4_xs`). Only the matched variant
branch and tokenizer files are downloaded, and every downloaded artifact is verified
against its manifest, card model, and section digests before being registered in the local
store (`~/.cache/flagmega/models` or `FLAGMEGA_MODELS_DIR`).

### Publishing minimal precompiled serve artifacts (Triton-free)

Use `flagmega artifact publish` to precompile direct-launch `.cubin` binaries (into a
2-file `assets/cubins/` bundle), bake `assets/sources/` into a single flat dense
`assets/rdata.bin`, strip all compilation-only files (`programs/*.py`, `buckets/*/ir/`,
`*_abi.json`, `assets/sources/`), verify every file's SHA-256, and push the minimal
`flagmega.serve-artifact/v1` binary package to a Hugging Face variant branch (private by
default). End users run `flagmega serve` directly via `libcuda.so.1` with zero Triton
dependency and zero cold JIT compilation:

```sh
flagmega artifact publish /path/to/compiled-artifact \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware nvidia-rtx5060ti \
  --quantization nvfp4 \
  --checkpoint /path/to/tokenizer-checkpoint \
  --private
```

Publication checks declared quantization against `--quantization` before staging
the export. The MR100 G32 example uses W4A16 weights, including when its routed
outputs use BF16. Publish the default direct-cubin bundle through the serving
export. The optional MMA libraries are local to the example.

For AMD Ryzen AI Max+ 395 (`amd-gfx1151`, C++ HIP backend), deduplicate fixed-token prefill
chunks with the decode program into one multi-program `flagmega.serve-artifact/v1` bundle
sharing `assets/rdata_leading.bin`, then publish to `amd-ryzen-ai-max-395-int4-gs32`:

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

For Qualcomm Snapdragon X2 Elite Extreme (Hexagon v81, Windows 11 ARM64), export an unpacked
`ggml-flagos` Hexagon runtime bundle into a `flagmega.hexagon-ggml-serve/v1` artifact and
publish it to the matching variant branch (`qualcomm-x2-elite-extreme-q4_k_m`):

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

For SpacemiT K3 (`spacemit-k3`, native RISC-V C++/FTT backend with 64K context over
4 KiB-aligned `assets/rdata.bin` and NVMe-staged `assets/host_tables/*.bin`), export and
publish the dual-bucket `flagmega.serve-artifact/v1` bundle directly to `spacemit-k3-q4-k-m`,
then serve on the board with zero extra flags:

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

## Interactive chat CLI

```sh
python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" \
  --checkpoint "$CHECKPOINT" \
  --n-predict 128 \
  --metrics-file .local/chat.jsonl
```

Compile and verify a multi-bucket executable for an RTX 5060 Ti with these commands.

```sh
flagmega compile --model "$CHECKPOINT" --full-model --target nvidia-sm120 \
  --buckets 1,2-16,17-64 --max-num-seqs 8 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

With these intervals, the chat CLI consumes a prompt in chunks of up to 64 tokens. The
runtime dispatches each actual chunk length to its matching bucket. A 20-token prompt
uses `[17, 64]` with one selected logit row, and each subsequent decode step uses the
`[1, 1]` CUDA Graph bucket on CUDA. An attention-only model reuses the exact cached
prefix of the next turn and prefills its remaining suffix. Host-staged multi-bucket
models can also reuse a matching prompt checkpoint. A hybrid
model with no matching state replays the prompt. Use `--bucket decode` when compiling a single-token
artifact.

## Flags

| Flag | Meaning |
| --- | --- |
| `--artifact PATH` | Compiled artifact directory. |
| `--checkpoint PATH` | Checkpoint used for tokenizer/config files. |
| `--n-predict N` | Maximum tokens to generate. |
| `--prompt TEXT` | Run one turn with this prompt, then exit unless `--interactive`. |
| `--interactive` | Continue after the first turn. |
| `--metrics-file PATH` | Append per-response metrics as JSONL. |
| `--no-cuda-graph` | Use eager execution instead of CUDA Graph (default: CUDA Graph). |

Sampling follows the conventions of the llama.cpp CLI: greedy by default, or a seeded
temperature/top-k/top-p configuration. EOS handling and explicit context limits are
supported. There is **no implicit history truncation or context shifting**; if the context is
full, the run stops rather than silently rewriting your conversation.

## Interactive mode

| Command | Action |
| --- | --- |
| `/reset` | Clear the conversation state. |
| `/stats` | Print the current session statistics. |
| `/help` | Show the command list. |
| `/exit` | Leave the session. |

Multiline input ends with a backslash (`\`). System prompts and the checkpoint's chat
template are honored.

```text
> /help
Commands: /reset, /stats, /help, /exit
Multiline input ends with \
> Explain paged attention in one paragraph.
...
```

## Metrics

Each response can append a JSONL record with:

| Group | Fields |
| --- | --- |
| Preparation | Loading, JIT, and graph preparation time |
| Prompt | Prompt evaluation time, cached tokens, time to first token (TTFT) |
| Decode | Mean, median, and p95 per-token latency; decode throughput |
| Total | Total generation time and output throughput |
| Context | Memory usage, artifact and serving-source identities |

Two conventions matter when comparing numbers:

- **Decode counts exclude the first output token** produced by prefill. It is a prefill
  result, not a decode step.
- **Interactive callback time is included; human input wait and setup are not.**

The metrics file is JSONL, one record per response, so it can be appended across a session
and analyzed without parsing stdout.

## Continuous batching

Use `ContinuousBatchEngine` with a loaded Ragged text runtime to serve multiple token
prompts from one host loop. Each step packs decode tokens first, then fits prefill
chunks into the remaining budget. The runtime receives compact token and sequence
metadata and computes logits only for sequences that emit in that step. A batch made
entirely of intermediate prefill chunks selects one logit row to meet the artifact's
lower bound and discards that row.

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

`step()` runs one batch and returns the token IDs emitted by request ID. Queue further
requests between steps, or use `generate_batch()` for a list of prompts with the same
generation settings. Callbacks run synchronously. Set `chunk_size` to cap total tokens
per step below the compiled token limit.

The engine shares one KV pool and, where present, one recurrent state pool across
requests. Attention-only models reuse full matching KV pages, with the final prompt
token evaluated to produce logits. Recurrent models allocate a separate state slot per
active request. `buckets_used` counts dispatches and `prefix_cache_hits` counts reused
pages. Completed requests release their pages and recurrent slots. Cached pages are
evicted as space is needed, and `reset()` clears requests and the prefix cache.

## A sane first session

```sh
ARTIFACT=.local/trials/full64/artifact
CHECKPOINT=/path/to/model

python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" --checkpoint "$CHECKPOINT" \
  --prompt "Write one sentence about compiler IRs." \
  --n-predict 32 --metrics-file .local/chat.jsonl

python -m json.tool .local/chat.jsonl | tail -40
```

Start short. A 32-token sample is enough to see the path work; it is not enough to judge
throughput. For a performance number, use the matched method in
[Benchmarking](benchmarking.md).

## Next

- [Benchmarking](benchmarking.md) — measure decode without fooling yourself.
- [Artifacts](artifacts.md) — verify the artifact before serving it.
- [Example 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) — a served
  quantized model with MTP.
