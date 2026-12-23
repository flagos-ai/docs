# 算子实现

`lightx2v_fl/ops/` 下的四个模块覆盖了扩散 Transformer 中占比最大的几类算子：注意力、矩阵乘、两种归一化，以及旋转位置编码。每个模块都定义一个 LightX2V 权重模板子类，其 `apply()` 先尝试 FlagGems，失败后回退到 torch 参考实现。

## 总览

| 模块 | 注册表键 | 基类模板 | 探测的 FlagGems 符号 | 回退实现 |
|---|---|---|---|---|
| `ops/attn.py` | `flagos_flash_attn` | `AttnWeightTemplate` | `flag_gems.ops.attention`（或其下的方法，或 `flag_gems.scaled_dot_product_attention`） | `torch.nn.functional.scaled_dot_product_attention` |
| `ops/mm.py` | `flagos` | `MMWeightTemplate` | 不直接调用——`F.linear` 经全局 aten 补丁生效 | 纯 torch 的 `F.linear` |
| `ops/mm.py` | `flagos-fp8` | `MMWeightQuantTemplate` | 同上 | 反量化 + 纯 torch `F.linear` |
| `ops/mm.py` | `flagos-int8` | `MMWeightQuantTemplate` | 同上 | 反量化 + 纯 torch `F.linear` |
| `ops/norm.py` | `flagos_rms_norm` | `RMSWeightTemplate` | `flag_gems.rms_norm` | fp32 的 torch RMSNorm |
| `ops/norm.py` | `flagos_layer_norm` | `LayerNormWeightTemplate` | `flag_gems.layer_norm` | `torch.nn.functional.layer_norm` |
| `ops/rope.py` | `flagos_rope` | `RopeTemplate` | `flag_gems.apply_rotary_pos_emb` | torch 写的交错式旋转 |

## 注意力——`flagos_flash_attn`

布局遵循 `lightx2v_platform` 中通用的 WAN varlen 约定：`q` / `k` / `v` 为 `[S, H, D]`（或 `[B, S, H, D]`），输出为 `[S, H*D]`——head 维被压平成末维，这正是下游投影层期望的形状。

FlagGems 入口的解析发生在**模块导入时，且仅一次**，共三级探测：

1. `flag_gems.ops.attention` 本身可调用时直接使用；
2. 否则取其上的方法——`scaled_dot_product_attention`、`flash_attention_forward`、`flash_attn_varlen_func`；
3. 再否则取旧版本顶层的 `flag_gems.scaled_dot_product_attention`。

三者都解析不到时，`_GEMS_ATTN` 在整个进程生命周期内保持 `None`，因此之后才变得可导入的 FlagGems 不会被重新识别。

`apply()` 接受 `cu_seqlens_q`、`cu_seqlens_kv`、`max_seqlen_q`、`max_seqlen_kv` 四个参数，其中两个 `max_seqlen_*` 仅为保持签名兼容，实际未被使用。

| 输入情况 | 执行路径 |
|---|---|
| `cu_seqlens_q is None`，或只有单条序列 | 对整个 `[S, H, D]` 张量做一次调用 |
| 其他情况 | 每条序列一次调用，Q 用 `cu_seqlens_q` 切分，K/V 用 `cu_seqlens_kv`（缺省时用 `cu_seqlens_q`），最后在 token 维 `torch.cat` |

每次调用都经过内部的 `_sdp()`：把 `[1, L, H, D]` 变换为 `[1, H, L, D]` 交给 kernel，调用时只传 `(q, k, v)`，再把结果变换回来。由于不传递 scale、mask 或 causal 标志，FlagGems 路径只能表达默认注意力。需要自定义缩放或显式 mask 的模型无法通过该模板获得。

```{note}
varlen 路径是 Python 循环、每条序列一次 kernel 启动，而不是打包的 varlen kernel——即使探测到的 FlagGems 符号名为 `flash_attn_varlen_func` 也是如此。请把它当作正确但未优化的实现。
```

## 矩阵乘——`flagos`、`flagos-fp8`、`flagos-int8`

非量化模板（`flagos`）支持 LightX2V 模板的三种加载策略：

| 加载模式 | 填充的字段 | `apply()` 行为 |
|---|---|---|
| `create_cuda_buffer=True` | `weight_cuda_buffer` / `bias_cuda_buffer` | 直接使用设备缓冲区 |
| `create_cpu_buffer=True` | `pin_weight`（锁页内存） | 每次调用把锁页张量拷到 `AI_DEVICE` |
| 默认 | 原设备上的 `weight` / `bias` | 直接使用 |

两个量化模板共用 `_FlagOSQuantMm`：权重以量化形式保存（节省显存），逐通道反量化后在 `infer_dtype` 下计算。

- `weight_need_transpose = False`，转置在 `apply()` 内部完成；
- `infer_dtype = torch.float16` 在类中固定，因此 bf16 输入会在 GEMM 前被降为 fp16；
- 加载交给 `MMWeightQuantTemplate` 的 `load_fp8_perchannel_sym` / `load_int8_perchannel_sym`，未作改动；
- scale 按输出通道施加：一维 scale 沿输出维广播，否则使用 `scale.t()`；
- 缩放后再转置为 `[out, in]` 交给 `F.linear`。

```{note}
上面两项都与宿主默认值不同：`MMWeightQuantTemplate` 自身是 `weight_need_transpose = True`、`infer_dtype = torch.bfloat16`。插件把两者都覆盖了，因此「以 fp16 计算」是插件侧的选择，而不是宿主默认行为；如果某个模型需要 bf16 精度，这里是第一处要改的地方。
```

