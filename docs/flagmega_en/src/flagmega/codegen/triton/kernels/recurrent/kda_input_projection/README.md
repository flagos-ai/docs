# KDA input projection

`nn.kda_input_projection` owns six BF16 projections of one decode input: `q, k, v,
beta_logits, forget_a, output_a`. Each dot accumulates in FP32 and rounds once to BF16;
convolution, activations, low-rank projections, normalization, and state remain explicit.

K stays complete; heads shard, low-rank matrices replicate. SM90 WGMMA variants need complete
K512 tiles; `mma` covers other K with masked K32 tails.

Source: [`platforms/nvidia/sm90/`](platforms/nvidia/sm90/) · Notes: [Kernel families](../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
