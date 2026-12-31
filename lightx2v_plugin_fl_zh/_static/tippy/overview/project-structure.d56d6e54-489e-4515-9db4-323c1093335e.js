selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5404\u76ee\u5f55\u804c\u8d23<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6709\u610f\u7f3a\u5931\u7684\u90e8\u5206<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u9879\u76ee\u7ed3\u6784<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u4ed3\u5e93\u523b\u610f\u4fdd\u6301\u7cbe\u7b80\uff1a\u4e00\u4e2a Python \u5305\uff08\u542b\u56db\u4e2a\u7b97\u5b50\u6a21\u5757\uff09\u3001\u4e24\u4e2a\u914d\u7f6e JSON\u3001\u4e00\u4e2a\u6d4b\u8bd5\u6587\u4ef6\uff0c\u4ee5\u53ca\u5173\u4e8e\u4e0a\u6e38\u94a9\u5b50\u7684\u8bbe\u8ba1\u8bf4\u660e\u3002</p>"}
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
