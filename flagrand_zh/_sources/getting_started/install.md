# 安装 FlagRAND

请先阅读[环境要求](requirements.md)。安装方式跟随厂商软件栈：加速卡镜像提供硬件运行时，
FlagRAND 在它旁边从源码安装。

## 步骤

1. 克隆仓库

   ```{code-block} shell
   git clone https://github.com/flagos-ai/FlagRAND.git
   cd FlagRAND
   git rev-parse HEAD
   ```

   记录该 commit。验收结果只有和产生它的源码版本一起才有意义。

2. 以开发模式安装并带上开发工具

   ```{code-block} shell
   python -m pip install -e ".[dev]"
   ```

   在已准备好的加速卡环境中，只安装镜像未提供的内容：

   ```{code-block} shell
   python -m pip install -e ".[test]"
   ```

3. 按后端追加携带第三方包的 extra

   ```{code-block} shell
   python -m pip install -e ".[test,thead]"
   ```

   各 extra 的含义：

   | Extra | 增加的内容 | 说明 |
   | --- | --- | --- |
   | `nvidia` | 无 | CUDA 镜像提供 torch 与 Triton |
   | `ascend` | 无 | CANN 镜像提供 torch、`torch-npu` 与 Triton |
   | `hygon` | 无 | DTK 镜像提供 torch 与 Triton HIP 后端 |
   | `metax` | 无 | MACA 镜像提供 torch、Triton 与 mcRAND |
   | `iluvatar` | `ninja>=1.11`、`numpy<2`、`setuptools>=68` | CoreX 镜像 |
   | `thead` | `ninja>=1.11`、`setuptools>=68` | PPU SDK |
   | `ppu` | 与 `thead` 相同 | 为使用设备名的既有安装保留 |
   | `test` | `numpy`、`PyYAML`、`pytest` | 验收 runner |
   | `dev` | 在 `test` 之上加 `black`、`build`、`flake8`、`isort`、`pre-commit`、`twine` | 贡献代码 |

   使用 uv 时，装到已经带了厂商 torch 的解释器中：

   ```{code-block} shell
   uv pip install --python "$(command -v python3)" -e '.[test,iluvatar]'
   ```

4. 或者让 `setup.sh` 按 `conf/backends.yaml` 建立环境

   ```{code-block} shell
   ./setup.sh thead
   ```

   `setup.sh` 接受后端名：`nvidia`、`hygon`、`metax`、`iluvatar`、`thead` 或
   `ascend-cann900`。对 `nvidia`、`hygon` 和 `metax`，它创建继承 system site packages
   的虚拟环境，容器里的 torch、Triton 与原生随机数库因此保持原样。在 NVIDIA 上，
   `FLAGRAND_SYSTEM_PYTHON` 用于选择被继承的解释器。

5. 加载后端环境并检查设备

   ```{code-block} shell
   source scripts/ci/backend_env.sh thead
   bash tools/gpu_check_thead.sh
   ```

   检查脚本名跟随后端：`tools/gpu_check_nvidia.sh`、`tools/gpu_check_iluvatar.sh`、
   `tools/gpu_check_ascend.sh`、`tools/gpu_check_metax.sh`、`tools/gpu_check_hygon.sh`。

6. 验证导入与所选后端

   ```{code-block} python
   import flagrand
   from flagrand.runtime import current_vendor

   print(flagrand.__version__)
   print(current_vendor())
   ```

7. 运行一个算子

   ```{code-block} python
   import torch
   from flagrand import curand

   generator = curand.create_generator("philox", seed=20261020)
   out = torch.empty(1024, dtype=torch.int32, device="cuda")
   curand.generate(generator, out)
   print(out[:4])
   ```

   CUDA 系与 HIP 系后端使用 `cuda` 设备命名空间；其他后端在各自 torch 构建导出的设备
   命名空间上分配张量。

## 离线与纯源码使用

无法联网的节点可以把 `src` 放进 `PYTHONPATH`，不安装包直接运行：

```{code-block} shell
export PYTHONPATH=/path/to/FlagRAND/src
python -c 'import flagrand; from flagrand.runtime import current_vendor; print(current_vendor())'
```

离线交付需要整个仓库而不只是 `src`，因为 runner 还会用到 `benchmark`、`conf`、`scripts`、
`tests` 和 `tools`。

## 下一步

- [硬件验收](hardware-acceptance.md) 执行正确性与性能矩阵并校验 `summary.json`。
- [API](../user_guide/api.md) 说明公共 Host API 接口。
