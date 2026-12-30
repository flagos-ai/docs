# FlagOSTune 用户手册

FlagOSTune 是面向 Triton 算子的自动调优工具，旨在**扩大配置搜索空间、降低调优开销、提升算子执行性能**。当前已支持 Nvidia、摩尔线程、沐曦、昇腾、平头哥和海光架构。

## **应用场景**

大模型推理过程中，批大小和序列长度的动态变化带来多样化的算子输入形状，不同硬件平台的最优配置也存在差异。

FlagOSTune 通过**性能预测与智能搜索**，在更大的配置空间中寻找低延迟配置，同时减少候选配置的编译和实测次数，缩短首次调优时间。

## **整体架构**

采用**离线模型训练 \+ 在线智能搜索**的两阶段调优架构。FlagTree 基于设备实测数据训练 XGBoost 排序模型，在线结合模型推荐与遗传算法探索高性能配置，最终由 FlagGems/Flagems\-vllm算子库缓存实测最优配置，供后续调用复用。

如果目标平台和算子已有匹配的模型，可以跳过图中的离线训练阶段，直接启用在线调优。下面以 FlagGems 为例，介绍如何加载已发布的模型并验证调优是否生效。

```{mermaid}
flowchart TB
  subgraph OFF["离线训练 · 基于实测数据学习配置性能规律"]
    direction LR
    A["配置采集<br/>记录实测延迟"] --> B["组内排序<br/>同一输入下比较"] --> C["模型训练<br/>XGBoost 排序"] --> D["模型发布<br/>按平台与算子变体分发"]
  end
  M(["排序模型<br/>按需下载到 ~/.flagtree/flagtune_models"])
  C --> M
  subgraph ON["在线调优 · 缓存未命中时触发智能搜索"]
    direction LR
    E["首批实测<br/>缩小候选配置集合"] --> F["遗传搜索<br/>生成新配置并补测"] --> G["选优与缓存<br/>复用实测最优配置"]
  end
  M -->|"模型推荐 Top-K 候选"| E
  E -.->|"首批实测结果参与最终选优"| G
  G -.->|"缓存命中"| H["缓存命中<br/>后续调用复用已调优配置"]
```

# 启用 FlagTune 并运行在线推理

以下示例使用 NVIDIA H20 和 BF16 标量乘法。请在已安装 PyTorch、FlagGems 和支持 `triton.flagtune` 的 FlagTree 环境中运行。先检查模型依赖和当前设备。

```bash
python - <<'PY'
import flag_gems, numpy, sklearn, torch, xgboost, yaml
from triton.flagtune import __version__
print("FlagTune", __version__, "device", flag_gems.device)
PY
```

若无法导入 `triton.flagtune`，请先确认当前 Python 环境使用的是支持 FlagTune 的 FlagTree 版本。已安装 FlagTree 的 Python 3\.12 环境可用以下命令补齐模型依赖。

```bash
python -m pip install "numpy>=1.26.4" "PyYAML>=6" \
  "scikit-learn>=1.4,<2" "xgboost==3.3.0"
```

## 调用已适配的算子

将下列代码保存为 `infer.py`。`use_gems` 让上下文中的 `torch.mul` 使用 FlagGems 实现，原有的 PyTorch 调用方式保持不变。

```python
import torch
import flag_gems

x = torch.randn(32768, device=flag_gems.device, dtype=torch.bfloat16)
reference = torch.mul(x, 1.25)

with flag_gems.use_gems(include=["mul"]):
    y = torch.mul(x, 1.25)

torch.testing.assert_close(y, reference)
print("PASS", y.shape, y.dtype)
```

在启动 Python 前启用模型调优。第一次验证时使用独立的调优缓存，便于观察模型加载过程。

```bash
export USE_FLAGTUNE=1
export USE_FLAGTUNE_COST_MODEL=1
FLAGGEMS_DB_URL="sqlite:///$(mktemp -d)/check.db" python infer.py
```

首次运行时，FlagGems 按设备、算子变体和张量类型匹配模型，按需下载到 `~/.flagtree/flagtune_models`。日志中的 `Model loaded` 表示模型已加载，`PASS` 表示输出与 PyTorch 一致。

调优时，XGBoost 对候选配置排序，遗传算法根据首批实测结果补充候选。FlagGems 缓存实测延迟最低的配置。日常运行可直接执行 `python infer.py`，后续调用命中相同的调优缓存时直接复用配置。

## 选择调优模式

