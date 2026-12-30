selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9700\u4f18\u5148\u5904\u7406\u7684\u517c\u5bb9\u6027\u53d8\u5316<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5347\u7ea7\u6e05\u5355<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u666e\u901a Triton Python \u7528\u6237\uff1a</p>", "a[href=\"#triton-3-6-3-7\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Triton 3.6 \u5230 3.7 \u517c\u5bb9\u6027<a class=\"headerlink\" href=\"#triton-3-6-3-7\" title=\"Link to this heading\">#</a></h1><p>FlagTree 0.8.0 \u8ddf\u968f Triton 3.7\u3002\u672c\u9875\u6c47\u603b 3.6 \u4e0e 3.7 \u4e24\u4e2a\u53d1\u5e03\u5206\u652f\u4e4b\u95f4\u4f1a\u5f71\u54cd\u300c\u9762\u5411 Triton \u7f16\u5199\u7684\u4ee3\u7801\u300d\u7684\u5dee\u5f02\uff0c\u4fbf\u4e8e\u5728\u5347\u7ea7\u524d\u68c0\u67e5\u65e2\u6709 kernel\u3001\u63d2\u4ef6\u6216 IR \u5de5\u5177\u3002\u8fd9\u662f\u4e00\u4efd\u517c\u5bb9\u6027\u6458\u8981\uff0c\u4e0d\u662f\u5b8c\u6574\u53d8\u66f4\u6e05\u5355\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5bf9\u6bd4\u8303\u56f4<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u5bf9\u6bd4\u4f7f\u7528\u4e24\u4e2a\u53d1\u5e03\u5feb\u7167\uff08<code class=\"docutils literal notranslate\"><span class=\"pre\">v3.6.0</span></code> \u4e0e <code class=\"docutils literal notranslate\"><span class=\"pre\">v3.7.1</span></code>\uff09\uff0c\u4e8c\u8005\u4ece\u540c\u4e00\u57fa\u7ebf\u5206\u53c9\uff1a3.6 \u5206\u652f\u5728\u57fa\u7ebf\u4e4b\u540e\u6709 6 \u4e2a\u63d0\u4ea4\uff0c3.7 \u5206\u652f\u6709 408 \u4e2a\u3002\u5feb\u7167\u5dee\u5f02\u7ea6 706 \u4e2a\u6587\u4ef6\u3001\u65b0\u589e 55,540 \u884c\u3001\u5220\u9664 18,530 \u884c\uff0c\u56e0\u6b64\u6309\u6700\u7ec8\u6e90\u7801\u5feb\u7167\u5bf9\u6bd4\uff0c\u800c\u4e0d\u662f\u628a <code class=\"docutils literal notranslate\"><span class=\"pre\">v3.6.0..v3.7.1</span></code> \u5f53\u4f5c\u7ebf\u6027\u63d0\u4ea4\u533a\u95f4\u3002</p><p>3.7 \u7684\u4e3b\u8981\u65b9\u5411\uff1a</p>"}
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
