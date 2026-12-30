document.addEventListener("DOMContentLoaded", () => {
  const contentRoot = document.documentElement.getAttribute("data-content_root");
  if (contentRoot) {
    const llmsUrl = new URL("llms.txt", new URL(contentRoot, window.location.href)).href;
    document.querySelectorAll(".flagos-llms-url").forEach((code) => {
      code.textContent = llmsUrl;
    });
  }

  document.querySelectorAll(".flagos-copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = button.previousElementSibling;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        const original = button.textContent;
        button.textContent = button.closest(".flagos-banner-zh") ? "已复制" : "Copied";
        window.setTimeout(() => { button.textContent = original; }, 1500);
      } catch {
        // Clipboard access unavailable in local file previews.
      }
    });
  });

  const article = document.querySelector("article.bd-article");
  const heading = article && article.querySelector("h1");
  if (!heading) return;

  const pagePath = window.location.pathname.replace(/\/$/, "").replace(/\.html$/, "");
  const markdownUrl = `${pagePath}.md`;
  const isChinese = document.documentElement.lang.toLowerCase().startsWith("zh");
  const labels = isChinese
    ? { copy: "复制给 LLM", copied: "已复制！", failed: "复制失败", view: "查看 Markdown" }
    : { copy: "Copy for LLM", copied: "Copied!", failed: "Copy failed", view: "View as Markdown" };

  const actions = document.createElement("div");
  actions.className = "flagos-md-actions";

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "flagos-md-btn";
  copyButton.innerHTML =
    '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="5" y="2" width="9" height="11" rx="1.5" stroke="currentColor" stroke-width="1.4"/>' +
    '<path d="M3 4H2.5A1.5 1.5 0 001 5.5v8A1.5 1.5 0 002.5 15h7A1.5 1.5 0 0011 13.5V13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
    '</svg><span></span>';
  const copyLabel = copyButton.querySelector("span");
  copyLabel.textContent = labels.copy;
  copyButton.addEventListener("click", async () => {
    try {
      const response = await fetch(markdownUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      await navigator.clipboard.writeText(await response.text());
      copyLabel.textContent = labels.copied;
      window.setTimeout(() => { copyLabel.textContent = labels.copy; }, 1500);
    } catch {
      copyLabel.textContent = labels.failed;
      window.setTimeout(() => { copyLabel.textContent = labels.copy; }, 1500);
    }
  });

  const separator = document.createElement("span");
  separator.className = "flagos-md-sep";
  separator.textContent = "·";

  const viewLink = document.createElement("a");
  viewLink.className = "flagos-md-btn";
  viewLink.href = markdownUrl;
  viewLink.target = "_blank";
  viewLink.rel = "noopener";
  viewLink.innerHTML =
    '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M4 1.5h5.586L13 4.914V14.5H4V1.5z" stroke="currentColor" stroke-width="1.4"/>' +
    '<path d="M9 1.5V5h3.5M6 8h4M6 10.5h4M6 5.5h2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg><span></span>';
  viewLink.querySelector("span").textContent = labels.view;

  actions.append(copyButton, separator, viewLink);
  heading.insertAdjacentElement("afterend", actions);
});
