# Live Target Schedules & Decision Trees

All tables and Mermaid decision trees below are generated directly from `src/flagmega/compiler/targets/<vendor>/<arch>.toml` (with `extends` bases resolved) at docs build time.

Inspect the same views locally in your terminal:

```sh
flagmega query schedule --target nvidia-sm120 --format table
flagmega query schedule --target nvidia-sm120 --format tree
flagmega query schedule --target nvidia-sm120 --format mermaid
```

| Target | Reference Device | Model | Units | `multi_cta_min_bytes` | Sched | Fusion | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [amd-gfx1100](amd-gfx1100.md) | Radeon PRO W7900 | `simt` | 96 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1100.toml) |
| [amd-gfx1151](amd-gfx1151.md) | Ryzen AI Max+ 395 Radeon 8060S | `simt` | 40 | `-` | 3 | 1 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1151.toml) |
| [amd-gfx1201](amd-gfx1201.md) | Radeon AI PRO R9700 | `simt` | 64 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1201.toml) |
| [ascend-910](ascend-910.md) | Ascend 910B 24 AIC | `npu_tile` | 24 | `-` | 3 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/ascend/c220.toml) |
| [cpu-aarch64](cpu-aarch64.md) | Raspberry Pi 5 Cortex-A76 | `simd` | 4 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/cpu/aarch64.toml) |
| [enflame-gcu400](enflame-gcu400.md) | Four-cluster GCU400 | `npu_tile` | 24 | `-` | 1 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/enflame/gcu400.toml) |
| [espressif-esp32p4](espressif-esp32p4.md) | ESP32-P4 rev. v3.2 with 32 MiB PSRAM | `mcu` | 2 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/espressif/esp32p4.toml) |
| [hexagon-v73](hexagon-v73.md) | Snapdragon X Elite Hexagon | `vliw_dsp` | 1 | `-` | 1 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/hexagon/v73.toml) |
| [hexagon-v81](hexagon-v81.md) | Hexagon V81 on Snapdragon 8 Elite | `vliw_dsp` | 1 | `-` | 1 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/hexagon/v81.toml) |
| [iluvatar-bi-v150](iluvatar-bi-v150.md) | Tiangai 150 | `simt` | - | `-` | 1 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/bi_v150.toml) |
| [iluvatar-mr100](iluvatar-mr100.md) | MR100 TI-MR100-01 | `simt` | - | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/mr100.toml) |
| [listenai-nebula](listenai-nebula.md) | ListenAI Nebula single-core NPU | `npu_tile` | 1 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/listenai/nebula.toml) |
| [nvidia-sm120](nvidia-sm120.md) | RTX 5060 Ti 16 GB | `simt` | 36 | `32768` | 97 | 6 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm120.toml) |
| [nvidia-sm89](nvidia-sm89.md) | RTX 4090 | `simt` | 128 | `-` | 0 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm89.toml) |
| [nvidia-sm90](nvidia-sm90.md) | H800 SXM | `simt` | 132 | `-` | 0 | 1 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm90.toml) |
| [spacemit-k3](spacemit-k3.md) | Key Stone K3 A100 cluster | `simd` | 8 | `-` | 1 | 0 | [toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/spacemit/k3.toml) |
