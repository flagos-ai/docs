selector_to_html = {"a[href=\"#flagscale-v2-2-0\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagScale v2.2.0 \u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#flagscale-v2-2-0\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u4f9d\u636e <code class=\"docutils literal notranslate\"><span class=\"pre\">v2.1.0...v2.2.0</span></code> \u7684\u63d0\u4ea4\u96c6\u6574\u7406\uff1a\u672c\u7248\u672c\u6ca1\u6709\u5bf9\u5e94\u7684\u7279\u6027\u63d0\u6848\u6587\u6863\uff0c\u672c\u6761\u53d1\u5e03\u7ebf\u7684\u53d1\u5e03\u6e05\u5355\u5c06 FlagScale \u9489\u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">v2.2.0</span></code>\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d8\u66f4\u7279\u6027<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>"}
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
