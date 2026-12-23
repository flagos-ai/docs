selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u524d\u63d0\u6761\u4ef6<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u5b89\u88c5\u524d\u8bf7\u51c6\u5907\u4ee5\u4e0b\u5185\u5bb9\uff1a</p>", "a[href=\"#id6\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5907\u7528\u65b9\u6848<a class=\"headerlink\" href=\"#id6\" title=\"Link to this heading\">#</a></h2><p>\u5982\u679c\u5b89\u88c5\u5931\u8d25\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ece\u6e90\u7801\u68c0\u51fa\u5b89\u88c5<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u5f53\u4f60\u9700\u8981\u53ef\u7f16\u8f91\u4ee3\u7801\u3001\u6587\u6863\u66f4\u65b0\u6216\u56fa\u5b9a\u63d0\u4ea4\u65f6\uff0c\u8bf7\u4f7f\u7528\u6e90\u7801\u68c0\u51fa\u3002</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u540e\u7aef<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u5728\u8f6c\u6362\u548c\u91cf\u5316\u547d\u4ee4\u4e2d\u663e\u5f0f\u4f20\u5165\u540e\u7aef\uff1a</p>", "a[href=\"#pypi\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ece PyPI \u5b89\u88c5<a class=\"headerlink\" href=\"#pypi\" title=\"Link to this heading\">#</a></h2><p>\u4f7f\u7528\u5df2\u53d1\u5e03\u7684 wheel \u5b89\u88c5\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u5b89\u88c5<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u68c0\u67e5\u5305\u5165\u53e3\u70b9\uff1a</p>", "a[href=\"#flagos-compressor\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b89\u88c5 FlagOS-Compressor<a class=\"headerlink\" href=\"#flagos-compressor\" title=\"Link to this heading\">#</a></h1><p>\u5728\u8fd0\u884c\u68c0\u67e5\u3001\u8f6c\u6362\u3001\u91cf\u5316\u6216\u9a8c\u8bc1\u547d\u4ee4\u4e4b\u524d\uff0c\u8bf7\u5148\u5b89\u88c5 FlagOS-Compressor\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8bb0\u5f55\u7248\u672c\u4fe1\u606f<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u751f\u6210\u4ea7\u7269\u65f6\u8bb0\u5f55\u51c6\u786e\u7684\u5de5\u5177\u4fee\u8ba2\u7248\u672c\u548c\u6a21\u578b\u8f93\u5165\uff1a</p>"}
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
