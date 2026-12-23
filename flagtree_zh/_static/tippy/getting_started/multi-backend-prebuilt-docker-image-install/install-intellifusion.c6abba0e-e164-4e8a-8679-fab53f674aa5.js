selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. \u4ece\u6e90\u7801\u6784\u5efa<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGTREE_BACKEND</span></code> \u6307\u5b9a\u7f16\u5165 <code class=\"docutils literal notranslate\"><span class=\"pre\">libtriton.so</span></code> \u5e76\u5b89\u88c5\u5230 <code class=\"docutils literal notranslate\"><span class=\"pre\">python/triton/backends/intellifusion</span></code> \u7684\u6811\u5185\u540e\u7aef\u3002\u4fee\u6539 C++ \u6216 TableGen \u6e90\u7801\u540e\u9700\u91cd\u65b0\u6784\u5efa\u539f\u751f\u6269\u5c55\uff1b\u5df2\u5b89\u88c5\u7684\u65e7 <code class=\"docutils literal notranslate\"><span class=\"pre\">libtriton.so</span></code> \u4e0d\u4f1a\u4f53\u73b0\u8fd9\u4e9b\u6539\u52a8\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. \u5feb\u901f\u5f00\u59cb<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#intellifusion-intellifusion3-8\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\ud83d\udcab Intellifusion\uff08\u4e91\u5929\u52b1\u98de\uff09<a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/\">intellifusion</a>3.8<a class=\"headerlink\" href=\"#intellifusion-intellifusion3-8\" title=\"Link to this heading\">#</a></h1><h2>1. \u5feb\u901f\u5f00\u59cb<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. \u6d4b\u8bd5\u4e0e\u9a8c\u8bc1<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u5b89\u88c5 <code class=\"docutils literal notranslate\"><span class=\"pre\">flagtree</span></code> \u540e\uff0c\u53ef\u5728\u4e0d\u542f\u52a8 kernel \u7684\u60c5\u51b5\u4e0b\u68c0\u67e5\u5b89\u88c5\uff1a</p>"}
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
