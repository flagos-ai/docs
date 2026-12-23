selector_to_html = {"a[href=\"#provider-switches\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Provider switches<a class=\"headerlink\" href=\"#provider-switches\" title=\"Link to this heading\">#</a></h2><p>Each provider plugin reads its own variables. Per-provider plugin path overrides take precedence over <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_FLAGOS_PROVIDER_PATH</span></code>.</p>", "a[href=\"#runtime-configuration\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Runtime configuration<a class=\"headerlink\" href=\"#runtime-configuration\" title=\"Link to this heading\">#</a></h1><p>The FlagOS backend and its provider plugins are configured entirely through environment variables, so stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> binaries need no patches. Core switches apply to <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code> itself; provider switches apply to a single vendor plugin.</p>", "a[href=\"#core-switches\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Core switches<a class=\"headerlink\" href=\"#core-switches\" title=\"Link to this heading\">#</a></h2><p>These variables control <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code>, the shared L0 runtime core.</p>"}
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
