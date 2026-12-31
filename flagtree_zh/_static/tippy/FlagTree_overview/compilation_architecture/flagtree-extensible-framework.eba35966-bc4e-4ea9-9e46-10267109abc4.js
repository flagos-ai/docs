selector_to_html = {"a[href=\"backend-specialization.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u540e\u7aef\u7279\u5316<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u4fdd\u6301\u4e00\u5957\u5171\u4eab\u4e3b\u5e72\uff0c\u5404\u540e\u7aef\u53ea\u63d0\u4ea4\u81ea\u5df1\u9700\u8981\u7684\u5dee\u5f02\u3002\u540e\u7aef\u7279\u6709\u4ee3\u7801\u653e\u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec/</span></code>\uff08Python\uff09\u4e0e <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec_cpp/</span></code>\uff08C++\uff09\u3002\u4e3b\u5e72\u4ee3\u7801\u539f\u5219\u4e0a\u65e2\u4e0d\u5141\u8bb8\u76f4\u63a5\u51fa\u73b0\u67d0\u540e\u7aef\u7684\u7279\u5316\u5b9e\u73b0\uff0c\u4e5f\u4e0d\u5141\u8bb8\u5728\u7279\u5316\u524d\u5bf9\u540e\u7aef\u505a\u9009\u62e9\u5224\u65ad\uff0c\u9664\u975e\u8be5\u6587\u4ef6\u5728\u7279\u5316\u8fc1\u79fb\u4e4b\u524d\u5c31\u5df2\u7ecf\u6709\u540e\u7aef\u9009\u62e9\u903b\u8f91\u3002</p><p>\u8fd9\u6837\u505a\u7684\u76ee\u7684\u662f\u6574\u5408\u540e\u7aef\u63a5\u5165\u8303\u5f0f\u3001\u8ba9\u540e\u7aef\u7279\u5316\u5b9e\u73b0\u53ef\u5ba1\u9605\uff0c\u5e76\u4f7f\u540e\u7aef\u80fd\u591f\u590d\u7528\u516c\u5171\u4ee3\u7801\u3001\u8ddf\u8fdb Triton \u7248\u672c\u5347\u7ea7\u3001\u907f\u514d\u7f16\u8f91\u6a21\u5f0f\u51fa\u9519\u3002</p>", "a[href=\"#flagtree\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagTree \u53ef\u6269\u5c55\u6846\u67b6<a class=\"headerlink\" href=\"#flagtree\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u53ef\u6269\u5c55\u6846\u67b6\u4e13\u95e8\u8bbe\u8ba1\u7528\u4e8e\u652f\u6301\u591a\u540e\u7aef\u7f16\u8bd1\u548c\u4e09\u7ea7\u7f16\u8bd1\u5668\u8bed\u8a00\uff0c\u5982<a class=\"reference internal\" href=\"../features.html\"><span class=\"std std-doc\">\u7279\u6027</span></a>\u90e8\u5206\u6240\u8ff0\u3002</p>", "a[href=\"../features.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u5305\u542b\u4ee5\u4e0b\u4e3b\u8981\u7279\u6027\uff1a</p>"}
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
