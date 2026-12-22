# 安装 FlagOS-Compressor

在运行检查、转换、量化或验证命令之前，请先安装 FlagOS-Compressor。

## 前提条件

安装前请准备以下内容：

- Python 3.10 或更高版本
- 为仓库、依赖项和生成的模型输出预留足够的本地存储空间
- 与目标后端匹配的 PyTorch 安装
- 如果从仓库检出安装，则需要 Git

## 从 PyPI 安装

使用已发布的 wheel 安装：

```bash
python -m pip install flagos-compressor==0.1.0
```

## 从源码检出安装

当你需要可编辑代码、文档更新或固定提交时，请使用源码检出。

```bash
git clone https://github.com/flagos-ai/FlagOS-Compressor.git
cd FlagOS-Compressor
python -m pip install -e .
```

使用相同的可选依赖名称安装源码额外依赖：

```bash
python -m pip install -e ".[datasets]"
python -m pip install -e ".[official-autoround]"
```

对于基于 Hugging Face 数据集的校准输入，请使用 `datasets`。仅在需要官方 AutoRound 包路径时使用 `official-autoround`。原生 AutoRound 执行不需要该包。

官方 AutoRound Python 入口点仅在显式引用或对齐工作流请求时才会延迟加载。正常安装和原生 FlagOS-Compressor 执行不会导入该可选包。

除非你的工作流需要固定标签或提交，否则请使用 main 分支：

```bash
git switch main
git pull --ff-only origin main
```

## 验证安装

检查包入口点：

```bash
flagos-compressor --help
flagos-compressor quantize --help
```

预期结果：

- `flagos-compressor --help` 列出 `convert`、`quantize`、`inspect` 和 `validate`
- `flagos-compressor quantize --help` 列出量化、选择、校准、GPTQ、AWQ 和 AutoRound 选项。

如果你从源码安装，还要记录提交：

```bash
git rev-parse HEAD
```

## 选择后端

在转换和量化命令中显式传入后端：

| 后端 | 适用场景 | 示例 |
|---------|----------|---------|
| `cuda` | 启用 CUDA 的 PyTorch 可以检测到 NVIDIA GPU | `--backend cuda --device cuda:0` |
| `cpu` | 你需要可移植的备用方案或功能冒烟测试 | `--backend cpu` |
| `npu`、`mlu`、`musa` | 你的 PyTorch 构建暴露了这些扩展后端之一 | `--backend npu` |

```{note}
CLI 默认后端是 `cpu`。当 CUDA 可用时，它通常是首选生成环境，但生成的产物仍需在其运行时目标上独立验证。
```

## 记录版本信息

生成产物时记录准确的工具修订版本和模型输入：

```bash
cat > version_info.txt << EOF
Tool: FlagOS-Compressor
Package: $(python -m pip show flagos-compressor | grep '^Version:')
Date: $(date)
Model: qwen3.5-dense
Model revision: main
Output: qwen3.5-dense-w8a16-g128
EOF
```

对于源码检出，添加提交：

```bash
git rev-parse HEAD >> version_info.txt
```

需要可复现性时，将记录复制到生成输出旁边：

```bash
cp version_info.txt "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128/"
```

## 备用方案

如果安装失败：

- 确认 Python 版本至少为 3.10
- 安装与你的设备后端匹配的 PyTorch 构建
- 对于源码安装，请在仓库根目录运行 `python -m pip install -e .`
- 在尝试处理模型之前，重新运行 `flagos-compressor --help`
