# 快速开始

一次完整的首次运行：在 `PLATFORM=flagos` 上跑 WAN 2.1 文生视频，使用插件随包提供的两个配置之一。

## 运行 WAN 2.1 文生视频

```{code-block} shell
PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan \
    --config_json lightx2v_fl/configs/wan_t2v_flagos.json
```

三个参数承载了全部 FlagOS 相关语义：

| 参数 | 取值 | 含义 |
|---|---|---|
| `PLATFORM`（环境变量） | `flagos` | 选择插件提供的设备，而不是某个厂商平台 |
| `--model_cls` | `wan2.1` | WAN 2.1 文生视频流水线 |
| `--config_json` | `lightx2v_fl/configs/wan_t2v_flagos.json` | 把所有算子字段指向 `flagos*` 注册表键 |

```{note}
`lightx2v/infer.py` 位于 LightX2V 代码目录，而 `lightx2v_fl/configs/…` 位于插件仓库，两个路径的根不同。请在两者都可访问的目录下执行命令，或直接使用绝对路径——插件不会在运行期搬移配置文件。
```

## 配置选择了什么

`wan_t2v_flagos.json` 把整个 WAN 2.1 去噪器都路由到插件：

| 配置字段 | 取值 | 使用的注册表键 |
|---|---|---|
| `self_attn_1_type` | `flagos_flash_attn` | `ATTN_WEIGHT_REGISTER["flagos_flash_attn"]` |
| `cross_attn_1_type` | `flagos_flash_attn` | 同上 |
| `cross_attn_2_type` | `flagos_flash_attn` | 同上 |
| `rms_norm_type` | `flagos_rms_norm` | `RMS_WEIGHT_REGISTER["flagos_rms_norm"]` |
| `layer_norm_type` | `flagos_layer_norm` | `LN_WEIGHT_REGISTER["flagos_layer_norm"]` |
| `rope_type` | `flagos_rope` | `ROPE_REGISTER["flagos_rope"]` |

文件中的其余字段都是常规的 WAN 2.1 推理设置——20 步、33 帧、480×832、开启 CFG（guide scale 6、shift 8）、VAE 分块解码、T5 放在 CPU。`modulate_type` 保持 `torch`，即调制路径不经过 FlagOS。逐字段说明见[配置说明](../user_guide/configuration.md)。

## 量化版本

如果使用 fp8 的 DiT，改用第二个配置：

```{code-block} shell
PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan-fp8 \
    --config_json lightx2v_fl/configs/wan_t2v_flagos_fp8.json
```

它与非量化配置有四处不同：`dit_quantized: true`、`dit_quant_scheme: "flagos-fp8"`、`cpu_offload: true`、`lazy_load: true`。量化权重以 fp8 存储，在 GEMM 之前按通道反量化，因此权重文件与其他 LightX2V 平台是同一套。

## 可选：把通用 torch 算子也交给 FlagGems

模板路径覆盖注意力、线性层、两个归一化和 RoPE。若要把剩余通用 torch 算子（softmax、逐元素运算、归约）也降到 FlagGems：

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan \
    --config_json lightx2v_fl/configs/wan_t2v_flagos_fp8.json
```

## 激活插件

正常安装之后由 entry point 完成激活：`lightx2v_platform/set_ai_device.py` 在查找平台之前就会扫描 `lightx2v.platform_plugins` 组，无需手动导入任何东西。

```{code-block} shell
pip install -e .        # 注册 lightx2v.platform_plugins entry point
PLATFORM=flagos python lightx2v/infer.py ...
```

如果是直接从源码目录运行（只有 `PYTHONPATH`、没有发行元数据），则在框架之前导入插件：

```{code-block} python
import lightx2v_fl   # 注册 flagos 设备与全部 flagos* 算子键
import lightx2v      # 此时 PLATFORM=flagos 已可解析
```

两种方式都必须在环境变量里设置 `PLATFORM=flagos`；导入插件本身不会设置它。两条路径各自的保证见[插件工作原理](../overview/how-plugin-works.md)。

## 预期输出

启动阶段、尚未运行任何 kernel 之前：

```{code-block} text
[lightx2v-fl] FlagOS backend registered (PLATFORM=flagos).
[lightx2v-fl] FlagOS platform initialising on torch device '<device>'.
[lightx2v-fl] FlagGems vendor='<vendor>' device='<device>'.
```

推理过程中，算子模块会报告自己实际采用的实现。注意力在前 20 次调用、RoPE 在前 5 次调用打印：

```{code-block} text
[flagos_attn_runtime] backend=FlagGems q=(...) k=(...) out=(...)
[flagos_rope_runtime] backend=FlagGems xq=(...) xk=(...) cos=(...)
```

同一位置出现 `backend=PyTorch (Fallback)` 表示 FlagGems 不可用或抛出异常，实际执行的是 torch 参考实现。两种情况都属于正常输出，但只有后者意味着你没有用上芯片专用 kernel。

## 冒烟测试

在接模型之前，可以完全不用加速卡检查注册链路：

```{code-block} shell
pytest -q
```

`tests/test_smoke.py` 中的四个测试分别校验：设备与全部算子键已注册；注意力回退结果与 `torch.nn.functional.scaled_dot_product_attention` 在 `atol=1e-4` 内一致；RMSNorm 回退保持形状。它们验证的是**注册链路与回退数学**，不是 kernel 正确性或性能。
