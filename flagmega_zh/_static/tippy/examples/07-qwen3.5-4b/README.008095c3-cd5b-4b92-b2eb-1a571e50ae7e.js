selector_to_html = {"a[href=\"#qwen3-5-4b-gguf\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen3.5-4B GGUF<a class=\"headerlink\" href=\"#qwen3-5-4b-gguf\" title=\"Link to this heading\">#</a></h1>", "a[href=\"qualcomm-qcs9075-q4_k_m/README.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen3.5-4B Q4_K_M (and Q8_0) on Qualcomm QCS9075 (Hexagon v73 cDSP)<a class=\"headerlink\" href=\"#qwen3-5-4b-q4-k-m-and-q8-0-on-qualcomm-qcs9075-hexagon-v73-cdsp\" title=\"Link to this heading\">#</a></h1><p>The whole model runs on the Hexagon cDSP: every decoder layer, the embedding and the LM head, for decode\n(one token per call) and for prefill (chunks of up to 320 tokens per call). The host CPU only loops over tokens.\nQ4_K_M (<code class=\"docutils literal notranslate\"><span class=\"pre\">W4A16</span></code>) is the primary cataloged checkpoint for this example; Q8_0 (<code class=\"docutils literal notranslate\"><span class=\"pre\">W8A16</span></code>) is documented alongside it.\nBoth formats are read straight from the GGUF files without conversion:</p>"}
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
