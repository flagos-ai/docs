selector_to_html = {"a[href=\"#quick-start\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#intellifusion-intellifusion3-8\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\ud83d\udcab Intellifusion\uff08\u4e91\u5929\u52b1\u98de\uff09<a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/\">intellifusion</a>3.8<a class=\"headerlink\" href=\"#intellifusion-intellifusion3-8\" title=\"Link to this heading\">#</a></h1><h2>1. Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#build-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. Build from Source<a class=\"headerlink\" href=\"#build-from-source\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGTREE_BACKEND</span></code> selects the in-tree backend that is compiled into <code class=\"docutils literal notranslate\"><span class=\"pre\">libtriton.so</span></code> and installed under <code class=\"docutils literal notranslate\"><span class=\"pre\">python/triton/backends/intellifusion</span></code>. Rebuild the native extension after changing C++ or TableGen sources; an older installed <code class=\"docutils literal notranslate\"><span class=\"pre\">libtriton.so</span></code> does not exercise those changes.</p>", "a[href=\"#testing-and-validation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Testing and validation<a class=\"headerlink\" href=\"#testing-and-validation\" title=\"Link to this heading\">#</a></h2><p>After installing <code class=\"docutils literal notranslate\"><span class=\"pre\">flagtree</span></code>, check the installation without launching a kernel:</p>"}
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
