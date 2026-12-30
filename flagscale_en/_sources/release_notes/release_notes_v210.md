# FlagScale v2.1.0 Release Notes

## New features

- **Training observability** — straggler detection flags lagging nodes (#1215), performance-monitor integration (#1216), and a low-overhead GPU progress heartbeat (#1243).
- **Model support** — Qwen3.5 checkpoint conversion (#1231), Qwen3.5 MoE conversion with uneven pipeline parallelism (#1233), a Qwen3-VL update for the current Megatron-LM-FL (#1235), Orca training features in Qwen-GR00T (#1228), GLM5 training support (#1227), Qwen3.6 LLM and checkpoint conversion (#1273), and DeepSeek-V4 fixes beyond the previous release line (#1232).
- **Plugin and multi-platform architecture** — override plugin upgrade with function-level Megatron-LM-FL overrides and cross-platform device dispatch (#1214), and native Ascend NPU MegatronAdaptor integration (#1226).
- **Checkpoint tooling** — GR00T cross-node checkpoint portability (#1219).
- **VLA serving** — a single `run_serve_vla.py` entrypoint for PI0 / PI0.5 / Qwen-GR00T / GR00T N1.5 (#1225).
- **CI/CD and engineering** — Ascend and MetaX build and test CI (#1250), Tsingmicro TXDA platform (#1254), S5000 image and end-to-end validation (#1260), Hygon BW1000 CI (#1272), Apache 2.0 headers (#1240), and refreshed functional-test golden values (#1244).

### Not part of this release

DeepSeek-V4 (#1195), initial Qwen3.5 support (#1196), the DeepSeek-V3 `--skip-mtp` export (#1202) and the initial unified multi-chip CI (#1209) are already present in the previous release line (`v2.0.0-rc2.post1` / `v2.0.0`) and are not deliverables of this version.

### Multi-platform validation

Validated end-to-end together with Megatron-LM-FL v0.3.0 and TransformerEngine-FL v0.3.0:

| Platform | FlagTree backend | Visible-devices env | Verified |
|----------|------------------|---------------------|----------|
| MetaX | `metax` | `MACA_VISIBLE_DEVICES` | Qwen3 training, 8 cards |
| Hygon | `hcu` | `HIP_VISIBLE_DEVICES` | Qwen3 training, single node |
| Ascend | `ascend` | `ASCEND_RT_VISIBLE_DEVICES` | Qwen3 training, single card and multi-card |
| T-Head PPU | `ppu` | `CUDA_VISIBLE_DEVICES` | Qwen3 training, 8 cards, FlagOS operator stack enabled |

For the step-by-step procedure, see [Multi-Platform Training and Testing](../getting_started/multi-platform-training.md).

## Changed features

- **Training performance** — DeepSeek-V4 TFLOPs accounting (#1230), a DualPipeV scheduling fix (#1207), and a lower PI0.5 pretrained-loading memory peak (#1221).
