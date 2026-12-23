selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u524d\u63d0\u6761\u4ef6<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u8f6c\u6362\u524d\uff0c\u8bf7\u51c6\u5907\uff1a</p>", "a[href=\"#fp4-fp8-bf16\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5c06 FP4 \u548c FP8 \u68c0\u67e5\u70b9\u8f6c\u6362\u4e3a BF16<a class=\"headerlink\" href=\"#fp4-fp8-bf16\" title=\"Link to this heading\">#</a></h1><p>\u5f53\u4f60\u9700\u8981\u6d6e\u70b9\u57fa\u7ebf\uff0c\u6216\u8fd0\u884c\u65f6\u65e0\u6cd5\u4f7f\u7528\u539f\u59cb FP4 \u6216 FP8 \u5e03\u5c40\u65f6\uff0c\u8bf7\u5c06\u6e90\u91cf\u5316\u7684\u68c0\u67e5\u70b9\u6743\u91cd\u8f6c\u6362\u4e3a BF16\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u68c0\u67e5\u8f93\u5165<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u5148\u8fd0\u884c\u68c0\u67e5\uff1a</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u7ed3\u679c<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u8f93\u51fa\u76ee\u5f55\u5305\u542b\u517c\u5bb9 BF16 \u7684\u68c0\u67e5\u70b9\u5206\u7247\u3001\u5206\u7247\u7d22\u5f15\u3001\u6a21\u578b\u914d\u7f6e\u3001\u5206\u8bcd\u5668\u6587\u4ef6\u548c\u8f6c\u6362\u5143\u6570\u636e\u3002</p>", "a[href=\"#bf16\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u751f\u6210 BF16 \u8f93\u51fa<a class=\"headerlink\" href=\"#bf16\" title=\"Link to this heading\">#</a></h2><p>\u79fb\u9664 <code class=\"docutils literal notranslate\"><span class=\"pre\">--dry-run</span></code> \u4ee5\u5199\u5165\u8f6c\u6362\u540e\u7684\u68c0\u67e5\u70b9\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u8f6c\u6362\u540e\u7684\u4ea7\u7269<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u8f6c\u6362\u540e\u8fd0\u884c\u9a8c\u8bc1\uff1a</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5907\u7528\u65b9\u6848<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u5982\u679c\u8f6c\u6362\u62a5\u544a\u672a\u627e\u5230\u652f\u6301\u7684 FP4 \u6216 FP8 \u5f20\u91cf\uff1a</p>", "a[href=\"#dry-run\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8fd0\u884c dry-run<a class=\"headerlink\" href=\"#dry-run\" title=\"Link to this heading\">#</a></h2><p>\u5728\u4e0d\u5199\u5165\u6743\u91cd\u7684\u60c5\u51b5\u4e0b\u9884\u89c8\u8f6c\u6362\u8ba1\u5212\uff1a</p>"}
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
