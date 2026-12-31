# Qwen4-35B-A3B INT4-gs32 Prefill + Decode on AMD Ryzen AI Max+ 395 (`gfx1151`)

Pure FlagMega C++ HIP codegen (`--target amd-gfx1151 --codegen-backend cpp`, FTT C++ templates + headers, zero hand-rolled standalone runtime engines) for **amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32** on AMD Radeon 8060S (`gfx1151`, RDNA 3.5, 40 CUs / 20 WGPs, 128 GiB unified LPDDR5X).

Compile four static buckets (`s1`, `s256`, `s1024`, `s4096`), export a deduplicated `flagmega.serve-artifact/v1` bundle, verify every payload SHA-256, and serve OpenAI/Ollama-compatible chat. The historical bundle at `471fdba5` used 42.6 GiB.

**Prerequisites**: Follow [Installation](../../../docs/start/installation.md) with ROCm/HIP (`hipcc`) and PyTorch ROCm installed on Linux.

## Key Compiler Capabilities

- **On-the-fly ONNX INT4-gs32 Import & `Q4_0X8` Packing**: Reads AMD's official ONNX GenAI INT4-gs32 Qwen4-35B-A3B checkpoint directly (`OnnxInt4Checkpoint`) and repacks `Q4_0` into 256-value `Q4_0X8` blocks (`nn.pack_q4_0x8_weight`).
- **Decode (`T=1`) & Speculative Verification (`T=2/4/8`)**: Fused persistent C++ HIP program with single-HIP-Graph capture, `v_dot4_i32_iu8` DP4A quantized GEMV, cross-barrier weight prefetching, and deferred GDN update / PLE history rollback slots.
- **Chunked Prefill (`T=256/1024/4096`)**: RDNA 3.5 FP16 WMMA online-dequantizing `Q4_0X8` projections (`q4_0x8_wmma.h`), grouped routed-expert WMMA MoE (`nn.group_routes`) with explicit FP16 per-route rounding declared in the typed IR and `numerical_contract` (`+fp16-routed-moe`, disabled under `floating_point_contract="strict"`), FP32 scalar-broadcast FMA GDN recurrence (`gdn_broadcast.h`), exact per-row QSA WMMA attention (`dense_attention_wmma.h`), and shared leading-weight virtual memory mapping (`MappedReadonlyPool`).

## Pinned Checkpoint & Software Environment

- **FlagMega**: `amd-gfx1151` C++ HIP backend (`--target amd-gfx1151 --codegen-backend cpp`; 4-bucket `serve-bundle` compiled, verified, and benchmarked at FlagMega `471fdba5` with `artifact_semantic_hash` `511710c108f2ad88575122d3d8b3f31171fc60425157cc4facef03edad6342d6`)
- **Checkpoint**: `amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32` (Hugging Face revision `ddd740721c058a6cb261f39b37251c7f224fc874`, `genai_config.json` SHA-256 `a095e872ca5f5191d1da0269c89846e214cc27af9bcf21682eaf03527cfc4ab8`)
- **Hardware**: AMD Ryzen AI Max+ 395 / Radeon 8060S Graphics (`gfx1151`, 20 WGPs / 40 CUs, 96.0 GiB HIP pool on 128 GiB unified LPDDR5X)
- **Software**: Ubuntu Linux kernel `7.0.0-48-generic`, ROCm/HIP `7.2.53211`, PyTorch `2.13.0+git733fca1`, Python `3.12.12`
- **GPU-resident Engram**: Auto-enabled by `HostStagedDecodeEntry._auto_device_ngram_table()` (and shared across prefill programs by `HostStagedCppBundleRuntime`) on 64+ GiB HIP devices when `free_bytes >= table_bytes + 8 GiB` (set `FLAGMEGA_DEVICE_NGRAM_TABLE=0` to force host residency or `=1` to force GPU residency)

## Compile & Verify

The revision below identifies the pinned checkpoint above. Set it to the source revision of your local checkpoint when using a different snapshot. The build records the declared revision and the hash of the local `genai_config.json`.

