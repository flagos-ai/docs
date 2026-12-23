selector_to_html = {"a[href=\"#iluvatar-bi-v150\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Iluvatar BI-V150<a class=\"headerlink\" href=\"#iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h2><p>The Iluvatar provider needs an offline AOT kernel bundle before the backend can run, so the build has two steps.</p><p><strong>Step 1 \u2014 compile and autotune the FlagGems (<code class=\"docutils literal notranslate\"><span class=\"pre\">_iluvatar</span></code>) AOT kernel bundle:</strong></p>", "a[href=\"#host-test-build-no-hardware\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Host test build (no hardware)<a class=\"headerlink\" href=\"#host-test-build-no-hardware\" title=\"Link to this heading\">#</a></h2><p>No accelerator hardware is required. Build both providers in host test mode on Linux or macOS and inspect the devices through stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> tools:</p>", "a[href=\"#spacemit-k3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">SpacemiT K3<a class=\"headerlink\" href=\"#spacemit-k3\" title=\"Link to this heading\">#</a></h2><p>Configure with the SpacemiT provider enabled and the Iluvatar provider disabled, pointing <code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGOS_SPACEMIT_SPERT_DIR</span></code> at the extracted spine-runtime 0.7.2 SDK, then build the backend, the provider plugin, the checks and the stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> tools:</p>", "a[href=\"#installation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Installation<a class=\"headerlink\" href=\"#installation\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos</span></code> is an out-of-tree superbuild: it integrates the <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp/</span></code> submodule and the <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos/</span></code> sources, and produces <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code> together with the enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins. Build the host test configuration first if you have no accelerator hardware, then build for your target.</p>", "a[href=\"#install-to-a-prefix\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Install to a prefix<a class=\"headerlink\" href=\"#install-to-a-prefix\" title=\"Link to this heading\">#</a></h2><p>To install only <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code>, enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins (placed side by side), and the FlagOS public headers:</p>"}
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
