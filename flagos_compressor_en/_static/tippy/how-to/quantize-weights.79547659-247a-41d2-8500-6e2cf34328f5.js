selector_to_html = {"a[href=\"#generate-a-w8a8-artifact\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Generate a W8A8 artifact<a class=\"headerlink\" href=\"#generate-a-w8a8-artifact\" title=\"Link to this heading\">#</a></h2><p>Use W8A8 only when the target runtime supports dynamic per-token INT8 activation handling:</p>", "a[href=\"#generate-a-w4a16-artifact\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Generate a W4A16 artifact<a class=\"headerlink\" href=\"#generate-a-w4a16-artifact\" title=\"Link to this heading\">#</a></h2><p>Use W4A16 when you need a maximum compression candidate:</p>", "a[href=\"#fallbacks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fallbacks<a class=\"headerlink\" href=\"#fallbacks\" title=\"Link to this heading\">#</a></h2><p>If quantization fails:</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2><p>Before quantization, prepare:</p>", "a[href=\"#quantize-weights\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quantize weights<a class=\"headerlink\" href=\"#quantize-weights\" title=\"Link to this heading\">#</a></h1><p>Quantize selected checkpoint weights when you need W4A16, W8A16, W8A8, GPTQ, AWQ, or AutoRound artifacts for inference-oriented testing.</p>", "a[href=\"#run-a-conservative-w8a16-dry-run\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Run a conservative W8A16 dry-run<a class=\"headerlink\" href=\"#run-a-conservative-w8a16-dry-run\" title=\"Link to this heading\">#</a></h2><p>Use W8A16 group quantization as the first baseline:</p>", "a[href=\"#generate-the-w8a16-artifact\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Generate the W8A16 artifact<a class=\"headerlink\" href=\"#generate-the-w8a16-artifact\" title=\"Link to this heading\">#</a></h2><p>Remove <code class=\"docutils literal notranslate\"><span class=\"pre\">--dry-run</span></code>:</p>", "a[href=\"#validate-the-output\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validate the output<a class=\"headerlink\" href=\"#validate-the-output\" title=\"Link to this heading\">#</a></h2><p>Validate every generated artifact:</p>", "a[href=\"#choose-a-quantization-family\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Choose a quantization family<a class=\"headerlink\" href=\"#choose-a-quantization-family\" title=\"Link to this heading\">#</a></h2><p>W8A16 channel is also a valid INT8 policy for ordinary Linear and attention weights. Do not use it for routed MoE weights; use W8A16 group or the complete W8A8 policy instead. Channel strategies never accept <code class=\"docutils literal notranslate\"><span class=\"pre\">--group-size</span></code>.</p>", "a[href=\"#use-a-recipe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Use a recipe<a class=\"headerlink\" href=\"#use-a-recipe\" title=\"Link to this heading\">#</a></h2><p>Move stable quantization settings into YAML when you need reproducibility:</p>"}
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
