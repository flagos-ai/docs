selector_to_html = {"a[href=\"#benchmark\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Benchmark<a class=\"headerlink\" href=\"#benchmark\" title=\"Link to this heading\">#</a></h2><p>\u6807\u51c6 benchmark \u5728 Gems \u6d3e\u53d1\u4e4b\u5916\uff0c\u5c06\u58f0\u660e\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">torch_op</span></code> \u4f5c\u4e3a\u5019\u9009\u5b9e\u73b0\u3002\n\u539f\u6709\u7684\u8f93\u5165\u3001\u8ba1\u65f6\u5668\u548c\u6307\u6807\u5168\u90e8\u4fdd\u7559\u3002\n\u6bcf\u6b21\u5019\u9009\u8ba1\u65f6\u90fd\u5fc5\u987b\u8c03\u7528\u8be5\u53ef\u8c03\u7528\u5bf9\u8c61\uff1b\u8bb0\u5f55\u4e2d\u4f1a\u6807\u8bc6 <code class=\"docutils literal notranslate\"><span class=\"pre\">candidate_source:</span> <span class=\"pre\">reference</span></code>\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6b63\u786e\u6027\u6d4b\u8bd5<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u6d4b\u8bd5\u4ecd\u7136\u4fdd\u6301\u4e3a\u666e\u901a\u7684 pytest \u51fd\u6570\u3002\u663e\u5f0f\u9009\u62e9\u5019\u9009\u5b9e\u73b0\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53c2\u8003\u5b9e\u73b0\u5373\u5019\u9009<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">--ref-as-candidate</span></code> \u5c06\u4e00\u4e2a\u663e\u5f0f\u58f0\u660e\u7684\u53c2\u8003\u5b9e\u73b0\u653e\u5230\u6b63\u786e\u6027\u6d4b\u8bd5\u548c\u6807\u51c6 benchmark \u7684\u5019\u9009\u4e00\u4fa7\u6267\u884c\u3002\n\u8be5\u9009\u9879\u9ed8\u8ba4\u4e3a false\u3002</p>"}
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
