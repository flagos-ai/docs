# Serving

FlagMega serves verified full-vocabulary decoder artifacts through an HTTP server
(`flagmega serve`) with automatic hardware-matched downloads from Hugging Face, ModelScope,
or local directories, an interactive chat CLI (`python -m flagmega.serving.chat_cli`), and
a Python `ContinuousBatchEngine`. Multi-bucket `flagmega.artifact/v3` executables support
chunked prefill, single-token CUDA Graph decode, and continuous batching; legacy
single-token artifacts serve prompts via causal token scan.

## Starting `flagmega serve`

The server listens on `http://127.0.0.1:11434` by default and verifies every downloaded
artifact's manifest, card model, and section digests before caching it under
`~/.cache/flagmega/models` (or `FLAGMEGA_MODELS_DIR`):

```sh
# Inspect detected card model and FlagMega target
flagmega serve --show-hardware --json

# Pull a hardware-matched artifact from Hugging Face or ModelScope (optional :quantization)
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega --fast-load
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:iq4_xs --hardware nvidia-rtx5060ti
flagmega serve https://modelscope.cn/models/flagos/Qwen4-35B-A3B-FlagMega --hardware amd-r9700

# Serve a local artifact directory, or start an empty server for /api/pull
flagmega serve "$ARTIFACT" --checkpoint "$CHECKPOINT" --name my-model
flagmega serve --host 0.0.0.0 --port 11434
```

