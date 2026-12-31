selector_to_html = {"a[href=\"#bf16-partitioned-row-projection\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">BF16 partitioned row projection<a class=\"headerlink\" href=\"#bf16-partitioned-row-projection\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">nn.partitioned_linear</span></code> splits K into equal contiguous parts, rounds each part to BF16 with an\nFP32 accumulator, then sums the partials in FP32 before the final BF16 rounding. A single\nfinal rounding is not equivalent.</p><p>K may be chip-sharded only when each owner holds one complete semantic partition. FP8 weights\nare not supported.</p>"}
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
