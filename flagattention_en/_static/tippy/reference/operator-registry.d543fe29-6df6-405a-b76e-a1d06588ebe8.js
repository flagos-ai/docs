selector_to_html = {"a[href=\"#vendor-backend-overrides\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Vendor backend overrides<a class=\"headerlink\" href=\"#vendor-backend-overrides\" title=\"Link to this heading\">#</a></h2><p>Backend routing is operator-specific and name-based. Each vendor package declares an <code class=\"docutils literal notranslate\"><span class=\"pre\">_OPERATOR_EXPORTS</span></code> table; a public API resolves to the vendor implementation when that table names it, and otherwise keeps the generic Triton implementation. A declared override that fails to import or run is an error rather than a silent fallback. The generic implementations target NVIDIA, so <code class=\"docutils literal notranslate\"><span class=\"pre\">_nvidia</span></code> declares no overrides and supplies only tuning configuration.</p><p>The two <code class=\"docutils literal notranslate\"><span class=\"pre\">stable</span></code> dense families (FlashAttention and Piecewise Attention) have no vendor overrides and run their generic Triton kernels on every backend.</p>", "a[href=\"#operator-registry\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator Registry<a class=\"headerlink\" href=\"#operator-registry\" title=\"Link to this heading\">#</a></h1><p>The complete registry, including stages, tests and benchmark entry points, is maintained at <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagAttention/blob/main/conf/operators.yaml\">FlagAttention conf/operators.yaml</a>.</p>"}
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
