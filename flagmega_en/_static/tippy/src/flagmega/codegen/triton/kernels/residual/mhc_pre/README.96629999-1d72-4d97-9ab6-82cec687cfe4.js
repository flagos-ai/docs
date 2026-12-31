selector_to_html = {"a[href=\"#cooperative-ordered-mhc-projection\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Cooperative ordered mHC projection<a class=\"headerlink\" href=\"#cooperative-ordered-mhc-projection\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">cooperative_stream_fma</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">cooperative_contiguous_tf32</span></code> implement the existing\n<code class=\"docutils literal notranslate\"><span class=\"pre\">nn.mhc_pre</span></code> contracts <code class=\"docutils literal notranslate\"><span class=\"pre\">stream_fma_128</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">contiguous_tf32</span></code>. Three phases compute\nprojection partials, merge them with the existing RMS/sigmoid/Sinkhorn expressions, then\ncollapse the output. Two grid barriers separate the phases; a single CTA uses CTA barriers.</p><p>Inputs must be complete logical replicas in canonical, chip-shared storage.</p>"}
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
