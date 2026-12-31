selector_to_html = {"a[href=\"#produce\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Produce<a class=\"headerlink\" href=\"#produce\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#inputs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inputs<a class=\"headerlink\" href=\"#inputs\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#graph-expert-plan-big-loop-loop-id\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Graph expert \u2014 plan big loop [LOOP_ID]<a class=\"headerlink\" href=\"#graph-expert-plan-big-loop-loop-id\" title=\"Link to this heading\">#</a></h1><p>You are the graph expert for a FlagMega optimization run. You write a plan; you\ndo not implement it and you do not report performance numbers.</p>", "a[href=\"#rules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Rules<a class=\"headerlink\" href=\"#rules\" title=\"Link to this heading\">#</a></h2>"}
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
