# FlagScale v2.2.0 Release Notes

This page is compiled from the `v2.1.0...v2.2.0` commit set: no feature-proposal document covers this version, and the release manifest for this line pins FlagScale at `v2.2.0`.

## Added features

- **Offline training operator profiling** — profile the operators a training run executes without a live serving path (#1310).
- **Packed SFT through contiguous context parallelism** — DeepSeek V4 packed SFT runs through contiguous CP (#1343), with step-local pack ordering and per-stage recompute (#1349).
- **Text-only and multimodal SFT** — pure-text Qwen SFT (#1335) and a sensing image reader for QwenVL (#1328).
- **TransformerEngine enablement** — the training path can run with TransformerEngine enabled (#1346).
- **CPU-side NCCL H1 missing-enter diagnostics** — diagnose NCCL H1 collective mismatches from the CPU side (#1255).
- **Additional CI platforms** — T-Head PPU joins the unified CUDA dependency preparation (#1300), and Iluvatar BI training runs through the shared CI framework (#1322).

## Changed features

- **Checkpointing** — process heartbeat no longer reports false positives while a checkpoint is being written (#1268).
- **Diagnostics lifecycle** — diagnostics stop cleanly instead of leaving the stop path half-applied (#1271).
- **MetaX** — corrected argument handling for the MetaX backend (#1296).
- **FlagCX** — corrected non-heterogeneous initialisation (#1303).
- **Qwen3.5 training** — fixed text-only batch unpacking (#1317).
- **Pipeline parallelism** — corrected VPP FLOP accounting (#1341).
- **DeepSeek V4 validation** — refreshed the A100 golden loss values (#1324).
- **Security** — fixed an aiohttp vulnerability (#1332).
- **CI** — unified dependency-coupled CI across accelerator platforms (#1285), uploaded dependency artifacts for fork pull requests (#1298), removed duplicate per-platform triggers (#1307), added selective platform CI with a merge gate and reporting (#1309), and unified the test policy with affected routing and execution evidence gates (#1315).
