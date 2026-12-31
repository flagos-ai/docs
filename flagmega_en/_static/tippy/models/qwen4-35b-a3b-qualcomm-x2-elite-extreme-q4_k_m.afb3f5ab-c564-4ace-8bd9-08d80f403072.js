selector_to_html = {"a[href=\"#qwen4-35b-a3b-snapdragon-x2-elite-extreme-hexagon-v81-q4-k-m\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen4-35B-A3B \u00b7 Snapdragon X2 Elite Extreme (Hexagon v81) Q4_K_M<a class=\"headerlink\" href=\"#qwen4-35b-a3b-snapdragon-x2-elite-extreme-hexagon-v81-q4-k-m\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Model catalog</span></a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/README.md\">Example README</a></p>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p>Run these commands in the same shell after following the example README\u2019s prerequisites. Adjust checkout and checkpoint paths for your machine.</p>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Model and artifact catalog<a class=\"headerlink\" href=\"#model-and-artifact-catalog\" title=\"Link to this heading\">#</a></h1><p>Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.</p>", "a[href=\"#measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measurements<a class=\"headerlink\" href=\"#measurements\" title=\"Link to this heading\">#</a></h2><p><strong>Mean decode throughput (tg128)</strong> \u2014 28.46 tokens/s \u00b7 Qwen4-35B-A3B Q4_K_M, tg128 (&lt;= 2048 QSA budget)</p><p>FlagTree revision <code class=\"docutils literal notranslate\"><span class=\"pre\">N/A</span> <span class=\"pre\">(native</span> <span class=\"pre\">C++/FTT,</span> <span class=\"pre\">FlagMega</span> <span class=\"pre\">520c7bc)</span></code>.</p>", "a[href=\"#run\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Run<a class=\"headerlink\" href=\"#run\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#compile-and-verify\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#set-up-paths-and-prerequisites\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Set up paths and prerequisites<a class=\"headerlink\" href=\"#set-up-paths-and-prerequisites\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#figures\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Figures<a class=\"headerlink\" href=\"#figures\" title=\"Link to this heading\">#</a></h2><p><a data-lightbox=\"image-set\" href=\"../_images/qwen4-x2ee-prefill-mixed1.svg\">\n<img alt=\"Qwen4 x2ee prefill mixed\" src=\"../_images/qwen4-x2ee-prefill-mixed1.svg\"/></a>\n</p><p><a data-lightbox=\"image-set\" href=\"../_images/qwen4-x2ee-decode1.svg\">\n<img alt=\"Qwen4 x2ee decode\" src=\"../_images/qwen4-x2ee-decode1.svg\"/></a>\n</p>"}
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
