selector_to_html = {"a[href=\"#llama-3-2-1b-instruct-nvidia-h800-bf16\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Llama 3.2 1B Instruct \u00b7 NVIDIA H800 BF16<a class=\"headerlink\" href=\"#llama-3-2-1b-instruct-nvidia-h800-bf16\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Model catalog</span></a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md\">Example README</a> \u00b7 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/artifacts/published.json\">Published artifact manifest</a></p>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p>Run these commands in the same shell after following the example README\u2019s prerequisites. Adjust checkout and checkpoint paths for your machine.</p>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Model and artifact catalog<a class=\"headerlink\" href=\"#model-and-artifact-catalog\" title=\"Link to this heading\">#</a></h1><p>Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.</p>", "a[href=\"#measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measurements<a class=\"headerlink\" href=\"#measurements\" title=\"Link to this heading\">#</a></h2><p><strong>Median decode throughput</strong> \u2014 1151.5126 tokens/s \u00b7 g008</p><p>FlagTree revision <code class=\"docutils literal notranslate\"><span class=\"pre\">32c8240b9201d92dbe1d39c822543a3869d62334</span></code>.</p>", "a[href=\"#run\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Run<a class=\"headerlink\" href=\"#run\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#compile-and-verify\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#set-up-paths-and-prerequisites\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Set up paths and prerequisites<a class=\"headerlink\" href=\"#set-up-paths-and-prerequisites\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#figures\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Figures<a class=\"headerlink\" href=\"#figures\" title=\"Link to this heading\">#</a></h2><p><a data-lightbox=\"image-set\" href=\"../_images/comparison7.svg\">\n<img alt=\"Comparison\" src=\"../_images/comparison7.svg\"/></a>\n</p><p><a data-lightbox=\"image-set\" href=\"../_images/history8.svg\">\n<img alt=\"History\" src=\"../_images/history8.svg\"/></a>\n</p>"}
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