```bash
CHECKPOINT="/path/to/amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32"
CHECKPOINT_REVISION="ddd740721c058a6cb261f39b37251c7f224fc874"
OUT_ROOT="/path/to/artifacts"
COMPILED_REVISION="$(git rev-parse HEAD)"

# Compile decode (T=1) and prefill chunks (T=256, 1024, 4096) for 32K context
python3 examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/compile.py \
  --checkpoint "$CHECKPOINT" \
  --revision "$CHECKPOINT_REVISION" \
  --tokens 1,256,1024,4096 \
  --context-tokens 32768 \
  --output "$OUT_ROOT"
```

## Export Minimal Serve Artifact, Verify & Benchmark

Export the four programs with one shared `assets/rdata_leading.bin`, verify the bundle, and run a 300-token prefill smoke check and three measured runs of the 16K/32K TTFT and decode workloads. The benchmark requires the four compiled bucket sizes and at least 32K of context. It records the actual device, ROCm version, verified manifest digest, program IDs, and any checkpoint provenance recorded by every program.

```bash
# 1. Export deduplicated 4-bucket C++ serve bundle (11 files total)
python3 -m flagmega artifact export-serve "$OUT_ROOT/s1" \
  --prefill-artifact "$OUT_ROOT/s256" \
  --prefill-artifact "$OUT_ROOT/s1024" \
  --prefill-artifact "$OUT_ROOT/s4096" \
  --output "$OUT_ROOT/serve-bundle"

# 2. Verify every serve-bundle manifest field, shared state ABI, and payload SHA-256
python3 -m flagmega artifact verify "$OUT_ROOT/serve-bundle" --json

# 3. Verify detected Ryzen AI Max+ 395 hardware profile
python3 -m flagmega serve --show-hardware --json

# 4. Run reproducible 3-run benchmark (decode + 300-tok WMMA smoke + 16K/32K TTFT) and render SVG figure
python3 examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/benchmark/benchmark.py \
  "$OUT_ROOT/serve-bundle" \
  --device cuda:0 \
  --compiled-revision "$COMPILED_REVISION" --runs 3 \
  --output "$OUT_ROOT/benchmark-results.json" \
  --svg "$OUT_ROOT/comparison.svg"

# 5. Re-render the SVG figure deterministically from the pinned raw benchmark JSON
python3 examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/benchmark/benchmark.py \
  --render-svg \
  --input examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/figures/benchmark-results.json \
  --output examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/figures/comparison.svg
```

## Historical measurements at `471fdba5`

![Qwen4-35B-A3B INT4-gs32 on AMD Ryzen AI Max+ 395 (gfx1151)](figures/comparison.svg)

This pure C++ HIP path does not use FlagTree, so the recorded `flagtree_ref` is `null`.
When testing another bundle, set `--compiled-revision` to the commit used to build it.
The current script checks finite logits and greedy replay after reset for both decode workloads before timing.
The archived results predate these checks and describe the `471fdba5` build.

