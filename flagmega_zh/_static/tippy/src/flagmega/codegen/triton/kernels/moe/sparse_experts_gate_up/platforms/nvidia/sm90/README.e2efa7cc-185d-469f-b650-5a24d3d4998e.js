selector_to_html = {"a[href=\"#ordered-fp8-scale-block-cooperation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Ordered FP8 scale-block cooperation<a class=\"headerlink\" href=\"#ordered-fp8-scale-block-cooperation\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">cooperative_wgmma</span></code> for <code class=\"docutils literal notranslate\"><span class=\"pre\">nn.sparse_experts_gate_up</span></code>. It distributes K128 raw dots\nacross the chip, publishes partials and activation scales, then each original owner merges\nits real K blocks in order with one FP32 FMA per block. The FP8 dot and BF16 roundings are\nunchanged.</p><p>Requires fixed extents, K divisible by 128, BF16 activations, FP8 E4M3 weights, and FP32\n128\u00d7128 scales.</p>", "a[href=\"#complete-k-fp8-gate-up\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Complete-K FP8 gate/up<a class=\"headerlink\" href=\"#complete-k-fp8-gate-up\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">complete_k_wgmma</span></code>. It quantizes each <code class=\"docutils literal notranslate\"><span class=\"pre\">(token,</span> <span class=\"pre\">route,</span> <span class=\"pre\">K128)</span></code> once, publishes FP8\nactivations and FP32 scales, then accumulates every K block in one output task \u2014 no partials\nand no final K merge. N32 uses M64 and N64 uses M128 to retain the native FP8 WGMMA method.</p><p>Not installed in the accepted full-model profile; register and measure it explicitly.</p>", "a[href=\"#sparse-experts-gate-up-on-nvidia-sm90\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Sparse experts gate/up on NVIDIA SM90<a class=\"headerlink\" href=\"#sparse-experts-gate-up-on-nvidia-sm90\" title=\"Link to this heading\">#</a></h1><h2>Complete-K FP8 gate/up<a class=\"headerlink\" href=\"#complete-k-fp8-gate-up\" title=\"Link to this heading\">#</a></h2><p>Optional <code class=\"docutils literal notranslate\"><span class=\"pre\">complete_k_wgmma</span></code>. It quantizes each <code class=\"docutils literal notranslate\"><span class=\"pre\">(token,</span> <span class=\"pre\">route,</span> <span class=\"pre\">K128)</span></code> once, publishes FP8\nactivations and FP32 scales, then accumulates every K block in one output task \u2014 no partials\nand no final K merge. N32 uses M64 and N64 uses M128 to retain the native FP8 WGMMA method.</p><p>Not installed in the accepted full-model profile; register and measure it explicitly.</p>"}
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
