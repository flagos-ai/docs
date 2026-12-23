selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8f6c\u6362\u9636\u6bb5<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u8f6c\u6362\u9636\u6bb5\u4f5c\u7528\u4e8e\u9009\u4e2d\u7684\u6743\u91cd\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406\u6d41\u6c34\u7ebf<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor \u901a\u8fc7\u660e\u786e\u7684\u68c0\u67e5\u3001\u89c4\u5212\u3001\u8f6c\u6362\u3001\u5bfc\u51fa\u548c\u9a8c\u8bc1\u9636\u6bb5\u5904\u7406\u672c\u5730 checkpoint \u76ee\u5f55\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u89c4\u5212\u9636\u6bb5<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u89c4\u5212\u4f1a\u5c06\u547d\u4ee4\u884c\u9009\u9879\u4e0e\u53ef\u9009 recipe \u503c\u5408\u5e76\u4e3a\u4e00\u4e2a\u5904\u7406\u8ba1\u5212\u3002\u8be5\u8ba1\u5212\u4f1a\u89e3\u6790\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u68c0\u67e5\u9636\u6bb5<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u68c0\u67e5\u4f1a\u5728\u6743\u91cd\u8f6c\u6362\u6216\u91cf\u5316\u4e4b\u524d\u8bfb\u53d6\u7ed3\u6784\u5143\u6570\u636e\uff0c\u5e76\u8bc6\u522b\uff1a</p>", "a[href=\"#id6\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u9636\u6bb5<a class=\"headerlink\" href=\"#id6\" title=\"Link to this heading\">#</a></h2><p>\u9a8c\u8bc1\u4f1a\u5728\u5bfc\u51fa\u540e\u68c0\u67e5\u4e00\u81f4\u6027\uff0c\u7528\u4e8e\u5728\u8fd0\u884c\u65f6\u6d4b\u8bd5\u4e4b\u524d\u6355\u83b7\u7ed3\u6784\u548c\u5143\u6570\u636e\u9519\u8bef\u3002</p><p>\u9a8c\u8bc1\u4e0d\u80fd\u66ff\u4ee3\u63a8\u7406\u52a0\u8f7d\u3001\u7cbe\u5ea6\u8bc4\u4f30\u3001\u5185\u5b58\u5206\u6790\u6216\u541e\u5410\u91cf\u6d4b\u91cf\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5bfc\u51fa\u9636\u6bb5<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u5bfc\u51fa\u4f1a\u5199\u5165\u5b8c\u6574\u7684\u8f93\u51fa\u6a21\u578b\u76ee\u5f55\u3002\u6839\u636e\u64cd\u4f5c\u4e0d\u540c\uff0c\u8fd9\u53ef\u80fd\u5305\u62ec\uff1a</p>", "a[href=\"#checkpoint\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6e90 checkpoint \u5047\u8bbe<a class=\"headerlink\" href=\"#checkpoint\" title=\"Link to this heading\">#</a></h2><p>\u8f93\u5165\u662f\u672c\u5730 <a class=\"reference external\" href=\"https://huggingface.co/docs\">Hugging Face</a> <code class=\"docutils literal notranslate\"><span class=\"pre\">safetensors</span></code> \u6a21\u578b\u76ee\u5f55\u3002\u5178\u578b\u8f93\u5165\u5305\u542b\uff1a</p>"}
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
