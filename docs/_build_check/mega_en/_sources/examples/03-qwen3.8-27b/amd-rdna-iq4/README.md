# Qwen3.8 27B IQ4_XS — AMD RDNA (R9700 / gfx1201, W7900 / gfx1100)

FlagMega compiles the original IQ4_XS GGUF used by the
[RTX 5060 Ti example](../nvidia-rtx5060ti-iq4/README.md) into one cooperative decode
megakernel for the `amd-gfx1201` / `amd-gfx1100` targets. The megakernel covers
all 64 layers (48 GDN, 16 gated full attention), the IQ4_XS output head and GPU
greedy sampling. Weights stay packed IQ4_XS from the IR to GPU memory.

## Performance (batch 1 decode, ROCm 7.2.4, one GPU)

| GPU | Workload | FlagMega | llama.cpp (HIP) | Speedup | Weight bandwidth |
| --- | --- | ---: | ---: | ---: | ---: |
| Radeon AI PRO R9700 (gfx1201) | Synthetic32 | **26.14 ms** (38.25 tok/s) | 29.38 ms (34.03 tok/s) | **1.12x** | 521 GB/s |
| Radeon AI PRO R9700 (gfx1201) | Chinese64 | **26.14 ms** (38.25 tok/s) | 29.39 ms (34.03 tok/s) | **1.12x** | 521 GB/s |
| Radeon PRO W7900 (gfx1100) | Synthetic32 | **25.63 ms** (39.02 tok/s) | 29.41 ms (34.00 tok/s) | **1.15x** | 531 GB/s |
| Radeon PRO W7900 (gfx1100) | Chinese64 | **25.66 ms** (38.97 tok/s) | 29.46 ms (33.94 tok/s) | **1.15x** | 530 GB/s |

- Measured with `benchmark.py --measurement host-token`: graph replay, GPU
  sampling and one token returned to the host per step, the same boundary as
  `llama_performance.py`.
- Three interleaved FlagMega / llama.cpp rounds of three repeats per workload
  (alternating which runs first); the table gives the median of the round medians.
  The local `figures/data/backend-comparison.json` records every run.
  ROCm 7.2.4, PyTorch 2.10.0+rocm7.2.4, FlagTree revision from
  [`ci/flagtree-ref.txt`](../../../ci/flagtree-ref.txt), measured 2026-12-05. rocm-smi
  reports performance level `auto` on both cards; these records were read on 2026-12-06,
  after the rounds (marked so per GPU in `figures/data`), not during them.
- Weight bandwidth = 13,611,666,080 bytes read per decode call / latency. The
  W7900 has inline VRAM ECC, which caps it at about 700 of its 864 GB/s.
- Starting point: the generic native GGUF GEMV took 257 ms (R9700) and 192 ms
  (W7900) per token.

## What makes it fast

