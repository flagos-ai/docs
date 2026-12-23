selector_to_html = {"a[href=\"#flagos-2-3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">FlagOS 2.3 \u7684\u5e73\u53f0\u5347\u7ea7<a class=\"headerlink\" href=\"#flagos-2-3\" title=\"Link to this heading\">#</a></h2><p>2.3 \u5728 FLIR \u4e0a\u7684\u5de5\u4f5c\u5206\u4e24\u4e2a\u65b9\u5411\uff1a\u52a0\u6df1\u6607\u817e\u94fe\u8def\uff0c\u4ee5\u53ca\u628a\u8fc7\u53bb\u53ea\u5b58\u5728\u4e8e\u5382\u5546\u7f16\u8bd1\u5668\u4e2d\u7684 Layout \u4e0e Warp \u7ea7\u80fd\u529b\u63d0\u4f9b\u7ed9\u56fd\u4ea7 GPGPU \u5e73\u53f0\u3002\u4e24\u8005\u90fd\u662f FLIR \u5185\u90e8\u7684\u65b9\u8a00\u4e0e pass \u589e\u8865\uff0c\u4ecd\u901a\u8fc7\u73b0\u6709\u7684 Hints \u4e0e TLE \u524d\u7aef\u4f7f\u7528\uff0c\u4e0d\u6539\u53d8\u7528\u6237\u4fa7\u7684 kernel \u6e90\u7801\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6982\u8ff0<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FLIR \u662f\u4e00\u4e2a\u591a\u540e\u7aef\u7edf\u4e00\u7684\u4e2d\u95f4\u5c42\uff0c\u4f5c\u4e3a\u5c06 Triton \u6269\u5c55\u4e2d\u95f4\u8868\u793a\uff08\u4f8b\u5982 Hints\u3001Ops \u548c TLE\uff09lowering \u5230\u786c\u4ef6\u7279\u5b9a\u65b9\u8a00\u7684\u4e2d\u5fc3\u67a2\u7ebd\u3002\u5f53\u4f60\u4f7f\u7528 Hints \u548c TLE \u7279\u6027\u65f6\uff0cFLIR \u7279\u6027\u4f1a\u81ea\u52a8\u4f7f\u7528\uff0c\u65e0\u9700\u4efb\u4f55\u7528\u6237\u5e72\u9884\u3002</p>", "a[href=\"#gpgpu\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">GPGPU \u5e73\u53f0<a class=\"headerlink\" href=\"#gpgpu\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5728\u7f16\u8bd1\u7ba1\u7ebf\u4e2d\u7684\u4f4d\u7f6e<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u4e0b\u56fe\u5c55\u793a\u4e86 FLIR \u5728\u7f16\u8bd1\u7ba1\u7ebf\u4e2d\u7684\u4f4d\u7f6e\u3002</p><p><a data-lightbox=\"image-set\" href=\"../../_images/flagtree_position.png\">\n<img alt=\"alt text\" src=\"../../_images/flagtree_position.png\"/></a>\n</p>", "a[href=\"#flir\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FLIR\uff1a\u7edf\u4e00\u4e2d\u95f4\u5c42<a class=\"headerlink\" href=\"#flir\" title=\"Link to this heading\">#</a></h1><h2>\u6982\u8ff0<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FLIR \u662f\u4e00\u4e2a\u591a\u540e\u7aef\u7edf\u4e00\u7684\u4e2d\u95f4\u5c42\uff0c\u4f5c\u4e3a\u5c06 Triton \u6269\u5c55\u4e2d\u95f4\u8868\u793a\uff08\u4f8b\u5982 Hints\u3001Ops \u548c TLE\uff09lowering \u5230\u786c\u4ef6\u7279\u5b9a\u65b9\u8a00\u7684\u4e2d\u5fc3\u67a2\u7ebd\u3002\u5f53\u4f60\u4f7f\u7528 Hints \u548c TLE \u7279\u6027\u65f6\uff0cFLIR \u7279\u6027\u4f1a\u81ea\u52a8\u4f7f\u7528\uff0c\u65e0\u9700\u4efb\u4f55\u7528\u6237\u5e72\u9884\u3002</p>", "a[href=\"#id4\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u6607\u817e\u5e73\u53f0<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6838\u5fc3\u80fd\u529b<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>"}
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
