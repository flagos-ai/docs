selector_to_html = {"a[href=\"#mrg32k3a-fp64-lookahead\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">MRG32K3A FP64 lookahead \u4f18\u5316<a class=\"headerlink\" href=\"#mrg32k3a-fp64-lookahead\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#ascend-910b-cann-9-0\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Ascend 910B CANN 9.0 \u8fd0\u884c\u65f6\u652f\u6301<a class=\"headerlink\" href=\"#ascend-910b-cann-9-0\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id5\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u672c\u7248\u672c\u7684\u72b6\u6001<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h3><p>\u4e03\u4e2a Philox \u5206\u5e03 API \u767b\u8bb0\u4e3a <code class=\"docutils literal notranslate\"><span class=\"pre\">stable:</span> <span class=\"pre\">'0.1'</span></code>\u3002XORWOW\u3001MRG32K3A\u3001MTGP32 \u7684\u5206\u5e03\u6761\u76ee\u4e0e\u56db\u4e2a\nPoisson \u6761\u76ee\u767b\u8bb0\u4e3a <code class=\"docutils literal notranslate\"><span class=\"pre\">alpha:</span> <span class=\"pre\">'0.2'</span></code>\uff0c\u4ecd\u5728\u6309\u8bbe\u5907\u505a\u6027\u80fd\u8fed\u4ee3\uff1b\u4f7f\u7528\u5b83\u4eec\u9700\u8981\u5728 runner \u4e0a\u663e\u5f0f\u7ed9\u51fa\n\u7b97\u5b50\u5217\u8868\u3002\u5404\u751f\u6210\u5668\u7684\u72b6\u6001\u8bed\u4e49\u4e0e\u5f53\u524d\u72b6\u6001\u7684\u8bc1\u636e\u89c1 <a class=\"reference internal\" href=\"../overview/rng-families.html\"><span class=\"std std-doc\">RNG \u751f\u6210\u5668\u65cf</span></a>\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>FlagRAND \u7684\u9996\u4e2a\u53d1\u5e03\u7248\u672c\uff0c\u7248\u672c\u53f7 <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>\u3002</p>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>FlagRAND \u7684\u9996\u4e2a\u53d1\u5e03\u7248\u672c\uff0c\u7248\u672c\u53f7 <code class=\"docutils literal notranslate\"><span class=\"pre\">0.1.0</span></code>\u3002</p>", "a[href=\"../overview/rng-families.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">RNG \u751f\u6210\u5668\u65cf<a class=\"headerlink\" href=\"#rng\" title=\"Link to this heading\">#</a></h1><p>FlagRAND \u5728\u7edf\u4e00\u7684 Host API \u5f62\u6001\u4e0b\u63d0\u4f9b\u56db\u4e2a\u751f\u6210\u5668\u65cf\u3002Host API \u4ee5 cuRAND \u7684\u64cd\u4f5c\u540d\u4f5c\u4e3a\u529f\u80fd\n\u53c2\u7167\uff0c\u9a8c\u8bc1\u8303\u56f4\u8986\u76d6\u751f\u6210\u5668\u9012\u63a8\u3001\u72b6\u6001\u5ef6\u7eed\u3001seed \u53ef\u91cd\u590d\u6027\u548c\u5206\u5e03\u6570\u5b66\u3002</p>", "a[href=\"#id2\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210\u5668\u65cf<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id4\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u5e73\u53f0\u4e0e\u9002\u914d\u5c42<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id3\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u8f93\u51fa<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h3>"}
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
