selector_to_html = {"a[href=\"../user_guide/use-common-ir.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u4f7f\u7528 Common IR<a class=\"headerlink\" href=\"#common-ir\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u4ecb\u7ecd\u5982\u4f55\u4f7f\u7528 Common IR\u3002Common IR \u4e0d\u662f\u72ec\u7acb\u7684\u7528\u6237\u4fa7\u8bed\u8a00\uff1a\u60a8\u901a\u8fc7 TLE \u524d\u7aef\u4f7f\u7528\u5b83\uff0c\u5185\u6838\u6e90\u7801\u4ecd\u7136\u662f TLE\uff0c\u7531\u6784\u5efa\u51b3\u5b9a TLE \u7684\u4e0b\u6c89\u662f\u5426\u7ecf\u8fc7 Common IR\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u5305\u542b\u4ee5\u4e0b\u4e3b\u8981\u7279\u6027\uff1a</p>"}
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
