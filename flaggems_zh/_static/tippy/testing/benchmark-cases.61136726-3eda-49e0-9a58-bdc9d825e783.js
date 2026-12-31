selector_to_html = {"a[href=\"#benchmark-case-api\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Benchmark Case API<a class=\"headerlink\" href=\"#benchmark-case-api\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">pytest</span> <span class=\"pre\">--collect-only</span></code> \u5217\u51fa Python \u6d4b\u8bd5\u8282\u70b9\uff0c\u800c\u4e0d\u662f benchmark \u5185\u90e8\u751f\u6210\u7684\u5f62\u72b6/\u6570\u636e\u7c7b\u578b/\u53c2\u6570\u7ec4\u5408\u3002\nCase API \u5c06\u8f7b\u91cf\u7684\u5de5\u4f5c\u8d1f\u8f7d\u89c4\u5212\u4e0e\u8f93\u5165\u6784\u9020\u5206\u79bb\uff1a<code class=\"docutils literal notranslate\"><span class=\"pre\">get_case_iter(dtype)</span></code> \u5728\u4e0d\u5206\u914d\u5f20\u91cf\u7684\u60c5\u51b5\u4e0b\u63cf\u8ff0\u5404\u4e2a case\uff0c\n<code class=\"docutils literal notranslate\"><span class=\"pre\">build_inputs(case)</span></code> \u53ea\u5bf9\u9009\u4e2d\u6267\u884c\u7684\u5de5\u4f5c\u8d1f\u8f7d\u8fdb\u884c\u5b9e\u4f8b\u5316\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#provider-benchmark\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684 provider \u4e0e\u65e7\u5f0f benchmark<a class=\"headerlink\" href=\"#provider-benchmark\" title=\"Link to this heading\">#</a></h2><p>\u5e38\u89c1\u7684\u4e00\u5143\u3001\u4e8c\u5143\u3001\u6807\u91cf\u4e8c\u5143\u3001\u4e00\u5143\u8f93\u51fa\u3001\u5f52\u7ea6\u3001BLAS \u548c TransformerEngine GLU benchmark \u7cfb\u5217\u5747\u63d0\u4f9b case \u63cf\u8ff0\u3002\n<code class=\"docutils literal notranslate\"><span class=\"pre\">GenericBenchmark</span></code> \u63a5\u53d7\u4e24\u9636\u6bb5\u5bf9\uff08two-stage pair\uff09\u800c\u975e <code class=\"docutils literal notranslate\"><span class=\"pre\">input_fn</span></code>\uff1a</p>", "a[href=\"#case\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5217\u4e3e Case\uff0c\u7136\u540e\u56de\u653e<a class=\"headerlink\" href=\"#case\" title=\"Link to this heading\">#</a></h2><p>\u8f93\u51fa\u683c\u5f0f\u4e3a <code class=\"docutils literal notranslate\"><span class=\"pre\">flaggems.benchmark-case-list/v2</span></code>\uff0c\u6bcf\u4e2a case \u5305\u542b <code class=\"docutils literal notranslate\"><span class=\"pre\">case_id</span></code>\u3001<code class=\"docutils literal notranslate\"><span class=\"pre\">ordinal</span></code>\u3001<code class=\"docutils literal notranslate\"><span class=\"pre\">dtype</span></code>\u3001<code class=\"docutils literal notranslate\"><span class=\"pre\">shape</span></code> \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">params</span></code>\u3002\n\u590d\u5236\u4e00\u4e2a\u786e\u5207\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">case_id</span></code> \u6765\u56de\u653e\u5b83\uff1a</p>"}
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