日常使用推荐自动模式。执行 `unset USE_FLAGTUNE USE_FLAGTUNE_COST_MODEL` 后重新启动应用即可恢复默认设置。验证部署时将两个开关都设为 `1`，可直接查看模型加载错误。

|**USE\_FLAGTUNE**|**USE\_FLAGTUNE\_COST\_MODEL**|**已接入模型的内核**|**仅支持扩展搜索的内核**|
|---|---|---|---|
|未设置|未设置|自动尝试模型|默认搜索空间|
|未设置|0|扩展搜索空间全量调优|默认搜索空间|
|未设置|1|要求使用模型|默认搜索空间|
|1|未设置|自动尝试模型|扩展搜索空间|
|1|1|要求使用模型|扩展搜索空间|
|1|0|扩展搜索空间全量调优|扩展搜索空间|
|0|任意|默认搜索空间|默认搜索空间|

自动模式下出现 `AUTO fallback` 时，可从日志中的 `reason` 和 `fallback_mode` 查看原因和实际使用的模式。若只想为部分算子开启扩展搜索，取消设置 `USE_FLAGTUNE`，再设置 `FLAGTUNE_INCLUDE=mm,mul`，也可在首次调用算子前执行 `flag_gems.flagtune(include=["mm", "mul"])`。已接入模型的内核仍由模型开关控制。

# 已适配的算子与平台

下表列出已发布 Cost Model 的算子及其复用路径。FlagGems\-vLLM 提供的 `w8a8_block_matmul` 使用相同的调优开关，表中箭头表示量化输入与输出的数据类型。

|**硬件平台**|**FlagGems 算子**|**FlagGems\-vLLM · W8A8**|
|---|---|---|
|NVIDIA H20|MM、MUL。Router GEMM 部分路径复用 MM|FP8 → FP16|
|沐曦 MetaX C550|MM、BMM、ADDMM、BADDBMM、MV、Router GEMM、MUL|INT8 → FP16|
|海光 Hygon BW|MM、BMM、ADDMM、BADDBMM、MV、Router GEMM、MUL|INT8 → FP16|
|摩尔线程 MTT S5000|MM、BMM、ADDMM、BADDBMM、MV、Router GEMM、MUL|FP8 → FP16|
|平头哥 PPU\-ZW810E|MM、BMM、ADDMM、BADDBMM、MV、Router GEMM、MUL|INT8 → FP16|
|昇腾 910C|MM、BMM、ADDMM、BADDBMM、MV、Router GEMM、MUL|INT8 → BF16|

**平头哥 PPU\-ZW810E** 的 ADDMM、MV 和 Router GEMM 复用 MM 调优路径，BADDBMM 复用 BMM。

**昇腾 910C** 的 MUL 模型覆盖 `broadcast_tiled` 广播路径。调用 W8A8 时，设置 `output_dtype=torch.bfloat16` 以匹配已发布的模型。

**调优时间与执行性能**　确认平台和算子支持 Cost Model 后，可以分别评估首次搜索配置的耗时，以及命中缓存后算子的执行速度。

**调优加速比** = 扩展搜索空间全量调优耗时 ÷ Cost Model 调优耗时。高于 1× 表示调优时间缩短。

|**算子**|**C550**|**海光 BW**|**S5000**|**ZW810E**|**910C**|
|---|---|---|---|---|---|
|MM|7\.23×|6\.03×|5\.91×|39\.04×|3\.84×|
|BMM|1\.39×|1\.78×|6\.88×|7\.10×|2\.77×|
|ADDMM|3\.63×|2\.50×|11\.92×|4\.80×|6\.03×|
|BADDBMM|2\.05×|8\.38×|13\.42×|6\.17×|2\.74×|
|MV|4\.64×|12\.03×|4\.38×|6\.74×|4\.19×|
|Router GEMM|7\.39×|1\.08×|4\.71×|4\.66×|66\.18×|
|MUL|9\.38×|8\.38×|13\.41×|14\.10×|5\.18×|
|W8A8 Block Matmul|6\.145×|3\.67×|4\.59×|2\.64×|7\.64×|

**Cost Model / 扩展空间执行性能比** = 全量调优所选配置的执行延迟 ÷ Cost Model 所选配置的执行延迟 × 100%。以扩展搜索空间全量调优为基准，100\.00% 表示两者性能相当，高于 100\.00% 表示 Cost Model 所选配置执行更快。

