selector_to_html = {"a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6027\u80fd\u4e0e\u6269\u5c55\u6027<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u672c fork \u7ee7\u627f\u4e0a\u6e38 Megatron-LM \u516c\u5e03\u7684\u6269\u5c55\u6027\u7ed3\u679c\uff0c\u6d4b\u4e8e NVIDIA H100 \u96c6\u7fa4\uff0c\u8bcd\u8868 131,072\u3001\u5e8f\u5217\u957f\u5ea6 4,096\uff1aMFU \u4ece\u6700\u5c0f\u6a21\u578b\u7684 41% \u5347\u5230\u6700\u5927\u6a21\u578b\u7684 47\u201348%\uff0c462B \u53c2\u6570\u6a21\u578b\u5728 6,144 \u5f20 H100 \u4e0a\u5b8c\u6210\u6d4b\u8bd5\uff0c175B GPT-3 \u4ece 96 \u5f20\u5f3a\u6269\u5c55\u5230 4,608 \u5f20\u65f6\uff0c\u56e0\u901a\u4fe1\u5f00\u9500\u66b4\u9732\uff0cMFU \u7531 47% \u964d\u5230 42%\u3002</p><p>\u8fd9\u4e9b\u662f\u4ed3\u5e93 <code class=\"docutils literal notranslate\"><span class=\"pre\">README.md</span></code> \u4e2d\u7684\u4e0a\u6e38 NVIDIA \u6d4b\u91cf\u503c\uff0c\u4e0d\u662f FlagOS \u82af\u7247\u4e0a\u7684\u5382\u5546\u5e73\u53f0\u7ed3\u679c\uff1b\u5404\u5e73\u53f0\u541e\u5410\u9700\u5728\u8be5\u5e73\u53f0\u4e0a\u5b9e\u6d4b\u3002\u4e0a\u6e38\u6c47\u603b\u89c1 <a class=\"reference external\" href=\"https://docs.nvidia.com/nemo/megatron-bridge/latest/performance-summary.html\">Megatron Bridge \u6027\u80fd\u9875</a>\u3002</p>", "a[href=\"#megatron-lm-fl\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Megatron-LM-FL \u6982\u89c8<a class=\"headerlink\" href=\"#megatron-lm-fl\" title=\"Link to this heading\">#</a></h1><p>Megatron-LM-FL \u662f <a class=\"reference external\" href=\"https://github.com/NVIDIA/Megatron-LM\">NVIDIA Megatron-LM</a> \u7684\u4e00\u4e2a\u5206\u652f\uff0c\u5f15\u5165\u4e86<strong>\u57fa\u4e8e\u63d2\u4ef6\u7684\u67b6\u6784</strong>\u4ee5\u652f\u6301\u591a\u79cd AI \u82af\u7247\uff0c\u6784\u5efa\u5728 <a class=\"reference external\" href=\"https://github.com/flagos-ai\">FlagOS</a>\uff08\u7edf\u4e00\u5f00\u6e90 AI \u7cfb\u7edf\u8f6f\u4ef6\u6808\uff09\u4e4b\u4e0a\u3002</p><p>\u4e0a\u6e38 Megatron-LM \u4e13\u4e3a NVIDIA GPU \u4f18\u5316\uff0c\u800c Megatron-LM-FL \u901a\u8fc7\u786c\u4ef6\u62bd\u8c61\u5c42\u5c06\u5176\u6269\u5c55\uff0c\u4f7f\u5176\u80fd\u591f\u5728\u591a\u4e2a\u5e73\u53f0\u4e0a\u8fdb\u884c\u8bad\u7ec3 \u2014 \u5305\u62ec NVIDIA\uff08CUDA\uff09\u3001MetaX\u3001Moore Threads\uff08MUSA\uff09\u3001TXDA\uff08Tsingmicro\uff09\u3001NPU\uff08Ascend\uff09\u3001\u71e7\u539f\uff08Enflame\uff09\u548c\u6606\u4ed1\u82af\uff08KunlunXin\uff09\u2014 \u540c\u65f6\u5bf9\u6838\u5fc3\u5e93\u7684\u4ee3\u7801\u4fb5\u5165\u6700\u5c0f\u3002</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684\u82af\u7247<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u63d2\u4ef6\u67b6\u6784\u8986\u76d6\u4e0a\u6e38 <code class=\"docutils literal notranslate\"><span class=\"pre\">README.md</span></code>\u300cSupported Chips\u300d\u8868\u4e2d\u5217\u51fa\u7684\u5382\u5546\u5e73\u53f0\u3002\u4e0b\u8868\u5404\u6761\u4e0a\u6e38\u5747\u6807\u4e3a\u652f\u6301\uff1b\u5177\u4f53\u6a21\u578b\u4e0e\u7279\u6027\u7684\u9a8c\u8bc1\u60c5\u51b5\u4ecd\u4ee5\u5bf9\u5e94\u5e73\u53f0\u7684\u53d1\u884c\u8bf4\u660e\u4e3a\u51c6\u3002</p>"}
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
