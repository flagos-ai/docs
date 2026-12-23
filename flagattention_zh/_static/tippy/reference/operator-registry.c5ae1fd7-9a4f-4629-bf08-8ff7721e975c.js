selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5382\u5546\u540e\u7aef\u8986\u76d6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u540e\u7aef\u8def\u7531\u662f\u7b97\u5b50\u7ea7\u3001\u6309\u540d\u79f0\u5339\u914d\u7684\u3002\u6bcf\u4e2a\u5382\u5546\u5305\u58f0\u660e\u4e00\u5f20 <code class=\"docutils literal notranslate\"><span class=\"pre\">_OPERATOR_EXPORTS</span></code> \u8868\uff1b\u516c\u5f00 API \u5728\u8be5\u8868\u5217\u51fa\u8be5\u7b97\u5b50\u65f6\u89e3\u6790\u4e3a\u5382\u5546\u5b9e\u73b0\uff0c\u5426\u5219\u4f7f\u7528\u901a\u7528 Triton \u5b9e\u73b0\u3002\u5df2\u58f0\u660e\u7684\u8986\u76d6\u82e5\u5bfc\u5165\u6216\u8fd0\u884c\u5931\u8d25\uff0c\u4f1a\u76f4\u63a5\u62a5\u9519\u800c\u975e\u9759\u9ed8\u56de\u9000\u3002\u901a\u7528\u5b9e\u73b0\u9762\u5411 NVIDIA \u7f16\u5199\uff0c\u56e0\u6b64 <code class=\"docutils literal notranslate\"><span class=\"pre\">_nvidia</span></code> \u4e0d\u58f0\u660e\u4efb\u4f55\u8986\u76d6\uff0c\u53ea\u63d0\u4f9b\u8c03\u4f18\u914d\u7f6e\u3002</p><p>\u4e24\u4e2a <code class=\"docutils literal notranslate\"><span class=\"pre\">stable</span></code> \u7a20\u5bc6\u7b97\u5b50\u65cf\uff08FlashAttention \u4e0e Piecewise Attention\uff09\u6ca1\u6709\u5382\u5546\u8986\u76d6\uff0c\u5728\u6240\u6709\u540e\u7aef\u4e0a\u5747\u8fd0\u884c\u901a\u7528 Triton kernel\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7b97\u5b50\u6ce8\u518c\u8868<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u5b8c\u6574\u7684\u7b97\u5b50\u6ce8\u518c\u8868\uff08\u542b\u5404\u7b97\u5b50\u9636\u6bb5\u3001\u6d4b\u8bd5\u4e0e benchmark \u5165\u53e3\uff09\u7ef4\u62a4\u5728 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagAttention/blob/main/conf/operators.yaml\">FlagAttention conf/operators.yaml</a>\u3002</p>"}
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
