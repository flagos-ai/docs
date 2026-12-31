selector_to_html = {"a[href=\"#notes-for-backend-contributors\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Notes for backend contributors<a class=\"headerlink\" href=\"#notes-for-backend-contributors\" title=\"Link to this heading\">#</a></h2><p>When you add a new backend, register its visibility variable so that the test and\nbenchmark drivers can restrict devices correctly:</p>", "a[href=\"#selecting-visible-devices\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Selecting Visible Devices<a class=\"headerlink\" href=\"#selecting-visible-devices\" title=\"Link to this heading\">#</a></h1><p>FlagGems runs on many accelerator backends, and each vendor restricts process-visible\ndevices through its own environment variable. There is <strong>no vendor-neutral name</strong> for\nthis variable, and FlagGems deliberately does not invent one: it reads the variable\nowned by the active backend.</p>", "a[href=\"#supported-backends\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Supported backends<a class=\"headerlink\" href=\"#supported-backends\" title=\"Link to this heading\">#</a></h2><p>The table below lists the visibility variable for every backend known to FlagGems. It is\ntaken from <code class=\"docutils literal notranslate\"><span class=\"pre\">vendor_env_map</span></code> in\n<a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagGems/blob/master/tools/run_tests.py#L468-L495\"><code class=\"docutils literal notranslate\"><span class=\"pre\">tools/run_tests.py</span></code></a>,\nwhich is the authoritative list: the test driver reads it to hand a device subset to each\nbackend.</p>", "a[href=\"#verifying-the-setting\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Verifying the setting<a class=\"headerlink\" href=\"#verifying-the-setting\" title=\"Link to this heading\">#</a></h2><p>A visibility variable is only meaningful if it was set before the process started. To\nconfirm which devices a process actually sees, print the device count from within the\nprocess:</p>", "a[href=\"#background\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Background<a class=\"headerlink\" href=\"#background\" title=\"Link to this heading\">#</a></h2><p>Most accelerator runtimes follow the same contract, borrowed from <code class=\"docutils literal notranslate\"><span class=\"pre\">CUDA_VISIBLE_DEVICES</span></code>:</p>"}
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