Raw benchmark provenance: [figures/benchmark-results.json](figures/benchmark-results.json) (SHA-256 `816552e1b55c89786793c66a62f87bbef920734f0b5633f0915b1a417e3e40fc`, rendered by command #5 above).

### 1. FlagMega (`amd-gfx1151`, Linux ROCm 7.2, 4-bucket `serve-bundle`, zero env vars)

The archived run used the four-bucket C++ HIP `serve-bundle` (`s1`, `s256`, `s1024`, `s4096`) with 19.035 GiB of shared leading weights, exact per-row QSA, and no MTP/DFlash. The bundle was compiled, verified, and run at FlagMega `471fdba5` on Linux ROCm 7.2. The raw JSON records the historical command.

| Workload | Run 1 | Run 2 | Run 3 | Median |
| :--- | :---: | :---: | :---: | :---: |
| Decode (`T=1`, 128 tok, per-step sync for p50/p95, 16-tok prompt) | 81.73 tok/s (`12.24 ms/tok`, p50 `12.23` / p95 `12.30`) | 81.61 tok/s (`12.25 ms/tok`, p50 `12.25` / p95 `12.32`) | 81.67 tok/s (`12.24 ms/tok`, p50 `12.25` / p95 `12.30`) | **81.67 tok/s** (`12.24 ms/tok`) |
| 16K TTFT (`16,384` tok prefill + first token) | 6.548 s (`2,502.1 tok/s`) | 6.417 s (`2,553.0 tok/s`) | 6.452 s (`2,539.4 tok/s`) | **6.452 s** (`2,539.4 tok/s`) |
| 32K TTFT (`32,768` tok prefill + first token) | 13.339 s (`2,456.5 tok/s`) | 13.321 s (`2,459.9 tok/s`) | 13.403 s (`2,444.9 tok/s`) | **13.339 s** (`2,456.5 tok/s`) |

The archived 300-token WMMA smoke check exercised `s256` and `s1` decode. It reported finite logits, `425.3 ms` TTFT, and `81.31 tok/s` decode (`12.30 ms/tok`).

Canonical-artifact vs. serve-bundle handoff check (4096-token prefill + 16-token decode handoff): `KL = 0.000e+00`, `max_abs = 0.000e+00`, 16/16 exact greedy token match.

Independent reference validation of explicit FP16 per-route MoE rounding (`nn.routed_bank_down(output_dtype="float16")` -> `nn.hc_inject_routed_rows`, recorded in `numerical_contract` as `+fp16-routed-moe`): compiled `amd-gfx1151` HIP executable on Qwen4 dimensions (`tokens=64, routes=8, width=2048, hidden=512`) matches the independent PyTorch FP16-per-route reference to `max_abs = 2.49e-4` and the pure FP32-per-route reference to `max_abs = 2.71e-4` (covered on CPU by `tests/codegen/cpp/test_amd_prefetch.py`).

### 2. Published AMD Reference (Windows HIP EP v0.5.4 — Separate OS/Runtime Boundary)

From AMD's Day-0 blog ([Qwen4-35B-A3B on AMD Ryzen AI Max](https://www.amd.com/en/developer/resources/technical-articles/2026/day-0-qwen4-35b-a3b-on-amd-ryzen-ai-max.html)) on Windows ONNX Runtime HIP EP v0.5.4 (reported separately; speedup percentages are omitted across unmatched Windows vs. Linux OS/runtime boundaries — `N/A (different OS/runtime boundary)`):

| Workload (AMD Day-0 blog, Windows HIP EP v0.5.4) | Published Value |
| :--- | :---: |
| Decode (no MTP) | 63.8 tok/s |
| 32K TTFT | 14.54 s |

## Serve (Ollama / OpenAI API) & Publish

```bash
# Start the server and register this local bundle under the model name.
python3 -m flagmega serve "$OUT_ROOT/serve-bundle" \
  --checkpoint "$CHECKPOINT" \
  --models-dir "$OUT_ROOT/serve-models" \
  --name qwen4-amd-395

# Smoke-test the running HTTP server with one OpenAI-compatible chat request
curl -sS http://127.0.0.1:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"qwen4-amd-395","messages":[{"role":"user","content":"Reply with one word: ready"}],"max_tokens":16,"temperature":0}'

# Publish to Hugging Face (variant branch: amd-ryzen-ai-max-395-int4-gs32)
python3 -m flagmega artifact publish "$OUT_ROOT/serve-bundle" \
  --repo FlagRelease/Qwen4-35B-A3B-FlagMega \
  --hardware amd-ryzen-ai-max-395 \
  --quantization int4-gs32 \
  --checkpoint "$CHECKPOINT" \
  --model-name Qwen4-35B-A3B \
  --min-vram-gb 48 \
  --no-private
```

## Next

- See the [Serving Guide](../../../docs/guides/serving.md) for Ollama/OpenAI API endpoints, Hub downloads, and multi-card publishing.
- See the [CLI Reference](../../../docs/reference/cli.md) for all `--fixed-tokens`, `--context-tokens`, `--qsa-query-block`, and `--prefill-artifact` options.
