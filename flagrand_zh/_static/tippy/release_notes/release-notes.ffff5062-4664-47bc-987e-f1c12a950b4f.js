selector_to_html = {"a[href=\"#mrg32k3a-fp64-lookahead\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">MRG32K3A FP64 lookahead \u4f18\u5316<a class=\"headerlink\" href=\"#mrg32k3a-fp64-lookahead\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id4\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u8f93\u51fa<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u7279\u6027<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>FlagRAND \u7684\u9996\u4e2a\u53d1\u5e03\u7248\u672c\uff0c\u7248\u672c\u53f7 <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>\u3002</p>", "a[href=\"#ascend-910b-cann-9-0\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Ascend 910B CANN 9.0 \u8fd0\u884c\u65f6\u652f\u6301<a class=\"headerlink\" href=\"#ascend-910b-cann-9-0\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id3\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210\u5668\u65cf<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id5\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u5e73\u53f0\u4e0e\u9002\u914d\u5c42<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h3>"}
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
