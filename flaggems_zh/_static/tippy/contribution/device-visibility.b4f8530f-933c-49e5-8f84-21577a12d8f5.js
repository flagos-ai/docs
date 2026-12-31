selector_to_html = {"a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684\u540e\u7aef<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u4e0b\u8868\u5217\u51fa\u4e86 <em>FlagGems</em> \u5df2\u77e5\u7684\u6bcf\u4e2a\u540e\u7aef\u5bf9\u5e94\u7684\u53ef\u89c1\u6027\u53d8\u91cf\u3002\u8be5\u8868\u6765\u6e90\u4e8e\n<a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagGems/blob/master/tools/run_tests.py#L468-L495\"><code class=\"docutils literal notranslate\"><span class=\"pre\">tools/run_tests.py</span></code></a>\n\u4e2d\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">vendor_env_map</span></code>\uff0c\u8fd9\u4e5f\u662f\u6743\u5a01\u5217\u8868\uff1a\u6d4b\u8bd5\u9a71\u52a8\u7a0b\u5e8f\u8bfb\u53d6\u5b83\u6765\u4e3a\u6bcf\u4e2a\u540e\u7aef\u5206\u914d\u8bbe\u5907\u5b50\u96c6\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u7ed9\u540e\u7aef\u8d21\u732e\u8005\u7684\u8bf4\u660e<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u5f53\u4f60\u65b0\u589e\u4e00\u4e2a\u540e\u7aef\u65f6\uff0c\u8bf7\u6ce8\u518c\u5b83\u7684\u53ef\u89c1\u6027\u53d8\u91cf\uff0c\u4ee5\u4fbf\u6d4b\u8bd5\u4e0e\u57fa\u51c6\u6d4b\u8bd5\u9a71\u52a8\u7a0b\u5e8f\n\u80fd\u591f\u6b63\u786e\u5730\u9650\u5236\u8bbe\u5907\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u80cc\u666f\u77e5\u8bc6<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u5927\u591a\u6570\u52a0\u901f\u5668\u8fd0\u884c\u65f6\u90fd\u9075\u5faa\u4ece <code class=\"docutils literal notranslate\"><span class=\"pre\">CUDA_VISIBLE_DEVICES</span></code> \u501f\u9274\u800c\u6765\u7684\u540c\u4e00\u5957\u7ea6\u5b9a\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u9009\u62e9\u53ef\u89c1\u8bbe\u5907<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><em>FlagGems</em> \u53ef\u4ee5\u8fd0\u884c\u5728\u591a\u79cd\u52a0\u901f\u5668\u540e\u7aef\u4e0a\uff0c\u800c\u6bcf\u4e2a\u5382\u5546\u90fd\u901a\u8fc7\u81ea\u5df1\u7684\u73af\u5883\u53d8\u91cf\u6765\u9650\u5236\u8fdb\u7a0b\u53ef\u89c1\u7684\u8bbe\u5907\u3002\n\u8fd9\u7c7b\u53d8\u91cf<strong>\u6ca1\u6709\u5382\u5546\u4e2d\u7acb\u7684\u540d\u5b57</strong>\uff0c<em>FlagGems</em> \u4e5f\u523b\u610f\u4e0d\u53d1\u660e\u7edf\u4e00\u7684\u540d\u79f0\uff1a\n\u5b83\u76f4\u63a5\u8bfb\u53d6\u5f53\u524d\u6fc0\u6d3b\u540e\u7aef\u6240\u62e5\u6709\u7684\u53d8\u91cf\u3002</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9a8c\u8bc1\u8bbe\u7f6e\u7ed3\u679c<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u53ef\u89c1\u6027\u53d8\u91cf\u53ea\u6709\u5728\u8fdb\u7a0b\u542f\u52a8\u524d\u8bbe\u7f6e\u624d\u6709\u610f\u4e49\u3002\u8981\u786e\u8ba4\u67d0\u4e2a\u8fdb\u7a0b\u5b9e\u9645\u770b\u5230\u7684\u8bbe\u5907\uff0c\n\u8bf7\u5728\u8fdb\u7a0b\u5185\u90e8\u6253\u5370\u8bbe\u5907\u6570\u91cf\uff1a</p>"}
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
