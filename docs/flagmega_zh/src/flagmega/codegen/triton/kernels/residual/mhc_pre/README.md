# Cooperative ordered mHC projection

`cooperative_stream_fma` and `cooperative_contiguous_tf32` implement the existing
`nn.mhc_pre` contracts `stream_fma_128` and `contiguous_tf32`. Three phases compute
projection partials, merge them with the existing RMS/sigmoid/Sinkhorn expressions, then
collapse the output. Two grid barriers separate the phases; a single CTA uses CTA barriers.

Inputs must be complete logical replicas in canonical, chip-shared storage.

Source: [`platforms/nvidia/sm90/`](platforms/nvidia/sm90/) · Notes: [Kernel families](../../../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
