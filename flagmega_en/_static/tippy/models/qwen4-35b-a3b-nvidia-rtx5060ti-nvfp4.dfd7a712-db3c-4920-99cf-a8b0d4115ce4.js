selector_to_html = {"a[href=\"#run\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Run<a class=\"headerlink\" href=\"#run\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#qwen4-35b-a3b-nvidia-geforce-rtx-5060-ti-16gb-nvfp4\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen4-35B-A3B \u00b7 NVIDIA GeForce RTX 5060 Ti 16GB NVFP4<a class=\"headerlink\" href=\"#qwen4-35b-a3b-nvidia-geforce-rtx-5060-ti-16gb-nvfp4\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Model catalog</span></a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4/README.md\">Example README</a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4/artifacts/published.json\">Published artifact manifest</a></p>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p>Run these commands in the same shell after following the example README\u2019s prerequisites. Adjust checkout and checkpoint paths for your machine.</p>", "a[href=\"#set-up-paths-and-prerequisites\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Set up paths and prerequisites<a class=\"headerlink\" href=\"#set-up-paths-and-prerequisites\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#figures\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Figures<a class=\"headerlink\" href=\"#figures\" title=\"Link to this heading\">#</a></h2><p><a data-lightbox=\"image-set\" href=\"../_images/comparison-prefill2.svg\">\n<img alt=\"Comparison prefill\" src=\"../_images/comparison-prefill2.svg\"/></a>\n</p><p><a data-lightbox=\"image-set\" href=\"../_images/comparison-decode2.svg\">\n<img alt=\"Comparison decode\" src=\"../_images/comparison-decode2.svg\"/></a>\n</p>", "a[href=\"#measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measurements<a class=\"headerlink\" href=\"#measurements\" title=\"Link to this heading\">#</a></h2><p><strong>Median P=1024 prefill throughput (DFlash2 unified 256K artifact)</strong> \u2014 6,863.4 tokens/s \u00b7 Prompt 1024 + DFlash2 13-workload suite (32-256K, 256K INT8 KV)</p><p>FlagTree revision <code class=\"docutils literal notranslate\"><span class=\"pre\">649f646c0dc5ef4c563f153425113215be359304</span></code>.</p>", "a[href=\"#compile-and-verify\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h3>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Model and artifact catalog<a class=\"headerlink\" href=\"#model-and-artifact-catalog\" title=\"Link to this heading\">#</a></h1><p>Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.</p>"}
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
