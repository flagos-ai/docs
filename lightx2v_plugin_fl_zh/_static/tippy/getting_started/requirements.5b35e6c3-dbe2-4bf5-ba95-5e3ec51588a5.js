selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8f6f\u4ef6\u8981\u6c42<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u63d2\u4ef6\u4f9d\u8d56\u7684\u5bbf\u4e3b\u63a5\u53e3<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u4e0b\u5217\u5185\u5bb9\u4ece\u5df2\u5b89\u88c5\u7684 LightX2V \u4e2d\u5bfc\u5165\uff0c\u662f\u4e24\u4e2a\u9879\u76ee\u4e4b\u95f4\u7684\u5b9e\u9645\u5951\u7ea6\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u786c\u4ef6<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u8fd9\u91cc\u6ca1\u6709\u53ef\u67e5\u7684\u82af\u7247\u6e05\u5355\u3002<code class=\"docutils literal notranslate\"><span class=\"pre\">flagos</span></code> \u540e\u7aef\u628a kernel \u9009\u62e9\u4ea4\u7ed9 FlagGems\uff0c\u540e\u8005\u5728\u5bfc\u5165\u65f6\u8bc6\u522b\u5382\u5546\u5e76\u901a\u8fc7 <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.device</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.vendor_name</span></code> \u62a5\u544a\uff1b\u7531\u6b64\u53ef\u8fbe\u7684\u82af\u7247\u5c31\u662f FlagOS \u652f\u6301\u7684\u82af\u7247\u2014\u2014NVIDIA\u3001Ascend\u3001Cambricon\u3001MetaX\u3001MUSA\u3001Kunlun\u3001Iluvatar \u7b49\uff0c\u968f FlagOS \u7684\u6269\u5c55\u800c\u589e\u52a0\u3002</p><p>\u4ed3\u5e93\u4e2d\u552f\u4e00\u63d0\u4f9b\u6784\u5efa\u811a\u672c\u7684\u5e73\u53f0\u662f <strong>PPU-ZW810E</strong>\uff0c\u5bf9\u5e94 <code class=\"docutils literal notranslate\"><span class=\"pre\">Dockerfile_ppu_flagos</span></code>\u3002\u8bf7\u628a\u5b83\u89c6\u4e3a\u5df2\u9a8c\u8bc1\u7684\u7248\u672c\u7ec4\u5408\uff0c\u800c\u4e0d\u662f\u8bbe\u8ba1\u7684\u8fb9\u754c\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u73af\u5883\u8981\u6c42<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>lightx2v-plugin-FL \u662f\u63d2\u4ef6\u800c\u975e\u72ec\u7acb\u53d1\u884c\u7248\uff1a\u5b83\u7684\u4ee3\u7801\u53ea\u5728\u5df2\u6709\u7684 LightX2V \u5b89\u88c5\u3001\u4ee5\u53ca\u4e00\u9897 FlagOS \u652f\u6301\u7684\u82af\u7247\u4e4b\u4e0a\u8fd0\u884c\u3002\u56e0\u6b64\u9700\u8981\u7684\u662f\u5bbf\u4e3b\u6808\uff0c\u5916\u52a0\u4e24\u4e2a\u53ef\u9009\u7684 FlagOS \u5e93\u3002</p>"}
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
