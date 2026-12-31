# Environment

Only the variables below are user-facing. Everything else under `FLAGMEGA_*` is an internal
development or tuning knob; it is not a compatibility surface, and a specific name may change
without a deprecation.

## Install and backend

| Variable | Values | Effect |
| --- | --- | --- |
| `FLAGTREE_BACKEND` | `nvidia` (default), `amd` | Selects the FlagTree backend at build/install time. |
| `FLAGTREE_TLE` | `1` | Builds FlagTree with Triton Language Extensions, which FlagMega's generated kernels use. |
| `FLAGTREE_FLAGMEGA` | `0` | Disables FlagTree's `flagmega` console entry point and its extra installation dependencies. |
| `PYTHONPATH` | `src` | Development only: run from the checkout without installing. Do not use in CI or reports. |

Example NVIDIA build (the `env -u` keeps a leftover AMD setting out of the build):

```sh
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

Example AMD build:

```sh
FLAGTREE_BACKEND=amd FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

## Device visibility

| Variable | Platform | Effect |
| --- | --- | --- |
| `CUDA_VISIBLE_DEVICES` | NVIDIA | Restricts visible CUDA devices. `0` means the first visible GPU. |
| `HIP_VISIBLE_DEVICES` | AMD | Restricts visible ROCm devices. |

Set these explicitly in scripts. A test or benchmark that runs on "whatever GPU is free" is
not reproducible.

## CUDA Graph replay

| Variable | Value | Effect |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_CUDA_GRAPH` | `1` | Uses direct kernel submission for eligible NVIDIA Triton decode artifacts. |

Otherwise the runtime can capture a whole decode step when the prepared launches use
ordinary single-device execution and eligible scratch storage. The first `run_into()`
with a buffer binding submits kernels directly. Reusing that binding allows CUDA Graph
capture and replay. `run()` submits kernels directly with freshly allocated outputs.

## SM120 NVFP4 prefill

| Variable | Value | Effect |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_ASYNC_COLD_STAGE` | `1` | Uses direct mapped-host reads for grouped prefill. Set before runtime preparation to compare against copy-stream staging. |
| `FLAGMEGA_PREFILL_LOOKAHEAD_THRESHOLD` | positive integer | Starts dense expert copy-ahead at this prefill length. Defaults to 8,192 tokens. |
| `FLAGMEGA_PREFILL_ADMIT_MAX_TOKENS` | integer | Defaults to 512. Allows sparse prefill admission below this length. |
| `FLAGMEGA_PREFILL_FINAL_CLOCK_ADMIT` | `0` or `1` | Defaults to `1` on SM120. Admits frequently routed experts from the final staged chunk of longer prompts into CLOCK when prefill CPU offload is disabled. |
| `FLAGMEGA_DISABLE_PREFILL_EXPERT_ADMIT` | `1` | Disables copying staged prompt experts into the dynamic resident cache. |
| `FLAGMEGA_PREFILL_CPU_COLD_SHARE` | 0 to 1 | Offloads this fraction of active cold experts to the CPU on supported sparse prefill paths. Gives priority to experts with the fewest routes and caps CPU work at 32 routes per expert. Defaults to 0.55 from 256 tokens and 0 below 256 tokens. |
| `FLAGMEGA_SMALL_T_CPU_COLD` | `0` or `1` | Defaults to `0` (GPU cold-expert transfer). Set `1` to use native CPU assist for compatible compact SM120 NVFP4 execution with up to 128 dynamic slots. |
| `FLAGMEGA_SMALL_T_CPU_PROMOTE_PER_LAYER` | `0`–`64` | Defaults to `2`. Caps the cold experts admitted to CLOCK per layer and compact verification launch. The gather stream copies the most-routed candidates into eligible resident slots. Set `0` to disable decode admissions and finish any pending prefill workspace restoration before compact verification. |
| `FLAGMEGA_PREFILL_COPY_AHEAD` | `1` | Prefetches up to 16 cold experts in the next layer based on its previous prefill routing counts and the available staging slots. Set before runtime preparation. |
| `FLAGMEGA_PLE_RAM` | `1` | Populates the mapped Q8_0 embedding and lookup tables on open. Locks the pages when the OS permits it and otherwise warms the page cache. |
| `FLAGMEGA_DFLASH2_ADAPTIVE_WINDOW` | `1` | Chooses a DFlash2 verification width from one to eight rows on artifacts with unified `small_t`. Set to `0` to verify eight rows per round. |
| `FLAGMEGA_DFLASH2_PDL` | `1` | Enables programmatic dependent launch for SM120 drafter projections. Set to `0` to disable it. |
| `FLAGMEGA_DFLASH2_DEFER_COMMIT` | `1` | Submits the target state commit after the next draft is enqueued on CUDA. Set to `0` to submit it before the draft for timing comparisons. |

