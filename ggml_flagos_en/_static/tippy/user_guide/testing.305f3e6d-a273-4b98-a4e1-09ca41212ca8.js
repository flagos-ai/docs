selector_to_html = {"a[href=\"#validation-harnesses\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validation harnesses<a class=\"headerlink\" href=\"#validation-harnesses\" title=\"Link to this heading\">#</a></h2><p>The general K3 example below defaults to TG128; the upstream testing guide uses <code class=\"docutils literal notranslate\"><span class=\"pre\">--bench-gen</span> <span class=\"pre\">32</span></code> for TG32:</p>", "a[href=\"#testing\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Testing<a class=\"headerlink\" href=\"#testing\" title=\"Link to this heading\">#</a></h1><p>Both providers ship acceptance harnesses that run operator checks, compare perplexity and KLD against CPU results, check multi-slot <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-server</span></code> responses and measure throughput. The scripts use only Python\u2019s standard library. The K3 script checks the loaded plugin path; the Iluvatar script also checks library dependencies. Verify exported symbols separately.</p>", "a[href=\"#acceptance-criteria\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Acceptance criteria<a class=\"headerlink\" href=\"#acceptance-criteria\" title=\"Link to this heading\">#</a></h2><p>Numerical accuracy compares the accelerator against the stock CPU backend using the same GGUF and corpus. All <code class=\"docutils literal notranslate\"><span class=\"pre\">ACCEPTANCE</span></code> checks must pass with exit code 0. For default placement, check <code class=\"docutils literal notranslate\"><span class=\"pre\">model-enabled.err</span></code> for all layers and the KV cache on K3 with one graph split per token; disabling an operator deliberately splits the graph. The 4B run also checks context shifts, four-slot consistency and the <code class=\"docutils literal notranslate\"><span class=\"pre\">Q8_0</span></code> KV cache, where attention can run on CPU. Cache and server checks were skipped for both 35B variants.</p>", "a[href=\"#ci-coverage\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">CI coverage<a class=\"headerlink\" href=\"#ci-coverage\" title=\"Link to this heading\">#</a></h2><p>The automated checks simulate both providers on Ubuntu and macOS, covering the core, plugin ABI, registry, target, dynamic loading and <code class=\"docutils literal notranslate\"><span class=\"pre\">ADD</span></code> on both devices, with only Linux running the full simulated K3 device check. After host CI passes, a K3 quick job runs the core checks, device enumeration and the <code class=\"docutils literal notranslate\"><span class=\"pre\">--quick</span></code> suite on K3 hardware without a model. A separate K3 deep acceptance job covers Qwen3 0.6B and 4B <code class=\"docutils literal notranslate\"><span class=\"pre\">Q4_0</span></code> with default TG128; pushes run both with <code class=\"docutils literal notranslate\"><span class=\"pre\">--fast-ppl</span></code>, while manual dispatch allows model selection and runs the full accuracy checks, and an approved baseline enables regression checks. The full job list and triggers are in the upstream <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/TESTING.md\">testing guide</a>, and independent results are recorded in the <a class=\"reference external\" href=\"https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-test-results.csv\">results worksheet</a>.</p>"}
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
