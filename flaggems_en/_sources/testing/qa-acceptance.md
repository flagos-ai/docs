# QA Acceptance Testing

`.github/workflows/ops-test.yaml` is *FlagGems*' full-range operator QA acceptance workflow. It runs the accuracy and performance test suite across every supported hardware backend and uploads the results to the op-monitor dashboard.

## 1. Test environment

Each backend runs inside a dedicated container on a self-hosted runner with real accelerator hardware. The backends currently enabled in `.github/configs/backends/config.yaml` are:

| Config (`name`) | Vendor | Container image |
| --- | --- | --- |
| `H800` | Nvidia | `flagos-runtime-nvidia-cuda13.3` |
| `910B` | Ascend | `flagos-runtime-ascend-cann9.0.0` |
| `C550` | Metax | `flagos-runtime-metax-maca3.8.1.3` |
| `BW1000` | Hygon | `flagos-runtime-hygon-dtk26.04` |
| `MTT-S5000` | MThreads | `flagos-runtime-mthreads-musa5.2.0` |
| `BI-V150` | Iluvatar | `flaggems-test-iluvatar-bi-v150` |
| `PPU-ZW810E` | THead | `flaggems-test-thead-ppu-zw810e` |
| `MLU590-M9DE` | Cambricon | `flaggems-test-cambricon-mlu590-m9de` |
| `P800` | KunLunXin | `flaggems-test-kunlunxin-p800` |
| `W7900D` | AMD | `flaggems-test-amd-w7900d` |
| `S60` | Enflame | `vllm0.24.0-enflame-tops1.10.6` |
| `TX8110` (disabled) | TsingMicro | `flaggems-test-tsingmicro-tx8110` |

Inside the container, the workflow installs *FlagGems* with the `test` extra (`pip install .[test]`).

## 2. Test configuration

`.github/configs/backends/config.yaml` lists every backend and whether it is `enabled`. The workflow's `prepare` job reads this file and builds the job matrix from it.

Each backend's config file (`.github/configs/backends/<NAME>.yaml`) sets:
- `runner_labels`: the self-hosted runner label the job is pinned to.
- `container_volumes` / `container_options`: host mounts and container flags such as `--privileged`, `--ipc=host`, and the vendor device flag.
- `test_gpus` / `force_test_gpus`: which device IDs to test.
- `gpu_check_script`: a per-vendor script that waits for a device with enough free memory.
- `output_base_dir`: where result archives are written on the runner host.

## 3. Reproducing a run locally

Install *FlagGems* with the `test` extra on your target hardware, then run:

```bash
pytest tests/ -m <operator_mark> --record json --output /tmp/results.json
```

For benchmark runs:

```bash
pytest benchmark/ -m <operator_mark> --level core --record json --output /tmp/bench.json
```

Use `tools/run_tests.py` to replicate the full matrix run for one operator:

```bash
python tools/run_tests.py --ops softmax --gpus 0
```
