selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.3 \u8ba1\u5212<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL 2.3 \u9762\u5411\u4e09\u6b3e\u6a21\u578b \u2014\u2014 Qwen3.5-27B\u3001Qwen3.5-35B-A3B \u4e0e DeepSeek-V4-Flash-Base \u2014\u2014 \u5728\u6c90\u66e6\u3001\u6607\u817e\u3001\u6d77\u5149\u4e09\u5bb6\u5382\u5546\u5e73\u53f0\u4e0a\u7684\u9002\u914d\u4e0e\u53d1\u7248\uff0c\u5e76\u4ea7\u51fa\u6027\u80fd\u77e9\u9635\u3002\u540c\u4e00\u7248\u672c\u914d\u5408 TransformerEngine-FL \u5411 TE-Plugin-FL \u7684\u67b6\u6784\u5347\u7ea7\uff0c\u5e76\u65b0\u589e\u9762\u5411\u591a\u6a21\u6001\u8bad\u7ec3\u7684 ViT Colocated \u6a21\u5f0f\u3002\u8be6\u89c1<a class=\"reference internal\" href=\"features.html\"><span class=\"std std-doc\">\u7279\u6027</span></a>\u4e0e<a class=\"reference internal\" href=\"../release_notes/release-notes.html\"><span class=\"std std-doc\">\u53d1\u5e03\u8bf4\u660e</span></a>\u3002\u4ee5\u4e0a\u5747\u4e3a 2.3 \u8ba1\u5212\u9879\uff0c\u4e0d\u4ee3\u8868\u5df2\u4ea4\u4ed8\u80fd\u529b\u3002</p>", "a[href=\"features.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>\u63d2\u4ef6\u7cfb\u7edf<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL \u5f15\u5165\u4e86\u57fa\u4e8e\u63d2\u4ef6\u7684\u67b6\u6784\uff0c\u65e0\u9700\u4fee\u6539\u4e0a\u6e38\u4ee3\u7801\u5373\u53ef\u5b9e\u73b0\u5e73\u53f0\u7279\u5b9a\u7684\u5b9e\u73b0\uff1a</p>", "a[href=\"../release_notes/release-notes.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u5305\u542b Megatron-LM-FL \u7684\u53d1\u5e03\u4fe1\u606f\u3002</p>", "a[href=\"#megatron-lm-fl\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Megatron-LM-FL \u6982\u89c8<a class=\"headerlink\" href=\"#megatron-lm-fl\" title=\"Link to this heading\">#</a></h1><p>Megatron-LM-FL \u662f <a class=\"reference external\" href=\"https://github.com/NVIDIA/Megatron-LM\">NVIDIA Megatron-LM</a> \u7684\u4e00\u4e2a\u5206\u652f\uff0c\u5f15\u5165\u4e86<strong>\u57fa\u4e8e\u63d2\u4ef6\u7684\u67b6\u6784</strong>\u4ee5\u652f\u6301\u591a\u79cd AI \u82af\u7247\uff0c\u6784\u5efa\u5728 <a class=\"reference external\" href=\"https://github.com/flagos-ai\">FlagOS</a>\uff08\u7edf\u4e00\u5f00\u6e90 AI \u7cfb\u7edf\u8f6f\u4ef6\u6808\uff09\u4e4b\u4e0a\u3002</p><p>\u4e0a\u6e38 Megatron-LM \u4e13\u4e3a NVIDIA GPU \u4f18\u5316\uff0c\u800c Megatron-LM-FL \u901a\u8fc7\u786c\u4ef6\u62bd\u8c61\u5c42\u5c06\u5176\u6269\u5c55\uff0c\u4f7f\u5176\u80fd\u591f\u5728\u591a\u4e2a\u5e73\u53f0\u4e0a\u8fdb\u884c\u8bad\u7ec3 \u2014 \u5305\u62ec NVIDIA\uff08CUDA\uff09\u3001MetaX\u3001Moore Threads\uff08MUSA\uff09\u3001TXDA\uff08Tsingmicro\uff09\u3001NPU\uff08Ascend\uff09\u3001\u71e7\u539f\uff08Enflame\uff09\u548c\u6606\u4ed1\u82af\uff08KunlunXin\uff09\u2014 \u540c\u65f6\u5bf9\u6838\u5fc3\u5e93\u7684\u4ee3\u7801\u4fb5\u5165\u6700\u5c0f\u3002</p>"}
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
