selector_to_html = {"a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>lightx2v-plugin-FL \u7684\u9996\u4e2a\u7248\u672c\u3002\u6309\u5176 README \u7684\u5b9a\u4f4d\uff0c\u8fd9\u662f\u4e00\u4e2a <strong>MVP \u9aa8\u67b6</strong>\uff1a\u6ce8\u518c\u94fe\u8def\u3001\u6ce8\u518c\u8868\u66b4\u9732\u9762\u548c torch \u56de\u9000\u5df2\u7ecf\u5b8c\u6574\uff0c\u5e76\u5728 FlagGems \u66b4\u9732\u6240\u9700\u7b26\u53f7\u7684\u5730\u65b9\u8c03\u7528 FlagGems\u3002</p>", "a[href=\"#id2\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u5df2\u5b9e\u73b0<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2><p>lightx2v-plugin-FL \u7684\u9996\u4e2a\u7248\u672c\u3002\u6309\u5176 README \u7684\u5b9a\u4f4d\uff0c\u8fd9\u662f\u4e00\u4e2a <strong>MVP \u9aa8\u67b6</strong>\uff1a\u6ce8\u518c\u94fe\u8def\u3001\u6ce8\u518c\u8868\u66b4\u9732\u9762\u548c torch \u56de\u9000\u5df2\u7ecf\u5b8c\u6574\uff0c\u5e76\u5728 FlagGems \u66b4\u9732\u6240\u9700\u7b26\u53f7\u7684\u5730\u65b9\u8c03\u7528 FlagGems\u3002</p>", "a[href=\"#id3\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ecd\u9700\u5728\u771f\u5b9e\u786c\u4ef6\u4e0a\u9a8c\u8bc1<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h3><p>\u4ed3\u5e93\u81ea\u5e26\u7684\u6d4b\u8bd5\u8fd0\u884c\u5728 CPU \u4e0a\u3001\u9a8c\u8bc1\u7684\u662f\u6ce8\u518c\u94fe\u8def\u800c\u975e kernel\uff0c\u56e0\u6b64\u4ee5\u4e0b\u5185\u5bb9\u5c1a\u4e0d\u80fd\u89c6\u4e3a\u5df2\u786e\u7acb\uff1a</p>"}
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
