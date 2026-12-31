# Ordered FP8 GLU cooperation

Optional SM90 `cooperative_wgmma` for FP8 gate/up with broadcast BF16 activation and FP32
scales. Raw `(N64, K128)` products are computed once, published, and merged in order after a
grid barrier with `fma(raw, A_scale * B_scale, acc)`. BF16 projection, clamp, SiLU, and final
multiply boundaries are unchanged.

The caller provides three FP32 workspaces.

Source: [`cooperative_wgmma.py.jinja`](cooperative_wgmma.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
