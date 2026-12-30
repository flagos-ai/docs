# 选择可见设备

*FlagGems* 可以运行在多种加速器后端上，而每个厂商都通过自己的环境变量来限制进程可见的设备。
这类变量**没有厂商中立的名字**，*FlagGems* 也刻意不发明统一的名称：
它直接读取当前激活后端所拥有的变量。

> [!WARNING]
> 每个后端使用的变量名都*不同*。在一个后端上生效的名字，在另一个后端上会被静默忽略。
> 不要想当然地把你从某一厂商那里了解到的变量名套用到当前的目标后端上。

## 背景知识

大多数加速器运行时都遵循从 `CUDA_VISIBLE_DEVICES` 借鉴而来的同一套约定：

- 该变量保存一个以逗号分隔的物理设备索引列表，例如 `0,2`。
- 它必须在进程启动**之前**设置——运行时只会在初始化时读取一次，
  因此在运行时修改它不会产生任何效果。
- 运行时会对保留下来的设备**重新编号**。当设置 `TOPS_VISIBLE_DEVICES=4,6` 时，
  保留下来的两块 GCU 在进程中被视为逻辑设备 `0` 和 `1`，而*不是* `4` 和 `6`。

最后这一点最常引起困惑：脚本在可见性过滤下执行 `torch.gcu.set_device(4)`，
但索引 `4` 已经不存在了。

## 支持的后端

下表列出了 *FlagGems* 已知的每个后端对应的可见性变量。该表来源于
[`tools/run_tests.py`](https://github.com/flagos-ai/FlagGems/blob/master/tools/run_tests.py#L468-L495)
中的 `vendor_env_map`，这也是权威列表：测试驱动程序读取它来为每个后端分配设备子集。

| 厂商       | 厂商名      | 变量                                                |
| ---------- | ------------ | ---------------------------------------------------- |
| Ascend     | `ascend`     | `ASCEND_RT_VISIBLE_DEVICES`、`NPU_VISIBLE_DEVICES` |
| Cambricon  | `cambricon`  | `MLU_VISIBLE_DEVICES`                               |
| Enflame    | `enflame`    | `TOPS_VISIBLE_DEVICES`                             |
| Hygon      | `hygon`      | `HIP_VISIBLE_DEVICES`                              |
| Iluvatar   | `iluvatar`   | `ILUVATAR_VISIBLE_DEVICES`、`CUDA_VISIBLE_DEVICES` |
| Kunlunxin  | `kunlunxin`  | `CUDA_VISIBLE_DEVICES`                             |
| MetaX      | `metax`      | `MACA_VISIBLE_DEVICES`                             |
| Mthreads   | `mthreads`   | `MUSA_VISIBLE_DEVICES`                             |
| NVIDIA     | `nvidia`     | `CUDA_VISIBLE_DEVICES`                             |
| Sunrise    | `sunrise`    | `TANG_VISIBLE_DEVICES`                             |
| Thead      | `thead`      | `CUDA_VISIBLE_DEVICES`                             |
| TsingMicro | `tsingmicro` | `TXDA_VISIBLE_DEVICES`                             |

注意，若干厂商以**运行时**而非厂商本身来命名变量——燧原（Enflame）使用
`TOPS_VISIBLE_DEVICES`，MetaX 使用 `MACA_VISIBLE_DEVICES`，海光（Hygon）使用
`HIP_VISIBLE_DEVICES`，Sunrise 使用 `TANG_VISIBLE_DEVICES`。
因此从厂商名猜测变量名是不可靠的，请以本表为准。

`nvidia` 被刻意地排除在 `vendor_env_map` 之外：它是默认的回退项，
因此未列出的厂商同样会收到 `CUDA_VISIBLE_DEVICES`。这一回退对 NVIDIA 自身而言
很方便，但也容易被误认为真实支持——某些厂商会接受该变量而不实际生效。
当驱动打印出
`No vendor-specific device masking for '<vendor>', falling back to CUDA_VISIBLE_DEVICES`
时，应把它当作需要补充表项的信号，而不是过滤已生效的确认。

当某个厂商列出两个变量时，驱动程序会把它们**全部**设置为同一个值，以保持一致。
这与 *FlagGems* 的 FlagTune 不同：后者将第一个非空变量视为事实来源，并清空别名。

> [!WARNING]
> **在昇腾上，请使用 `ASCEND_RT_VISIBLE_DEVICES`，不要使用形近的名字。**
> 该运行时变量的名字并不是想当然的 `ASCEND_VISIBLE_DEVICES`；一个近似拼写的名字
> 会被静默接受，但不会过滤任何设备，所有 NPU 仍然全部可见。
> 另外注意 `ASCEND_DEVICE_ID` 是另一个用途的变量——它设置进程*内部*的默认设备，
> 而不是限制哪些设备可见。

> [!WARNING]
> **在燧原上，不要使用 `ENFLAME_VISIBLE_DEVICES`。** 这个名字看起来合理，
> 但在整个 GCU 软件栈中没有任何地方实现它。设置它是一个静默的空操作。
> 真正生效的变量是 `TOPS_VISIBLE_DEVICES`。

## 验证设置结果

可见性变量只有在进程启动前设置才有意义。要确认某个进程实际看到的设备，
请在进程内部打印设备数量：

```shell
# NVIDIA
CUDA_VISIBLE_DEVICES=0,1 python -c \
  "import torch; print(torch.cuda.device_count())"

# Ascend
ASCEND_RT_VISIBLE_DEVICES=0,1 python -c \
  "import torch, torch_npu; print(torch.npu.device_count())"

# Enflame
TOPS_VISIBLE_DEVICES=0,1 python -c \
  "import torch, torch_gcu; print(torch.gcu.device_count())"
```

每条命令都应打印 `2`。如果打印的是节点的完整设备数量，
则说明变量拼写错误、对当前后端选择了错误的变量，或者在进程中导出得太晚。

## 给后端贡献者的说明

当你新增一个后端时，请注册它的可见性变量，以便测试与基准测试驱动程序
能够正确地限制设备：

- 在 [`tools/run_tests.py`](https://github.com/flagos-ai/FlagGems/blob/master/tools/run_tests.py#L472-L484)
  的 `vendor_env_map` 字典中添加一个条目，
  键为该后端 `VendorDescriptor` 所使用的厂商名。
- 如果运行时接受多个别名，请全部列出，最权威的放在最前面。
- 除非运行时确实会生效，否则不要把其他厂商的变量当作回退项复用。
