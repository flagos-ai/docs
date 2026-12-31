selector_to_html = {"a[href=\"#kda-input-projection\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">KDA input projection<a class=\"headerlink\" href=\"#kda-input-projection\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">nn.kda_input_projection</span></code> owns six BF16 projections of one decode input: <code class=\"docutils literal notranslate\"><span class=\"pre\">q,</span> <span class=\"pre\">k,</span> <span class=\"pre\">v,</span> <span class=\"pre\">beta_logits,</span> <span class=\"pre\">forget_a,</span> <span class=\"pre\">output_a</span></code>. Each dot accumulates in FP32 and rounds once to BF16;\nconvolution, activations, low-rank projections, normalization, and state remain explicit.</p><p>K stays complete; heads shard, low-rank matrices replicate. SM90 WGMMA variants need complete\nK512 tiles; <code class=\"docutils literal notranslate\"><span class=\"pre\">mma</span></code> covers other K with masked K32 tails.</p>"}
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
