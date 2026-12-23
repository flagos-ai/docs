selector_to_html = {"a[href=\"#provider\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Provider \u4e13\u5c5e\u5f00\u5173<a class=\"headerlink\" href=\"#provider\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u8fd0\u884c\u65f6\u914d\u7f6e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos</span></code> \u7684\u884c\u4e3a\u5168\u90e8\u7531\u73af\u5883\u53d8\u91cf\u63a7\u5236\uff0c\u4e0d\u9700\u8981\u91cd\u65b0\u7f16\u8bd1\u3002\u6838\u5fc3\u5f00\u5173\u4f5c\u7528\u4e8e\u5171\u4eab\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code>\uff08\u52a0\u8f7d\u3001\u8c03\u5ea6\u3001\u8bca\u65ad\uff09\uff0cprovider \u4e13\u5c5e\u5f00\u5173\u4f5c\u7528\u4e8e\u5177\u4f53\u5382\u5546\u63d2\u4ef6\uff0c\u540e\u8005\u4e2d\u7684\u8def\u5f84\u8986\u76d6\u53d8\u91cf\u4f18\u5148\u7ea7\u9ad8\u4e8e\u5168\u5c40\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_FLAGOS_PROVIDER_PATH</span></code>\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6838\u5fc3\u5f00\u5173<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>"}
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
