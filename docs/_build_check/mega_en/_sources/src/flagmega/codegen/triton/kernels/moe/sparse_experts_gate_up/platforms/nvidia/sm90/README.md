# Sparse experts gate/up on NVIDIA SM90

## Complete-K FP8 gate/up

Optional `complete_k_wgmma`. It quantizes each `(token, route, K128)` once, publishes FP8
activations and FP32 scales, then accumulates every K block in one output task — no partials
and no final K merge. N32 uses M64 and N64 uses M128 to retain the native FP8 WGMMA method.

Not installed in the accepted full-model profile; register and measure it explicitly.

Source: [`complete_k_wgmma.py.jinja`](complete_k_wgmma.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)

## Ordered FP8 scale-block cooperation

Optional `cooperative_wgmma` for `nn.sparse_experts_gate_up`. It distributes K128 raw dots
across the chip, publishes partials and activation scales, then each original owner merges
its real K blocks in order with one FP32 FMA per block. The FP8 dot and BF16 roundings are
unchanged.

Requires fixed extents, K divisible by 128, BF16 activations, FP8 E4M3 weights, and FP32
128×128 scales.

Source: [`cooperative_wgmma.py.jinja`](cooperative_wgmma.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
