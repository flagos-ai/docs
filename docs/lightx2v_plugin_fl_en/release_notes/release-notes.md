# Release Notes

## v0.1.0

First version of lightx2v-plugin-FL, described in its own README as an **MVP skeleton**: the wiring, the registration surface and the torch fallbacks are complete and the FlagGems calls are used wherever the FlagGems API exposes the needed symbol.

### Implemented

- **`flagos` meta-platform** — one `PLATFORM` backend covering every chip FlagOS supports, registered as `flagos` with `fl` as an alias, in place of a per-chip operator directory.
- **FlagOS delegation** — compute is delegated to FlagGems (Triton kernels, vendor auto-detected) and collectives to FlagCX (`flagcx` `ProcessGroup` backend), with a torch-only path when either is absent.
- **Two activation paths** — the `lightx2v.platform_plugins` entry-point group (`flagos = "lightx2v_fl:register"`), which upstream `set_ai_device()` already scans, plus a zero-upstream-change fallback that imports the plugin before LightX2V.
- **Snapshot-safe registration** — operators register into the final `lightx2v.utils.registry_factory` tables, so they are unaffected by the one-shot `merge()` copy of the `PLATFORM_*` staging tables; the device registers eagerly into `PLATFORM_DEVICE_REGISTER` because `set_ai_device()` looks it up before that merge.
- **Seven operator keys** — `flagos_flash_attn`, `flagos`, `flagos-fp8`, `flagos-int8`, `flagos_rms_norm`, `flagos_layer_norm`, `flagos_rope`, spanning attention, linear (bf16/fp16, fp8 and int8 per-channel), RMSNorm, LayerNorm and interleaved RoPE.
- **Torch fallback everywhere** — no operator can break `import`; every FlagGems call is wrapped, and the attention and RoPE paths report the backend they chose.
- **Optional global aten patching** — `LIGHTX2V_FL_GLOBAL_GEMS` lowers generic torch ops (softmax, elementwise, reductions) to FlagGems, with `LIGHTX2V_FL_GEMS_UNUSED` to exclude ops that regress.
- **Device and communication selection** — torch-device detection via FlagGems with a direct probe fallback; `cpu:gloo,<dev>:flagcx` when FlagCX is importable, vendor-native CCL otherwise, and `LIGHTX2V_FL_DISABLE_FLAGCX` to force the latter.
- **Two bundled configs** — `wan_t2v_flagos.json` (unquantised WAN 2.1 text-to-video) and `wan_t2v_flagos_fp8.json` (fp8 per-channel, CPU offload, lazy load).
- **Reference build recipe** — `Dockerfile_ppu_flagos` for PPU-ZW810E, with pinned LightX2V and optional FlagGems/FlagCX steps.
- **CPU smoke tests** — device registration, all seven op keys, attention fallback against `scaled_dot_product_attention` (`atol=1e-4`), RMSNorm fallback shape.
- **Upstream design note** — the entry-point hook proposal for `ModelTC/LightX2V`, including the timing constraint and test plan.

### Still to validate on real hardware

The plugin is explicit that the following are not yet established by the repository's own tests, which run on CPU and exercise wiring rather than kernels:

- **Per-chip kernel selection.** Which FlagGems symbol resolves for each op family, and whether it is the vendor's best kernel, varies with the installed FlagGems build. The attention module resolves its symbol once at import and probes three different shapes of API; only hardware runs show which one is taken.
- **fp8 / int8 numerical alignment.** The quantised templates dequantise per channel and compute in `float16` before the GEMM. Numerical agreement with the reference quantised path — per-tensor vs per-channel scaling error, `float16` accumulation limits — needs measurement against the vendor implementations.
- **Varlen attention performance.** The varlen path issues one kernel launch per sequence rather than a packed call, so throughput on multi-sequence batches is unmeasured.
- **Multi-rank communication.** The `flagcx` path (`cpu:gloo,<dev>:flagcx`) and the vendor-CCL fallback have not been benchmarked or stress-tested at scale.
- **Global aten patch coverage.** Which generic ops benefit, and which need to be listed in `LIGHTX2V_FL_GEMS_UNUSED`, is model- and chip-dependent.
- **`is_available()` behaviour** across chips whose FlagGems builds differ in what they export (`device`, `vendor_name`, `rms_norm`, `layer_norm`, `apply_rotary_pos_emb`, `ops.attention`).

Any of these can change the effective performance of the backend without changing its API, which is why the version is 0.1.0 and the README calls the repository a skeleton.

- **Release status (release manifest)**
  - The plugin ships Wan T2V configurations and attention, normalization and RoPE dispatch.
- Source: `release/2.3/release-2.3.yaml` and FEP-0143.
- **Known issues**
  - The release record lacks the Qwen-Image-2.1 recipe and device-level quality and generation-time comparisons.
- **Next release**
  - Include the MiniMax-H3 PPU recipe merged after `v0.1.0`.
