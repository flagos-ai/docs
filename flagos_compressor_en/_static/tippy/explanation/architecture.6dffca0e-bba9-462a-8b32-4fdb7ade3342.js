selector_to_html = {"a[href=\"#main-components\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Main components<a class=\"headerlink\" href=\"#main-components\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#command-responsibilities\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Command responsibilities<a class=\"headerlink\" href=\"#command-responsibilities\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#architecture\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Architecture<a class=\"headerlink\" href=\"#architecture\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor is organized around local checkpoint inspection, planning, transformation, export, and validation. The architecture is intentionally bounded. It prepares artifact directories, then leaves runtime qualification to inference frameworks and hardware-specific tests.</p>", "a[href=\"#boundary-with-runtime-frameworks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Boundary with runtime frameworks<a class=\"headerlink\" href=\"#boundary-with-runtime-frameworks\" title=\"Link to this heading\">#</a></h2><p>The architecture does not include inference serving. Runtime frameworks such as <a class=\"reference external\" href=\"https://docs.vllm.ai/\">vLLM</a> read the generated artifact after FlagOS-Compressor has finished.</p><p>That boundary is important because a structurally valid artifact can still fail runtime loading when:</p>", "a[href=\"#data-flow\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Data flow<a class=\"headerlink\" href=\"#data-flow\" title=\"Link to this heading\">#</a></h2><p>The source directory is treated as read-only during normal operation. Output is written to a separate directory.</p>"}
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
