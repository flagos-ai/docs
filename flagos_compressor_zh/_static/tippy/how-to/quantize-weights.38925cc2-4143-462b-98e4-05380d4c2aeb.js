selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4f7f\u7528\u914d\u65b9<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u5f53\u4f60\u9700\u8981\u53ef\u590d\u73b0\u6027\u65f6\uff0c\u5c06\u7a33\u5b9a\u7684\u91cf\u5316\u8bbe\u7f6e\u79fb\u5165 YAML\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u91cf\u5316\u6743\u91cd<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u5f53\u4f60\u9700\u8981\u9762\u5411\u63a8\u7406\u6d4b\u8bd5\u7684 W4A16\u3001W8A16\u3001W8A8\u3001GPTQ\u3001AWQ \u6216 AutoRound \u4ea7\u7269\u65f6\uff0c\u91cf\u5316\u9009\u5b9a\u7684\u68c0\u67e5\u70b9\u6743\u91cd\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u91cf\u5316\u7cfb\u5217<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>W8A16 \u901a\u9053\u6a21\u5f0f\u4e5f\u662f\u666e\u901a Linear \u548c\u6ce8\u610f\u529b\u6743\u91cd\u7684\u6709\u6548 INT8 \u7b56\u7565\u3002\u4e0d\u8981\u5c06\u5176\u7528\u4e8e\u8def\u7531 MoE \u6743\u91cd\uff1b\u8bf7\u4f7f\u7528 W8A16 \u5206\u7ec4\u6a21\u5f0f\uff0c\u6216\u5b8c\u6574\u7684 W8A8 \u7b56\u7565\u3002\u901a\u9053\u7b56\u7565\u4ece\u4e0d\u63a5\u53d7 <code class=\"docutils literal notranslate\"><span class=\"pre\">--group-size</span></code>\u3002</p>", "a[href=\"#w8a16-dry-run\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8fd0\u884c\u4fdd\u5b88\u7684 W8A16 dry-run<a class=\"headerlink\" href=\"#w8a16-dry-run\" title=\"Link to this heading\">#</a></h2><p>\u4f7f\u7528 W8A16 \u5206\u7ec4\u91cf\u5316\u4f5c\u4e3a\u7b2c\u4e00\u4e2a\u57fa\u7ebf\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u524d\u7f6e\u6761\u4ef6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u91cf\u5316\u4e4b\u524d\uff0c\u8bf7\u51c6\u5907\uff1a</p>", "a[href=\"#id6\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u56de\u9000\u65b9\u6848<a class=\"headerlink\" href=\"#id6\" title=\"Link to this heading\">#</a></h2><p>\u5982\u679c\u91cf\u5316\u5931\u8d25\uff1a</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u8f93\u51fa<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u9a8c\u8bc1\u6bcf\u4e2a\u751f\u6210\u7684\u4ea7\u7269\uff1a</p>", "a[href=\"#w4a16\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210 W4A16 \u4ea7\u7269<a class=\"headerlink\" href=\"#w4a16\" title=\"Link to this heading\">#</a></h2><p>\u5f53\u4f60\u9700\u8981\u6700\u5927\u538b\u7f29\u5019\u9009\u65b9\u6848\u65f6\uff0c\u4f7f\u7528 W4A16\uff1a</p>", "a[href=\"#w8a8\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210 W8A8 \u4ea7\u7269<a class=\"headerlink\" href=\"#w8a8\" title=\"Link to this heading\">#</a></h2><p>\u4ec5\u5f53\u76ee\u6807\u8fd0\u884c\u65f6\u652f\u6301\u52a8\u6001\u9010 token INT8 \u6fc0\u6d3b\u5904\u7406\u65f6\uff0c\u624d\u4f7f\u7528 W8A8\uff1a</p>", "a[href=\"#w8a16\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210 W8A16 \u4ea7\u7269<a class=\"headerlink\" href=\"#w8a16\" title=\"Link to this heading\">#</a></h2><p>\u79fb\u9664 <code class=\"docutils literal notranslate\"><span class=\"pre\">--dry-run</span></code>\uff1a</p>"}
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