|**算子**|**C550**|**海光 BW**|**S5000**|**ZW810E**|**910C**|
|---|---|---|---|---|---|
|MM|100\.04%|99\.98%|99\.70%|95\.00%|100\.25%|
|BMM|100\.07%|100\.30%|100\.40%|99\.90%|100\.07%|
|ADDMM|99\.87%|99\.90%|100\.40%|99\.70%|99\.94%|
|BADDBMM|99\.98%|99\.90%|101\.40%|99\.90%|99\.95%|
|MV|99\.93%|99\.94%|107\.10%|93\.60%|99\.98%|
|Router GEMM|99\.88%|99\.80%|101\.30%|99\.60%|100\.03%|
|MUL|99\.60%|99\.50%|100\.20%|100\.00%|98\.74%|
|W8A8 Block Matmul|99\.90%|99\.50%|100\.50%|100\.00%|100\.11%|

# 在已适配的 kernel 上替代 `triton.autotune`

两种接入方式任选其一。独立 Triton 内核使用 `@flagtune`，由模型筛选候选配置，再交给 Triton 实测。FlagGems 内核使用 `@libtuner`，可复用算子库的扩展搜索空间、遗传搜索和持久化缓存。以下两种写法均以 NVIDIA H20 上的 BF16 标量乘法为例。

## 在独立 Triton 内核中使用 `@flagtune`

保留原有的 `configs`、`key` 和 `@triton.jit`，将 `@triton.autotune` 换成 `@flagtune`，并填写模型对应的 `op_id` 和 `variant`。示例使用 `flaggems/mul` 的 `scalar` 模型。将代码保存到 FlagGems 仓库根目录的 `mul_kernel.py`。

```python
import torch
import triton
import triton.language as tl
from triton.flagtune import flagtune

configs = [
    triton.Config({"BLOCK_SIZE": b}, num_warps=w, num_stages=1)
    for b in (128, 256, 512, 1024, 2048, 4096)
    for w in (1, 2, 4, 8)
]

@flagtune(configs=configs, key=["n_elements"],
          op_id="flaggems/mul", variant="scalar")
@triton.jit
def mul_scalar(x, y, factor, n_elements, BLOCK_SIZE: tl.constexpr):
    i = tl.program_id(0) * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = i < n_elements
    v = tl.load(x + i, mask=mask, other=0.0)
    tl.store(y + i, v.to(tl.float32) * factor, mask=mask)

x = torch.randn(32768, device="cuda", dtype=torch.bfloat16)
y = torch.empty_like(x)
grid = lambda meta: (triton.cdiv(x.numel(), meta["BLOCK_SIZE"]),)
mul_scalar[grid](x, y, 1.25, x.numel())
torch.testing.assert_close(y, x * 1.25)
print(mul_scalar.best_config)
```

独立 Triton 内核使用 `FLAGTUNE_ENABLE` 开关，无需设置 FlagGems 的 `USE_FLAGTUNE`。在 FlagGems 仓库根目录执行以下命令，指定随仓库发布的模型清单。

```bash
FLAGTUNE_ENABLE=1 FLAGTUNE_TOP_K=10 \
FLAGTUNE_LOCAL_MANIFEST="$PWD/src/flag_gems/flagtune/inference/manifest.json" \
FLAGTUNE_MODEL_DOWNLOAD_LATEST=1 python mul_kernel.py
```

模型按内核参数名读取 `n_elements`，并根据输入、输出张量匹配 `bf16-bf16`。装饰器从 24 组配置中选出预测排名前 10 的配置交给 Triton 实测，程序打印最终配置。将 `FLAGTUNE_ENABLE` 设为 `0` 即可恢复常规 Triton 调优。

## 在 FlagGems 中使用 `@libtuner`

将第 3\.1 节的 `mul_kernel.py` 复制为 `mul_libtuner.py`。把 `from triton.flagtune import flagtune` 替换为 `from flag_gems.utils import libentry, libtuner`，再用以下代码替换从 `@flagtune` 到内核函数末尾的部分。

```python
@libentry()
@libtuner(
    configs=configs,
    key=["n_elements"],
    policy="flagtune",
    flagtune_op_name="mul",
    flagtune_expand_op_name="mul",
    flagtune_op_id="flaggems/mul",
    flagtune_variant="scalar",
)
@triton.jit
def mul_scalar(x, y, factor, n_elements, BLOCK_SIZE: tl.constexpr):
    i = tl.program_id(0) * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = i < n_elements
    v = tl.load(x + i, mask=mask, other=0.0)
    tl.store(y + i, v.to(tl.float32) * factor, mask=mask)
```

