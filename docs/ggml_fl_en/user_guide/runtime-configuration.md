# Runtime configuration

The FlagOS backend and its provider plugins are configured entirely through environment variables, so stock `llama.cpp` binaries need no patches. Core switches apply to `libggml-fl.so` itself; provider switches apply to a single vendor plugin.

## Core switches

These variables control `libggml-fl.so`, the shared L0 runtime core.

| Variable | Values | Effect |
| --- | --- | --- |
| `GGML_BACKEND_PATH` | `/path/to/libggml-fl.so` | Tells stock `llama.cpp` to dynamically load the FlagOS backend. |
| `GGML_FLAGOS_PROVIDER_PATH` | `/path/to/libflagos-provider-*.{so,dylib}` | Global plugin path override (no fallback; per-provider overrides below take precedence). |
| `GGML_FLAGOS_DISABLE_OPS` | `OP1[,OP2,...]` | Refuse named ggml ops (e.g. `FLASH_ATTN_EXT`) so the scheduler leaves them on CPU. |
| `GGML_FLAGOS_PLAN` | `uid-trust` (default) \| `none` | Control 1-slot compiled graph plan caching (deprecated fallback: `FLAGOS_SPACEMIT_PLAN`, warns once). |
| `GGML_FLAGOS_STATS` | `<path>` \| `-` \| `1` | Emit lightweight per-graph JSON execution counters at process exit (including `graph_captures` and `graph_replays`; does not disable CoreX graph capture). |
| `GGML_FLAGOS_OP_STATS` | `<path>` \| `-` \| `1` | Emit per-op JSON execution counters at exit (enables per-step GPU `cuEvent` timing on Iluvatar, which disables CoreX graph capture). |
| `GGML_FLAGOS_TRACE_LAUNCH` | `1` | Log each dispatched step and launch status. |
| `GGML_FLAGOS_SYNC_LAUNCH` | `1` | Execute and synchronize one step per launch (for isolation/debugging). |

## Provider switches

Each provider plugin reads its own variables. Per-provider plugin path overrides take precedence over `GGML_FLAGOS_PROVIDER_PATH`.

### SpacemiT switches

