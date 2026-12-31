selector_to_html = {"a[href=\"reproducibility.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53ef\u590d\u73b0\u6027\u4e0e\u57fa\u51c6<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u5f53\u53e6\u4e00\u5957\u73af\u5883\u80fd\u7528\u8bb0\u5f55\u4e0b\u6765\u7684\u8f93\u5165\u91cd\u5efa\u540c\u4e00\u8d1f\u8f7d\uff0c\u5e76\u5728\u58f0\u660e\u7684\u5bb9\u5dee\u5185\u5f97\u5230\u540c\u4e00\u7ed3\u679c\u65f6\uff0c\u8be5\u7ed3\u679c\u624d\u662f\u53ef\u590d\u73b0\u7684\u3002\u672c\u9875\u5217\u51fa\u9700\u8981\u8bb0\u5f55\u4ec0\u4e48\u3001\u5982\u4f55\u91cd\u653e\u4e00\u6b21\u8fd0\u884c\uff0c\u4ee5\u53ca\u5982\u4f55\u8bfb\u53d6\u968f\u5305\u53d1\u5e03\u7684\u57fa\u51c6\u800c\u4e0d\u5938\u5927\u5b83\u6240\u6d4b\u7684\u5185\u5bb9\u3002</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u590d\u73b0\u4e00\u7bc7\u8bba\u6587\u7684\u7ed3\u679c<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u8bba\u6587\u5230\u4ee3\u7801\u662f\u4e00\u6b21\u5de5\u4f5c\u6d41\uff0c\u800c\u4e0d\u662f\u5355\u4e2a notebook\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6559\u7a0b\u4e4b\u5916\u7684\u793a\u4f8b<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u63a8\u8350\u7684\u5192\u70df\u8fd0\u884c<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u793a\u4f8b\u4f1a\u5148\u62a5\u544a\u6b63\u786e\u6027\u53c2\u8003\uff0c\u518d\u8c08\u901f\u5ea6\uff1aVQE \u4e0e MPS \u793a\u4f8b\u4f1a\u6253\u5370\u5c0f\u54c8\u5bc6\u987f\u91cf\u7684\u7cbe\u786e\u7a20\u5bc6\u57fa\u6001\u80fd\u91cf\u4ee5\u53ca\u6700\u7ec8\u80fd\u91cf\u5dee\uff0c\u5206\u7c7b\u5668\u5219\u4e0e\u6559\u5e08\u7ebf\u8def\u751f\u6210\u7684\u6570\u636e\u5bf9\u6bd4\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u6559\u7a0b<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u6559\u7a0b\u7cfb\u5217\u8bb2\u89e3\u53ef\u8fd0\u884c\u793a\u4f8b\u80cc\u540e\u7684\u6982\u5ff5\u3002\u65b0\u7528\u6237\u5efa\u8bae\u6309\u987a\u5e8f\u9605\u8bfb\uff0c\u4f46\u6bcf\u4e2a\u7b14\u8bb0\u672c\u540c\u6837\u53ef\u4ee5\u72ec\u7acb\u4f7f\u7528\u3002</p>"}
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
