selector_to_html = {"a[href=\"#ordered-fp8-glu-cooperation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Ordered FP8 GLU cooperation<a class=\"headerlink\" href=\"#ordered-fp8-glu-cooperation\" title=\"Link to this heading\">#</a></h1><p>Optional SM90 <code class=\"docutils literal notranslate\"><span class=\"pre\">cooperative_wgmma</span></code> for FP8 gate/up with broadcast BF16 activation and FP32\nscales. Raw <code class=\"docutils literal notranslate\"><span class=\"pre\">(N64,</span> <span class=\"pre\">K128)</span></code> products are computed once, published, and merged in order after a\ngrid barrier with <code class=\"docutils literal notranslate\"><span class=\"pre\">fma(raw,</span> <span class=\"pre\">A_scale</span> <span class=\"pre\">*</span> <span class=\"pre\">B_scale,</span> <span class=\"pre\">acc)</span></code>. BF16 projection, clamp, SiLU, and final\nmultiply boundaries are unchanged.</p><p>The caller provides three FP32 workspaces.</p>"}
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