| Variable | Effect |
| --- | --- |
| `FLAGOS_SPACEMIT_DISABLE` | Set to `1` to disable the SpacemiT provider at probe time. |
| `GGML_FLAGOS_SPACEMIT_PROVIDER_PATH` | Override the SpacemiT plugin `.so`/`.dylib` path directly (takes precedence over `GGML_FLAGOS_PROVIDER_PATH`). |
| `GGML_FLAGOS_KERNEL_VARIANTS` | Set to `0` to force portable scalar reference kernels on SpacemiT K3 (to isolate kernel vs. tiling issues). |
| `FLAGOS_SPACEMIT_MM` | Dense matmul scheduling. `fit,staged` (default) enables TCM planning for eligible `Q8_0` prefill. Leave this variable unset for normal use. `split` is a **test-only** option for comparing schedules. |
| `FLAGOS_SPACEMIT_ARGSORT_STATS` | Optional routing diagnostics. Use `stderr`, `-` or `1` for standard error, or a file path to append. Streams share counters, which flush on stream destruction. Leave unset for timing. |
| `FLAGOS_SPACEMIT_DENSE_Q4_0` | Dense `Q4_0` route: `f16` (default, FP16 prefill from 16 rows), `f16:<rows>` (`1..4096`), or `int8`. |
| `FLAGOS_SPACEMIT_DENSE_Q4_1` | Dense `Q4_1` (`K % 256 == 0`) layout/route: `f16` (default, lossless `q4_1_min_32x256` with FP16 from 16 rows), `f16:<rows>`, `int8`, or `q8` (legacy `q4_1_q8_0_32x32`). |
| `FLAGOS_SPACEMIT_DENSE_Q4_K` | 2-D `Q4_K` execution route (`Q41Block<32, 32, 2>`): `f16` (default, FP16 prefill from 16 rows), `f16:<rows>`, `int8`, or `off` (setting `off` also moves 3-D `Q4_K` experts to CPU). |
| `FLAGOS_SPACEMIT_Q4_K_LAYOUT` | 3-D `Q4_K` MoE expert layout: `native` (default, lossless `q4_k_native_32x256`) or `q41` (legacy lossy `Q41Block<32, 32, 2>`). |
| `FLAGOS_SPACEMIT_EXPERT_Q4_0` | 3-D `Q4_0` MoE expert layout/route: `m8` (default, signed `q4_0s_32x256`) or `plain` (`q4_0_32x256`). |
| `FLAGOS_SPACEMIT_ROUTER` | `F32` MoE router weight layout: `q8` (default, quantized to `Q8_0` at load) or `f32` (plain `F32`). |
| `FLAGOS_SPACEMIT_Q6_COMPACT` | Lossless compact `Q6_K` LM-head layout: `auto` (default, `output.weight` / `token_embd.weight` or `N >= 32768`), `all`, or `off`. |
| `FLAGOS_SPACEMIT_BF16` | 2-D `BF16` matmul route (`bf16_32x8`): `ime2` (default, `vfwmadot` IME2 prefill + RVV decode), `rvv`, or `ref`. |
| `FLAGOS_SPACEMIT_GDN_CHUNK` | `GATED_DELTA_NET` prefill chunk-32 IME2 mode: `c_qk` (default, `2^11` scaled Q/K residual), `c_s`, `d_qks`, or `off` (RVV delayed-update). |
| `FLAGOS_SPACEMIT_INDEXER` | `LIGHTNING_INDEXER` route: `ime2` (default, head-folded IME2), `rvv`, or `ref`. |
| `FLAGOS_SPACEMIT_HC` | `DSV4_HC_PRE` / `DSV4_HC_POST` RVV path: `opt` / `128` (default), `opt256` / `256`, or `legacy` / `64`. |
| `FLAGOS_SPACEMIT_TOP_K` | `TOP_K` / `TOP_K_MASK` route: `rvv` / `on` (default) or `ref` / `off`. |
| `FLAGOS_SPACEMIT_QSA_KV_ROWS` | `FLASH_ATTN_EXT` `kv_rows` policy: `qsa` (default, QSA custom `kv_rows` only; preserves dense unified-KV `llama-server` parity), `supported`, `all`, or `off`. |
| `FLAGOS_SPACEMIT_F16_ROUTE` | Dense FP16 matmul route: `auto` (default, 1-step direct FP32 for `K < 2048`), `pairs`, `plain`, or `direct`. |
| `FLAGOS_SPACEMIT_RMS_NORM_MUL` | Fused `RMS_NORM+MUL` pass: `on` (default) or `off`. |

### Iluvatar switches

| Variable | Effect |
| --- | --- |
| `FLAGOS_ILUVATAR_DISABLE` | Set to `1` to disable the Iluvatar provider at probe time. |
| `GGML_FLAGOS_ILUVATAR_PROVIDER_PATH` | Override the Iluvatar plugin `.so`/`.dylib` path directly (takes precedence over `GGML_FLAGOS_PROVIDER_PATH`). |
| `GGML_FLAGOS_KERNEL_DIR` | Directory containing `manifest.json` (`schema_version: 2`, directly or under `iluvatar/<arch>/`). |
| `GGML_FLAGOS_AUTOTUNE` | Runtime `cuEvent` multi-config autotuner: `auto` (default), `on`, or `off`. |
| `GGML_FLAGOS_AUTOTUNE_CACHE` | Optional file path to load/save versioned (`v2\|<arch>\|<bundle>\|<group>\|<shape>\|<stride>`) runtime autotuner winners across runs. |
| `GGML_FLAGOS_GRAPH_CAPTURE` | CoreX graph capture mode: `auto` (default, hit-gated), `on`, or `off`. |
| `FLAGOS_ILUVATAR_REPACK` | Set to `0`/`off`/`false` to disable load-time `Q4_0`/`Q8_0` split weight repacking (falls back to CPU for quantized weights). |
| `GGML_FLAGOS_ROPE_MAX_POS` | Override precomputed RoPE cos/sin table length: integer `64..131072` (default `65536` on BI-V150; `16384` on mock or `< 4 GiB` devices). |
