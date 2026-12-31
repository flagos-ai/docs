# Dense matmul on NVIDIA SM90

## Ordered BF16 MMA accumulator

Optional `packed_k_major_mma_accumulator` for packed K-major BF16 weights. Its semantic
accumulator is FP32; `accumulation_splits` must be a power of two and K must be divisible by
`splits * block_k`. Partitions merge with `libdevice.add_rn` in ascending order.

`weight_load_layout` selects the coalesced N8/K16 load layout or the older direct layout.

Source: [`packed_k_major_mma_accumulator.py.jinja`](packed_k_major_mma_accumulator.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)

## Ordered packed BF16 MMA prefetch

Optional `packed_k_major_mma_prefetch` for packed BF16 weights. It keeps the M16/N16, K32 MMA
sequence and one FP32 accumulator; only operand movement changes. Weights are staged in
XOR-swizzled shared rows to avoid the bank conflicts seen with plain 2048-byte rows.

The GLM profile selects it; the generic SM90 catalog does not.

Source: [`packed_k_major_mma_prefetch.py.jinja`](packed_k_major_mma_prefetch.py.jinja) · Notes: [Kernel families](../../../../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
