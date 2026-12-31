# BF16 partitioned row projection

`nn.partitioned_linear` splits K into equal contiguous parts, rounds each part to BF16 with an
FP32 accumulator, then sums the partials in FP32 before the final BF16 rounding. A single
final rounding is not equivalent.

K may be chip-sharded only when each owner holds one complete semantic partition. FP8 weights
are not supported.

Source: [`platforms/nvidia/sm90/`](platforms/nvidia/sm90/) · Notes: [Kernel families](../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
