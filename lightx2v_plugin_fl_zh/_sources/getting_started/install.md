# 安装

共四步：宿主框架、插件、对应芯片的 FlagGems，以及仅在多卡场景需要的 FlagCX。以下命令均取自 `README.md` 或 `Dockerfile_ppu_flagos`。

## 1. 安装 LightX2V

按上游文档针对你的芯片安装。本插件验证过的版本被记录在仓库根目录的 PPU 构建脚本中，为 commit `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a`；在该版本上从源码安装、并保留厂商 torch 栈的做法是：

```{code-block} shell
git clone --recursive https://github.com/ModelTC/LightX2V.git
cd LightX2V
git reset --hard 00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a
git submodule update --init --recursive

# 保留平台镜像自带的 torch 栈
grep -vE '^(sgl-kernel|torch|torchvision|torchaudio)([<=>].*)?$' requirements.txt \
    > /tmp/requirements.no-torch.txt
pip install --no-cache-dir -r /tmp/requirements.no-torch.txt
pip install --no-cache-dir -e . --no-deps
```

## 2. 安装插件

在插件仓库根目录执行：

```{code-block} shell
pip install -e .
# 或者非可编辑安装
pip install .
```

本次安装没有需要解析的运行时依赖，因此 `--no-deps` 并不会改变结果；参考构建脚本加上它只是为了确保不触碰 LightX2V 的环境。

## 3. 安装对应芯片的 FlagGems

FlagGems 按芯片分发构建，请选择与硬件匹配的 extra：

```{code-block} shell
pip install "flag_gems[nvidia]"       # 或 [ascend]、[cambricon]、[metax]、[musa] 等
```

安装后 `import flag_gems` 应能报告设备：

```{code-block} shell
python -c "import flag_gems; print(flag_gems.device, getattr(flag_gems, 'vendor_name', '?'))"
```

```{note}
如果平台镜像中已包含定制的 FlagGems 构建，可跳过本步。
```

## 4. 可选：从源码安装 FlagCX

FlagCX 没有通用的 pip wheel，上游方式是源码构建：

```{code-block} shell
git clone --recursive --branch main https://github.com/flagos-ai/FlagCX.git
cd FlagCX
pip install -v . --no-build-isolation
```

单卡场景可跳过；若平台镜像已注册 `flagcx` 的 torch 后端，也可跳过。缺少 FlagCX 时插件会退回厂商原生集合通信（见[插件工作原理](../overview/how-plugin-works.md)）。

## 5. 验证安装

一次覆盖三个依赖的快速自检：

```{code-block} shell
python - <<'PY'
import torch
print("torch:", torch.__version__)

try:
    import flag_gems
    print("flag_gems:", getattr(flag_gems, "__version__", "unknown"))
    print("flag_gems.device:", getattr(flag_gems, "device", None))
    print("flag_gems.vendor:", getattr(flag_gems, "vendor", None))
except Exception as e:
    print("flag_gems import failed:", repr(e))

try:
    import flagcx
    print("flagcx import: OK")
except Exception as e:
    print("flagcx import failed:", repr(e))

import lightx2v_fl
print("lightx2v-plugin-FL import: OK")
PY
```

正常的安装会打印出具体的 `flag_gems.device`，并以插件的注册日志结尾：

```{code-block} text
[lightx2v-fl] FlagOS backend registered (PLATFORM=flagos).
```

如果看到的是 `flag_gems import failed: …`，说明插件已装好，但所有计算都会走 torch 参考实现。

## 关于 PPU 构建脚本

仓库根目录的 `Dockerfile_ppu_flagos` 是 PPU-ZW810E 的参考环境：固定版本的 LightX2V、以可编辑模式安装的插件、上面那段三依赖自检，以及一条先导入插件再导入 LightX2V 的 `CMD`——也就是把回退激活路径固化进环境。应把它当作「已验证的版本组合」来读，而不是必须照做的部署步骤。
