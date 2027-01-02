selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5339\u914d\u89c4\u5219<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u7b97\u5b50\u540d\u548c\u6570\u636e\u7c7b\u578b\u952e\u5fc5\u987b\u7cbe\u786e\u5339\u914d\uff0c\u5305\u62ec\u524d\u5bfc\u4e0b\u5212\u7ebf\u3002\n\u5bf9\u4e8e\u5305\u542b <code class=\"docutils literal notranslate\"><span class=\"pre\">config.inputs.args</span></code> \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">config.inputs.kwargs</span></code> \u7684\u8bb0\u5f55\uff0c\n\u5339\u914d\u5668\u4f1a\u68c0\u67e5\u5d4c\u5957\u7684\u8f93\u5165\u7ed3\u6784\u3001\u6807\u91cf\u503c/\u7c7b\u578b\uff0c\n\u4ee5\u53ca\u6240\u8bb0\u5f55\u7684\u5f20\u91cf\u5f62\u72b6\u3001\u6570\u636e\u7c7b\u578b\u3001\u6b65\u957f\u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">requires_grad</span></code>\u3002</p><p>benchmark \u4f1a\u5c06\u5176\u9009\u5b9a\u7684\u6267\u884c\u8bbe\u5907\u4f20\u9012\u7ed9\u5339\u914d\u5668\u3002\n\u8bb0\u5f55\u4e2d\u540d\u4e3a <code class=\"docutils literal notranslate\"><span class=\"pre\">device</span></code> \u7684\u53c2\u6570\u82e5\u8bb0\u5f55\u4e3a <code class=\"docutils literal notranslate\"><span class=\"pre\">cuda</span></code> \u6216 <code class=\"docutils literal notranslate\"><span class=\"pre\">cuda:0</span></code>\uff0c\n\u4e5f\u53ef\u4ee5\u5339\u914d\u5f53\u524d\u9009\u5b9a\u7684\u52a0\u901f\u5668\uff08\u4f8b\u5982 <code class=\"docutils literal notranslate\"><span class=\"pre\">npu</span></code> \u6216 <code class=\"docutils literal notranslate\"><span class=\"pre\">mlu:2</span></code>\uff09\u3002</p>", "a[href=\"#nvidia\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5916\u90e8 NVIDIA \u6027\u80fd\u57fa\u7ebf<a class=\"headerlink\" href=\"#nvidia\" title=\"Link to this heading\">#</a></h1><p>\u4f20\u5165 <code class=\"docutils literal notranslate\"><span class=\"pre\">--base-data</span></code> \u5373\u53ef\u5c06\u5019\u9009\u5b9e\u73b0\u7684\u8ba1\u65f6\u7ed3\u679c\u4e0e <code class=\"docutils literal notranslate\"><span class=\"pre\">ops-baseline</span></code> JSON \u6587\u4ef6\u8fdb\u884c\u5bf9\u6bd4\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u7ed3\u679c\u4e0e\u786c\u4ef6\u7f29\u653e<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u547d\u4e2d\u5339\u914d\u540e\uff0cbenchmark JSON \u4f1a\u65b0\u589e <code class=\"docutils literal notranslate\"><span class=\"pre\">vs</span> <span class=\"pre\">Base</span></code> \u5217\u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">compared_speedup</span></code>\uff1a</p>"}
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
