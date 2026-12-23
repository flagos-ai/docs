selector_to_html = {"a[href=\"#avoid-splitting-fused-units\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Avoid splitting fused units<a class=\"headerlink\" href=\"#avoid-splitting-fused-units\" title=\"Link to this heading\">#</a></h2><p>Avoid splitting:</p>", "a[href=\"#choose-built-in-selectors-first\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Choose built-in selectors first<a class=\"headerlink\" href=\"#choose-built-in-selectors-first\" title=\"Link to this heading\">#</a></h2><p>Built-in selectors are safer than regex for recognized fused layouts and expert banks.</p>", "a[href=\"#select-layers\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Select layers<a class=\"headerlink\" href=\"#select-layers\" title=\"Link to this heading\">#</a></h1><p>Select layers deliberately when you need to quantize only part of a checkpoint or exclude weights that should remain unquantized.</p>", "a[href=\"#exclude-by-selector-or-name\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Exclude by selector or name<a class=\"headerlink\" href=\"#exclude-by-selector-or-name\" title=\"Link to this heading\">#</a></h2><p>Use exclusions to subtract from the selected set:</p>", "a[href=\"#combine-selectors\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Combine selectors<a class=\"headerlink\" href=\"#combine-selectors\" title=\"Link to this heading\">#</a></h2><p>Multiple <code class=\"docutils literal notranslate\"><span class=\"pre\">--select</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">--select-name</span></code> options form a union:</p>", "a[href=\"#verify-the-selection\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Verify the selection<a class=\"headerlink\" href=\"#verify-the-selection\" title=\"Link to this heading\">#</a></h2><p>A selection task is complete only after dry-run verification:</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2><p>Before selecting layers, run inspection:</p>", "a[href=\"#handle-auxiliary-indexer-weights\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Handle auxiliary indexer weights<a class=\"headerlink\" href=\"#handle-auxiliary-indexer-weights\" title=\"Link to this heading\">#</a></h2><p>Some models include <code class=\"docutils literal notranslate\"><span class=\"pre\">self_attn.indexer</span></code> auxiliary modules. If these are selected unintentionally, exclude them:</p>", "a[href=\"#select-by-checkpoint-weight-name\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Select by checkpoint weight name<a class=\"headerlink\" href=\"#select-by-checkpoint-weight-name\" title=\"Link to this heading\">#</a></h2><p>Use <code class=\"docutils literal notranslate\"><span class=\"pre\">--select-name</span></code> only when built-in selectors are too broad:</p>"}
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
