selector_to_html = {"a[href=\"#quick-start\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h1><p>Stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> binaries load the FlagOS backend at runtime through <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code>. The backend locates sibling <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins automatically beside itself, so no provider path needs to be set for a normal in-tree build.</p>", "a[href=\"#list-devices-and-run-operators\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">List devices and run operators<a class=\"headerlink\" href=\"#list-devices-and-run-operators\" title=\"Link to this heading\">#</a></h2><p>With the host test build in place, point <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code> at <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code> and inspect the devices through the stock tools:</p>", "a[href=\"#run-on-iluvatar-bi-v150\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Run on Iluvatar BI-V150<a class=\"headerlink\" href=\"#run-on-iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h2><p>Point <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_FLAGOS_KERNEL_DIR</span></code> to the compiled bundle root (or place the bundle at <code class=\"docutils literal notranslate\"><span class=\"pre\">&lt;prefix&gt;/share/ggml/flagos/iluvatar/ivcore11/</span></code> for automatic discovery relative to the installed plugin), then export both variables and run the same three commands against the Iluvatar build:</p>", "a[href=\"#run-on-spacemit-k3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Run on SpacemiT K3<a class=\"headerlink\" href=\"#run-on-spacemit-k3\" title=\"Link to this heading\">#</a></h2><p>After the SpacemiT build, list the devices, run the operator test against <code class=\"docutils literal notranslate\"><span class=\"pre\">FlagOS:SpacemiT:0</span></code>, then generate text with <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-completion</span></code>:</p>"}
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
