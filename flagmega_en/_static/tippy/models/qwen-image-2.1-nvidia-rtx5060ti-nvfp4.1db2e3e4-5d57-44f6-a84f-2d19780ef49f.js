selector_to_html = {"a[href=\"#compile-and-verify\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#run\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Run<a class=\"headerlink\" href=\"#run\" title=\"Link to this heading\">#</a></h3>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Model and artifact catalog<a class=\"headerlink\" href=\"#model-and-artifact-catalog\" title=\"Link to this heading\">#</a></h1><p>Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.</p>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p>Run these commands in the same shell after following the example README\u2019s prerequisites. Adjust checkout and checkpoint paths for your machine.</p>", "a[href=\"#measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measurements<a class=\"headerlink\" href=\"#measurements\" title=\"Link to this heading\">#</a></h2><p><strong>Median E2E Latency</strong> \u2014 19,705.824 ms \u00b7 Uncached <code class=\"docutils literal notranslate\"><span class=\"pre\">1024\u00d71024</span></code> 40-Step Text-to-Image</p><p>FlagTree revision <code class=\"docutils literal notranslate\"><span class=\"pre\">649f646c0dc5ef4c563f153425113215be359304</span></code>.</p>", "a[href=\"#figures\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Figures<a class=\"headerlink\" href=\"#figures\" title=\"Link to this heading\">#</a></h2><p><a data-lightbox=\"image-set\" href=\"../_images/comparison10.svg\">\n<img alt=\"Comparison\" src=\"../_images/comparison10.svg\"/></a>\n</p><p><a data-lightbox=\"image-set\" href=\"../_images/history9.svg\">\n<img alt=\"History\" src=\"../_images/history9.svg\"/></a>\n</p>", "a[href=\"#qwen-image-2-1-nvidia-geforce-rtx-5060-ti-nvfp4\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen-Image-2.1 \u00b7 NVIDIA GeForce RTX 5060 Ti NVFP4<a class=\"headerlink\" href=\"#qwen-image-2-1-nvidia-geforce-rtx-5060-ti-nvfp4\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Model catalog</span></a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/05-qwen-image-2.1-nvfp4/nvidia-rtx5060ti/README.md\">Example README</a></p>", "a[href=\"#set-up-paths-and-prerequisites\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Set up paths and prerequisites<a class=\"headerlink\" href=\"#set-up-paths-and-prerequisites\" title=\"Link to this heading\">#</a></h3>"}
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
