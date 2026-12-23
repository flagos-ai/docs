selector_to_html = {"a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u9884\u7f6e\u73af\u5883<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">conf/backends.yaml</span></code> \u8bb0\u5f55\u4e86 <code class=\"docutils literal notranslate\"><span class=\"pre\">setup.sh</span></code> \u4f7f\u7528\u7684 Python\u3001Triton \u4e0e torch \u7248\u672c\u3002\u8fd9\u4e9b\u662f\u9879\u76ee\n\u914d\u7f6e\u8fc7\u7684\u7ec4\u5408\uff0c\u5e76\u4e0d\u8868\u793a\u5176\u4ed6\u7248\u672c\u4e00\u5b9a\u4e0d\u53ef\u7528\uff1a</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u73af\u5883\u8981\u6c42<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagRAND \u662f\u4e00\u4e2a\u7eaf Python \u5305\uff0c\u7b97\u5b50\u4ee5 Triton kernel \u5b9e\u73b0\u3002\u6784\u5efa\u5b83\u4e0d\u9700\u8981\u52a0\u901f\u5361\uff1b\u8fd0\u884c\u5b83\u9700\u8981\n\u53d7\u652f\u6301\u7684\u8bbe\u5907\u4ee5\u53ca\u53ef\u7528\u7684\u5382\u5546\u8f6f\u4ef6\u6808\u3002</p>", "a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b89\u88c5 FlagRAND<a class=\"headerlink\" href=\"#flagrand\" title=\"Link to this heading\">#</a></h1><p>\u8bf7\u5148\u9605\u8bfb<a class=\"reference internal\" href=\"requirements.html\"><span class=\"std std-doc\">\u73af\u5883\u8981\u6c42</span></a>\u3002\u5b89\u88c5\u65b9\u5f0f\u8ddf\u968f\u5382\u5546\u8f6f\u4ef6\u6808\uff1a\u52a0\u901f\u5361\u955c\u50cf\u63d0\u4f9b\u786c\u4ef6\u8fd0\u884c\u65f6\uff0c\nFlagRAND \u5728\u5b83\u65c1\u8fb9\u4ece\u6e90\u7801\u5b89\u88c5\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8bbe\u5907\u4e0e\u539f\u751f\u5e93\u8981\u6c42<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u8fd0\u884c\u7b97\u5b50\u9700\u8981\u4e0e\u6240\u7528\u5382\u5546\u8f6f\u4ef6\u6808\u5339\u914d\u7684\u9a71\u52a8\u548c\u8fd0\u884c\u65f6\uff1b\u9a8c\u6536\u57fa\u51c6\u8fd8\u989d\u5916\u9700\u8981\u5382\u5546\u7684\u539f\u751f\u968f\u673a\u6570\u5e93\uff0c\u56e0\u4e3a\n\u5b83\u5c31\u662f\u6027\u80fd\u5bf9\u7167\u7684 baseline\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u57fa\u7840\u8981\u6c42<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>Triton \u6a21\u5757\u53ef\u4ee5\u6765\u81ea\u5382\u5546 SDK \u6216 FlagTree \u53d1\u884c\u5305\uff0c\u800c\u4e0d\u5fc5\u662f\u72ec\u7acb\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">triton</span></code> wheel\u3002\u6b63\u56e0\u4e3a\u5982\u6b64\uff0c\n\u9879\u76ee\u5728 uv \u89e3\u6790\u65f6\u6392\u9664\u4e86 <code class=\"docutils literal notranslate\"><span class=\"pre\">torch</span></code> \u4e0e <code class=\"docutils literal notranslate\"><span class=\"pre\">triton</span></code>\uff0c\u8ba9\u52a0\u901f\u5361\u955c\u50cf\u4fdd\u7559\u5b83\u81ea\u5df1\u9a8c\u8bc1\u8fc7\u7684\u8fd0\u884c\u65f6\u3002</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6d4b\u8bd5\u4e0e\u5f00\u53d1\u8981\u6c42<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>\u4e0b\u4e00\u6b65\uff1a<a class=\"reference internal\" href=\"install.html\"><span class=\"std std-doc\">\u5b89\u88c5 FlagRAND</span></a>\u3002</p>"}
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
