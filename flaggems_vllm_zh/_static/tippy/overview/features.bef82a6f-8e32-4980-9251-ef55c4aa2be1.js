selector_to_html = {"a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u7b97\u5b50\u6210\u719f\u5ea6\u751f\u547d\u5468\u671f<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code> \u4e2d\u6bcf\u4e2a\u7b97\u5b50\u5e26 <code class=\"docutils literal notranslate\"><span class=\"pre\">stages</span></code> \u5b57\u6bb5\u8bb0\u5f55\u6210\u719f\u5ea6\uff1a</p>", "a[href=\"../reference/operator_list.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7b97\u5b50\u5217\u8868<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM \u5728 <code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code> \u4e2d\u6ce8\u518c <strong>254 \u4e2a\u7b97\u5b50</strong>\u3002\n\u542f\u7528 <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.enable()</span></code> \u540e,\u901a\u8fc7 <code class=\"docutils literal notranslate\"><span class=\"pre\">flaggems_vllm.&lt;op&gt;()</span></code> \u76f4\u63a5\u8c03\u7528\u3002</p>", "a[href=\"#flaggems-vllm-plugin-fl\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4e0e FlagGems \u548c vllm-plugin-fl \u7684\u5173\u7cfb<a class=\"headerlink\" href=\"#flaggems-vllm-plugin-fl\" title=\"Link to this heading\">#</a></h2><p>\u8fd9\u4e09\u4e2a\u4ed3\u5e93\u914d\u5408\u4f7f\u7528\uff0c\u4f46\u5404\u81ea\u627f\u62c5\u4e0d\u540c\u7684\u804c\u8d23\uff1a</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684\u786c\u4ef6\u540e\u7aef<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>FlagGems-vLLM \u652f\u6301 <strong>17 \u4e2a\u786c\u4ef6\u540e\u7aef</strong>\uff08NVIDIA + 16 \u4e2a\u975e NVIDIA \u540e\u7aef\uff09\u3002\u540e\u7aef\u81ea\u52a8\u68c0\u6d4b\uff0c\u4e5f\u53ef\u901a\u8fc7\u8bbe\u7f6e <code class=\"docutils literal notranslate\"><span class=\"pre\">DNN_VENDOR=&lt;vendor&gt;</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGGEMS_VENDOR=&lt;vendor&gt;</span></code> \u5f3a\u5236\u6307\u5b9a\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u7279\u6027<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM \u63d0\u4f9b\u4ee5\u4e0b\u5173\u952e\u7279\u6027\uff1a</p>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u8bbe\u8ba1\u89c4\u5219<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2><p>\u5b8c\u6574\u7684 254 \u7b97\u5b50\u6e05\u5355\u89c1<a class=\"reference internal\" href=\"../reference/operator_list.html\"><span class=\"std std-doc\">\u7b97\u5b50\u5217\u8868</span></a>\u3002</p>"}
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
