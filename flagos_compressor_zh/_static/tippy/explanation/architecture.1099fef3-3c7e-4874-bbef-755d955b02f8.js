selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u547d\u4ee4\u804c\u8d23<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u67b6\u6784<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor \u56f4\u7ed5\u672c\u5730 checkpoint \u68c0\u67e5\u3001\u89c4\u5212\u3001\u8f6c\u6362\u3001\u5bfc\u51fa\u548c\u9a8c\u8bc1\u7ec4\u7ec7\u3002\u5176\u67b6\u6784\u6709\u610f\u4fdd\u6301\u8fb9\u754c\u6e05\u6670\u3002\u5b83\u8d1f\u8d23\u51c6\u5907\u6784\u4ef6\u76ee\u5f55\uff0c\u7136\u540e\u5c06\u8fd0\u884c\u65f6\u8d44\u683c\u9a8c\u8bc1\u4ea4\u7ed9\u63a8\u7406\u6846\u67b6\u548c\u786c\u4ef6\u7279\u5b9a\u6d4b\u8bd5\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6570\u636e\u6d41<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u6b63\u5e38\u8fd0\u884c\u671f\u95f4\u6e90\u76ee\u5f55\u6309\u53ea\u8bfb\u5904\u7406\u3002\u8f93\u51fa\u4f1a\u5199\u5165\u5355\u72ec\u7684\u76ee\u5f55\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e3b\u8981\u7ec4\u4ef6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e0e\u8fd0\u884c\u65f6\u6846\u67b6\u7684\u8fb9\u754c<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u8be5\u67b6\u6784\u4e0d\u5305\u62ec\u63a8\u7406\u670d\u52a1\u3002FlagOS-Compressor \u5b8c\u6210\u540e\uff0c\u8bf8\u5982 <a class=\"reference external\" href=\"https://docs.vllm.ai/\">vLLM</a> \u4e4b\u7c7b\u7684\u8fd0\u884c\u65f6\u6846\u67b6\u4f1a\u8bfb\u53d6\u751f\u6210\u7684\u6784\u4ef6\u3002</p><p>\u8fd9\u6761\u8fb9\u754c\u5f88\u91cd\u8981\uff0c\u56e0\u4e3a\u7ed3\u6784\u6709\u6548\u7684\u6784\u4ef6\u5728\u4ee5\u4e0b\u60c5\u51b5\u4e0b\u4ecd\u53ef\u80fd\u65e0\u6cd5\u5728\u8fd0\u884c\u65f6\u52a0\u8f7d\uff1a</p>"}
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
