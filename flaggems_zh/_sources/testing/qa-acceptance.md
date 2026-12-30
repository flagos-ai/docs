# QA 验收测试

`.github/workflows/ops-test.yaml` 是 *FlagGems* 的全量程算子 QA 验收工作流。
它会在每个支持的硬件后端上运行精度与性能测试套件，
并将结果上传到 op-monitor 仪表盘。

## 1. 测试环境

每个后端都运行在配备真实加速器硬件的自托管 runner 上的专用容器中。
当前在 `.github/configs/backends/config.yaml` 中启用的后端有：

| 配置名（`name`） | 厂商 | 容器镜像 |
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
| `TX8110`（已禁用） | TsingMicro | `flaggems-test-tsingmicro-tx8110` |

容器内，工作流会安装带 `test` 附加项（`pip install .[test]`）的 *FlagGems*。

## 2. 测试配置

`.github/configs/backends/config.yaml` 列出了每个后端及其是否 `enabled`。
工作流的 `prepare` 任务读取该文件并据此构建任务矩阵。

每个后端的配置文件（`.github/configs/backends/<NAME>.yaml`）设置以下内容：
- `runner_labels`：任务绑定的自托管 runner 标签。
- `container_volumes` / `container_options`：宿主机挂载和容器参数，
  例如 `--privileged`、`--ipc=host` 以及厂商设备参数。
- `test_gpus` / `force_test_gpus`：要测试的设备 ID。
- `gpu_check_script`：等待出现一块有足够空闲显存的设备的厂商专用脚本。
- `output_base_dir`：结果归档在 runner 宿主机上的写入位置。

## 3. 在本地复现一次运行

在目标硬件上安装带 `test` 附加项的 *FlagGems*，然后运行：

```bash
pytest tests/ -m <operator_mark> --record json --output /tmp/results.json
```

benchmark 运行：

```bash
pytest benchmark/ -m <operator_mark> --level core --record json --output /tmp/bench.json
```

使用 `tools/run_tests.py` 复现单个算子的完整矩阵运行：

```bash
python tools/run_tests.py --ops softmax --gpus 0
```
