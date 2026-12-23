selector_to_html = {"a[href=\"#where-it-fits\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Where it fits<a class=\"headerlink\" href=\"#where-it-fits\" title=\"Link to this heading\">#</a></h2><p>The output of FlagOS-Compressor is the starting point for runtime testing, not the end of deployment qualification.</p>", "a[href=\"#outside-the-scope\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Outside the scope<a class=\"headerlink\" href=\"#outside-the-scope\" title=\"Link to this heading\">#</a></h2><p>The tool does not handle:</p>", "a[href=\"#supported-scope\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Supported scope<a class=\"headerlink\" href=\"#supported-scope\" title=\"Link to this heading\">#</a></h2><p>FlagOS-Compressor focuses on:</p>", "a[href=\"#problem-it-solves\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Problem it solves<a class=\"headerlink\" href=\"#problem-it-solves\" title=\"Link to this heading\">#</a></h2><p>Large model checkpoints often need preparation before inference experiments can begin. Source weights may be BF16, FP16, FP32, MXFP4, block FP8, or a mixture of float and source-quantized tensors. Runtime tests may require a BF16 baseline, a compressed-tensors artifact, or a native GPTQ/AWQ layout.</p><p>FlagOS-Compressor gives operators explicit control over that preparation step:</p>", "a[href=\"#what-is-flagos-compressor\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">What is FlagOS-Compressor?<a class=\"headerlink\" href=\"#what-is-flagos-compressor\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor is a model-agnostic checkpoint conversion and quantization tool for local <a class=\"reference external\" href=\"https://huggingface.co/docs\">Hugging Face</a> <code class=\"docutils literal notranslate\"><span class=\"pre\">safetensors</span></code> model directories.</p><p>It sits between source checkpoint preparation and runtime inference testing. It does not download models, train models, deploy services, or decide whether a model is accurate enough for a business task.</p>"}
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