At startup, `flagmega serve` checks any declared NVFP4 host kernel. If the
source cannot be built or loaded, it reports the native failure once and uses
GPU cold-expert transfer.

## SpacemiT K3 C++/FTT runtime

| Variable | Default | Effect |
| --- | --- | --- |
| `FLAGMEGA_K3_THREADS` | `16` (all cores) | Total worker thread count for the SpacemiT K3 heterogeneous X100/A100 runtime. |
| `FLAGMEGA_K3_GDN_FP16_STATE` | `1` | Stores GDN recurrent state in FP16 on SpacemiT K3 (`zvfh`), halving recurrent state DRAM traffic (PPL-verified for Qwen4-35B-A3B Q4_K_M). Set `0` to force strict FP32 GDN state. |
| `FLAGMEGA_K3_MMAP_RDATA` | `0` | By default, K3 streams `assets/rdata.bin` into 2 MiB-aligned anonymous THP pages and evicts the file page cache per chunk. Set `1` to fall back to `MAP_PRIVATE` file `mmap`. |

## CPU test reproducibility

The CPU suite is run with GPUs hidden and single-threaded math libraries:

```sh
CUDA_VISIBLE_DEVICES= OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python -m pytest -n 32 --dist worksteal -m 'not gpu and not multi_gpu'
```

| Variable | Why |
| --- | --- |
| `CUDA_VISIBLE_DEVICES=` (empty) | Hides GPUs so CPU tests cannot accidentally use one. |
| `OMP_NUM_THREADS=1` | Avoids oversubscription with `-n 32`. |
| `MKL_NUM_THREADS=1` | Same, for MKL-backed NumPy. |
| `OPENBLAS_NUM_THREADS=1` | Same, for OpenBLAS-backed NumPy. |

## Agent skill

| Variable | Default | Effect |
| --- | --- | --- |
| `CODEX_HOME` | `~/.codex` | Where Codex looks for skills; the developer skill goes under `$CODEX_HOME/skills`. |
| `FLAGMEGA_CODEX_SANDBOX` | `danger-full-access` | Sandbox mode passed to `codex exec -s` for `flagmega opt dispatch --kind codex`. An empty value uses the default. |

## Serving and Hub downloads

| Variable | Default | Effect |
| --- | --- | --- |
| `FLAGMEGA_MODELS_DIR` | `~/.cache/flagmega/models` | Local model store directory for `flagmega serve`. |
| `FLAGMEGA_SERVE_HOST` | `127.0.0.1` | Default bind host (or `host:port`) for `flagmega serve` (also falls back to `OLLAMA_HOST`). |
| `FLAGMEGA_SERVE_PORT` | `11434` | Default bind port for `flagmega serve`. |
| `FLAGMEGA_HUB` | `huggingface` | Default model hub (`huggingface` or `modelscope`) for short `owner/repo` references. |
| `FLAGMEGA_DEVICE_NGRAM_TABLE` | auto on 64+ GiB HIP | Set `1` to force GPU-resident FP8 n-gram tables or `0` to keep them in host memory. |
| `FLAGMEGA_HIPCC` | `$ROCM_PATH/bin/hipcc` | Override path to `hipcc` for the AMD C++ HIP backend (`ROCM_PATH`/`HIP_PATH` also apply). |
| `HF_ENDPOINT` | `https://huggingface.co` | Custom Hugging Face endpoint or mirror URL. |
| `HF_TOKEN` | — | Optional Hugging Face authentication token. |
| `MODELSCOPE_ENDPOINT` | `https://modelscope.cn` | Custom ModelScope endpoint URL. |
| `MODELSCOPE_API_TOKEN` | — | Optional ModelScope authentication token. |

## Documentation build

| Variable | Default | Effect |
| --- | --- | --- |
| `FLAGMEGA_DOCS_GITHUB_REF` | `main` | GitHub revision for source links in the generated portal and Atlas. |
| `FLAGMEGA_FLAGRELEASE_INDEX` | `ci/flagrelease-index.json` when present | Path to a FlagRelease CI index that adds downloads to the model catalog. |

## Internal knobs

`FLAGMEGA_*` variables fall into a few groups:

- solver controls (`FLAGMEGA_LAYOUT_SOLVE_*`, `FLAGMEGA_AD_SOLVE_*`) for allocation and
  distribution search;
- codegen/ABI controls (`FLAGMEGA_CPP_*`, `FLAGMEGA_IR_VERSION`, `FLAGMEGA_CPP_ABI_VERSION`);
- packing scratch (`FLAGMEGA_RDATA_EXTENT_TMPDIR`), a directory for temporary readonly extents when range-copy assembly is allowed;
- program and grid controls (`FLAGMEGA_KERNEL_PROGRAMS`, `FLAGMEGA_GRID_MESH`,
  `FLAGMEGA_PROGRAM_EXECUTION`);
