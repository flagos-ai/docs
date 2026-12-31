selector_to_html = {"a[href=\"#ordered-bf16-mma-accumulator\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Ordered BF16 MMA accumulator<a class=\"headerlink\" href=\"#ordered-bf16-mma-accumulator\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">packed_k_major_mma_accumulator</span></code> for packed K-major BF16 weights. Its semantic\naccumulator is FP32; <code class=\"docutils literal notranslate\"><span class=\"pre\">accumulation_splits</span></code> must be a power of two and K must be divisible by\n<code class=\"docutils literal notranslate\"><span class=\"pre\">splits</span> <span class=\"pre\">*</span> <span class=\"pre\">block_k</span></code>. Partitions merge with <code class=\"docutils literal notranslate\"><span class=\"pre\">libdevice.add_rn</span></code> in ascending order.</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">weight_load_layout</span></code> selects the coalesced N8/K16 load layout or the older direct layout.</p>", "a[href=\"#dense-matmul-on-nvidia-sm90\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Dense matmul on NVIDIA SM90<a class=\"headerlink\" href=\"#dense-matmul-on-nvidia-sm90\" title=\"Link to this heading\">#</a></h1><h2>Ordered BF16 MMA accumulator<a class=\"headerlink\" href=\"#ordered-bf16-mma-accumulator\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">packed_k_major_mma_accumulator</span></code> for packed K-major BF16 weights. Its semantic\naccumulator is FP32; <code class=\"docutils literal notranslate\"><span class=\"pre\">accumulation_splits</span></code> must be a power of two and K must be divisible by\n<code class=\"docutils literal notranslate\"><span class=\"pre\">splits</span> <span class=\"pre\">*</span> <span class=\"pre\">block_k</span></code>. Partitions merge with <code class=\"docutils literal notranslate\"><span class=\"pre\">libdevice.add_rn</span></code> in ascending order.</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">weight_load_layout</span></code> selects the coalesced N8/K16 load layout or the older direct layout.</p>", "a[href=\"#ordered-packed-bf16-mma-prefetch\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Ordered packed BF16 MMA prefetch<a class=\"headerlink\" href=\"#ordered-packed-bf16-mma-prefetch\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">packed_k_major_mma_prefetch</span></code> for packed BF16 weights. It keeps the M16/N16, K32 MMA\nsequence and one FP32 accumulator; only operand movement changes. Weights are staged in\nXOR-swizzled shared rows to avoid the bank conflicts seen with plain 2048-byte rows.</p><p>The GLM profile selects it; the generic SM90 catalog does not.</p>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
