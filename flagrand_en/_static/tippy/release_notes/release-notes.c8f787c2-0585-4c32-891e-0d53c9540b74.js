selector_to_html = {"a[href=\"#generator-families\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Generator families<a class=\"headerlink\" href=\"#generator-families\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#new-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2><p>The initial release of FlagRAND, version <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>.</p>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#platforms-and-adapters\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Platforms and adapters<a class=\"headerlink\" href=\"#platforms-and-adapters\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#ascend-910b-cann-9-0-runtime-support\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Ascend 910B CANN 9.0 runtime support<a class=\"headerlink\" href=\"#ascend-910b-cann-9-0-runtime-support\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#mrg32k3a-fp64-lookahead-optimization\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">MRG32K3A FP64 lookahead optimization<a class=\"headerlink\" href=\"#mrg32k3a-fp64-lookahead-optimization\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#outputs\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Outputs<a class=\"headerlink\" href=\"#outputs\" title=\"Link to this heading\">#</a></h3>"}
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
