selector_to_html = {"a[href=\"#requirements\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h1><p>FlagRAND is a pure-Python package with Triton kernels. Building it needs no\naccelerator; running it needs a supported device with a working vendor stack.</p>", "a[href=\"#prepared-environments\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prepared environments<a class=\"headerlink\" href=\"#prepared-environments\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">conf/backends.yaml</span></code> records the Python, Triton and torch pins that <code class=\"docutils literal notranslate\"><span class=\"pre\">setup.sh</span></code>\nuses. These are the combinations the project configures, not a claim that other\nversions cannot work:</p>", "a[href=\"#test-and-development-requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Test and development requirements<a class=\"headerlink\" href=\"#test-and-development-requirements\" title=\"Link to this heading\">#</a></h2><p>Next: <a class=\"reference internal\" href=\"install.html\"><span class=\"std std-doc\">Install FlagRAND</span></a>.</p>", "a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install FlagRAND<a class=\"headerlink\" href=\"#install-flagrand\" title=\"Link to this heading\">#</a></h1><p>Read <a class=\"reference internal\" href=\"requirements.html\"><span class=\"std std-doc\">Requirements</span></a> first. Installation follows the vendor\nstack: the accelerator image supplies the hardware runtime, and FlagRAND is\ninstalled from a checkout next to it.</p>", "a[href=\"#device-and-library-requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Device and library requirements<a class=\"headerlink\" href=\"#device-and-library-requirements\" title=\"Link to this heading\">#</a></h2><p>Running an operator requires a driver and runtime that match the vendor stack in\nuse, and the acceptance benchmarks additionally require the vendor\u2019s native\nrandom-number library because it is the performance baseline:</p>", "a[href=\"#base-requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Base requirements<a class=\"headerlink\" href=\"#base-requirements\" title=\"Link to this heading\">#</a></h2><p>The Triton module may come from a vendor SDK or from a FlagTree distribution\ninstead of a standalone <code class=\"docutils literal notranslate\"><span class=\"pre\">triton</span></code> wheel. The project deliberately excludes <code class=\"docutils literal notranslate\"><span class=\"pre\">torch</span></code>\nand <code class=\"docutils literal notranslate\"><span class=\"pre\">triton</span></code> from its uv dependency resolution for that reason, so an accelerator\nimage keeps the runtime it was validated with.</p>"}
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
