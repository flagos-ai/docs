selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8bb8\u53ef\u8bc1<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>Apache License 2.0\uff0c\u8be6\u89c1 <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/LICENSE\"><code class=\"docutils literal notranslate\"><span class=\"pre\">LICENSE</span></code></a>\u3002</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos/providers/spacemit/plugin/</span></code> \u4e0b\u79fb\u690d\u81ea\u4e0a\u6e38 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">spacemit-com/llama.cpp</span></code> \u7684 SpacemiT \u4e0e ggml \u7b97\u5b50\u4ee3\u7801\u9075\u5faa\u4e0a\u6e38 <a class=\"reference external\" href=\"https://github.com/ggml-org/llama.cpp\"><code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code></a> \u7684 MIT \u8bb8\u53ef\u8bc1\uff08\u8be6\u89c1 <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/licenses/LICENSE-llama.cpp\"><code class=\"docutils literal notranslate\"><span class=\"pre\">licenses/LICENSE-llama.cpp</span></code></a>\uff09\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u793e\u533a<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53c2\u8003<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>\u4ed3\u5e93\u7ed3\u6784<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ed3\u5e93\u7ed3\u6784<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>"}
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
