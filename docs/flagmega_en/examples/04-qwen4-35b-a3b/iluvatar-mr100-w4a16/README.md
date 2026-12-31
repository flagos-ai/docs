# Qwen4-35B-A3B W4A16 on Iluvatar MR100 (FlagMega Prefill & Decode)

You will build and run the full 40-layer Qwen4-35B-A3B W4A16 dual-bucket FlagMega artifact on a single **Iluvatar MR-V100 32 GiB (`iluvatar-mr100` / `ivcore11`)** GPU using **100% FlagMega Jinja2-generated operators** (zero hand-written standalone `.cu` sources added), supporting both single-sequence (`B=1`) and true batched CUDA-Graph (`B=2`) execution.

- **Time:** ~2 min to compile the 14 pure-Jinja MR100 libraries and `tuned.so` (the 14 MMA libraries support reuse via `build_inputs.json`), ~30 s to pack lossless compact W8A16 decode weights, and ~2–3 min per 4×(4096+1024) formal benchmark run.

## Prerequisites

- Follow the repository setup in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) and architecture rules in [`docs/design/00-architecture.md`](../../../docs/design/00-architecture.md).
- **Verified hardware & software stack:**
  - Single idle **Iluvatar MR-V100 32 GiB** (`0000:35:00.0`, `ivcore11`, CoreX 5.0.0 driver & SDK, zero ECC errors, temperature < 58 °C before launch)
  - PyTorch `2.10.0+corex.5.0.0`, FlagTree `0.7.1a2+iluvatar3.6` (Triton `3.6.0`), Clang `22.1.0` (`-x ivcore --cuda-gpu-arch=ivcore11`), Jinja2 `3.1.6`
  - Checkpoint: [FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS](https://modelscope.cn/models/FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS) (`MODEL` converted GGUF with `qwen4exp` metadata, symmetric G32 `Q4_0` routed/shared experts and BF16 dense/activations/KV; `MODEL_SAFETENSORS` original W4A16 safetensors directory containing `model.safetensors.index.json`; `TOKENIZER` local tokenizer directory).

## Quick CPU Regression (No GPU Required)

Run the MR100 template, manifest, runtime safety, and synthetic 2-layer CPU reference checks from the repository root:

```bash
python -m pytest -q tests/mr100/ \
  tests/codegen/triton/candidates/test_local_primitive_preferences.py \
  tests/targets/test_iluvatar_target.py \
  tests/query/test_domain_queries.py
```

Synthetic 2-layer CPU prefill-vs-serial parity smoke test (`run.py --fixture-cpu`):

```bash
EXAMPLE=examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16
FIXTURE=$(mktemp -d)
python - "$FIXTURE" <<'PY'
from pathlib import Path
import sys
from tests.integration.qwen4.gguf_fixture import build_split_checkpoint
build_split_checkpoint(Path(sys.argv[1]), random_seed=21, w4a16=True, stem="Qwen4-W4A16")
PY
# The public W4A16 importer needs the dual-bucket configuration.
flagmega import --model "$FIXTURE/Qwen4-W4A16-00001-of-00003.gguf" --full-model \
  --buckets 1,2-2048 --output "$FIXTURE/imported.py" --json
flagmega verify "$FIXTURE/imported.py" --expect-stage imported --expect-dialect high_level --json
python "$EXAMPLE/run.py" \
  --fixture-cpu "$FIXTURE/Qwen4-W4A16-00001-of-00003.gguf" \
  --ids '[13,2,0,33,42,7,16,17,8]' --max-new-tokens 4 --ignore-eos --check-prefill
```

## Build & Verify on MR100

All commands below run from the repository root on an exclusive idle MR100 (`CUDA_VISIBLE_DEVICES=0`). Write compiled libraries and packed weights to a fresh absolute directory **outside** the repository tree (`OUT_DIR`).

### 1. Compile and Verify the Dual-Bucket Artifact

```bash
set -euo pipefail
: "${MODEL:?path to converted W4A16 model.gguf}"
: "${ARTIFACT:?persistent output directory for dual-bucket artifact}"
: "${OUT_DIR:?output directory outside the repository for compiled MR100 libraries}"

export CUDA_VISIBLE_DEVICES=0
mkdir -p "$OUT_DIR"
export FLAGMEGA_QKV_PIPELINE=0 FLAGMEGA_QWEN4_MAX_CONTEXT=5120
export FLAGMEGA_AD_SOLVE_WORKERS=8 SOLVE_PROCESSOR_COUNT=8

flagmega compile --model "$MODEL" --full-model --buckets 1,2-2048 \
  --target iluvatar-mr100 --placement x=1/b --codegen-backend triton --emit-executable --no-rdata-cache \
  --output "$ARTIFACT" --json
flagmega artifact verify "$ARTIFACT" --json

for phase in decode prefill; do
  flagmega verify "$ARTIFACT/buckets/$phase/ir/final.py" \
    --expect-stage bufferized_tir --expect-dialect bufferized_tir --json
done
```

#### Export a serve-only artifact on MR100

For the default W4A16 path, capture the decode and prefill kernels on the target
GPU and export the [MR100 serving format](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/iluvatar-mr100-w4a16).
Use a separate build directory for capture so the tuned benchmark inputs stay unchanged.

```bash
cp -a "$ARTIFACT" "$OUT_DIR/capture"
flagmega artifact precompile-cubins "$OUT_DIR/capture" --device cuda:0 --json
flagmega artifact export-serve "$OUT_DIR/capture" --output "$OUT_DIR/serve" --json
flagmega artifact verify "$OUT_DIR/serve" --json
```

The serve directory contains the root manifest, `assets/cubins/{manifest.json,kernels.bin}`,
`assets/rdata.bin` and the referenced host tables. CoreX uses 64 threads per warp.
The runtime reads the warp size from the cubin metadata and launches directly without
Triton JIT. The optional tuned libraries below are separate from this export.

### 2. Run the default numerical smoke check

Set `TOKENIZER` to the local tokenizer directory. The default path uses the
artifact from step 1.

```bash
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py \
  --artifact "$ARTIFACT" --tokenizer "$TOKENIZER" \
  --prompt 'What is FlagMega?' --max-new-tokens 16 --check-prefill
```

### 3. Build the optional MMA libraries and reproduce the paired runs

The validated MMA binding requires artifact manifest SHA-256
`9f75b2bbda98b8e2d7436d94ba2cf1b139a99984044bda2c5b9bbfeb96590322`.
Use the verified artifact from the
[recorded compiler revision](https://github.com/kevinzs2048/FlagMega/tree/ebf33d4ec2c74f3a861a347f413e73bf09b73f7b)
and the source checkpoint used to build it. Run `flagmega artifact verify` and
compare `sha256sum "$ARTIFACT/artifact.json"` with the digest above before
packing compact weights. Use the smoke check in step 2 for builds that produce
a new manifest. Binding a new artifact requires validating its workspace plan,
native call identities and compact weight layout on MR100.

Set `MODEL_SAFETENSORS` to the original W4A16 safetensors directory.
The 14 MMA libraries use input and binary digests in `build_inputs.json`.
The reference and tuned builds refuse to overwrite an existing output.
Start with a fresh output directory when upgrading. Keep `tuned.so.json` and
`build_inputs.json` alongside the libraries. The MMA loader checks all 14
library hashes and the tuned library receipt before loading native code.
These checks detect corruption in a trusted local build. Only use trusted
artifacts and libraries. The compact image has its own SHA-256 and W8A16
group-128 metadata. The default W4A16 export has a separate serving format.

Restore the exact prompt token sequences from the recorded runs. The checks below use an absolute `OUT_DIR` and a local `TOKENIZER` for the text smoke test.

```bash
EXAMPLE=examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16
for name in 4096 reading32; do
  python -c 'import json,sys; print(*json.loads(sys.stdin.readline())["prompt_tokens"])' \
    < "$EXAMPLE/benchmark/b1_$name.jsonl" > "$OUT_DIR/$name.txt"
done
export IDS_4096="$OUT_DIR/4096.txt" IDS_READING32="$OUT_DIR/reading32.txt"
```

Build the libraries and run the B=1 benchmark.

```bash
bash examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/build_mr100.sh --tuned "$OUT_DIR/tuned.so"
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/build_mr100_mma.py --out-dir "$OUT_DIR"
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/pack_compact_w8a16.py \
  --model-dir "$MODEL_SAFETENSORS" --artifact "$ARTIFACT" --out-dir "$OUT_DIR"
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py \
  --artifact "$ARTIFACT" --ids-file "$IDS_4096" \
  --max-new-tokens 1024 --ignore-eos --repeat 4 \
  --mr100-tuned-lib "$OUT_DIR/tuned.so" \
  --mr100-extra-libs-dir "$OUT_DIR" --mr100-mma
```

The 14 pure-Jinja `.so` libraries produced in `$OUT_DIR` are:
`dense_mma.so`, `moe_mma.so`, `compact_gemv_mma.so`, `shared_mma.so`, `decmoe_packed.so`, `qsa_prefill_mma.so`, `score_flash.so`, `gdn_prefill_mma.so`, `prefill_turbo.so`, `decfuse_mma.so`, `decfast_mma.so`, `hc_prefill_mma.so`, `decgdn.so`, and `rope.so`.

### Experimental binding scope

The compiler emits `codegen.sequence_launch_plan` for the structured decode
bucket. The plan records entry symbols and calls in launch order, named
external buffers, read-only pools, and the root, byte offset and dtype of
each workspace view. The launch contract covers this data. Verification
reconstructs the plan from the kernel bindings and rejects inconsistencies.

B=2 resolves external buffers by name and dispatches native operations by
kind. Fallback launches bind a second set of workspace views and scratch
before graph capture. Both sequences share compiled kernels and read-only
weights. The runner requires exclusive use of the backend's stream and
staging resources. The adapter still checks the specific model layout,
call identities and manifest digest in `bindings.json`.

Only full 2,048-token chunks use packed native prefill. Smaller prompts and
the remaining tokens of a longer prompt use the compatible single-token decode
bucket. This also applies to warmup. A direct short launch of a packed
projection fails before dispatch to the original layout. Long partial tails
can take longer because each remaining token requires a decode step.

To check tail handling on the device, compare the final logits of
`prefill(ids)` against a replay after resetting the backend. For a two-token
prompt, append each token separately. For 2,050 tokens, prefill the same
2,048-token prefix and append the last two tokens separately. This isolates
tail handling from numerical differences between full prefill and decode.

## Numerical Contracts & Parity Scope

| Mode | CLI flags | Recorded `numerical_contract` | Numerical behavior & verified parity |
| --- | --- | --- | --- |
| Default non-MMA (reference) | *(no `--mr100-mma`)* | `qwen4-gguf-w4a16-g32` | Preserves the exact default FlagMega Triton / R43 reference path (`16/16` bit-exact smoke verified on `4096-1`, `c95ed8c2f471`). |
| Opt-in MMA (strict FP32 routed MoE) | `--mr100-tuned-lib ... --mr100-extra-libs-dir ... --mr100-mma --mr100-strict-fp32-moe` | `qwen4-gguf-w4a16-g32+fp32-routed-moe` | Prefill, B=1 and B=2 preserve each routed down-projection accumulator in FP32 through weighting. The final combined result is BF16. |
| Opt-in MMA (default BF16 routed MoE) | `--mr100-tuned-lib ... --mr100-extra-libs-dir ... --mr100-mma` | `qwen4-gguf-w4a16-g32+bf16-routed-moe` | Halves the byte width of per-route MoE outputs via BF16 per-route outputs into the fused routed-sum kernel. Matches `1020/1024` R43 tokens on synthetic random `4096-1`, matches True B=2 **1024/1024 bit-for-bit** on both sequences. |

The following device check distinguishes the two route precisions using an
exact halfway case for both shared and distinct expert IDs. It checks every
output column in the B=1 and B=2 fused decode kernels.

```bash
python tests/mr100/check_route_precision.py --lib-dir "$OUT_DIR"
```

## Run Commands

### Other recorded workloads

The commands use the same prompt IDs for the standalone and paired runs. Each B=2 step generates one token per sequence.

```bash
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py --artifact "$ARTIFACT" --ids-file "$IDS_READING32" --max-new-tokens 1024 --ignore-eos --repeat 4 --mr100-tuned-lib "$OUT_DIR/tuned.so" --mr100-extra-libs-dir "$OUT_DIR" --mr100-mma
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run_b2.py --artifact "$ARTIFACT" --lib-dir "$OUT_DIR" --ids-0 "$IDS_4096" --ids-1 "$IDS_READING32" --max-new-tokens 1024 --repeat 4 --jsonl-out "$OUT_DIR/b2_pair.jsonl"
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py --artifact "$ARTIFACT" --ids-file "$IDS_4096" --max-new-tokens 64 --ignore-eos --repeat 2 --mr100-tuned-lib "$OUT_DIR/tuned.so" --mr100-extra-libs-dir "$OUT_DIR" --mr100-mma --mr100-strict-fp32-moe
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py --artifact "$ARTIFACT" --ids-file "$IDS_4096" --max-new-tokens 16 --ignore-eos --repeat 1
```

### Reproduce B=2 parity from the tracked standalone logs

Run from the repository root after the build and input extraction above.
The tracked references use the default BF16 routed mode. A strict FP32
comparison requires fresh standalone logs generated with the same flag.

```bash
EXAMPLE=examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16
REF_DIR="$OUT_DIR/refs"
mkdir -p "$REF_DIR"
for name in 4096 reading32; do
  head -n 1 "$EXAMPLE/benchmark/b1_$name.jsonl" > "$REF_DIR/$name-1.json"
done
python "$EXAMPLE/run_b2.py" --artifact "$ARTIFACT" --lib-dir "$OUT_DIR" \
  --ids-0 "$IDS_4096" --ids-1 "$IDS_READING32" --max-new-tokens 1024 \
  --repeat 2 --ref-dir "$REF_DIR" --jsonl-out "$OUT_DIR/b2_parity.jsonl"
```

Each `<prompt-stem>-1.json` may contain a standalone `token_ids` record,
an `output_ids` record or an array of exactly `--max-new-tokens` IDs. A missing
reference or any mismatch fails the run before the report is replaced.
Without `--ref-dir`, the runner checks finite logits and records the tokens.
Keep reports outside artifact, tokenizer and reference directories. Use a
`.jsonl` filename inside the library directory.

## Historical Performance on MR100 (`4096+1024`)

- **Boundary** — Host-visible CUDA-Graph greedy decode on 4096-1 (4096 prompt tokens + 1024 output tokens = 1023 decode intervals, --ignore-eos), warm median over runs 1-3 using the 14-library pure-Jinja MMA bundle.
- **Runner snapshot** — `96e89f5` for the 4096+1024 runs. The legacy strict-flag and default smoke results come from the earlier handoff snapshot `1d26ca0`. No matched comparison is available for the 16-token cold smoke.
- **GGUF SHA-256** — `30839c0b677fedfca94c754e36ff3f9112597cb33b8218018b5a12be53cc0620` for the converted checkpoint.
- **Historical benchmark artifact manifest SHA-256:** `75d0d3f85bc0fee5548a55670d6c903857d77a801d1f4f34f7cb4901c73e602b` (`Iluvatar MR-V100 32 GiB`, `0000:35:00.0`, CoreX `5.0.0`, PyTorch `2.10.0+corex.5.0.0`, FlagTree `0.7.1a2+iluvatar3.6`, `FLAGMEGA_QKV_PIPELINE=0`, `FLAGMEGA_QWEN4_MAX_CONTEXT=5120`, 0 added raw `.cu` files).
- **Summary and figure** [`benchmark/mr100-qwen4-w4a16-bench.json`](benchmark/mr100-qwen4-w4a16-bench.json) and [`figures/mr100-qwen4-throughput.svg`](figures/mr100-qwen4-throughput.svg). Re-render the provenance-bound LF SVG from the repository root with:

```bash
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/figures/render_figures.py
```

![Qwen4-35B-A3B W4A16 MR100 Decode Throughput](figures/mr100-qwen4-throughput.svg)

### Recorded runs

The historical `b1_strict_fp32` label records the requested flag on the old
runner. Those kernels rounded route outputs to BF16. The two legacy rows
cannot establish accuracy or performance for the corrected FP32 mode.

The [4096-1](benchmark/b1_4096.jsonl), [reading32](benchmark/b1_reading32.jsonl), [paired](benchmark/b2_pair.jsonl), [legacy strict flag](benchmark/b1_strict_fp32.jsonl) and [default](benchmark/b1_default_non_mma.jsonl) logs provide the original measurements. The benchmark summary records each file digest. Final logits were finite. The B=1 native adapter counts fallback calls, including calls outside its 2048-token specialization. The paired runner records graph replays cumulatively.

Times below use host wall time. Step latency reports mean, median and p95 in milliseconds. B=2 throughput counts both sequences. Hashes cover comma-separated output IDs.

| Workload | Run | Phase | TTFT (s) | Prefill (tok/s) | Decode (tok/s) | Step ms (mean / p50 / p95) | End-to-end (tok/s) | SHA-256 prefix |
| --- | ---: | --- | ---: | ---: | ---: | --- | ---: | --- |
| `b1_4096` | 0 | cold | 1.2457 | 3,290.49 | 74.30 | 13.459 / 13.422 / 13.776 | 68.20 | `da1d8172bac4` |
| `b1_4096` | 1 | warm | 1.1069 | 3,703.35 | 74.33 | 13.454 / 13.425 / 13.798 | 68.86 | `da1d8172bac4` |
| `b1_4096` | 2 | warm | 1.1035 | 3,714.72 | 74.28 | 13.462 / 13.421 / 13.835 | 68.84 | `da1d8172bac4` |
| `b1_4096` | 3 | warm | 1.1165 | 3,673.53 | 74.47 | 13.428 / 13.424 / 13.496 | 68.94 | `da1d8172bac4` |
| `b1_reading32` | 0 | cold | 1.2416 | 3,301.39 | 73.85 | 13.541 / 13.501 / 13.856 | 67.84 | `f2f57d2f7a0d` |
| `b1_reading32` | 1 | warm | 1.1249 | 3,643.85 | 74.24 | 13.470 / 13.416 / 13.842 | 68.70 | `f2f57d2f7a0d` |
| `b1_reading32` | 2 | warm | 1.1251 | 3,643.34 | 73.39 | 13.625 / 13.615 / 13.899 | 67.98 | `f2f57d2f7a0d` |
| `b1_reading32` | 3 | warm | 1.1377 | 3,604.68 | 73.90 | 13.531 / 13.442 / 13.870 | 68.36 | `f2f57d2f7a0d` |
| `b1_strict_fp32` | 0 | cold | 1.2406 | 3,303.79 | 75.12 | 13.311 / 13.296 / 13.401 | 30.78 | `5b4e81c33899` |
| `b1_strict_fp32` | 1 | warm | 1.1098 | 3,693.32 | 75.22 | 13.294 / 13.295 / 13.318 | 32.87 | `5b4e81c33899` |
| `b1_default_non_mma` | 0 | cold | 70.8625 | 57.80 | 18.39 | 54.387 / 54.248 / 56.555 | 0.22 | `c95ed8c2f471` |
| `b2_pair` | 0 | cold | 2.4728 | 3,312.90 | 118.22 | 16.917 / 16.836 / 17.214 | 103.54 | `da1d8172bac4 / f2f57d2f7a0d` |
| `b2_pair` | 1 | warm | 2.2230 | 3,685.14 | 118.89 | 16.823 / 16.767 / 17.126 | 105.38 | `da1d8172bac4 / f2f57d2f7a0d` |
| `b2_pair` | 2 | warm | 2.2442 | 3,650.37 | 118.93 | 16.817 / 16.757 / 17.091 | 105.30 | `da1d8172bac4 / f2f57d2f7a0d` |
| `b2_pair` | 3 | warm | 2.2239 | 3,683.69 | 119.18 | 16.781 / 16.744 / 17.046 | 105.61 | `da1d8172bac4 / f2f57d2f7a0d` |

The warm decode medians are **74.33** tokens/s on 4096-1, **73.90** on reading32 and **118.93** across both sequences. Both paired outputs match all 1,024 standalone token IDs in each of the four runs. The GPU was dedicated to these runs while other CPU jobs were active on the host.

### Historical references

Earlier measurements with different harnesses are included for context only. FlagMega prod126 recorded 449.92 prefill and 44.88 decode tokens/s. vLLM-FL R57 recorded 3,331.19 prefill and 67.41 decode tokens/s.
