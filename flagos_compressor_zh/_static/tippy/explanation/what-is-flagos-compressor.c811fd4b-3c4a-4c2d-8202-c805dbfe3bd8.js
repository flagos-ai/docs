selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u89e3\u51b3\u7684\u95ee\u9898<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>\u5927\u578b\u6a21\u578b checkpoint \u901a\u5e38\u9700\u8981\u5148\u505a\u51c6\u5907\uff0c\u624d\u80fd\u5f00\u59cb\u63a8\u7406\u5b9e\u9a8c\u3002\u6e90\u6743\u91cd\u53ef\u80fd\u662f BF16\u3001FP16\u3001FP32\u3001MXFP4\u3001\u5757 FP8\uff0c\u6216\u6d6e\u70b9\u5f20\u91cf\u4e0e\u6e90\u91cf\u5316\u5f20\u91cf\u7684\u6df7\u5408\u3002\u8fd0\u884c\u65f6\u6d4b\u8bd5\u53ef\u80fd\u9700\u8981 BF16 \u57fa\u7ebf\u3001compressed-tensors \u6784\u4ef6\uff0c\u6216\u539f\u751f GPTQ/AWQ \u5e03\u5c40\u3002</p><p>FlagOS-Compressor \u8ba9\u64cd\u4f5c\u8005\u53ef\u4ee5\u663e\u5f0f\u63a7\u5236\u8be5\u51c6\u5907\u6b65\u9aa4\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u8303\u56f4<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>FlagOS-Compressor \u4e3b\u8981\u5173\u6ce8\uff1a</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u6240\u5904\u4f4d\u7f6e<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>FlagOS-Compressor \u7684\u8f93\u51fa\u662f\u8fd0\u884c\u65f6\u6d4b\u8bd5\u7684\u8d77\u70b9\uff0c\u800c\u4e0d\u662f\u90e8\u7f72\u8d44\u683c\u9a8c\u8bc1\u7684\u7ec8\u70b9\u3002</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8303\u56f4\u4e4b\u5916<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p>\u8be5\u5de5\u5177\u4e0d\u5904\u7406\uff1a</p>", "a[href=\"#flagos-compressor\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ec0\u4e48\u662f FlagOS-Compressor\uff1f<a class=\"headerlink\" href=\"#flagos-compressor\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor \u662f\u4e00\u4e2a\u4e0e\u6a21\u578b\u65e0\u5173\u7684 checkpoint \u8f6c\u6362\u548c\u91cf\u5316\u5de5\u5177\uff0c\u7528\u4e8e\u672c\u5730 <a class=\"reference external\" href=\"https://huggingface.co/docs\">Hugging Face</a> <code class=\"docutils literal notranslate\"><span class=\"pre\">safetensors</span></code> \u6a21\u578b\u76ee\u5f55\u3002</p><p>\u5b83\u4f4d\u4e8e\u6e90 checkpoint \u51c6\u5907\u4e0e\u8fd0\u884c\u65f6\u63a8\u7406\u6d4b\u8bd5\u4e4b\u95f4\u3002\u5b83\u4e0d\u4f1a\u4e0b\u8f7d\u6a21\u578b\u3001\u8bad\u7ec3\u6a21\u578b\u3001\u90e8\u7f72\u670d\u52a1\uff0c\u4e5f\u4e0d\u4f1a\u5224\u65ad\u6a21\u578b\u7cbe\u5ea6\u662f\u5426\u8db3\u4ee5\u6ee1\u8db3\u4e1a\u52a1\u4efb\u52a1\u3002</p>"}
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
