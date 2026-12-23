selector_to_html = {"a[href=\"#validate-the-converted-artifact\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validate the converted artifact<a class=\"headerlink\" href=\"#validate-the-converted-artifact\" title=\"Link to this heading\">#</a></h2><p>Run validation after conversion:</p>", "a[href=\"#run-a-dry-run\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Run a dry-run<a class=\"headerlink\" href=\"#run-a-dry-run\" title=\"Link to this heading\">#</a></h2><p>Preview the conversion plan without writing weights:</p>", "a[href=\"#inspect-the-input\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inspect the input<a class=\"headerlink\" href=\"#inspect-the-input\" title=\"Link to this heading\">#</a></h2><p>Run inspection first:</p>", "a[href=\"#generate-bf16-output\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Generate BF16 output<a class=\"headerlink\" href=\"#generate-bf16-output\" title=\"Link to this heading\">#</a></h2><p>Remove <code class=\"docutils literal notranslate\"><span class=\"pre\">--dry-run</span></code> to write the converted checkpoint:</p>", "a[href=\"#fallbacks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fallbacks<a class=\"headerlink\" href=\"#fallbacks\" title=\"Link to this heading\">#</a></h2><p>If conversion reports that no supported FP4 or FP8 tensors were found:</p>", "a[href=\"#convert-fp4-and-fp8-checkpoints-to-bf16\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Convert FP4 and FP8 checkpoints to BF16<a class=\"headerlink\" href=\"#convert-fp4-and-fp8-checkpoints-to-bf16\" title=\"Link to this heading\">#</a></h1><p>Convert source-quantized checkpoint weights to BF16 when you need a float baseline or a runtime that does not consume the original FP4 or FP8 layout.</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2><p>Before conversion, prepare:</p>", "a[href=\"#result\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Result<a class=\"headerlink\" href=\"#result\" title=\"Link to this heading\">#</a></h2><p>The output directory contains BF16-compatible checkpoint shards, the shard index, model configuration, tokenizer files, and conversion metadata.</p>"}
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
