selector_to_html = {"a[href=\"#c\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">C++ \u4ee3\u7801\u7279\u5316<a class=\"headerlink\" href=\"#c\" title=\"Link to this heading\">#</a></h2><p>\u540e\u7aef\u6e90\u7801\u653e\u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec_cpp/</span></code> \u4e0b\u4e0e\u88ab\u66ff\u6362\u4e3b\u5e72\u6587\u4ef6\u76f8\u540c\u7684\u8def\u5f84\uff0c\u6784\u5efa\u65f6\u4f1a\u6253\u5370\u5b9e\u9645\u751f\u6548\u7684\u66ff\u6362\uff1a</p>", "a[href=\"#python\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Python \u4ee3\u7801\u7279\u5316<a class=\"headerlink\" href=\"#python\" title=\"Link to this heading\">#</a></h2><p>\u4f7f\u7528\u8fd9\u4e9b\u673a\u5236\u65f6\u9700\u9075\u5b88\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u63a5\u5165\u65b9\u5f0f<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>Python \u4fa7\u7684\u7279\u5316\u901a\u8fc7 <code class=\"docutils literal notranslate\"><span class=\"pre\">python/triton/_flagtree_spec.py</span></code> \u63a5\u5165\u3002\u6bcf\u4e2a\u540e\u7aef\u90fd\u9700\u8981\u5728\u4e3b\u5e72\u4e2d\u5efa\u7acb\u6307\u5411\u81ea\u8eab\u7279\u5316\u76ee\u5f55\u7684\u8f6f\u94fe\u63a5\u5e76\u63d0\u4ea4\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u6536\u8981\u6c42<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u67d0\u9879\u7279\u5316\u4ee5\u540e\u7aef\u7684\u6784\u5efa\u4e0e\u56de\u5f52\u7ed3\u679c\u901a\u8fc7\u4e3a\u51c6\uff0c\u673a\u5236\u5b58\u5728\u672c\u8eab\u4e0d\u6784\u6210\u8bc1\u636e\u3002\u5171\u4eab\u6539\u52a8\u82e5\u89e6\u53ca\u67d0\u540e\u7aef\u7279\u5316\u7684\u7ec4\u4ef6\uff0c\u4ecd\u9700\u590d\u6838\u8be5\u540e\u7aef\u5b9e\u73b0\uff1b\u5df2\u8bb0\u5f55\u7684\u5404\u540e\u7aef\u4f8b\u5916\u7ee7\u7eed\u6709\u6548\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u540e\u7aef\u7279\u5316<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u4fdd\u6301\u4e00\u5957\u5171\u4eab\u4e3b\u5e72\uff0c\u5404\u540e\u7aef\u53ea\u63d0\u4ea4\u81ea\u5df1\u9700\u8981\u7684\u5dee\u5f02\u3002\u540e\u7aef\u7279\u6709\u4ee3\u7801\u653e\u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec/</span></code>\uff08Python\uff09\u4e0e <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec_cpp/</span></code>\uff08C++\uff09\u3002\u4e3b\u5e72\u4ee3\u7801\u539f\u5219\u4e0a\u65e2\u4e0d\u5141\u8bb8\u76f4\u63a5\u51fa\u73b0\u67d0\u540e\u7aef\u7684\u7279\u5316\u5b9e\u73b0\uff0c\u4e5f\u4e0d\u5141\u8bb8\u5728\u7279\u5316\u524d\u5bf9\u540e\u7aef\u505a\u9009\u62e9\u5224\u65ad\uff0c\u9664\u975e\u8be5\u6587\u4ef6\u5728\u7279\u5316\u8fc1\u79fb\u4e4b\u524d\u5c31\u5df2\u7ecf\u6709\u540e\u7aef\u9009\u62e9\u903b\u8f91\u3002</p><p>\u8fd9\u6837\u505a\u7684\u76ee\u7684\u662f\u6574\u5408\u540e\u7aef\u63a5\u5165\u8303\u5f0f\u3001\u8ba9\u540e\u7aef\u7279\u5316\u5b9e\u73b0\u53ef\u5ba1\u9605\uff0c\u5e76\u4f7f\u540e\u7aef\u80fd\u591f\u590d\u7528\u516c\u5171\u4ee3\u7801\u3001\u8ddf\u8fdb Triton \u7248\u672c\u5347\u7ea7\u3001\u907f\u514d\u7f16\u8f91\u6a21\u5f0f\u51fa\u9519\u3002</p>"}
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
