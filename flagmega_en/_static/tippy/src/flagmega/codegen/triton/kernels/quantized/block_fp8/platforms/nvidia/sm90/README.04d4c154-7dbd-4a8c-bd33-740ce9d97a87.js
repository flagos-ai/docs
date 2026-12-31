selector_to_html = {"a[href=\"#ordered-block-fp8-cooperation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Ordered block-FP8 cooperation<a class=\"headerlink\" href=\"#ordered-block-fp8-cooperation\" title=\"Link to this heading\">#</a></h1><p>Optional SM90 <code class=\"docutils literal notranslate\"><span class=\"pre\">cooperative_wgmma</span></code> for dynamically quantized FP8 projections. It parallelizes\nthe independent raw dots but keeps the original ordered FP32 recurrence and the rounded\n<code class=\"docutils literal notranslate\"><span class=\"pre\">A_scale</span> <span class=\"pre\">*</span> <span class=\"pre\">B_scale</span></code>.</p><p>Requires one token, complete K128 blocks, BF16 scalar activations, N-major FP8 weights, FP32\nscales, and one contiguous N owner. Private scratch and split-K are rejected.</p>"}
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
