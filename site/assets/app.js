// © 2026 Riadh MNASRI. MIT License.
// Chapter menu on small screens, and diagram rendering.
(() => {
  const btn = document.querySelector(".menu-btn");
  const scrim = document.querySelector(".scrim");
  const nav = document.getElementById("nav");
  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (scrim) scrim.hidden = !open;
    if (open) (nav.querySelector('[aria-current="page"]') ?? nav.querySelector('a'))?.focus({ preventScroll: true });
  };
  btn?.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
  scrim?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  nav?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "center" });

  // Close the "on this page" box after a jump on small screens.
  document.querySelectorAll(".toc a").forEach((a) => a.addEventListener("click", () => {
    if (matchMedia("(max-width: 960px)").matches) a.closest("details").open = false;
  }));

  const renderDiagrams = () => {
    if (!window.mermaid) return;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      fontFamily: "ui-sans-serif, -apple-system, Segoe UI, Roboto, sans-serif",
      themeVariables: dark
        ? { primaryColor: "#3a261b", primaryTextColor: "#efe8dd", primaryBorderColor: "#e3895c", lineColor: "#a59b8e", secondaryColor: "#2a2621", tertiaryColor: "#221f1b", background: "#221f1b" }
        : { primaryColor: "#f6e4d9", primaryTextColor: "#26211c", primaryBorderColor: "#b4532a", lineColor: "#6f665c", secondaryColor: "#f2ede4", tertiaryColor: "#ffffff", background: "#ffffff" },
    });
    // Wide diagrams keep a readable size and scroll inside their frame on phones.
    window.mermaid.run({ querySelector: "pre.mermaid" }).then(() => {
      document.querySelectorAll(".diagram svg").forEach((svg) => {
        const natural = parseFloat(svg.style.maxWidth) || svg.viewBox.baseVal.width;
        if (natural) svg.style.minWidth = `${Math.min(natural, 600)}px`;
      });
    });
  };
  // Installable app and offline reading.
  if ("serviceWorker" in navigator && location.hostname !== "localhost") navigator.serviceWorker.register("/sw.js").catch(() => {});

  if (window.mermaid) renderDiagrams();
  else window.addEventListener("load", renderDiagrams);
})();
