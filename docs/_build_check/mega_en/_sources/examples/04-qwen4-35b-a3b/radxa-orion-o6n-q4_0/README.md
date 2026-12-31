# Qwen4-35B-A3B Q4_0 on Radxa Orion O6N (CIX CD8180) CPU

Compile the Qwen4-35B-A3B Q4_0 graph to verified `cpu-aarch64` C++ artifacts
(`cpu-worker/v1`, int8 activations) and run them inside an **unmodified llama.cpp**
process through the ggml-flagos cpu-aarch64 provider. llama.cpp owns the weights,
KV cache and GDN state; FlagMega executes the compiled decode and prefill programs.

## Requirements

- Radxa Orion O6N (CIX CD8180): 8× Cortex-A720 big cores @ 2.6 GHz, 30 GB RAM,
  NVMe ext4. Benchmarks pin the 8 big cores with `taskset -c 0,1,6-11` and avoid
  the 4 Cortex-A520 little cores.
- clang-19 (`/usr/bin/clang++-19`, ships `omp.h` for `-fopenmp`). The build pins it
  automatically; override with `FLAGMEGA_CPU_CXX`.
- FlagMega with the GGUF extra (or run from the source tree with `PYTHONPATH=src`).
  See the [installation guide](../../../docs/start/installation.md).
- A Qwen4-35B-A3B-Q4_0.gguf (llama.cpp qwen4exp) checkpoint.
- External runtime dependencies, provisioned separately on the board (not in this
  repository): the llama.cpp `build-kai` bin dir (clang-19 + KleidiAI), the
  ggml-flagos provider `libggml-flagos.so`, and `libflagmega_rt.so` from the
  artifact build. The [bench harness](benchmark/benchmark.sh)
  header lists every path and environment variable.

## Compile and verify

Run from the repository root. Set `CHECKPOINT` to the GGUF and `OUT_ROOT` to the
output directory. The default uses a 2,048-token context and the k15 fusion configuration
(`--fused-hc-norm
--ple-table-input`, int8 activations, 8 workers); pass `--no-fused-hc-norm` /
`--no-ple-table-input` to build the unfused chain.

```sh
CHECKPOINT="/path/to/Qwen4-35B-A3B-Q4_0.gguf"
OUT_ROOT="/path/to/artifacts"

python3 examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/compile.py --checkpoint "$CHECKPOINT" --output "$OUT_ROOT"
```

`compile.py` drives [scripts/arm_cpu/build_ggml.py](../../../scripts/arm_cpu/build_ggml.py):
it emits `OUT_ROOT/decode` and `OUT_ROOT/prefill{512,128,32,8}` artifacts sharing one
readonly weight pool (18.74 GiB), plus `ggml-cpu.manifest` and `share.map`, then runs
`flagmega artifact verify` on every emitted artifact. Pass `--rdata-cache DIR` to
reuse a packed weight cache across builds.

## Run

The provider loads the manifest inside llama-bench. With the external dependencies
provisioned (see the harness header for `B`, `PROVIDER`, `RT_LIB`, `GGUF`), run the
fixed measurement protocol — 1 discarded pp512 warmup, then 3 rounds of pp512/tg128:

```sh
GGUF="$CHECKPOINT" OUT="$OUT_ROOT" bash examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/benchmark/benchmark.sh
```

For interactive text generation, point the same provider environment at llama-cli
instead of llama-bench. The [benchmark guide](../../../docs/guides/benchmarking.md)
explains the numerical gate and timing boundary.

## Historical performance

![Historical in-process pp512 and tg128 throughput on Radxa Orion O6N](figures/comparison.svg)

The original PR reports these round summaries for eight Cortex-A720 cores on a
pre-merge k15 build with a 4,096-token KV cache. Each FlagMega round used three
repetitions after warmup. The boundary is synchronous in-process llama-bench
throughput. The author reported a llama.cpp aggregate and pp512 dispersion.
The raw repetitions and exact artifact build revision are unavailable.

| Workload | FlagMega, resident pool (tok/s) | FlagMega, chunked A/B (tok/s) | llama.cpp baseline (tok/s) |
| --- | --- | --- | --- |
| tg128 | 14.18 / 14.34 / 14.33 | 14.28 / 14.30 / 14.31 | 12.16 |
| pp512 | 68.95 / 68.40 / 69.29 | 65.95 / 66.16 / 65.51 | 53.72 ± 0.83 |

The resident-pool protocol kept the candidate's 18.74 GiB rdata resident across
rounds. The chunked A/B protocol cleared the counterpart's rdata pages between
blocks. The figure shows each protocol separately.

Archived in-process llama-bench on eight Cortex-A720 cores, 4,096-token KV capacity, resident 18.74 GiB rdata pool. The current recipe uses a 2,048-token KV capacity.

Speedup is N/A (historical summary).

