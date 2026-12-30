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
prefix of the next turn and prefills its remaining suffix. Hybrid models replay the
prompt to rebuild recurrent state. Use `--bucket decode` when compiling a single-token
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
throughput.

## Next

- [CLI reference](../references/cli.md) — `flagmega serve` options and artifact subcommands.
- [Targets](targets.md) — supported hardware targets and codegen backends.
