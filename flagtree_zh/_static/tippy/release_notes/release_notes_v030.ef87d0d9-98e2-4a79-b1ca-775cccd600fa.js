selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u76ee\u524d\u652f\u6301\u7684\u540e\u7aef\u5305\u62ec triton_shared cpu\u3001iluvatar\u3001xpu (klx)\u3001mthreads\u3001metax\u3001aipu(arm npu)\u3001ascend npu &amp; cpu\u3001tsingmicro\u3001cambricon\u3001<strong>hcu</strong>\uff0c\u5176\u4e2d <strong>\u7c97\u4f53</strong> \u8868\u793a\u65b0\u589e\u3002<br/>\n\u6bcf\u4e2a\u65b0\u540e\u7aef\u5747\u4fdd\u6301\u524d\u4e00\u7248\u672c\u7684\u80fd\u529b\uff1a\u8de8\u5e73\u53f0\u7f16\u8bd1\u4e0e\u5feb\u901f\u9a8c\u8bc1\u3001\u57fa\u4e8e\u63d2\u4ef6\u7684\u9ad8\u5dee\u5f02\u6a21\u5757\u3001CI/CD \u548c\u8d28\u91cf\u7ba1\u7406\u80fd\u529b\u3002<br/></p>", "a[href=\"#flagtree-0-3-0\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagTree 0.3.0 \u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#flagtree-0-3-0\" title=\"Link to this heading\">#</a></h1><h2>\u65b0\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u76ee\u524d\u652f\u6301\u7684\u540e\u7aef\u5305\u62ec triton_shared cpu\u3001iluvatar\u3001xpu (klx)\u3001mthreads\u3001metax\u3001aipu(arm npu)\u3001ascend npu &amp; cpu\u3001tsingmicro\u3001cambricon\u3001<strong>hcu</strong>\uff0c\u5176\u4e2d <strong>\u7c97\u4f53</strong> \u8868\u793a\u65b0\u589e\u3002<br/>\n\u6bcf\u4e2a\u65b0\u540e\u7aef\u5747\u4fdd\u6301\u524d\u4e00\u7248\u672c\u7684\u80fd\u529b\uff1a\u8de8\u5e73\u53f0\u7f16\u8bd1\u4e0e\u5feb\u901f\u9a8c\u8bc1\u3001\u57fa\u4e8e\u63d2\u4ef6\u7684\u9ad8\u5dee\u5f02\u6a21\u5757\u3001CI/CD \u548c\u8d28\u91cf\u7ba1\u7406\u80fd\u529b\u3002<br/></p>"}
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
