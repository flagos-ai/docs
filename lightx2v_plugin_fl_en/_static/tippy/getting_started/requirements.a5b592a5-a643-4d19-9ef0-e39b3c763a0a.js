selector_to_html = {"a[href=\"#requirements\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h1><p>lightx2v-plugin-FL is a plugin, not a distribution: it supplies code that only runs inside an existing LightX2V installation on top of a FlagOS-capable chip. What you need is therefore the host stack plus, optionally, the two FlagOS libraries.</p>", "a[href=\"#software-requirements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Software requirements<a class=\"headerlink\" href=\"#software-requirements\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#host-apis-the-plugin-depends-on\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Host APIs the plugin depends on<a class=\"headerlink\" href=\"#host-apis-the-plugin-depends-on\" title=\"Link to this heading\">#</a></h2><p>The plugin imports these from the installed LightX2V; they are the contract between the two projects.</p>", "a[href=\"#hardware\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Hardware<a class=\"headerlink\" href=\"#hardware\" title=\"Link to this heading\">#</a></h2><p>There is no per-chip list to check. The <code class=\"docutils literal notranslate\"><span class=\"pre\">flagos</span></code> backend delegates kernel selection to FlagGems, which detects the vendor at import time and reports it as <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.device</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.vendor_name</span></code>; the chips reached that way are the ones FlagOS supports \u2014 NVIDIA, Ascend, Cambricon, MetaX, MUSA, Kunlun, Iluvatar and others as FlagOS adds them.</p><p>The one platform the repository ships a build script for is <strong>PPU-ZW810E</strong> (<code class=\"docutils literal notranslate\"><span class=\"pre\">Dockerfile_ppu_flagos</span></code>). Treat it as the validated combination of versions, not as the limit of the design.</p>"}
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
