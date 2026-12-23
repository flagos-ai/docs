selector_to_html = {"a[href=\"#community\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Community<a class=\"headerlink\" href=\"#community\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#reference\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reference<a class=\"headerlink\" href=\"#reference\" title=\"Link to this heading\">#</a></h1><h2>Repository layout<a class=\"headerlink\" href=\"#repository-layout\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#license\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">License<a class=\"headerlink\" href=\"#license\" title=\"Link to this heading\">#</a></h2><p>Apache License 2.0. See <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/LICENSE\"><code class=\"docutils literal notranslate\"><span class=\"pre\">LICENSE</span></code></a>.</p><p>Ported SpacemiT / ggml kernel routines under <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos/providers/spacemit/plugin/</span></code> from upstream <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">spacemit-com/llama.cpp</span></code> follow upstream <a class=\"reference external\" href=\"https://github.com/ggml-org/llama.cpp\"><code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code></a>\u2019s MIT License (see <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/licenses/LICENSE-llama.cpp\"><code class=\"docutils literal notranslate\"><span class=\"pre\">licenses/LICENSE-llama.cpp</span></code></a>).</p>", "a[href=\"#repository-layout\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Repository layout<a class=\"headerlink\" href=\"#repository-layout\" title=\"Link to this heading\">#</a></h2>"}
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
