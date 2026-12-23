selector_to_html = {"a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>The initial release of FlagRAND, version <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>.</p>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>The initial release of FlagRAND, version <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>.</p>", "a[href=\"#ascend-910b-cann-9-0-runtime-support\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Ascend 910B CANN 9.0 runtime support<a class=\"headerlink\" href=\"#ascend-910b-cann-9-0-runtime-support\" title=\"Link to this heading\">#</a></h3>", "a[href=\"../overview/rng-families.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">RNG Families<a class=\"headerlink\" href=\"#rng-families\" title=\"Link to this heading\">#</a></h1><p>FlagRAND exposes four generator families behind one host API shape. The host API\nuses cuRAND\u2019s operation names as a functional reference, and validation covers\ngenerator recurrences, state continuation, seed repeatability and distribution\nmathematics.</p>", "a[href=\"#outputs\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Outputs<a class=\"headerlink\" href=\"#outputs\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#status-in-this-release\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Status in this release<a class=\"headerlink\" href=\"#status-in-this-release\" title=\"Link to this heading\">#</a></h3><p>The seven Philox distribution APIs are registered at stage <code class=\"docutils literal notranslate\"><span class=\"pre\">stable:</span> <span class=\"pre\">'0.1'</span></code>. The\nXORWOW, MRG32K3A and MTGP32 distribution entries and the four Poisson entries are\nregistered at stage <code class=\"docutils literal notranslate\"><span class=\"pre\">alpha:</span> <span class=\"pre\">'0.2'</span></code> and remain under device-specific performance\niteration; selecting them requires an explicit operator list on the runner. See\n<a class=\"reference internal\" href=\"../overview/rng-families.html\"><span class=\"std std-doc\">RNG families</span></a> for per-generator state semantics and\nthe evidence behind the current status.</p>", "a[href=\"#platforms-and-adapters\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Platforms and adapters<a class=\"headerlink\" href=\"#platforms-and-adapters\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#mrg32k3a-fp64-lookahead-optimization\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">MRG32K3A FP64 lookahead optimization<a class=\"headerlink\" href=\"#mrg32k3a-fp64-lookahead-optimization\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#generator-families\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Generator families<a class=\"headerlink\" href=\"#generator-families\" title=\"Link to this heading\">#</a></h3>"}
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
