selector_to_html = {"a[href=\"#handle-model-families\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Handle model families<a class=\"headerlink\" href=\"#handle-model-families\" title=\"Link to this heading\">#</a></h1><p>Use model-family checks to choose safe selectors, quantization schemes, and validation scope for Dense, MoE, DeepSeek-class, and special checkpoint layouts.</p>", "a[href=\"#fallbacks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fallbacks<a class=\"headerlink\" href=\"#fallbacks\" title=\"Link to this heading\">#</a></h2><p>If a model family cannot be recognized safely:</p>", "a[href=\"#handle-dense-models\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Handle Dense models<a class=\"headerlink\" href=\"#handle-dense-models\" title=\"Link to this heading\">#</a></h2><p>Use Dense checks for standard attention plus gated MLP architectures.</p><p>Start with the conservative W8A16 group baseline:</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2><p>Before selecting a family workflow:</p>", "a[href=\"#handle-moe-models\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Handle MoE models<a class=\"headerlink\" href=\"#handle-moe-models\" title=\"Link to this heading\">#</a></h2><p>Use MoE selectors to keep expert structures intact.</p><p>For routed expert compression:</p>", "a[href=\"#handle-qwen3-5-moe-models\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Handle Qwen3.5 MoE models<a class=\"headerlink\" href=\"#handle-qwen3-5-moe-models\" title=\"Link to this heading\">#</a></h2><p>The implementation recognizes the Qwen3.5 MoE model types <code class=\"docutils literal notranslate\"><span class=\"pre\">qwen3_5_moe</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">qwen3_5_moe_text</span></code>, with model classes such as <code class=\"docutils literal notranslate\"><span class=\"pre\">Qwen3_5MoeForConditionalGeneration</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">Qwen3_5MoeForCausalLM</span></code>.</p><p>A supported fused expert bank has logical shape:</p>", "a[href=\"#handle-deepseek-class-models\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Handle DeepSeek-class models<a class=\"headerlink\" href=\"#handle-deepseek-class-models\" title=\"Link to this heading\">#</a></h2><p>DeepSeek-class models may include MLA-style attention names and standard or fused expert layouts. Recognized projection leaves can include:</p>", "a[href=\"#validate-each-family-case\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validate each family case<a class=\"headerlink\" href=\"#validate-each-family-case\" title=\"Link to this heading\">#</a></h2><p>After generation, validate each output:</p>"}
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
