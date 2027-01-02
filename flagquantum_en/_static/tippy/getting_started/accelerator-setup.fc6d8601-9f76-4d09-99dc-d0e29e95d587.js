selector_to_html = {"a[href=\"#requirements-for-0-4-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements for 0.4.0<a class=\"headerlink\" href=\"#requirements-for-0-4-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#verify-the-selected-device\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Verify the selected device<a class=\"headerlink\" href=\"#verify-the-selected-device\" title=\"Link to this heading\">#</a></h2><p>Run the two-qubit smoke test on the device you intend to use before a longer experiment: build a Bell circuit, request probabilities and check that the result is <code class=\"docutils literal notranslate\"><span class=\"pre\">[0.5,</span> <span class=\"pre\">0,</span> <span class=\"pre\">0,</span> <span class=\"pre\">0.5]</span></code> within tolerance. Then confirm that the same device carries a gradient step: a single <code class=\"docutils literal notranslate\"><span class=\"pre\">ry</span></code> rotation with <code class=\"docutils literal notranslate\"><span class=\"pre\">requires_grad=True</span></code> must produce a real scalar loss, a populated <code class=\"docutils literal notranslate\"><span class=\"pre\">.grad</span></code> after <code class=\"docutils literal notranslate\"><span class=\"pre\">backward()</span></code>, and a lower loss after one optimizer step.</p>", "a[href=\"#select-the-runtime-path\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Select the runtime path<a class=\"headerlink\" href=\"#select-the-runtime-path\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">backend=\"pytorch\"</span></code> selects the tensor backend, <code class=\"docutils literal notranslate\"><span class=\"pre\">device=</span></code> selects the execution device, and <code class=\"docutils literal notranslate\"><span class=\"pre\">method=\"statevector\"</span></code> selects the simulation representation. These are three separate choices, and changing one does not change the others. Use explicit indices such as <code class=\"docutils literal notranslate\"><span class=\"pre\">cuda:0</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">flagos:0</span></code>; the index is local to the devices the Python process can see, so container and scheduler visibility settings change the numbering.</p>", "a[href=\"#detect-the-runtime-and-the-available-platforms\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Detect the runtime and the available platforms<a class=\"headerlink\" href=\"#detect-the-runtime-and-the-available-platforms\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">flagquantum.compute.list_platform_status()</span></code> reports the platforms the installed package can use:</p>", "a[href=\"#interpretation-limits\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Interpretation limits<a class=\"headerlink\" href=\"#interpretation-limits\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#accelerator-setup\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Accelerator setup<a class=\"headerlink\" href=\"#accelerator-setup\" title=\"Link to this heading\">#</a></h1><p>FlagQuantum runs on a CPU with upstream PyTorch, on an NVIDIA GPU with a CUDA-enabled PyTorch build, or on a domestic accelerator through a provisioned vendor stack. This page covers how to select the path, confirm the requirements, and verify the selected device before running an experiment.</p>"}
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