The step effects below were measured while the optimizations were developed
(flagos-ai/FlagTree#1498).

| Optimization | Where | Effect |
| --- | --- | --- |
| RDNA IQ4_XS / Q4_K GEMV templates: wide loads, `v_perm_b32` codebook lookup, one scale per 32-value group, one cross-thread reduction per tile | both | 257 → 32 ms (R9700) |
| q8_1 activations dotted with `v_dot4_i32_iu8` (llama.cpp MMVQ contract), quantized once per block into LDS | both | R9700 30.1 → 28.2 ms, W7900 34.3 → 28.4 ms |
| Attention heads sharded over the mesh; GDN q/k norms and gates computed once per head | both | R9700 31.8 → 29.9 ms |
| gate+up row tiles taken from an atomic tile queue, so slower blocks take fewer tiles | both | W7900 −1.1 ms, R9700 −0.3 ms |
| 8-row projection tiles with each row reduced within one wave | both | −0.3 to −0.4 ms |
| Compiler: same-chip parameter reshards read as views; residual add fused with the next RMSNorm statistics | both | W7900 26.7 → 25.7 ms, R9700 26.6 → 26.3 ms |
| 64 KB `s_prefetch_data` of each weight during quantization; write-through GDN state stores | gfx1201 | 28.2 → 27.3 ms |
| Pointers kept in SGPRs and 64-bit activation offsets (no `readfirstlane` waterfalls) | gfx1100 | 42.7 → 38.5 ms |
| 8x24 = 192-block mesh (128 blocks cannot saturate ECC GDDR6) | gfx1100 | 37.2 → 34.3 ms |

The example's templates live in `agent_optimizations/templates/kernels/**/platforms/amd/`
(arch-specific ones under `gfx1100/` and `gfx1201/`); the core templates only gain
default-off hooks, so other targets render unchanged.

Three target facts keep this megakernel fast on RDNA (all in `src/flagmega`):

- RDNA keeps Qwen3.8's attention q/gate projection a block-scaled MatMul and
  does not form an interleaved projection, which has no RDNA kernel yet.
- The paged-attention partial issues its V tile after the QK score; issuing it
  before the score spills the megakernel.
- Per-block workspace frames are padded off the 4 KiB grid, so the blocks do not
  hit the same DRAM channels at once.

### Launch

The megakernel uses 26.7 KB of LDS per block, and HIP's cooperative-launch
check budgets only 64 KB of LDS per WGP (RDNA has 128 KB), so HIP rejects the
cooperative launch of the 8x16 / 8x24 grid. An ordinary launch keeps every block
of the grid barrier resident only when no other kernel shares the GPU, which the
runtime cannot enforce. FlagMega therefore launches the grid ordinarily only when
the caller states that the device is exclusive with `FLAGMEGA_RDNA_RESIDENT_LAUNCH=1`,
and then still proves from the WGP's real LDS and register limits that all blocks
fit. The caller makes that statement: every GPU command below runs with
`FLAGMEGA_RDNA_RESIDENT_LAUNCH=1` on an otherwise idle GPU, and the benchmark report records
`"launch_admission": "rdna-resident"` and the residency assumption. Without it, preparation fails with HIP's rejection.

## Figures

The figures follow the `flagmega-developer` figure contract: `figures/data/` holds the
audited measurement summary (every run, with the SHA-256 of its benchmark report),
`figures/sources/` the render inputs pinned to it and bound to the skill's figure
templates. From the repository root, `render_figures.py` rebuilds all three from the
measurement directories of the "Reproduce" protocol (`fm-*` / `llama-*` per round) and
the compiled artifacts' `build.json`:

```sh
# $RUNS and $TRIALS as in "Reproduce" (steps 1-4 on both GPUs); each GPU's environment.json
# is read from its runs directory.
python examples/03-qwen3.8-27b/amd-rdna-iq4/render_figures.py \
  --runs gfx1201=$RUNS/gfx1201 --runs gfx1100=$RUNS/gfx1100 \
  --build gfx1201=$TRIALS/gfx1201/build.json --build gfx1100=$TRIALS/gfx1100/build.json
# or re-render one figure from its pinned source:
python skills/flagmega-developer/scripts/render_workspace_figures.py \
  examples/03-qwen3.8-27b/amd-rdna-iq4/figures/sources/backend-comparison.json \
  --output examples/03-qwen3.8-27b/amd-rdna-iq4/figures/backend-comparison.svg
```

| Figure | Contents |
| --- | --- |
| [backend-comparison.svg](figures/backend-comparison.svg) | Decode throughput per GPU and workload, FlagMega and llama.cpp; bar = median of the round medians, interval = smallest to largest round median |
| [graph-trace.svg](figures/graph-trace.svg) | Pending: no per-operator capture of the RDNA megakernel exists yet (FlagMega's TIR call trace records the NVIDIA globaltimer only) |
| [operator-latency.svg](figures/operator-latency.svg) | Pending, for the same reason |

![Decode throughput](figures/backend-comparison.svg)

## Correctness

Checked against llama.cpp HIP built from the same pinned commit, on the same GGUF and GPU:

- **Synthetic32** (token 1, 32 steps): accepted on both cards. On the R9700 all
  32 tokens equal llama.cpp. On the W7900 the first 18 do; step 18 is a golden-logit
  near-tie (llama.cpp's top two are 0.022 logits apart) where FlagMega emits
  llama.cpp's second choice, after which the generations differ.
- **Chinese64** (17-token prompt, 64 steps): accepted on both cards. Step 22 is a
  golden-logit near-tie that llama.cpp ranks 0.0003 (W7900) / 0.009 (R9700)
  logits apart, and FlagMega's token is llama.cpp's second choice.
- **Near-tie rule:** `benchmark.py` accepts a first difference where llama.cpp's
  top-1/top-2 margin is below `--near-tie-margin` (default 0.1) and FlagMega's
  token is llama.cpp's second choice. After that step the two contexts differ,
  so later tokens are not compared.
- **Accuracy** (measured in flagos-ai/FlagTree#1498): against an fp64 one-step
  reference on the R9700, the logits max error is 0.19, against 0.22 for
  llama.cpp HIP; both have the same top-5.

## Reproduce

Run from the repository root. Install the AMD build of FlagTree with TLE (see the
[installation guide](../../../docs/start/installation.md)) and ROCm PyTorch, then FlagMega
with the GGUF extra:

```sh
env FLAGTREE_BACKEND=amd FLAGTREE_TLE=1 python -m pip install /path/to/FlagTree
python -m pip install -e '.[gguf]'

export EXAMPLE="$PWD/examples/03-qwen3.8-27b/amd-rdna-iq4"
export LOCAL="$EXAMPLE/.local"
export CHECKPOINT="$LOCAL/checkpoint/qwen3.8-27b-IQ4_XS-pure.gguf"
export TRITON_CACHE_DIR="$LOCAL/triton-cache"
export ARCH=gfx1201   # gfx1100 on a W7900
# State that this GPU runs nothing else (see "Launch"); without it HIP's rejection stands.
export FLAGMEGA_RDNA_RESIDENT_LAUNCH=1
python -m pip install -r "$EXAMPLE/protocol/requirements.txt"
python "$EXAMPLE/protocol/download_checkpoint.py" --output "$LOCAL/checkpoint"

# 1. Compile (CPU only, about 1-2 min) and smoke-run four steps.
python "$EXAMPLE/compile.py" --checkpoint "$CHECKPOINT" --arch $ARCH --trial "$LOCAL/trials/$ARCH"
python "$EXAMPLE/run.py" --artifact "$LOCAL/trials/$ARCH/artifact" --steps 4

# 2. Build the pinned llama.cpp (commit 4413a192410fad1f054e9216114087a3e01527a0) with HIP.
export LLAMA_SOURCE="$LOCAL/llama.cpp" LLAMA_BUILD="$LOCAL/llama-build-$ARCH"
[ -d "$LLAMA_SOURCE" ] || git clone https://github.com/ggml-org/llama.cpp "$LLAMA_SOURCE"
git -C "$LLAMA_SOURCE" checkout 4413a192410fad1f054e9216114087a3e01527a0
cmake -S "$LLAMA_SOURCE" -B "$LLAMA_BUILD" -DGGML_HIP=ON -DAMDGPU_TARGETS=$ARCH \
  -DCMAKE_BUILD_TYPE=Release -DGGML_NATIVE=OFF -DLLAMA_BUILD_TESTS=OFF \
  -DLLAMA_BUILD_EXAMPLES=OFF -DLLAMA_BUILD_COMMON=OFF
cmake --build "$LLAMA_BUILD" --target llama -j16

# 3. llama.cpp golden + performance, then FlagMega performance and correctness (Chinese64).
PROMPT='请用中文解释为什么量化模型的单 token decode 通常受显存带宽限制。'
LLAMA="--arch $ARCH --llama-source $LLAMA_SOURCE --llama-build $LLAMA_BUILD --checkpoint $CHECKPOINT"
# Outputs go to a per-GPU directory: the golden generator requires fresh paths.
mkdir -p "$LOCAL/$ARCH"
python "$EXAMPLE/llama_golden.py" $LLAMA --output "$LOCAL/$ARCH/golden-chinese64" --steps 64 --prompt "$PROMPT"
python "$EXAMPLE/llama_performance.py" $LLAMA --output "$LOCAL/$ARCH/llama-perf-chinese64" \
  --steps 64 --repeats 3 --prompt "$PROMPT"
python "$EXAMPLE/benchmark.py" --arch $ARCH --artifact "$LOCAL/trials/$ARCH/artifact" \
  --llama-reference "$LOCAL/$ARCH/golden-chinese64" --independent-generation --golden-token-prefix 8 \
  --steps 64 --repeats 3 --measurement host-token --output "$LOCAL/$ARCH/flagmega-chinese64.json"
```

For Synthetic32, use `--steps 32 --token-id 1` instead of `--steps 64 --prompt ...`.

The measurements in the table and figures are matched rounds on each GPU, written in the
layout `render_figures.py` reads (`fm-<workload>-r<N>.json`, `llama-<workload>-r<N>/`):

```sh
# 4. The Synthetic32 golden next to step 3's Chinese64 one, then three interleaved rounds.
python "$EXAMPLE/llama_golden.py" $LLAMA --output "$LOCAL/$ARCH/golden-synthetic32" --steps 32 --token-id 1
export RUNS="$LOCAL/runs" TRIALS="$LOCAL/trials"
python "$EXAMPLE/measure_rounds.py" --arch $ARCH --artifact "$TRIALS/$ARCH/artifact" \
  --checkpoint "$CHECKPOINT" --llama-source "$LLAMA_SOURCE" --llama-build "$LLAMA_BUILD" \
  --golden-dir "$LOCAL/$ARCH" --output "$RUNS/$ARCH"
# measure_rounds.py also writes $RUNS/$ARCH/environment.json: host, GPU, software and the
# GPU's rocm-smi performance level, read when the rounds start.
# Repeat steps 1-4 on the other GPU with ARCH=gfx1100; every output above is per architecture.
# On two hosts, copy $RUNS/<arch> and $TRIALS/<arch>/build.json of each to the host that renders.

```

`compile.py` runs the `flagmega` CLI with `--target amd-$ARCH`. `benchmark.py` reports ms/token, GB/s and
whether the tokens are accepted against llama.cpp. Run GPU jobs one at a time, on
an otherwise idle GPU, and alternate the FlagMega / llama.cpp order between rounds.
On a multi-GPU host, check the `HIP_VISIBLE_DEVICES` index against the PCI bus,
since it need not match the `rocm-smi` order.

Compile options:
- `--q8-activations off`: floating-point activation GEMVs. With the default `on`,
  `compile.py` records the choice in the imported IR before compiling
  (`agent_optimizations/q8_ir.py`): every native IQ4_XS projection gets
  `activation_quantization='q8_1_rne'` and the module metadata gets the acceptance
  criteria checked below (see [numerical contracts](../../../docs/design/05-numerics-and-gates.md#activation-quantization)).
  The choice is part of the IR's semantic hash, survives resume and is sealed in the
  artifact; the RDNA templates implement exactly the calls that carry it.
- `--mesh 8x16`: the gfx1100 target's default mesh instead of 8x24.

`protocol/` holds the decode, llama.cpp golden and llama.cpp performance drivers
shared by both targets (the RTX 5060 Ti tutorial's protocol); the top-level
scripts add the AMD labels, bandwidth and near-tie acceptance.