外层的 `@libentry()` 在调用时应用第 1 节的调优开关。`@libtuner` 通过 `policy="flagtune"` 选择调优策略。`flagtune_op_name` 指定算子，`flagtune_expand_op_name` 指定扩展搜索空间，两者同名时可省略后者。`flagtune_op_id` 和 `flagtune_variant` 对应第 3\.1 节的 `op_id` 和 `variant`。

保留原有的内核调用和结果校验，将最后一行改为 `print(mul_scalar.fn.best_config)`，从 `@libentry()` 包装的调优器读取配置。在 FlagGems 仓库根目录运行以下命令。

```bash
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=1 \
python mul_libtuner.py
```

`configs` 提供默认配置。启用模型后，FlagGems 在 MUL 的扩展搜索空间中结合 XGBoost 排序和遗传搜索进行调优，候选范围不再局限于示例中的 24 组配置。程序打印实测最快的配置，后续调用命中缓存时直接复用。

# 离线训练与本地部署

需要为业务输入重新训练模型时，在目标设备上采集配置延迟。本节沿用 H20 上的 BF16 标量乘法。将 `infer.py` 放在 FlagGems 仓库根目录，并在该目录的同一个 Bash 会话中依次执行以下命令。

## 准备训练输入

`train.yaml` 列出需要调优的输入形状。以下四组长度用于验证训练流程。正式训练时替换为业务中的典型形状。

```bash
export PYTHONPATH="$PWD/src${PYTHONPATH:+:$PYTHONPATH}"
ft=src/flag_gems/flagtune/offline
cfg="$ft/contracts/configs/mul_flagtune_configs.yaml"
work=$(mktemp -d "$PWD/flagtune.XXXXXX")
mkdir -p "$work/packages"
echo "$work"

cat > "$work/train.yaml" <<'YAML'
mul:
  shape_spec: [kind, lhs_shape]
  shapes:
    - [scalar, [4096]]
    - [scalar, [16384]]
    - [scalar, [65536]]
    - [scalar, [262144]]
YAML
```

## 采集数据并训练模型

```bash
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=0 \
python "$ft/cli/train.py" \
  --shape-config "$work/train.yaml" --flagtune-config "$cfg" \
  --variant scalar --dtypes bfloat16 --parallel 1 \
  --model-version 1.0.0 --output "$work/train"
```

`--parallel 1` 使用一张卡。训练程序遍历扩展搜索空间，按输入形状对实测延迟分组，训练 XGBoost 排序模型。可在训练命令末尾添加 `--dry-run` 预览采集计划。训练完成后，终端显示训练目录和子模型 `model.tar.gz` 的路径。训练目录下的 `manifest.json` 记录样本数和训练结果。

## 打包并加载本地模型

```bash
python "$ft/cli/package.py" \
  --model "$work"/train/*/flaggems/mul/scalar/bf16-bf16/model.tar.gz \
  --output "$work/packages/nvidia-h20_v1.0.0.tar.gz"

export FLAGTUNE_MODEL_DIR="$work/packages"
export FLAGTUNE_MODEL_VERSION=1.0.0
export FLAGTUNE_DISABLE_REMOTE=1
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=1 \
FLAGGEMS_DB_URL="sqlite:///$work/local.db" python infer.py
```

`FLAGTUNE_MODEL_DIR` 指向平台包所在目录。平台包按 `<平台标识>_v<版本号>.tar.gz` 命名，版本与训练参数一致。示例用未参与训练的长度 32,768 验证本地模型。确认日志出现 `Model loaded`、`version=1.0.0`，且程序输出 `PASS`。

此示例的平台包仅含 MUL 标量乘法模型。验证完成后，清除本地设置并重启应用，即可恢复自动选用已发布模型。

```bash
unset FLAGTUNE_MODEL_DIR FLAGTUNE_MODEL_VERSION FLAGTUNE_DISABLE_REMOTE
unset USE_FLAGTUNE USE_FLAGTUNE_COST_MODEL
```

切换训练算子时，同时更换输入清单和训练配置。FlagGems 随附 MUL、Hopper MM 和 MetaX MM 的训练配置，位于 `src/flag_gems/flagtune/offline/contracts/configs/`。MUL 的二维广播使用 `--variant broadcast_2d`，MM 可按输入形状自动选择内核变体。



