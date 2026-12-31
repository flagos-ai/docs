selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. \u6d4b\u8bd5\u914d\u7f6e<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/config.yaml</span></code> \u5217\u51fa\u4e86\u6bcf\u4e2a\u540e\u7aef\u53ca\u5176\u662f\u5426 <code class=\"docutils literal notranslate\"><span class=\"pre\">enabled</span></code>\u3002\n\u5de5\u4f5c\u6d41\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">prepare</span></code> \u4efb\u52a1\u8bfb\u53d6\u8be5\u6587\u4ef6\u5e76\u636e\u6b64\u6784\u5efa\u4efb\u52a1\u77e9\u9635\u3002</p><p>\u6bcf\u4e2a\u540e\u7aef\u7684\u914d\u7f6e\u6587\u4ef6\uff08<code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/&lt;NAME&gt;.yaml</span></code>\uff09\u8bbe\u7f6e\u4ee5\u4e0b\u5185\u5bb9\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. \u5728\u672c\u5730\u590d\u73b0\u4e00\u6b21\u8fd0\u884c<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u5728\u76ee\u6807\u786c\u4ef6\u4e0a\u5b89\u88c5\u5e26 <code class=\"docutils literal notranslate\"><span class=\"pre\">test</span></code> \u9644\u52a0\u9879\u7684 <em>FlagGems</em>\uff0c\u7136\u540e\u8fd0\u884c\uff1a</p>", "a[href=\"#qa\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">QA \u9a8c\u6536\u6d4b\u8bd5<a class=\"headerlink\" href=\"#qa\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">.github/workflows/ops-test.yaml</span></code> \u662f <em>FlagGems</em> \u7684\u5168\u91cf\u7a0b\u7b97\u5b50 QA \u9a8c\u6536\u5de5\u4f5c\u6d41\u3002\n\u5b83\u4f1a\u5728\u6bcf\u4e2a\u652f\u6301\u7684\u786c\u4ef6\u540e\u7aef\u4e0a\u8fd0\u884c\u7cbe\u5ea6\u4e0e\u6027\u80fd\u6d4b\u8bd5\u5957\u4ef6\uff0c\n\u5e76\u5c06\u7ed3\u679c\u4e0a\u4f20\u5230 op-monitor \u4eea\u8868\u76d8\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. \u6d4b\u8bd5\u73af\u5883<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u6bcf\u4e2a\u540e\u7aef\u90fd\u8fd0\u884c\u5728\u914d\u5907\u771f\u5b9e\u52a0\u901f\u5668\u786c\u4ef6\u7684\u81ea\u6258\u7ba1 runner \u4e0a\u7684\u4e13\u7528\u5bb9\u5668\u4e2d\u3002\n\u5f53\u524d\u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/config.yaml</span></code> \u4e2d\u542f\u7528\u7684\u540e\u7aef\u6709\uff1a</p>"}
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
