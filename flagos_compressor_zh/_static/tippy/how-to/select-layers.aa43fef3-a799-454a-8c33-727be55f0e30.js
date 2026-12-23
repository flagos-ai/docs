selector_to_html = {"a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u5c42<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u5f53\u4f60\u9700\u8981\u4ec5\u91cf\u5316\u68c0\u67e5\u70b9\u7684\u4e00\u90e8\u5206\uff0c\u6216\u6392\u9664\u5e94\u4fdd\u6301\u672a\u91cf\u5316\u7684\u6743\u91cd\u65f6\uff0c\u8bf7\u6709\u9488\u5bf9\u6027\u5730\u9009\u62e9\u5c42\u3002</p>", "a[href=\"#id6\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6309\u68c0\u67e5\u70b9\u6743\u91cd\u540d\u79f0\u9009\u62e9<a class=\"headerlink\" href=\"#id6\" title=\"Link to this heading\">#</a></h2><p>\u4ec5\u5f53\u5185\u7f6e\u9009\u62e9\u5668\u8303\u56f4\u8fc7\u5bbd\u65f6\uff0c\u624d\u4f7f\u7528 <code class=\"docutils literal notranslate\"><span class=\"pre\">--select-name</span></code>\uff1a</p>", "a[href=\"#id9\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u9009\u62e9\u7ed3\u679c<a class=\"headerlink\" href=\"#id9\" title=\"Link to this heading\">#</a></h2><p>\u53ea\u6709\u5b8c\u6210 dry-run \u9a8c\u8bc1\u540e\uff0c\u9009\u62e9\u4efb\u52a1\u624d\u7b97\u5b8c\u6210\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u524d\u7f6e\u6761\u4ef6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u9009\u62e9\u5c42\u4e4b\u524d\uff0c\u5148\u8fd0\u884c\u68c0\u67e5\uff1a</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u7ec4\u5408\u9009\u62e9\u5668<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u591a\u4e2a <code class=\"docutils literal notranslate\"><span class=\"pre\">--select</span></code> \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">--select-name</span></code> \u9009\u9879\u4f1a\u5f62\u6210\u5e76\u96c6\uff1a</p>", "a[href=\"#id7\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u907f\u514d\u62c6\u5206\u878d\u5408\u5355\u5143<a class=\"headerlink\" href=\"#id7\" title=\"Link to this heading\">#</a></h2><p>\u907f\u514d\u62c6\u5206\uff1a</p>", "a[href=\"#id8\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406\u8f85\u52a9\u7d22\u5f15\u5668\u6743\u91cd<a class=\"headerlink\" href=\"#id8\" title=\"Link to this heading\">#</a></h2><p>\u67d0\u4e9b\u6a21\u578b\u5305\u542b <code class=\"docutils literal notranslate\"><span class=\"pre\">self_attn.indexer</span></code> \u8f85\u52a9\u6a21\u5757\u3002\u5982\u679c\u8fd9\u4e9b\u6a21\u5757\u88ab\u610f\u5916\u9009\u4e2d\uff0c\u8bf7\u5c06\u5176\u6392\u9664\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4f18\u5148\u9009\u62e9\u5185\u7f6e\u9009\u62e9\u5668<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u5bf9\u4e8e\u5df2\u8bc6\u522b\u7684\u878d\u5408\u5e03\u5c40\u548c\u4e13\u5bb6\u6743\u91cd\u7ec4\uff0c\u5185\u7f6e\u9009\u62e9\u5668\u6bd4\u6b63\u5219\u8868\u8fbe\u5f0f\u66f4\u5b89\u5168\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6309\u9009\u62e9\u5668\u6216\u540d\u79f0\u6392\u9664<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u4f7f\u7528\u6392\u9664\u89c4\u5219\u4ece\u5df2\u9009\u96c6\u5408\u4e2d\u6263\u9664\u5185\u5bb9\uff1a</p>"}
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
