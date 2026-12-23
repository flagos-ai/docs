selector_to_html = {"a[href=\"../getting_started/operator-profiling.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator profiling<a class=\"headerlink\" href=\"#operator-profiling\" title=\"Link to this heading\">#</a></h1><p>The operator profiling tools measure what a served model actually executes. One\nprofiling run exports, for a fixed serving workload:</p>", "a[href=\"../getting_started/install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install software for running an inference task<a class=\"headerlink\" href=\"#install-software-for-running-an-inference-task\" title=\"Link to this heading\">#</a></h1><h2>Install from docker image<a class=\"headerlink\" href=\"#install-from-docker-image\" title=\"Link to this heading\">#</a></h2><p>vllm-plugin-FL is installed from a pre-built Docker image. The supported versions and hardware platforms are listed in <a class=\"reference internal\" href=\"../getting_started/requirements.html\"><span class=\"std std-doc\">Requirements</span></a>.</p>", "a[href=\"../getting_started/platform-deployment-vllm-0.32.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Platform deployment guides for vLLM 0.32<a class=\"headerlink\" href=\"#platform-deployment-guides-for-vllm-0-32\" title=\"Link to this heading\">#</a></h1><p>FlagOS 2.3 makes vLLM 0.32.0 the primary release target of vllm-plugin-FL. The\nvLLM 0.32.0 adaptation lives on the <code class=\"docutils literal notranslate\"><span class=\"pre\">0.5.0-dev</span></code> branch of the plugin\nrepository; the <code class=\"docutils literal notranslate\"><span class=\"pre\">main</span></code> branch continues to target vLLM 0.24.0. Each supported\nplatform has a deployment guide on that branch, and the guide \u2014 not this page\n\u2014 is the source of truth for the image, driver, PyTorch, FlagTree, FlagGems,\nFlagCX and vLLM package that were validated together.</p><p>Use <a class=\"reference internal\" href=\"../getting_started/requirements.html\"><span class=\"std std-doc\">Requirements</span></a> for the version and hardware summary, and\n<a class=\"reference internal\" href=\"../getting_started/install.html\"><span class=\"std std-doc\">Install software for running an inference task</span></a> for the generic\nflow on vLLM 0.24.0.</p>", "a[href=\"../dispatch_user_guide/dispatch-user-guide.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator dispatch user guide<a class=\"headerlink\" href=\"#operator-dispatch-user-guide\" title=\"Link to this heading\">#</a></h1><p>This guide describes how to use an operator dispatch system that selects between FlagGems, vendor-specific, and PyTorch reference implementations. The selection follows a priority hierarchy, from highest to lowest:</p>", "a[href=\"#features\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Features<a class=\"headerlink\" href=\"#features\" title=\"Link to this heading\">#</a></h1><p>Leverages FlagGems (unified operator library) and FlagCX (unified communication library) to provide chip-agnostic inference capabilities. The same model can run on different hardware without code modifications.</p>"}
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