See [`flagmega serve`](../reference/cli.md#serve) for all server flags. Commonly used
flags:

| Flag | Purpose |
| --- | --- |
| `--hardware SKU` | Override auto-detected card model (e.g. `nvidia-rtx5060ti`, `amd-r9700`). |
| `--checkpoint DIR` | Tokenizer/config directory when serving a local artifact. |
| `--name ALIAS` | Model name exposed by `/api/tags`, `/v1/models`, and generation endpoints. |
| `--fast-load` | Enable fast artifact loading when supported by the bundle. |
| `--no-cuda-graph` | Disable CUDA Graph decode and run eager execution. |
| `--no-speculative-decoding` | Force standard greedy decode on speculative bundles. |
| `--models-dir DIR` | Override local model cache directory (default `~/.cache/flagmega/models`). |

## Protocol & Endpoint Matrix

All three generation APIs support structured tool calling (`tools`, `tool_use` /
`tool_calls`, `tool_result`) and separated thinking/reasoning output.

| Protocol | Endpoints | Notes |
| --- | --- | --- |
| Ollama | `GET /`, `/api/version`, `/api/tags`, `/api/ps`, `/api/hardware`; `POST /api/show`, `/api/pull`, `/api/generate`, `/api/chat`; `DELETE /api/delete` | Native model pull/inspection; responses report `cached_prompt_tokens`, `prefill_token_count`, and speculative token counts. |
| OpenAI | `GET /v1/models`; `POST /v1/chat/completions`, `/v1/completions` | Standard OpenAI chat/completion schema with SSE streaming (`"stream": true`). |
| Anthropic | `POST /v1/messages`, `/v1/messages/count_tokens` | Claude Code compatible; reports `cache_read_input_tokens` and `input_tokens` in usage. |

### Streaming request example

```sh
curl -N http://127.0.0.1:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "FlagRelease/Qwen4-35B-A3B-FlagMega",
    "messages": [{"role": "user", "content": "Explain paged attention in one sentence."}],
    "stream": true
  }'
```

### Protocol notes (Anthropic & Ollama)

- **Claude Code (`/v1/messages`)**: Point `ANTHROPIC_BASE_URL=http://127.0.0.1:11434`,
  `ANTHROPIC_API_KEY=local`, and `ANTHROPIC_MODEL=<served-model>` at `flagmega serve`.
  Background requests using Anthropic names (such as `claude-haiku-*`) fall back
  automatically to the served model. Context overflow returns a structured HTTP 400 (never
  silently truncating history) so clients can trigger compaction cleanly.
- **Ollama (`/api/chat`, `/api/generate`, `/api/show`)**: Accepts Ollama model pull/list
  flows (`/api/pull`, `/api/tags`). `/api/show` exposes `flagmega.speculative_decoding`
  and `flagmega.speculative_requests`; generation responses include cache and speculation
  counters when active.

## Prefix Reuse & Speculative Decoding

- **Prefix reuse**: Host-staged multi-bucket runtimes use the backend's required chunk size
  when specified; dynamic backends pack complete blocks at the artifact's maximum prefill
  size, then half-size blocks and short chunks up to 2,048 and 512 tokens, checkpointing
  each block size. A matching prefix retains KV pages and restores recurrent and draft
  state; cold and cached runs share identical boundaries, while a mismatch or decoding-mode
  change starts a clean prefill.
- **Speculative decoding**: An SM120 bundle exported with
  [`--dflash2-checkpoint`](../reference/cli.md#artifact-export-serve) packages the drafter,
  its vocabulary, and the target BF16 LM head. `flagmega serve` enables it for `temperature=0`
  requests fitting the verification window (supporting streaming and tool calls; draft
  kernels run via FlagTree/Triton). Pass `--no-speculative-decoding` for standard greedy
  decode.

## Serving Export, Backends & Hub Layout

Precompile and strip compilation-only files (`programs/*.py`, `buckets/*/ir/`, `*_abi.json`,
`assets/sources/`) into minimal SHA-256-verified binary bundles before publishing. Hub repos
use a **branch-per-variant** layout: `main` (Hugging Face) or `master` (ModelScope) holds
`README.md`, `flagmega-hub.json` (`flagmega.hub-index/v1`, default dtype listed first per
card model), and optional `tokenizer/`; each `<hardware>-<quantization>` branch holds
`artifact.json`, compiled kernels, and packed weights at the branch root.

| Backend / Hardware | Export & artifact schema | Key flags |
| --- | --- | --- |
| NVIDIA CUDA (e.g. `nvidia-rtx5060ti`, `nvidia-h800-sxm`) | `flagmega.serve-artifact/v1` with 2-file `assets/cubins/` + flat `assets/rdata.bin` (Triton-free `libcuda.so.1` runtime) | `artifact publish --hardware SKU --quantization DTYPE --checkpoint DIR` (private by default) |
| AMD HIP (`amd-ryzen-ai-max-395`, `amd-gfx1151`) | Multi-program `flagmega.serve-artifact/v1` sharing `assets/rdata_leading.bin` | `artifact export-serve /path/to/s1 --prefill-artifact /path/to/s256 ... --output DIR` |
| Qualcomm Hexagon (`qualcomm-x2-elite-extreme`, `hexagon-v81`) | `flagmega.hexagon-ggml-serve/v1` from unpacked `ggml-flagos` runtime | `artifact export-serve DIR --hardware SKU --quantization q4_k_m --gguf MODEL.gguf` |
| SpacemiT K3 (`spacemit-k3`, RISC-V C++/FTT) | Dual-bucket `flagmega.serve-artifact/v1` (4 KiB-aligned `assets/rdata.bin` + NVMe `assets/host_tables/*.bin`) | `artifact publish DIR --hardware spacemit-k3 --quantization q4_k_m --device cpu` |

```sh
# Example: export multi-program C++ serve bundle and publish to Hub
flagmega artifact export-serve /path/to/s1 \
  --prefill-artifact /path/to/s256 --prefill-artifact /path/to/s1024 \
  --output /path/to/serve-bundle

flagmega artifact publish /path/to/serve-bundle \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware amd-ryzen-ai-max-395 --quantization int4-gs32 \
  --checkpoint /path/to/checkpoint --min-vram-gb 48
```

Publication verifies declared quantization against `--quantization` before staging (for
example, MR100 G32 uses W4A16 weights even with BF16 routed outputs; optional MMA libraries
stay local to the example). Full flag references and backend support matrices live in
[`artifact export-serve`](../reference/cli.md#artifact-export-serve),
[`artifact publish`](../reference/cli.md#artifact-publish), and
[Features](../features/index.md).

## Continuous Batching

Use `ContinuousBatchEngine` with a loaded Ragged text runtime to serve concurrent prompts in
one host loop. Each step packs decode tokens first, fills the remaining budget with prefill
chunks, and computes logits only for emitting sequences (an all-intermediate prefill batch
selects and discards one logit row to satisfy the artifact lower bound):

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

Use `step()` to interleave new submissions, `generate_batch()` for uniform-settings batches,
and `chunk_size` to cap tokens per step below the compiled limit. The engine shares one KV
pool (reusing matching full KV pages on attention-only models, evicting under pressure) and
one recurrent state pool (dedicated slot per active request). `buckets_used` and
`prefix_cache_hits` track dispatches and page reuse; `reset()` clears requests and cache.

## Interactive Chat CLI

Compile a multi-bucket executable (or `--bucket decode` for single-token) and launch the
standalone CLI:

```sh
flagmega compile --model "$CHECKPOINT" --full-model --target nvidia-sm120 \
  --buckets 1,2-16,17-64 --max-num-seqs 8 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"

python -m flagmega.serving.chat_cli \
  --artifact "$ARTIFACT" --checkpoint "$CHECKPOINT" \
  --prompt "Write one sentence about compiler IRs." \
  --n-predict 32 --metrics-file .local/chat.jsonl
```

| Flag | Meaning |
| --- | --- |
| `--artifact PATH` | Compiled artifact directory. |
| `--checkpoint PATH` | Checkpoint directory for tokenizer and config files. |
| `--n-predict N` | Maximum tokens to generate per turn. |
| `--prompt TEXT` | Run a single turn with this prompt, then exit unless `--interactive`. |
| `--interactive` | Keep the session open after the first turn. |
| `--metrics-file PATH` | Append per-response JSONL metrics. |
| `--no-cuda-graph` | Run eager decode instead of CUDA Graph (enabled by default). |

- **Interactive commands**: `/reset`, `/stats`, `/help`, `/exit`; end multiline lines with
  `\`. Honors system prompts and chat templates; uses llama.cpp-style greedy or seeded
  temperature/top-k/top-p sampling; stops explicitly on context limit without silent
  truncation.
- **Metrics JSONL**: Records preparation, prompt (eval time, cached tokens, TTFT), decode
  (mean/median/p95 latency, throughput), total time/throughput, and context/identity fields.
  Decode counts exclude the first output token produced by prefill; callback time is
  included while human input wait and setup are excluded.

## Next

- [Benchmarking](benchmarking.md) — measure decode with matched controls.
- [Artifacts](artifacts.md) — verify and load artifacts programmatically.
- [Features](../features/index.md) — supported targets, backends, and serving capabilities.
- [Example 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) — served quantized model with MTP.
