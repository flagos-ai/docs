selector_to_html = {"a[href=\"#full-model-random-weight-decode-performance-gate\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Full-model random-weight decode performance gate<a class=\"headerlink\" href=\"#full-model-random-weight-decode-performance-gate\" title=\"Link to this heading\">#</a></h2><p>On a single 64 GB Ascend 910C with the Ascend FlagTree build and\n<code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega[gguf]</span></code> installed, run from the repository root:</p>", "a[href=\"#requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#decode\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Decode<a class=\"headerlink\" href=\"#decode\" title=\"Link to this heading\">#</a></h2><p>With the intended device visible as <code class=\"docutils literal notranslate\"><span class=\"pre\">npu:0</span></code>, save a valid input token ID in a\none-element <code class=\"docutils literal notranslate\"><span class=\"pre\">torch.int32</span></code> tensor. Run a step and inspect the saved logits.</p>", "a[href=\"#compile-and-verify\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Compile and verify<a class=\"headerlink\" href=\"#compile-and-verify\" title=\"Link to this heading\">#</a></h2><p>Run from the repository root. Set <code class=\"docutils literal notranslate\"><span class=\"pre\">CHECKPOINT</span></code> to the first shard and set\n<code class=\"docutils literal notranslate\"><span class=\"pre\">ARTIFACT</span></code> to the output directory.</p>", "a[href=\"#qwen4-35b-a3b-q4-0-on-ascend-910\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Qwen4-35B-A3B Q4_0 on Ascend 910<a class=\"headerlink\" href=\"#qwen4-35b-a3b-q4-0-on-ascend-910\" title=\"Link to this heading\">#</a></h1><p>Compile a batch-one Qwen4 decoder to a verified Triton artifact for Ascend 910.\nCompilation time depends on the checkpoint size and the rdata cache.</p>"}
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
