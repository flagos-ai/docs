selector_to_html = {"a[href=\"#requirements\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos</span></code> builds a single dynamically loaded ggml backend (<code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code>) plus per-vendor hardware provider plugins against unmodified upstream <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>. Stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> binaries load it at runtime through <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code>, so no fork of the runtime or the model loader is needed.</p>", "a[href=\"#iluvatar-bi-v150\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Iluvatar BI-V150<a class=\"headerlink\" href=\"#iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h2><p>The pinned runtime is used to compile and autotune the offline AOT <code class=\"docutils literal notranslate\"><span class=\"pre\">.cubin</span></code> kernel bundle via <code class=\"docutils literal notranslate\"><span class=\"pre\">triton.compile</span></code>.</p><p><strong>Status:</strong> the Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP). CoreX integration was checked with a mock driver on the host; BI-V150 hardware was outside the FlagOS 2.3 round.</p>", "a[href=\"#common-requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Common requirements<a class=\"headerlink\" href=\"#common-requirements\" title=\"Link to this heading\">#</a></h2><p>Every build of <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos</span></code> needs the following, regardless of which provider you enable.</p>", "a[href=\"#spacemit-k3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">SpacemiT K3<a class=\"headerlink\" href=\"#spacemit-k3\" title=\"Link to this heading\">#</a></h2><p>Do not combine <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_FLAGOS_SPACEMIT=ON</span></code> with <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_CPU_RISCV64_SPACEMIT=ON</span></code> in the same build: both claim K3 TCM resources.</p>"}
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
