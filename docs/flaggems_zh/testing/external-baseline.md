# 外部 NVIDIA 性能基线

传入 `--base-data` 即可将候选实现的计时结果与 `ops-baseline` JSON 文件进行对比：

```bash
pytest benchmark/test_add.py --level core --record json \
  --base-data=/absolute/path/pytorch_baseline.json
```

该文件必须使用 `ops-baseline` 布局：

```json
{
  "neg": {
    "shapes": {
      "[64, 64]": {
        "torch.float32": {"latency_ms": 0.01}
      }
    }
  }
}
```

也接受 `T_us`，在缺少 `latency_ms` 时会被换算为毫秒。
缺失/不可读或无效的 JSON 文件会产生警告并禁用外部对比。

## 匹配规则

算子名和数据类型键必须精确匹配，包括前导下划线。
对于包含 `config.inputs.args` 和 `config.inputs.kwargs` 的记录，
匹配器会检查嵌套的输入结构、标量值/类型，
以及所记录的张量形状、数据类型、步长和 `requires_grad`。

benchmark 会将其选定的执行设备传递给匹配器。
记录中名为 `device` 的参数若记录为 `cuda` 或 `cuda:0`，
也可以匹配当前选定的加速器（例如 `npu` 或 `mlu:2`）。

不含输入元数据的旧记录，仅在只有单个直接张量参数且无关键字参数时被接受，
并使用其精确的形状键和数据类型。
多条匹配记录属于歧义记录，不会被使用。
未匹配的记录保留原生行为，并记录 `base_miss_reason`。

## 结果与硬件缩放

命中匹配后，benchmark JSON 会新增 `vs Base` 列和 `compared_speedup`：

```
raw ratio = external NVIDIA latency / current Gems latency
compared_speedup = raw ratio / scaling factor
```

如果 `_scaling_factors.chips` 提供了匹配的厂商/芯片，
缩放系数会使用 `bottle_neck_unit`：`mem` 选择带宽，
`cuda` 选择向量算力，`tensor` 选择 Tensor Core 算力。
缺失/无效的缩放系数会使 raw ratio 保持不变。

`tools/run_tests.py` 将 `compared_speedup` 作为每个 case 最终的 `speedup`，
在每次未命中时回退到原生加速比。

`--base-data` 不会禁用原生执行，也不会改变正确性测试、预检、仅参考、
性能分析或计时输入的生成方式。
