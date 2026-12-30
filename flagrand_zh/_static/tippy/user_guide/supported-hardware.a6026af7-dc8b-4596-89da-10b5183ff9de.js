selector_to_html = {"a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6bcf\u6761\u6c47\u603b\u4e86\u4ec0\u4e48<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u8868\u4e2d\u6bcf\u4e00\u884c\u90fd\u53ea\u628a\u5e73\u53f0\u81ea\u8eab\u6587\u6863\u538b\u7f29\u4e3a\u82af\u7247\u3001SDK \u6216 CANN \u7248\u672c\u3001\u8986\u76d6\u7684\u751f\u6210\u5668\u3001\u5bf9\u7167 baseline \u4e0e\n\u7ed3\u8bba\u3002\u5b8c\u6574\u7684\u9a8c\u6536\u77e9\u9635\u3001\u9010 shape \u8ba1\u65f6\u3001\u7f16\u8bd1\u5668\u4e0e\u542f\u52a8\u7b56\u7565\u8bf4\u660e\u4ee5\u53ca\u5931\u8d25\u8bb0\u5f55\u7559\u5728\u4ed3\u5e93\u4e2d\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5df2\u8bb0\u5f55\u7684\u6d4b\u91cf<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u6bcf\u4e2a API \u7684\u6bd4\u503c\u662f <code class=\"docutils literal notranslate\"><span class=\"pre\">native</span> <span class=\"pre\">total_ms_median</span> <span class=\"pre\">/</span> <span class=\"pre\">FlagRAND</span> <span class=\"pre\">total_ms_median</span></code>\uff0c\u8d8a\u5927\u8d8a\u5feb\u3002\u8868\u4e2d\u6570\u636e\n\u7167\u6284\u81ea\u5404\u81ea\u6240\u5c5e\u7684\u4ed3\u5e93\u8f6e\u6b21\uff0c\u8f6e\u6b21\u4e4b\u95f4\u4e0d\u53ef\u6bd4\u8f83\uff0c\u56e0\u4e3a shape \u96c6\u5408\u4e0e\u6e90\u7801\u7248\u672c\u4e0d\u540c\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684\u786c\u4ef6<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagRAND \u901a\u8fc7\u540e\u7aef\u9002\u914d\u5c42\u63a5\u5165\u52a0\u901f\u5361\u3002\u4e0b\u8868\u4e2d\u7684\u5e73\u53f0\u5728\u4ed3\u5e93\u91cc\u90fd\u6709\u5b9e\u6d4b\u6587\u6863\uff1b\u5e73\u53f0\u88ab\u5217\u51fa\uff0c\u53ea\u8bf4\u660e\u5b58\u5728\n\u5bf9\u5e94\u6750\u6599\uff0c\u5e76\u4e0d\u8868\u793a\u5176\u4e2d\u6bcf\u4e2a API \u90fd\u80fd\u4e0e\u539f\u751f\u5e93\u5bf9\u7167\u3002</p>"}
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
