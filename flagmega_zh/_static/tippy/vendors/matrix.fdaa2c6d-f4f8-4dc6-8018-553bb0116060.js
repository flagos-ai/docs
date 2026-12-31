selector_to_html = {"a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u63a5\u5165\u786c\u4ef6\u540e\u7aef<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u5efa\u8bae\u5148\u4ece\u5355\u4e00\u67b6\u6784\u7684 target \u548c\u4e00\u4e2a\u53ef\u6267\u884c\u6a21\u578b\u8d77\u6b65\u3002<a class=\"reference internal\" href=\"matrix.html\"><span class=\"std std-doc\">\u5b9e\u65f6\u76ee\u6807\u4e0e\u6269\u5c55\u77e9\u9635</span></a>\u5217\u51fa\u4e86\u5f53\u524d\n\u4ee3\u7801\u4ed3\u5e93\u4e2d\u7684\u5168\u90e8\u5185\u7f6e target\u3001\u6ce8\u518c\u5165\u53e3\u3001\u6e90\u7801\u4f4d\u7f6e\u3001placement \u89c4\u5219\u4e0e\u6269\u5c55\u914d\u65b9\uff1b<a class=\"reference internal\" href=\"schedules/index.html\"><span class=\"std std-doc\">\u5b9e\u65f6\u8c03\u5ea6\u4e0e\u51b3\u7b56\u6811</span></a>\u5c55\u793a\u5404\u76ee\u6807\u89e3\u6790\u540e\u7684\u8c03\u5ea6\u89c4\u5219\u3001\u51b3\u7b56\u6811\u4e0e\u878d\u5408\u7b56\u7565\uff1b<a class=\"reference internal\" href=\"../features/index.html\"><span class=\"std std-doc\">\u7279\u6027\u4e0e\u540e\u7aef\u652f\u6301\u77e9\u9635</span></a>\u5219\u9010\u9879\u5bf9\u6bd4\u4e86\u5404\u7279\u6027\u7684\u786c\u4ef6\u80fd\u529b\u4f9d\u8d56\u4e0e\u5168\u540e\u7aef\u652f\u6301\u73b0\u72b6\u3002</p>", "a[href=\"#add-microkernel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u589e\u5fae\u5185\u6838 (<code class=\"docutils literal notranslate\"><span class=\"pre\">add-microkernel</span></code>)<a class=\"headerlink\" href=\"#add-microkernel\" title=\"Link to this heading\">#</a></h2><p>\u6ce8\u518c\u53ef\u9009\u5b9e\u73b0\u53ca\u5176\u6e32\u67d3\u8def\u5f84\u3002</p>", "a[href=\"#add-target\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u589e\u7f16\u8bd1\u76ee\u6807 (<code class=\"docutils literal notranslate\"><span class=\"pre\">add-target</span></code>)<a class=\"headerlink\" href=\"#add-target\" title=\"Link to this heading\">#</a></h2><p>\u4e3a\u7f16\u8bd1\u76ee\u6807\u6ce8\u518c\u7f16\u8bd1\u5668\u4e0e\u8fd0\u884c\u65f6\u652f\u6301\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5185\u7f6e\u76ee\u6807<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b9e\u65f6\u76ee\u6807\u4e0e\u6269\u5c55\u77e9\u9635<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">\u5382\u5546\u96c6\u6210\u6307\u5357</span></a></p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e94\u8f74\u653e\u7f6e\u89c4\u5219<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u76ee\u5f55\u4e0e\u6587\u4ef6\u540d\u6a21\u5f0f\u7f16\u7801\u4e86\u6bcf\u4e2a\u89d2\u8272\u4e0e\u67b6\u6784\u5c42\u7684\u5e73\u53f0\u3001\u7b97\u5b50\u7c7b\u522b\u548c\u6570\u636e\u683c\u5f0f\u3002\u5c06\u4f60\u7684\u5e73\u53f0\u3001\u7c7b\u522b\u4e0e dtype \u4f20\u7ed9 <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">query</span> <span class=\"pre\">where</span></code> \u53ef\u83b7\u5f97\u5177\u4f53\u8def\u5f84\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6269\u5c55\u5951\u7ea6<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>"}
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