The [archived summary](figures/benchmark-summary.json) records the source and
measurement environment. Its SHA-256 is `6a59ba8f1d133986262676a5592466d9d806204b3bd606e7faf1b3be901a7f41`.
Render with Python and Matplotlib 3.10.8 from the repository root:

```sh
python3 examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/benchmark/render_summary.py
```

## Correctness

The historical numerical gate reported that the k15 fusion was bit-for-bit identical to the unfused chain: a separate-process
numerical gate (P3) compares logits and GDN recurrent state at steps 8/16/32 with
`torch.equal`, alongside a k13 vs k15 A/B comparison.

## Reproducibility

The original PR reports the board measurements and identifies the source revisions below. The board snapshots under `~/clean/*` carry no `.git`, so the host and
provider revisions were triangulated from build-tree `COMMIT` files, a full clone
history, and per-file git-blob comparison — not `git rev-parse` on the snapshot (which
would fail). Paths below are the board layout; substitute your own.

### Checkpoint

`Qwen4-35B-A3B-Q4_0.gguf` (llama.cpp qwen4exp): **32171284768 bytes**, SHA-256
`5e11353aa0d491b399c67f6a27faec40574f33d85c8c6359a3fe1951c541f196`.

### llama.cpp host (unmodified)

ggml-org/llama.cpp commit `d3178706c44cca43ac5f4c37b60715f9aa254938` (upstream tag
**b13186**). Built with Debian clang **19.1.7**, `build-kai` **Release**,
`GGML_CPU_KLEIDIAI=ON`, `GGML_NATIVE=ON`, KleidiAI **v1.32.0**, `LLAMA_CURL=OFF`,
`GGML_BLAS=OFF`. `GGML_CPU_ARM_ARCH` is left empty so ggml auto-detects the Cortex-A720
features (dotprod/i8mm/bf16/SVE2).

```sh
cmake -S ~/clean/llama.cpp-qwen4 -B ~/clean/llama.cpp-qwen4/build-kai \
  -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang-19 -DCMAKE_CXX_COMPILER=clang++-19 \
  -DGGML_CPU_KLEIDIAI=ON -DGGML_NATIVE=ON -DLLAMA_CURL=OFF \
  -DFETCHCONTENT_SOURCE_DIR_KLEIDIAI=~/clean/kleidiai-v1.32.0/kleidiai-v1.32.0
cmake --build ~/clean/llama.cpp-qwen4/build-kai -j
```

The snapshot's embedded build-info reports `LLAMA_COMMIT="unknown"` / build 0 only because
`.git` was stripped; the build-tree `COMMIT` file and the full clone history pin b13186.

### ggml-flagos provider (external repository)

`github.com/liuyanjeankerr/ggml-flagos-aarch64`, branch `cpu-aarch64-squash`, commit
`ed34d338dd37c5b82deb2cd56dd40ae1dc8c8310`. Its llama.cpp submodule gitlink pins
`d3178706` (b13186) — the same host revision. The board's `clean/ggml-flagos-fm`
cpu-aarch64 provider and core sources (90 `.cpp`/`.h` files) are byte-identical to that
commit (git-blob comparison); only the top-level `CMakeLists.txt`/`README` carry local
board build/doc adjustments, so the provider source is unchanged.

### FlagMega runtime

`libflagmega_rt.so` is built from this repository:

```sh
CC=clang-19 bash src/flagmega/runtime/native/build.sh ~/q4_0-real/pr33-libflagmega_rt.so
```

`build.sh` compiles the API v3 runtime, including the prefill planner, KV helpers, and manifest reader, with
`-O2 -std=c11 -Wall -Wextra -Werror -fPIC -shared -lm`.

### Measurement commands

The FlagMega run is the harness, which loads the provider inside llama-bench (provider
environment from the [harness header](benchmark/benchmark.sh)):

```sh
GGUF="$CHECKPOINT" OUT="$OUT_ROOT" bash examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/benchmark/benchmark.sh
```

Its llama-bench invocation on the 8 big cores (`$B` = build-kai bin dir) is:

```sh
# pp512 (PLE_WILLNEED=1)
taskset -c 0,1,6-11 "$B/llama-bench" -m "$GGUF" -ngl 99 -ot ".*=FlagOS:CPU-AArch64:0" \
  -fa on -ctk bf16 -ctv bf16 -t 8 -o md -r 3 -p 512 -n 0
# tg128 (PLE_WILLNEED=0, FTT_CPU_TRACE=1)
taskset -c 0,1,6-11 "$B/llama-bench" -m "$GGUF" -ngl 99 -ot ".*=FlagOS:CPU-AArch64:0" \
  -fa on -ctk bf16 -ctv bf16 -t 8 -o md -r 3 -p 0 -n 128
```

The **llama.cpp baseline** (12.16 tok/s tg128) is the same build-kai llama-bench on the
same GGUF and 8 cores with the ggml-flagos provider **not loaded**: `GGML_BACKEND_PATH`,
`FLAGOS_CPU_AARCH64_FM_MANIFEST` and `FLAGOS_CPU_AARCH64_SHARE_MAP` unset and the FlagOS
`-ot` override removed, so ggml's own KleidiAI CPU backend executes the graph:

