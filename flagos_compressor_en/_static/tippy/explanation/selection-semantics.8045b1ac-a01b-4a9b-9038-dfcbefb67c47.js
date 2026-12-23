selector_to_html = {"a[href=\"#union-then-subtraction\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Union then subtraction<a class=\"headerlink\" href=\"#union-then-subtraction\" title=\"Link to this heading\">#</a></h2><p>The selected set is built in two steps:</p>", "a[href=\"#fused-unit-boundary\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fused-unit boundary<a class=\"headerlink\" href=\"#fused-unit-boundary\" title=\"Link to this heading\">#</a></h2><p>Some tensors are consumed together by inference kernels. Splitting them can produce an output that is structurally inconsistent or not loadable.</p><p>Examples include:</p>", "a[href=\"#dry-run-as-selection-review\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Dry-run as selection review<a class=\"headerlink\" href=\"#dry-run-as-selection-review\" title=\"Link to this heading\">#</a></h2><p>Dry-run mode is the selection review step. It lets you check selected counts, unmatched selectors, layout constraints, and fused-unit constraints before writing weights.</p><p>A quantization command should not be considered ready until its dry-run output matches the intended selection.</p>", "a[href=\"#selection-semantics\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Selection semantics<a class=\"headerlink\" href=\"#selection-semantics\" title=\"Link to this heading\">#</a></h1><p>The selection model defines which checkpoint weights are transformed and which are left unselected. It is designed to make broad architecture-aware selection easy while still allowing name-based control when needed.</p>", "a[href=\"#selector-inputs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Selector inputs<a class=\"headerlink\" href=\"#selector-inputs\" title=\"Link to this heading\">#</a></h2><p>A selection can come from:</p>", "a[href=\"#why-built-in-selectors-matter\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Why built-in selectors matter<a class=\"headerlink\" href=\"#why-built-in-selectors-matter\" title=\"Link to this heading\">#</a></h2><p>Built-in selectors encode knowledge about supported model families and fused layouts. They are safer than regex when a model contains:</p>"}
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
