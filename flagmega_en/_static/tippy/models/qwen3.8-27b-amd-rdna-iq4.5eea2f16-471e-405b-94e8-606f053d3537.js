selector_to_html = {"a[href=\"#compile-and-verify\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#run\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Run<a class=\"headerlink\" href=\"#run\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#qwen3-8-27b-r9700-w7900-iq4-xs\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen3.8 27B \u00b7 R9700 / W7900 IQ4_XS<a class=\"headerlink\" href=\"#qwen3-8-27b-r9700-w7900-iq4-xs\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Model catalog</span></a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/amd-rdna-iq4/README.md\">Example README</a></p>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Model and artifact catalog<a class=\"headerlink\" href=\"#model-and-artifact-catalog\" title=\"Link to this heading\">#</a></h1><p>Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.</p>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p>Run these commands in the same shell after following the example README\u2019s prerequisites. Adjust checkout and checkpoint paths for your machine.</p>", "a[href=\"#measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measurements<a class=\"headerlink\" href=\"#measurements\" title=\"Link to this heading\">#</a></h2><p><strong>Decode throughput</strong> \u2014 38.25 tok/s \u00b7 Radeon AI PRO R9700 (gfx1201) \u00b7 Synthetic32</p><p>FlagTree revision <code class=\"docutils literal notranslate\"><span class=\"pre\">ci/flagtree-ref.txt</span></code>.</p>", "a[href=\"#figures\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Figures<a class=\"headerlink\" href=\"#figures\" title=\"Link to this heading\">#</a></h2><p><a data-lightbox=\"image-set\" href=\"../_images/backend-comparison1.svg\">\n<img alt=\"Backend comparison\" src=\"../_images/backend-comparison1.svg\"/></a>\n</p><p><a data-lightbox=\"image-set\" href=\"../_images/graph-trace10.svg\">\n<img alt=\"Graph trace\" src=\"../_images/graph-trace10.svg\"/></a>\n</p>", "a[href=\"#set-up-paths-and-prerequisites\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Set up paths and prerequisites<a class=\"headerlink\" href=\"#set-up-paths-and-prerequisites\" title=\"Link to this heading\">#</a></h3>"}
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