```sh
taskset -c 0,1,6-11 "$B/llama-bench" -m "$GGUF" -ngl 0 \
  -fa on -ctk bf16 -ctv bf16 -t 8 -o md -r 3 -p 0 -n 128
```

### Accuracy

```sh
PYTHONPATH=src python3 examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/validation/qwen4_probe.py \
  --artifact "$OUT_ROOT/decode/artifact" --gguf "$GGUF" --tokens 1,2,3 --ref
```

`--ref` compares logits, argmax and top-5 against `qwen4_ref.py`, a float32 numpy oracle
that dequantizes the GGUF weights and follows llama.cpp `src/models/qwen4exp.cpp`. The
oracle uses dense attention, which is exact for the first **2051 tokens** of a sequence
(where QSA selects every block); beyond that window QSA sparsifies and the dense oracle no
longer applies. With int8 activations the greedy argmax matches the oracle at every probed
step (the logits relative error reflects int8-vs-float32 quantization, not a token
mismatch). The k15-vs-unfused bitwise gate (`torch.equal` at steps 8/16/32) under
Correctness is the stricter same-precision check.

### Measurement context

The current build chain defaults to `--context 2048`, which fits the dense
attention path's QSA budget. The historical runs used `--context 4096` on a build
from before the budget check. The current build requires a fresh board
measurement at the supported capacity.

## Limitations

- The measured boundary is llama-bench in-process with the ggml-flagos provider, not
  `flagmega artifact run` or `flagmega serve`; the provider and llama.cpp build are
  external repositories.
- Results are specific to the 8 Cortex-A720 big cores of the CIX CD8180. A different
  aarch64 core count or microarchitecture is a different result.

## CIX P1 Experimental External GGML Serving

This experimental setup serves Qwen4-35B-A3B on ARMv9 CIX P1 CPUs using an external `llama.cpp` server (`d3178706c44cca43ac5f4c37b60715f9aa254938`), an external GGML provider (`libggml-flagos.so` from `ggml-flagos-aarch64` `ed34d338dd37c5b82deb2cd56dd40ae1dc8c8310`), and `libflagmega_rt.so`.

### 1. Download Artifacts

The `armv9-cix-p1-q4-0` branch provides one decode program and four prefill programs for 8, 32, 128 and 512 tokens. They share packed weights. The provider reads PLE rows from the original GGUF.

```bash
IMAGE="$PWD/cix-p1-image"
GGUF="$PWD/weights/Qwen4-35B-A3B-Q4_0.gguf"
hf download FlagRelease/Qwen4-35B-A3B-FlagMega \
  --revision f71d9994f3ab12e3763d71a8a1b97f36aea2d8b3 \
  --local-dir "$IMAGE"

hf download bartowski/Qwen4-35B-A3B-GGUF Qwen4-35B-A3B-Q4_0.gguf \
  --local-dir "$PWD/weights" --revision beca70cfdea28322e3ed11e224848936fb0ccfc6
```

### 2. Configure and Launch

Ensure `IMAGE`, `B` (directory containing `llama-server`), `PROVIDER` (`libggml-flagos.so`), `RT_LIB` (`libflagmega_rt.so`), and `GGUF` (`Qwen4-35B-A3B-Q4_0.gguf`) all use absolute paths, then export the variables and start serving pinned to cores `0,1,6-11`.

```bash
export FLAGMEGA_ARM_SERVER="$B/llama-server"
export GGML_BACKEND_PATH="$PROVIDER"
export FLAGMEGA_RT_LIBRARY="$RT_LIB"
export FLAGMEGA_ARM_GGUF="$GGUF"
export FLAGMEGA_ARM_MANIFEST_SHA256=16693fcf81993ac6edc62c3b20ee50ab575f44092a6b1aa5e73fee39d2a9f0a2

python -m flagmega artifact verify "$IMAGE" --json

taskset -c 0,1,6-11 python -m flagmega serve "$IMAGE" \
  --name armv9-cix-p1-q4-0 \
  --hardware armv9-cix-p1 \
  --device cpu \
  --preload \
  -c 2048
```

The compiled context holds up to 2048 tokens. `-c` can request a smaller context, and
omitting it selects the compiled capacity.

Verify inference against `/api/generate` on default port `11434`.

```bash
curl http://127.0.0.1:11434/api/generate \
  -H "Content-Type: application/json" \
  -d '{"model":"armv9-cix-p1-q4-0","prompt":"Hello","stream":false}'
```

### Limitations

Use trusted binaries and keep the manifest digest pinned. FlagMega checks the original GGUF, the shared image and the program files before starting the provider. Serving by repository ID alone is still unsupported. Numerical parity across backends remains under evaluation.
