selector_to_html = {"a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">5. \u53c2\u8003\u8d44\u6599<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#dcu\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u6d77\u5149 DCU \u540e\u7aef\u4f18\u5316\u6307\u5357<a class=\"headerlink\" href=\"#dcu\" title=\"Link to this heading\">#</a></h1><p>Triton \u5185\u6838\u901a\u8fc7 HIP \u7f16\u8bd1\u5668\u6d41\u6c34\u7ebf\u5728\u6d77\u5149 DCU \u52a0\u901f\u5668\u4e0a\u6267\u884c\u3002\n\u5206\u5757\u5927\u5c0f\u3001\u6d3b\u8dc3 warp \u6570\u91cf\u3001\u8f6f\u4ef6\u6d41\u6c34\u7ebf\u6df1\u5ea6\u4ee5\u53ca\u7a0b\u5e8f\u7f51\u683c\u6392\u5217\u65b9\u5f0f\uff0c\n\u5171\u540c\u51b3\u5b9a\u4e86\u7269\u7406\u5411\u91cf\u5bc4\u5b58\u5668\u3001\u7247\u4e0a\u5171\u4eab\u5b58\u50a8\uff08LDS\uff09\u548c L2 \u7f13\u5b58\u7684\u5229\u7528\u6548\u7387\u3002</p><p>\u672c\u6307\u5357\u4ee5\u5177\u6709\u4ee3\u8868\u6027\u7684\u6d77\u5149 BW / <code class=\"docutils literal notranslate\"><span class=\"pre\">gfx936</span></code> \u67b6\u6784\u4e3a\u4f8b\uff0c\n\u8be6\u7ec6\u4ecb\u7ecd\u6838\u5fc3\u786c\u4ef6\u9650\u5236\u4e0e\u4f18\u5316\u7b56\u7565\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. \u786c\u4ef6\u8d44\u6e90\u4e0e\u8c03\u4f18\u8fb9\u754c<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#dumma\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. DUMMA \u786c\u4ef6\u77e9\u9635\u6307\u4ee4\u5f62\u72b6<a class=\"headerlink\" href=\"#dumma\" title=\"Link to this heading\">#</a></h2><p>\u4e0b\u8868\u5217\u51fa\u4e86 <em>DTK 26.04.1 DUMMA \u7528\u6237\u624b\u518c</em> \u7b2c 3 \u7ae0\u8868 3.1 \u4e2d\u7684\n<code class=\"docutils literal notranslate\"><span class=\"pre\">16</span> <span class=\"pre\">\u00d7</span> <span class=\"pre\">16</span> <span class=\"pre\">\u00d7</span> <span class=\"pre\">K</span></code> \u5355\u6307\u4ee4\u786c\u4ef6\u6267\u884c\u5f62\u72b6\uff1a</p>", "a[href=\"#l2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">4. \u5206\u7ec4\u8c03\u5ea6\uff1a\u6700\u5927\u5316 L2 \u7f13\u5b58\u6570\u636e\u590d\u7528<a class=\"headerlink\" href=\"#l2\" title=\"Link to this heading\">#</a></h2><p>\u5f15\u5165 <code class=\"docutils literal notranslate\"><span class=\"pre\">GROUP_M</span></code> \u5c06 M \u7ef4\u5ea6\u4e0a\u76f8\u90bb\u7684\u7a0b\u5e8f\u5206\u7ec4\uff0c\u4f7f\u591a\u4e2a M \u5206\u5757\u80fd\u591f\u590d\u7528\u52a0\u8f7d\u5230 L2 \u7f13\u5b58\u4e2d\u7684\n\u5bf9\u5e94 K \u00d7 N \u77e9\u9635 B \u5207\u7247\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. \u8f6f\u4ef6\u6d41\u6c34\u7ebf\uff1a\u5728\u91cd\u53e0\u4e0e\u8d44\u6e90\u6d88\u8017\u4e4b\u95f4\u53d6\u5f97\u5e73\u8861<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u5bf9\u4e8e\u5728 K \u7ef4\u5ea6\u4e0a\u5faa\u73af\u7684 GEMM \u5185\u6838\uff0c\u8c03\u6574 <code class=\"docutils literal notranslate\"><span class=\"pre\">num_stages</span></code> \u53ef\u8ba9\u7f16\u8bd1\u5668\u6784\u5efa\u591a\u9636\u6bb5\u5f02\u6b65\u8f6f\u4ef6\u6d41\u6c34\u7ebf\uff0c\n\u4ece\u800c\u7528\u8ba1\u7b97\u63a9\u76d6\u5168\u5c40\u5b58\u50a8\u5ef6\u8fdf\u3002</p>"}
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
