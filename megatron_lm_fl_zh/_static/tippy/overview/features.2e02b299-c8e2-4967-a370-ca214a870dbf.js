selector_to_html = {"a[href=\"#deepseek-v4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">DeepSeek V4 \u652f\u6301<a class=\"headerlink\" href=\"#deepseek-v4\" title=\"Link to this heading\">#</a></h2><p>\u5b8c\u6574\u7684 DeepSeek V4 \u67b6\u6784\u8bad\u7ec3\u652f\u6301\uff08CSA/HCA\u3001Hash Router\u3001mHC\u3001Engram\u3001MTP\uff09\u3002</p>", "a[href=\"#vit-colocated-2-3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">ViT Colocated \u6a21\u5f0f\uff082.3 \u8ba1\u5212\uff09<a class=\"headerlink\" href=\"#vit-colocated-2-3\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL 2.3 \u8ba1\u5212\u65b0\u589e <strong>ViT Colocated</strong> \u6a21\u5f0f\uff0c\u5373\u4e3a\u591a\u6a21\u6001\u8bad\u7ec3\u4e2d\u7684\u89c6\u89c9\uff08ViT\uff09\u90e8\u5206\u63d0\u4f9b\u5c31\u8fd1\u653e\u7f6e\u7684\u6267\u884c\u6a21\u5f0f\uff0c\u5e76\u5b8c\u6210 CSA\u3001HCA\u3001DSA \u7b49\u6838\u5fc3\u6a21\u5757\u53ca\u914d\u5957\u4f18\u5316\u7b56\u7565\u7684\u9002\u914d\uff0c\u76ee\u6807\u662f\u63d0\u5347\u591a\u6a21\u6001\u573a\u666f\u7684\u6267\u884c\u6548\u7387\u4e0e\u6269\u5c55\u80fd\u529b\u3002</p><p>\u8be5\u7279\u6027\u5c5e\u4e8e 2.3 \u8ba1\u5212\u9879\uff1a\u5f53\u524d\u7248\u672c\u5df2\u652f\u6301\u4e0a\u6587\u5217\u51fa\u7684 DeepSeek V4 \u6ce8\u610f\u529b\u53d8\u4f53\uff0c\u4f46\u5c1a\u4e0d\u5305\u542b\u72ec\u7acb\u7684 ViT Colocated \u6a21\u5f0f\u3002</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e0a\u6e38\u517c\u5bb9\u6027<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#ci-cd\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">CI/CD<a class=\"headerlink\" href=\"#ci-cd\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>\u63d2\u4ef6\u7cfb\u7edf<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL \u5f15\u5165\u4e86\u57fa\u4e8e\u63d2\u4ef6\u7684\u67b6\u6784\uff0c\u65e0\u9700\u4fee\u6539\u4e0a\u6e38\u4ee3\u7801\u5373\u53ef\u5b9e\u73b0\u5e73\u53f0\u7279\u5b9a\u7684\u5b9e\u73b0\uff1a</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u591a\u5e73\u53f0\u652f\u6301<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u901a\u8fc7 <code class=\"docutils literal notranslate\"><span class=\"pre\">PlatformBase</span></code> \u8fdb\u884c\u786c\u4ef6\u62bd\u8c61\uff0c\u652f\u6301\u591a\u4e2a\u5e73\u53f0\u7684\u5b9e\u73b0\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u63d2\u4ef6\u7cfb\u7edf<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL \u5f15\u5165\u4e86\u57fa\u4e8e\u63d2\u4ef6\u7684\u67b6\u6784\uff0c\u65e0\u9700\u4fee\u6539\u4e0a\u6e38\u4ee3\u7801\u5373\u53ef\u5b9e\u73b0\u5e73\u53f0\u7279\u5b9a\u7684\u5b9e\u73b0\uff1a</p>"}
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
