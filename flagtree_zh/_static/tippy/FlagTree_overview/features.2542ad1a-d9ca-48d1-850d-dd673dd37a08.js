selector_to_html = {"a[href=\"flagmega.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega<a class=\"headerlink\" href=\"#flagmega\" title=\"Link to this heading\">#</a></h1><p>FlagMega \u662f\u968f FlagTree \u5728 FlagOS 2.3 \u4e2d\u4ee5 v0.1 \u53d1\u5e03\u7684\u6a21\u578b\u5230 megakernel \u7f16\u8bd1\u5668\u3002\u5b83\u8bfb\u5165\u6a21\u578b checkpoint\uff0c\u628a\u6574\u4e2a decode \u6b65\u9aa4\u7f16\u8bd1\u6210\u4e00\u4e2a\u878d\u5408 kernel\uff08megakernel\uff09\uff0c\u5e76\u4ea7\u51fa\u53ef\u6267\u884c\u4ea7\u7269\uff1a\u751f\u6210\u7684 kernel\u3001manifest \u548c\u6253\u5305\u540e\u7684\u53ea\u8bfb\u6743\u91cd\u3002\u5b83\u751f\u6210\u7684 kernel \u662f TLE kernel\uff0c\u7531 FlagTree \u7f16\u8bd1\uff0c\u56e0\u6b64 FlagMega \u652f\u6301\u7684\u6bcf\u4e2a\u540e\u7aef\u90fd\u662f FlagTree \u7684\u540e\u7aef\u3002</p><p>\u4e0e\u9ed1\u76d2\u56fe\u7f16\u8bd1\u5668\u4e0d\u540c\uff0cFlagMega \u7684\u6bcf\u4e2a\u9636\u6bb5\u90fd\u505c\u5728\u4e00\u4e2a\u666e\u901a Python \u6587\u4ef6\u7684\u68c0\u67e5\u70b9\u4e0a\u3002IR \u53ef\u4ee5\u88ab\u8bfb\u53d6\u3001diff\u3001\u4fee\u6539\u5e76\u4ece\u8be5\u70b9\u7ee7\u7eed\u7f16\u8bd1\u2014\u2014\u624b\u5de5\u3001\u5728 CI \u4e2d\uff0c\u6216\u7531\u7f16\u7801 agent \u5b8c\u6210\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagTree \u5305\u542b\u4ee5\u4e0b\u4e3b\u8981\u7279\u6027\uff1a</p>"}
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
