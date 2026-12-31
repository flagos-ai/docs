selector_to_html = {"a[href=\"#rounded-block-fp8-k-partitions\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Rounded block-FP8 K partitions<a class=\"headerlink\" href=\"#rounded-block-fp8-k-partitions\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">nn.partitioned_block_scaled_linear</span></code> reads BF16 <code class=\"docutils literal notranslate\"><span class=\"pre\">[T,K]</span></code>, scalar E4M3FN <code class=\"docutils literal notranslate\"><span class=\"pre\">[N,K]</span></code> weights, and\nFP32 block scales, producing BF16 <code class=\"docutils literal notranslate\"><span class=\"pre\">[P,T,N]</span></code>. Each K128 part rounds independently and <code class=\"docutils literal notranslate\"><span class=\"pre\">P</span></code> stays\nobservable, so there is no implicit partial sum.</p><p>The SM90 task assigns complete <code class=\"docutils literal notranslate\"><span class=\"pre\">(partition,</span> <span class=\"pre\">token,</span> <span class=\"pre\">N</span> <span class=\"pre\">tile)</span></code> work to CTAs.</p>"}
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
