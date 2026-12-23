selector_to_html = {"a[href=\"#why-runtime-checks-remain-necessary\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Why runtime checks remain necessary<a class=\"headerlink\" href=\"#why-runtime-checks-remain-necessary\" title=\"Link to this heading\">#</a></h2><p>Inference frameworks interpret <code class=\"docutils literal notranslate\"><span class=\"pre\">config.json</span></code>, quantization metadata, and weight storage formats through their own loaders and kernels. Support varies by framework version, backend, device, and quantization scheme.</p><p>For example, a W8A8 artifact can pass structural validation while still failing on a target platform that lacks dynamic per-token INT8 kernels.</p>", "a[href=\"#practical-validation-chain\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Practical validation chain<a class=\"headerlink\" href=\"#practical-validation-chain\" title=\"Link to this heading\">#</a></h2><p>A complete validation chain has multiple gates:</p>", "a[href=\"#what-validation-proves\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What validation proves<a class=\"headerlink\" href=\"#what-validation-proves\" title=\"Link to this heading\">#</a></h2><p>Validation can confirm that the generated artifact has the expected file and metadata structure. It checks areas such as:</p>", "a[href=\"#what-validation-does-not-prove\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What validation does not prove<a class=\"headerlink\" href=\"#what-validation-does-not-prove\" title=\"Link to this heading\">#</a></h2><p>Validation does not prove:</p>", "a[href=\"#validation-boundaries\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Validation boundaries<a class=\"headerlink\" href=\"#validation-boundaries\" title=\"Link to this heading\">#</a></h1><p>Validation checks whether a converted or quantized output directory is internally consistent. It is a structural gate before runtime testing, not a guarantee of deployment readiness.</p>"}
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
