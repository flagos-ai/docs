selector_to_html = {"a[href=\"#hexagon-host-library-ap-side\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hexagon host library (AP side)<a class=\"headerlink\" href=\"#hexagon-host-library-ap-side\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">libflagmega_hexagon_host.so</span></code> is the aarch64 Linux side of the <code class=\"docutils literal notranslate\"><span class=\"pre\">hexagon</span></code>\ndevice family (<code class=\"docutils literal notranslate\"><span class=\"pre\">runtime/device/hexagon.py</span></code>, located through\n<code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGMEGA_HEXAGON_HOST_LIBRARY</span></code>). It opens cDSP sessions (session 0 is the\ndefault unsigned PD, sessions 1\u2026 are reserved with\n<code class=\"docutils literal notranslate\"><span class=\"pre\">FASTRPC_RESERVE_NEW_SESSION</span></code>), loads a generated FlagMega DSP library into\neach, allocates dmabuf buffers from <code class=\"docutils literal notranslate\"><span class=\"pre\">/dev/dma_heap/system</span></code> (a single buffer\nmay exceed 2 GB), maps them with <code class=\"docutils literal notranslate\"><span class=\"pre\">fastrpc_mmap(FASTRPC_MAP_FD)</span></code> and launches\nthe library\u2019s <code class=\"docutils literal notranslate\"><span class=\"pre\">hexagon_forward_buffers</span></code> entry with (fd, offset) arguments.</p><p>It talks to the DSP through the <code class=\"docutils literal notranslate\"><span class=\"pre\">hexagon_buffer_runner</span></code> FastRPC transport in\n<code class=\"docutils literal notranslate\"><span class=\"pre\">transport/</span></code>: the IDL, the DSP runner (<code class=\"docutils literal notranslate\"><span class=\"pre\">hexagon_buffer_runner_dsp.c</span></code>, which\ndlopens the FlagMega library on a worker thread with its own stack and runs its\nentry) and <code class=\"docutils literal notranslate\"><span class=\"pre\">build.sh</span></code>, which builds both sides with the Hexagon SDK:</p>"}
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
