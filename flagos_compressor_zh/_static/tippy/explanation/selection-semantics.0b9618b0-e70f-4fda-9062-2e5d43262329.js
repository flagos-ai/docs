selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5185\u7f6e\u9009\u62e9\u5668\u7684\u91cd\u8981\u6027<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u5185\u7f6e\u9009\u62e9\u5668\u7f16\u7801\u4e86\u5bf9\u53d7\u652f\u6301\u6a21\u578b\u5bb6\u65cf\u548c\u878d\u5408\u5e03\u5c40\u7684\u77e5\u8bc6\u3002\u5f53\u6a21\u578b\u5305\u542b\u4ee5\u4e0b\u5185\u5bb9\u65f6\uff0c\u5b83\u4eec\u6bd4\u6b63\u5219\u8868\u8fbe\u5f0f\u66f4\u5b89\u5168\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u8bed\u4e49<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u9009\u62e9\u6a21\u578b\u5b9a\u4e49\u54ea\u4e9b checkpoint \u6743\u91cd\u4f1a\u88ab\u8f6c\u6362\u3001\u54ea\u4e9b\u4fdd\u6301\u672a\u9009\u4e2d\u3002\u5b83\u65e8\u5728\u7b80\u5316\u9762\u5411\u67b6\u6784\u7684\u5e7f\u6cdb\u9009\u62e9\uff0c\u540c\u65f6\u5728\u9700\u8981\u65f6\u4ecd\u5141\u8bb8\u57fa\u4e8e\u540d\u79f0\u8fdb\u884c\u63a7\u5236\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5148\u5e76\u96c6\u540e\u5dee\u96c6<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u9009\u4e2d\u96c6\u5408\u5206\u4e24\u6b65\u6784\u5efa\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u5668\u8f93\u5165<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u9009\u62e9\u53ef\u4ee5\u6765\u81ea\uff1a</p>", "a[href=\"#id6\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5c06\u7a7a\u8fd0\u884c\u4f5c\u4e3a\u9009\u62e9\u5ba1\u67e5<a class=\"headerlink\" href=\"#id6\" title=\"Link to this heading\">#</a></h2><p>\u7a7a\u8fd0\u884c\u6a21\u5f0f\u662f\u9009\u62e9\u5ba1\u67e5\u6b65\u9aa4\u3002\u5b83\u5141\u8bb8\u4f60\u5728\u5199\u5165\u6743\u91cd\u4e4b\u524d\u68c0\u67e5\u9009\u4e2d\u6570\u91cf\u3001\u672a\u5339\u914d\u7684\u9009\u62e9\u5668\u3001\u5e03\u5c40\u7ea6\u675f\u548c\u878d\u5408\u5355\u5143\u7ea6\u675f\u3002</p><p>\u5728\u7a7a\u8fd0\u884c\u8f93\u51fa\u4e0e\u9884\u671f\u9009\u62e9\u4e00\u81f4\u4e4b\u524d\uff0c\u4e0d\u5e94\u8ba4\u4e3a\u91cf\u5316\u547d\u4ee4\u5df2\u7ecf\u51c6\u5907\u5c31\u7eea\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u878d\u5408\u5355\u5143\u8fb9\u754c<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u67d0\u4e9b\u5f20\u91cf\u4f1a\u88ab\u63a8\u7406\u5185\u6838\u4e00\u8d77\u4f7f\u7528\u3002\u62c6\u5206\u5b83\u4eec\u53ef\u80fd\u4ea7\u751f\u7ed3\u6784\u4e0d\u4e00\u81f4\u6216\u65e0\u6cd5\u52a0\u8f7d\u7684\u8f93\u51fa\u3002</p><p>\u793a\u4f8b\u5305\u62ec\uff1a</p>"}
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
