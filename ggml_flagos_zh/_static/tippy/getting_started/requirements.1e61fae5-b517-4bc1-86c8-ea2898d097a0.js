selector_to_html = {"a[href=\"#iluvatar-bi-v150\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Iluvatar BI-V150<a class=\"headerlink\" href=\"#iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h2><p>Iluvatar BI-V150\uff08<code class=\"docutils literal notranslate\"><span class=\"pre\">ivcore11</span></code>\uff09\u7684 CoreX provider \u4ecd\u5728\u5f00\u53d1\u4e2d\uff08WIP\uff09\uff1a\u672c\u8f6e\u4ec5\u7528\u4e3b\u673a\u6a21\u62df\u9a71\u52a8\u9a8c\u8bc1 CoreX \u96c6\u6210\uff0c\u672a\u5728 BI-V150 \u771f\u673a\u4e0a\u6d4b\u8bd5\u3002</p>", "a[href=\"#spacemit-k3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">SpacemiT K3<a class=\"headerlink\" href=\"#spacemit-k3\" title=\"Link to this heading\">#</a></h2><p>SpacemiT K3\uff08<code class=\"docutils literal notranslate\"><span class=\"pre\">riscv64</span></code>\uff09\u901a\u8fc7 <code class=\"docutils literal notranslate\"><span class=\"pre\">spine-runtime</span></code> \u5728 A100 AI \u6838\u4e0a\u6267\u884c RVV 1.0 + IME2 \u7b97\u5b50\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u73af\u5883\u8981\u6c42<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-flagos</span></code> \u57fa\u4e8e\u672a\u4fee\u6539\u7684\u4e0a\u6e38 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>\uff08\u56fa\u5b9a\u5728\u53d1\u5e03\u6807\u7b7e <code class=\"docutils literal notranslate\"><span class=\"pre\">b13186</span></code>\uff09\u6811\u5916\u6784\u5efa\uff1a\u6838\u5fc3 <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-flagos.so</span></code> \u4e0d\u94fe\u63a5\u4efb\u4f55\u5382\u5546 SDK\uff0c\u5404\u786c\u4ef6\u8fd0\u884c\u65f6\u3001\u9a71\u52a8\u4e0e AOT \u7b97\u5b50\u5305\u90fd\u9694\u79bb\u5728\u7eaf C11 <code class=\"docutils literal notranslate\"><span class=\"pre\">dlopen</span></code> \u63d2\u4ef6\u4e4b\u540e\u3002\u56e0\u6b64\u901a\u7528\u5de5\u5177\u94fe\u8981\u6c42\u5f88\u4f4e\uff0c\u5382\u5546\u76f8\u5173\u7684\u90e8\u5206\u53ea\u5728\u5bf9\u5e94 provider \u4e0a\u751f\u6548\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u901a\u7528\u8981\u6c42<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>"}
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
