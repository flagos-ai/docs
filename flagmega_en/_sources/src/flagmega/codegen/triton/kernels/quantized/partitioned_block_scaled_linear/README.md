# Rounded block-FP8 K partitions

`nn.partitioned_block_scaled_linear` reads BF16 `[T,K]`, scalar E4M3FN `[N,K]` weights, and
FP32 block scales, producing BF16 `[P,T,N]`. Each K128 part rounds independently and `P` stays
observable, so there is no implicit partial sum.

The SM90 task assigns complete `(partition, token, N tile)` work to CTAs.

Source: [`platforms/nvidia/sm90/`](platforms/nvidia/sm90/) · Notes: [Kernel families](../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
