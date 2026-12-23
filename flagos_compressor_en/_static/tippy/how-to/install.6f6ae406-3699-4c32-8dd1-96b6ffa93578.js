selector_to_html = {"a[href=\"#install-from-a-source-checkout\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Install from a source checkout<a class=\"headerlink\" href=\"#install-from-a-source-checkout\" title=\"Link to this heading\">#</a></h2><p>Use a source checkout when you need editable code, documentation updates, or a pinned commit.</p>", "a[href=\"#record-version-information\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Record version information<a class=\"headerlink\" href=\"#record-version-information\" title=\"Link to this heading\">#</a></h2><p>Record the exact tool revision and model inputs when producing artifacts:</p>", "a[href=\"#install-flagos-compressor\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install FlagOS-Compressor<a class=\"headerlink\" href=\"#install-flagos-compressor\" title=\"Link to this heading\">#</a></h1><p>Install FlagOS-Compressor before running inspection, conversion, quantization, or validation commands.</p>", "a[href=\"#fallbacks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fallbacks<a class=\"headerlink\" href=\"#fallbacks\" title=\"Link to this heading\">#</a></h2><p>If installation fails:</p>", "a[href=\"#verify-the-installation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Verify the installation<a class=\"headerlink\" href=\"#verify-the-installation\" title=\"Link to this heading\">#</a></h2><p>Check the package entry point:</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2><p>Prepare the following before installing:</p>", "a[href=\"#choose-a-backend\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Choose a backend<a class=\"headerlink\" href=\"#choose-a-backend\" title=\"Link to this heading\">#</a></h2><p>Pass the backend explicitly in conversion and quantization commands:</p>"}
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
