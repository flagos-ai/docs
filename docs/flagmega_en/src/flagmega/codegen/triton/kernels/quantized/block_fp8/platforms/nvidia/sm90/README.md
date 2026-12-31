# Ordered block-FP8 cooperation

Optional SM90 `cooperative_wgmma` for dynamically quantized FP8 projections. It parallelizes
the independent raw dots but keeps the original ordered FP32 recurrence and the rounded
`A_scale * B_scale`.

Requires one token, complete K128 blocks, BF16 scalar activations, N-major FP8 weights, FP32
scales, and one contiguous N owner. Private scratch and split-K are rejected.

Source: [`cooperative_wgmma.py.jinja`](cooperative_wgmma.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
