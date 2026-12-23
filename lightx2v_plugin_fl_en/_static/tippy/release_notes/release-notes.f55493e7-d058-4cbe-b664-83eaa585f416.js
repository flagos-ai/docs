selector_to_html = {"a[href=\"#still-to-validate-on-real-hardware\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Still to validate on real hardware<a class=\"headerlink\" href=\"#still-to-validate-on-real-hardware\" title=\"Link to this heading\">#</a></h3><p>The plugin is explicit that the following are not yet established by the repository\u2019s own tests, which run on CPU and exercise wiring rather than kernels:</p>", "a[href=\"#implemented\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Implemented<a class=\"headerlink\" href=\"#implemented\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>First version of lightx2v-plugin-FL, described in its own README as an <strong>MVP skeleton</strong>: the wiring, the registration surface and the torch fallbacks are complete and the FlagGems calls are used wherever the FlagGems API exposes the needed symbol.</p>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>First version of lightx2v-plugin-FL, described in its own README as an <strong>MVP skeleton</strong>: the wiring, the registration surface and the torch fallbacks are complete and the FlagGems calls are used wherever the FlagGems API exposes the needed symbol.</p>"}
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
