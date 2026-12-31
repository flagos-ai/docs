selector_to_html = {"a[href=\"#matmul\"]": "<h4 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> \u51b3\u7b56\u6811<a class=\"headerlink\" href=\"#matmul\" title=\"Link to this heading\">#</a></h4>", "a[href=\"#matmul-1\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> (1 \u6761\u89c4\u5219)<a class=\"headerlink\" href=\"#matmul-1\" title=\"Link to this heading\">#</a></h3><h4><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> \u51b3\u7b56\u6811<a class=\"headerlink\" href=\"#matmul\" title=\"Link to this heading\">#</a></h4>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u786c\u4ef6\u6863\u6848\u4e0e\u7b56\u7565\u9608\u503c<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8c03\u5ea6\u89c4\u5219\uff08\u7d27\u51d1\u8868\u683c\u4e0e\u51b3\u7b56\u6811\uff09<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><h3><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> (1 \u6761\u89c4\u5219)<a class=\"headerlink\" href=\"#matmul-1\" title=\"Link to this heading\">#</a></h3><h4><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> \u51b3\u7b56\u6811<a class=\"headerlink\" href=\"#matmul\" title=\"Link to this heading\">#</a></h4>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b9e\u65f6\u76ee\u6807\u8c03\u5ea6\u4e0e\u51b3\u7b56\u6811<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u4e0b\u5217\u6240\u6709\u8868\u683c\u4e0e Mermaid \u51b3\u7b56\u6811\u5747\u5728\u6587\u6863\u6784\u5efa\u65f6\uff0c\u76f4\u63a5\u4ece <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagmega/compiler/targets/&lt;vendor&gt;/&lt;arch&gt;.toml</span></code> \u751f\u6210\uff08\u5e76\u89e3\u6790 <code class=\"docutils literal notranslate\"><span class=\"pre\">extends</span></code> \u57fa\u7c7b\uff09\u3002</p><p>\u4e5f\u53ef\u5728\u7ec8\u7aef\u672c\u5730\u67e5\u770b\u76f8\u540c\u89c6\u56fe\uff1a</p>", "a[href=\"#iluvatar-bi-v150\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">iluvatar-bi-v150</span></code> \u8c03\u5ea6\u4e0e\u878d\u5408\u89c4\u5219<a class=\"headerlink\" href=\"#iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h1><p>\u5728 MkDocs \u6784\u5efa\u65f6\u7531 <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/bi_v150.toml\">src/flagmega/compiler/targets/iluvatar/bi_v150.toml</a> \u81ea\u52a8\u751f\u6210\u3002\u8bf7\u4fee\u6539\u4f5c\u4e3a\u552f\u4e00\u771f\u5b9e\u6765\u6e90\u7684 TOML\uff0c\u800c\u975e\u672c\u9875\u3002</p><p>\u8fd4\u56de<a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">\u5168\u90e8\u76ee\u6807\u8c03\u5ea6</span></a>\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u878d\u5408\u7b56\u7565<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>"}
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