- target-specific tuning (`FLAGMEGA_QKV_*`, `FLAGMEGA_FUNCTION_OFFSET_TABLES`).

The Qwen4 ModelOpt importer reads `FLAGMEGA_QWEN4_INT8_SCALE_DTYPE` for packed INT8
projections. Scales default to `float32` and can use `float16`. With
`FLAGMEGA_QWEN4_PACK_DENSE_INT8=1`, setting `FLAGMEGA_QWEN4_FUSE_INT8_PROJECTIONS=1`
groups same-input attention and shared-expert matrices into larger INT8 GEMVs.

For the Qwen4 ModelOpt `x=1/b` decode with `FLAGMEGA_QWEN4_INT8_FP32_STREAMS=1`,
the following optional settings select SM120 Triton schedules.

| Variable (set to `1`) | Effect |
| --- | --- |
| `FLAGMEGA_QWEN4_HYBRID_Q6K_Q8` | Packs dense attention and shared-expert projections in Q6_K, hyper-connections in block-32 FP16-scaled INT8 (`hc8`), and the language-model head, token embeddings, and PLE host tables in block-32 `Q8_0` alongside native ModelOpt NVFP4 routed experts. |
| `FLAGMEGA_HOST_Q8_CACHE_DIR` | Directory path (non-boolean) used to cache and reuse content-verified `Q8_0` host lookup and embedding snapshots across builds. |
| `FLAGMEGA_QWEN4_PACK_DENSE_Q6_K` | Packs the GDN and QSA input and output projections in Q6_K within the packed INT8 FP32 streams profile. |
| `FLAGMEGA_QWEN4_INT8_REUSE_ROWS` | Selects INT8 GEMV tiles that reuse FP32 activations across four rows per warp. |
| `FLAGMEGA_QWEN4_PREACTIVATE_NVFP4` | Applies routed SwiGLU in the gate/up kernel and reads activated FP32 rows in the down kernel. |
| `FLAGMEGA_QWEN4_OVERLAP_GATHER` | Overlaps mapped expert copies on a second CUDA stream with the shared expert and resident routed projections. |
| `FLAGMEGA_QWEN4_DYNAMIC_EXPERT_SLOTS` | Sets the maximum number of evictable NVFP4 slots per layer during overlapped decode. DFlash2 verification supports up to 128 slots per layer. A value of `0` pins the entire resident bank and lets the routing kernel plan copies into the staging pool. |
| `FLAGMEGA_QWEN4_WEIGHT_BUDGET_MIB` | Sets the Qwen4 NVFP4 weight budget at import time. When the packed expert bank is kept at a fixed size, the artifact records additional resident expert IDs from the ranked profile. The runtime promotes those experts when they fit alongside its reserved headroom, including when prefill workspace borrows from the resident bank. |
| `FLAGMEGA_QWEN4_SCREEN_INT8_HEAD` | Stores the signed INT8 codes as contiguous 4/2/2-bit planes with the original FP16 block scales. The first pass publishes midpoint logits and bounds. Refinement recomputes every possible greedy winner with all eight bits. |
| `FLAGMEGA_QWEN4_SM120_DECODE_TUNING` | With INT8 head screening enabled, starts with the high four bits, sets a cutoff using exact seed logits, and loads the middle and low planes for progressively smaller candidate lists. Enables the SM120 routed and HC schedules and fuses routed accumulation into residual injection. The example exposes this setting as `--sm120-decode-tuning`. |
| `FLAGMEGA_QWEN4_QSA_BF16_NORMS` | Rounds the QSA RMS normalization inputs and intermediate RoPE outputs to BF16 inside the fused kernels. |
| `FLAGMEGA_QWEN4_BF16_RESIDUALS` | Rounds HC residual updates to BF16 at their original boundary while using FP32 for stream storage. |
| `FLAGMEGA_QWEN4_PREFILL_BF16_STREAMS` | Opts the Qwen4 SM120 packed INT8 profile into BF16 residual storage in prefill buckets. HC injection and RMSNorm compute in FP32, with an additional BF16 rounding boundary on the prefill residual updates. |

The C++ renderer reads its `FLAGMEGA_CPP_*` tuning knobs through `CppCodegenConfig` at
render time. The package records that configuration in `codegen.cpp_codegen_config`,
which the runtime uses to verify serial programs. The BI-V150 target reads
`FLAGMEGA_QKV_*` through `IluvatarTargetConfig` for each compile or stage invocation.
An explicitly supplied config takes precedence over the environment.

Other knobs are read where the associated feature is implemented. Do not set one because a search
result suggested it; use the documented CLI option when one exists. If a knob is needed to
reproduce a published result, the page that publishes the result names it.

## Next

- [Installation](../start/installation.md) — the full install matrix.
- [Troubleshooting](../troubleshooting.md) — when an environment variable is not the problem.
- [CLI reference](cli.md) — the supported way to change behavior.
