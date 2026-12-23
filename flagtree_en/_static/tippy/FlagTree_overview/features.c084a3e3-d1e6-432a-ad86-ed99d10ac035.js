selector_to_html = {"a[href=\"#features\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Features<a class=\"headerlink\" href=\"#features\" title=\"Link to this heading\">#</a></h1><p>FlagTree includes the following main features:</p>", "a[href=\"flagmega.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega<a class=\"headerlink\" href=\"#flagmega\" title=\"Link to this heading\">#</a></h1><p>FlagMega is the model-to-megakernel compiler released with FlagTree as v0.1 in FlagOS 2.3. It imports a model checkpoint, compiles the whole decode step into a single fused kernel (megakernel), and emits an executable artifact: the generated kernels, a manifest, and the packed read-only weights. The kernels it emits are TLE kernels compiled by FlagTree, so every backend that FlagMega targets is a FlagTree backend.</p><p>Unlike a black-box graph compiler, every FlagMega stage stops at a checkpoint that is an ordinary Python file. The IR can be read, diffed, edited, and resumed, either by hand, in CI, or by a coding agent.</p>"}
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
