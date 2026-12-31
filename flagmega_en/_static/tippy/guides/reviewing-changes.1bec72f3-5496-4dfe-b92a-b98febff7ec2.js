selector_to_html = {"a[href=\"#verify-the-public-path\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Verify the public path<a class=\"headerlink\" href=\"#verify-the-public-path\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#reviewing-changes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reviewing changes<a class=\"headerlink\" href=\"#reviewing-changes\" title=\"Link to this heading\">#</a></h1><p>Use this guide before reviewing, opening, or updating a pull request. In about ten minutes,\nidentify the contracts the change touches and the evidence needed to review it. Start with\nthe <a class=\"reference internal\" href=\"../design/00-architecture.html\"><span class=\"std std-doc\">architecture and taxonomy</span></a> and the PR\u2019s exact base and head.\nOn a re-review, check the changes since the previous review as well as the cases reported there.</p>", "a[href=\"benchmarking.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Benchmarking<a class=\"headerlink\" href=\"#benchmarking\" title=\"Link to this heading\">#</a></h1><p>A performance number is a claim about a measurement, not about a compiler. This page is the\nmethod FlagMega expects a result to carry. It is short because the rules are simple; it is\nstrict because most bad benchmark tables are produced by skipping one of them.</p>", "a[href=\"../design/00-architecture.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">System Layering &amp; 5-Axis Taxonomy<a class=\"headerlink\" href=\"#system-layering-5-axis-taxonomy\" title=\"Link to this heading\">#</a></h1><p><strong>Outcome and time.</strong> In 12 minutes you will be able to place a change in the layer DAG,\nidentify its host, and check whether the proposed source path follows the taxonomy.</p><p><strong>Prerequisites.</strong> Read the <a class=\"reference internal\" href=\"../design/index.html\"><span class=\"std std-doc\">design hub</span></a> and the\n<a class=\"reference internal\" href=\"../design/02-pipeline-and-selection.html\"><span class=\"std std-doc\">pipeline overview</span></a>. Run source queries from a\n<a class=\"reference internal\" href=\"../start/installation.html\"><span class=\"std std-doc\">FlagMega checkout</span></a>.</p>", "a[href=\"#check-examples-and-performance-evidence\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Check examples and performance evidence<a class=\"headerlink\" href=\"#check-examples-and-performance-evidence\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#record-the-review\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Record the review<a class=\"headerlink\" href=\"#record-the-review\" title=\"Link to this heading\">#</a></h2><p>Lead with findings ordered by impact. For each finding, link to the affected lines and state\nthe observed behavior, its consequence, and the change that would resolve it. Include the\nreviewed revision and test results. Before submitting a PR, put the same evidence in the PR\ntemplate and explain any remaining gaps.</p>", "a[href=\"#check-ownership-and-reuse\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Check ownership and reuse<a class=\"headerlink\" href=\"#check-ownership-and-reuse\" title=\"Link to this heading\">#</a></h2>", "a[href=\"../reference/cli.html#query\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">query<a class=\"headerlink\" href=\"#query\" title=\"Link to this heading\">#</a></h2><p>Run from a FlagMega source checkout. The queries read Python syntax and related files.\nThey work on CPU with the standard library and a source checkout. Registries describe\nthe built-ins declared by the checkout.</p>"}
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
