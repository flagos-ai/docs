selector_to_html = {"a[href=\"#listenai\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ListenAI \u7c7b\u578b\u5316\u5185\u5b58\u6c60\u8bbe\u8ba1<a class=\"headerlink\" href=\"#listenai\" title=\"Link to this heading\">#</a></h1><h2>\u72b6\u6001<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FlagMega \u5df2\u5b9e\u73b0\u7c7b\u578b\u5316\u5185\u5b58\u6c60\uff08typed pool\uff09\u8def\u5f84\u3002\u5b83\u4fdd\u7559\u8fd0\u884c\u65f6\u5b57\u8282\u6c60\u5206\u914d\u683c\u5f0f\uff0c\u5e76\u4ee5\u6309 dtype \u533a\u5206\u7684\u96f6\u62f7\u8d1d\u5f20\u91cf\u89c6\u56fe\u4f5c\u4e3a Triton \u6307\u9488\u6839\uff1b\u9759\u6001\u4e0e\u52a8\u6001\u504f\u79fb\u5728\u901a\u8fc7\u5143\u7d20\u5bf9\u9f50\u68c0\u67e5\u540e\u5747\u4ee5\u5143\u7d20\u4e3a\u5355\u4f4d\u8868\u8fbe\u3002</p>", "a[href=\"listenai.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ListenAI Nebula<a class=\"headerlink\" href=\"#listenai-nebula\" title=\"Link to this heading\">#</a></h1><p>FlagMega \u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">listenai-nebula</span></code> target \u96c6\u6210\u4e86 FlagTree Nebula \u4ed3\u5e93\u63d0\u4f9b\u7684 ListenAI \u540e\u7aef\u3002\n\u8be5\u9002\u914d\u5668\u5c06\u5382\u5546\u4ee3\u7801\u9694\u79bb\u5728 ListenAI \u4e13\u5c5e\u76ee\u5f55\u4e2d\uff0c\u5e76\u590d\u7528 FlagTree \u7684 Triton \u7f16\u8bd1\u5668\u4e0e\u8fd0\u884c\u65f6\u63a5\u53e3\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u72b6\u6001<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FlagMega \u5df2\u5b9e\u73b0\u7c7b\u578b\u5316\u5185\u5b58\u6c60\uff08typed pool\uff09\u8def\u5f84\u3002\u5b83\u4fdd\u7559\u8fd0\u884c\u65f6\u5b57\u8282\u6c60\u5206\u914d\u683c\u5f0f\uff0c\u5e76\u4ee5\u6309 dtype \u533a\u5206\u7684\u96f6\u62f7\u8d1d\u5f20\u91cf\u89c6\u56fe\u4f5c\u4e3a Triton \u6307\u9488\u6839\uff1b\u9759\u6001\u4e0e\u52a8\u6001\u504f\u79fb\u5728\u901a\u8fc7\u5143\u7d20\u5bf9\u9f50\u68c0\u67e5\u540e\u5747\u4ee5\u5143\u7d20\u4e3a\u5355\u4f4d\u8868\u8fbe\u3002</p>"}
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
