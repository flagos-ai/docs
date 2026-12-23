selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u56de\u9000\u5904\u7406<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u5982\u679c\u65e0\u6cd5\u5b89\u5168\u8bc6\u522b\u6a21\u578b\u5bb6\u65cf\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406\u6a21\u578b\u5bb6\u65cf<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u4f7f\u7528\u6a21\u578b\u5bb6\u65cf\u68c0\u67e5\uff0c\u4e3a Dense\u3001MoE\u3001DeepSeek \u7c7b\u4ee5\u53ca\u7279\u6b8a checkpoint \u5e03\u5c40\u9009\u62e9\u5b89\u5168\u7684\u9009\u62e9\u5668\u3001\u91cf\u5316\u65b9\u6848\u548c\u9a8c\u8bc1\u8303\u56f4\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u6bcf\u4e2a\u5bb6\u65cf\u7528\u4f8b<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u751f\u6210\u540e\uff0c\u9a8c\u8bc1\u6bcf\u4e2a\u8f93\u51fa\uff1a</p>", "a[href=\"#moe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406 MoE \u6a21\u578b<a class=\"headerlink\" href=\"#moe\" title=\"Link to this heading\">#</a></h2><p>\u4f7f\u7528 MoE \u9009\u62e9\u5668\u4ee5\u4fdd\u6301\u4e13\u5bb6\u7ed3\u6784\u5b8c\u6574\u3002</p><p>\u5bf9\u4e8e\u8def\u7531\u4e13\u5bb6\u538b\u7f29\uff1a</p>", "a[href=\"#qwen3-5-moe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406 Qwen3.5 MoE \u6a21\u578b<a class=\"headerlink\" href=\"#qwen3-5-moe\" title=\"Link to this heading\">#</a></h2><p>\u8be5\u5b9e\u73b0\u53ef\u8bc6\u522b Qwen3.5 MoE \u6a21\u578b\u7c7b\u578b <code class=\"docutils literal notranslate\"><span class=\"pre\">qwen3_5_moe</span></code> \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">qwen3_5_moe_text</span></code>\uff0c\u4ee5\u53ca <code class=\"docutils literal notranslate\"><span class=\"pre\">Qwen3_5MoeForConditionalGeneration</span></code> \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">Qwen3_5MoeForCausalLM</span></code> \u7b49\u6a21\u578b\u7c7b\u3002</p><p>\u53d7\u652f\u6301\u7684\u878d\u5408\u4e13\u5bb6\u6743\u91cd\u7ec4\u5177\u6709\u5982\u4e0b\u903b\u8f91\u5f62\u72b6\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u524d\u63d0\u6761\u4ef6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u9009\u62e9\u5bb6\u65cf\u5de5\u4f5c\u6d41\u4e4b\u524d\uff1a</p>", "a[href=\"#deepseek\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406 DeepSeek \u7c7b\u6a21\u578b<a class=\"headerlink\" href=\"#deepseek\" title=\"Link to this heading\">#</a></h2><p>DeepSeek \u7c7b\u6a21\u578b\u53ef\u80fd\u5305\u542b MLA \u98ce\u683c\u7684\u6ce8\u610f\u529b\u540d\u79f0\u4ee5\u53ca\u6807\u51c6\u6216\u878d\u5408\u4e13\u5bb6\u5e03\u5c40\u3002\u53ef\u8bc6\u522b\u7684\u6295\u5f71\u53f6\u8282\u70b9\u53ef\u80fd\u5305\u62ec\uff1a</p>", "a[href=\"#dense\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5904\u7406 Dense \u6a21\u578b<a class=\"headerlink\" href=\"#dense\" title=\"Link to this heading\">#</a></h2><p>\u5bf9\u6807\u51c6\u6ce8\u610f\u529b\u52a0\u95e8\u63a7 MLP \u67b6\u6784\u4f7f\u7528 Dense \u68c0\u67e5\u3002</p><p>\u4ece\u4fdd\u5b88\u7684 W8A16 group \u57fa\u7ebf\u5f00\u59cb\uff1a</p>"}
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
