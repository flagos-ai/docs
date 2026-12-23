selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e3a\u4ec0\u4e48\u4ecd\u9700\u8fdb\u884c\u8fd0\u884c\u65f6\u68c0\u67e5<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u63a8\u7406\u6846\u67b6\u4f1a\u901a\u8fc7\u81ea\u8eab\u7684\u52a0\u8f7d\u5668\u548c\u5185\u6838\u89e3\u91ca <code class=\"docutils literal notranslate\"><span class=\"pre\">config.json</span></code>\u3001\u91cf\u5316\u5143\u6570\u636e\u548c\u6743\u91cd\u5b58\u50a8\u683c\u5f0f\u3002\u652f\u6301\u60c5\u51b5\u4f1a\u56e0\u6846\u67b6\u7248\u672c\u3001\u540e\u7aef\u3001\u8bbe\u5907\u548c\u91cf\u5316\u65b9\u6848\u800c\u5f02\u3002</p><p>\u4f8b\u5982\uff0cW8A8 \u6784\u4ef6\u53ef\u80fd\u901a\u8fc7\u7ed3\u6784\u9a8c\u8bc1\uff0c\u4f46\u4ecd\u4f1a\u5728\u7f3a\u5c11\u52a8\u6001\u9010 token INT8 \u5185\u6838\u7684\u76ee\u6807\u5e73\u53f0\u4e0a\u5931\u8d25\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u8fb9\u754c<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u9a8c\u8bc1\u4f1a\u68c0\u67e5\u8f6c\u6362\u6216\u91cf\u5316\u8f93\u51fa\u76ee\u5f55\u7684\u5185\u90e8\u4e00\u81f4\u6027\u3002\u5b83\u662f\u8fd0\u884c\u65f6\u6d4b\u8bd5\u524d\u7684\u7ed3\u6784\u95e8\u69db\uff0c\u5e76\u4e0d\u4fdd\u8bc1\u5df2\u53ef\u90e8\u7f72\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u4e0d\u80fd\u8bc1\u660e\u4ec0\u4e48<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u9a8c\u8bc1\u4e0d\u80fd\u8bc1\u660e\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u53ef\u4ee5\u8bc1\u660e\u4ec0\u4e48<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u9a8c\u8bc1\u53ef\u4ee5\u786e\u8ba4\u751f\u6210\u7684\u6784\u4ef6\u5177\u6709\u9884\u671f\u7684\u6587\u4ef6\u548c\u5143\u6570\u636e\u7ed3\u6784\u3002\u5b83\u4f1a\u68c0\u67e5\u4ee5\u4e0b\u65b9\u9762\uff1a</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b9e\u9645\u9a8c\u8bc1\u94fe<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u5b8c\u6574\u7684\u9a8c\u8bc1\u94fe\u5305\u542b\u591a\u4e2a\u95e8\u69db\uff1a</p>"}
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