三个模板最终都落到 `_linear(x, weight, bias)`，也就是普通的 `F.linear`。只有当全局 aten 补丁生效（`LIGHTX2V_FL_GLOBAL_GEMS=1`）时才会走到 FlagGems；开关关闭时即便键名叫 `flagos`，线性层仍跑在 torch 上。这是"FlagOS 路径"与"FlagGems kernel"并不等价的唯一一处。

## 归一化——`flagos_rms_norm`、`flagos_layer_norm`

`flagos_rms_norm` 会按顺序尝试两种调用签名，因为 FlagGems 对 `rms_norm` 有过两种导出形式：

```{code-block} python
_GEMS_RMS(x, (x.shape[-1],), self.weight, self.eps)   # normalized_shape 形式
_GEMS_RMS(x, self.weight, self.eps)                   # 紧凑形式，在 TypeError 时尝试
```

`TypeError` 会触发第二种形式；其他异常、或第二种形式也失败时，落到参考实现：

```{code-block} python
x = x.float()
var = x.pow(2).mean(dim=-1, keepdim=True)
x = x * torch.rsqrt(var + eps)
out = x.to(in_dtype) * weight
```

参考实现在 fp32 下累加、转回原精度后再乘权重，因此可作为 kernel 的数值基线；但它与融合 kernel 并非逐位一致，这也是冒烟测试对该算子只校验形状而不校验数值的原因。

`flagos_layer_norm` 只在存在权重张量时走 FlagGems（`_GEMS_LN(x, normalized_shape, weight, bias, eps)`），否则以及出现任何异常时调用 `F.layer_norm`。两个构造函数的 `eps` 默认值均为 `1e-6`。

## 旋转位置编码——`flagos_rope`

`apply(xq, xk, cos_sin_cache)` 要求两个张量都是三维 `[S, H, D]`，否则抛出 `RuntimeError`——没有四维批处理路径。

缓存接受两种形式：复数张量（实部为 cos、虚部为 sin），或末维对半切分的实数张量。FlagGems 路径的处理顺序是：

1. 若 cos/sin 带单例 head 维则压掉（`[S, 1, D/2] → [S, D/2]`），这同时保证 kernel 之后若失败，回退路径拿到的是可广播形状；
2. 把 Q/K 从 `[S, H, D]` 变换为 `[B, H, S, D]`（此处 `B=1`）；
3. 以 `rotary_interleaved=True` 调用 kernel；
4. 变换回 `[S, H, D]`，并把两个输出都转成 `infer_dtype`。

回退实现是对相邻元素对的交错式（GPT-NeoX 风格）旋转，纯 torch：

```{code-block} python
x1, x2 = x[..., 0::2], x[..., 1::2]
out[..., 0::2] = x1 * cos - x2 * sin
out[..., 1::2] = x1 * sin + x2 * cos
```

只有压维这一步作用于 FlagGems 调用内部；cos/sin 在回退路径上保持原始 `[S, 1, D/2]` 形状，因此调用中途失败仍能落到可广播的参考实现上。

有两个宿主侧开关在本模块里没有被覆盖：`infer_dtype` 来自 `RopeTemplate.__init__`，它读取环境变量 `DTYPE`（默认 `BF16`，允许 `FP16`，其他取值会在导入期触发断言）；`layout` 也沿用宿主默认值 `interleaved`，因为插件没有定义 `__init__`。此后 `layout` 参数不再被参考——FlagGems 调用固定传 `rotary_interleaved=True`——所以即使按 `split_half` 构造模板，实际仍按相邻元素对旋转。

## 判断实际跑了哪个后端

注意力与 RoPE 都会在进程内前若干次调用打印所选后端——注意力 20 次、RoPE 5 次——并在 FlagGems 调用抛异常时发出告警：

| 打印 / 日志 | 含义 |
|---|---|
| `[flagos_attn_runtime] backend=FlagGems` | 注意力 kernel 已运行 |
| `[flagos_attn_runtime] backend=PyTorch (Fallback)` | 执行的是 torch SDPA |
| `[flagos_rope_runtime] backend=FlagGems` | RoPE kernel 已运行 |
| `[flagos_rope_runtime] backend=PyTorch (Fallback)` | 执行的是 torch 旋转 |
| `[flagos_flash_attn] FlagGems attention failed (…); using torch SDPA.` | kernel 抛异常，已回退 |
| `[flagos_rope] FlagGems RoPE failed (…); falling back to torch implementation.` | 同上 |

归一化与 MM 模块不打印任何内容，其回退是静默的——这也是排查运行变慢或意外跑在 torch 上时，[插件工作原理](../overview/how-plugin-works.md)中所述的日志格外重要的原因。

## 回退触发条件

| 原因 | 影响的算子 |
|---|---|
| `flag_gems` 无法导入 | 全部——kernel 符号在导入时即为 `None` |
| 当前 FlagGems 版本缺少被探测的符号 | 注意力、归一化、RoPE |
| kernel 内部类型或运行时错误 | 注意力、RoPE（告警）、归一化（静默） |
| 模板上没有权重张量 | LayerNorm |
| 未开启 `LIGHTX2V_FL_GLOBAL_GEMS` | 三个 MM 键（它们只能通过 aten 补丁到达 FlagGems） |
