// © 2026 Riadh MNASRI. MIT License.
// Builds the static reading site of the handbook from docs/{fr,en}/*.md and the READMEs.
import { Marked } from "marked";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(import.meta.dirname, "dist");
const REPO = "https://github.com/riadh-mnasri/claude-agentic-handbook";
const SITE = "https://claude-agentic-handbook.vercel.app";

const T = {
  fr: {
    other: "en", otherLabel: "English", home: "Accueil", chapters: "Chapitres", menu: "Menu",
    onPage: "Sur cette page", prev: "Précédent", next: "Suivant", source: "Code source et exemples",
    tagline: "Construire des agents Claude, du premier appel à la production",
    footer: "Guide et exemples par Riadh MNASRI. Licence MIT. Projet indépendant, non affilié à Anthropic.",
    start: "Commencer le parcours", readme: "README.fr.md", minutes: "min de lecture",
  },
  en: {
    other: "fr", otherLabel: "Français", home: "Home", chapters: "Chapters", menu: "Menu",
    onPage: "On this page", prev: "Previous", next: "Next", source: "Source code and examples",
    tagline: "Building Claude agents, from the first call to production",
    footer: "Guide and examples by Riadh MNASRI. MIT License. Independent project, not affiliated with Anthropic.",
    start: "Start the path", readme: "README.md", minutes: "min read",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const slugify = (s) => strip(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Rewrites links so that they work on the site: other chapters stay on the site, repo files go to GitHub.
function rewrite(href, fromDocs) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [file, hash] = href.split("#");
  const target = path.posix.normalize(fromDocs ? path.posix.join("docs/x", file) : file);
  const m = target.match(/^docs\/(fr|en)\/(\d\d-[a-z0-9-]+)\.md$/);
  if (m) return `/${m[1]}/${m[2]}${hash ? "#" + hash : ""}`;
  if (target === "README.md") return "/en";
  if (target === "README.fr.md") return "/fr";
  const kind = /\.[a-z0-9]+$/i.test(target) ? "blob" : "tree";
  return `${REPO}/${kind}/main/${target.replace(/^\.\.\//, "")}`;
}

function render(md, fromDocs) {
  const toc = [];
  const used = new Map();
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        let id = slugify(html) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth === 2) toc.push({ id, text: strip(html) });
        if (depth === 1) return `<h1>${html}</h1>\n`;
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${html}</h${depth}>\n`;
      },
      code({ text, lang }) {
        if (lang === "mermaid") return `<figure class="diagram"><pre class="mermaid">${esc(text)}</pre></figure>\n`;
        const label = lang ? `<span class="lang">${esc(lang)}</span>` : "";
        return `<div class="code">${label}<pre><code>${esc(text)}</code></pre></div>\n`;
      },
      table(token) {
        const head = token.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ""}>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ""}>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`).join("\n");
        return `<div class="table" tabindex="0" role="region"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      link({ href, title, tokens }) {
        const url = rewrite(href, fromDocs);
        const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
        return `<a href="${esc(url)}"${title ? ` title="${esc(title)}"` : ""}${ext}>${this.parser.parseInline(tokens)}</a>`;
      },
    },
  });
  const html = marked.parse(md);
  const words = strip(html).split(/\s+/).length;
  return { html, toc, minutes: Math.max(1, Math.round(words / 220)) };
}

function chapters(lang) {
  const dir = path.join(ROOT, "docs", lang);
  return fs.readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort().map((f) => {
    const md = fs.readFileSync(path.join(dir, f), "utf8");
    const h1 = (md.match(/^# (.+)$/m) || [, f])[1];
    const num = f.slice(0, 2);
    const title = h1.replace(/^\d\d\.\s*/, "");
    return { slug: f.replace(/\.md$/, ""), num, title, md };
  });
}

function page({ lang, title, description, body, list, current, otherHref, canonical }) {
  const t = T[lang];
  const nav = list.map((c) => `<li><a href="/${lang}/${c.slug}"${c.slug === current ? ' aria-current="page"' : ""}><span class="num">${c.num}</span><span>${esc(c.title)}</span></a></li>`).join("\n");
  const needsMermaid = body.includes('class="mermaid"');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}">
<link rel="alternate" hreflang="${t.other}" href="${SITE}${otherHref}">
<meta name="theme-color" content="#faf7f2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#191714" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Agentic Handbook">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="skip" href="#content">${lang === "fr" ? "Aller au contenu" : "Skip to content"}</a>
<header class="top">
  <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}">
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </button>
  <a class="brand" href="/${lang}"><span class="mark" aria-hidden="true">◆</span><span>Claude Agentic Handbook</span></a>
  <a class="lang" href="${otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
</header>
<div class="layout">
  <nav id="nav" class="sidebar" aria-label="${t.chapters}">
    <p class="side-title">${t.chapters}</p>
    <ol>${nav}</ol>
    <a class="side-src" href="${REPO}" target="_blank" rel="noopener">${t.source} ↗</a>
  </nav>
  <div class="scrim" hidden></div>
  <main id="content">${body}</main>
</div>
<footer class="foot"><p>© 2026 Riadh MNASRI · ${t.footer}</p><p><a href="${REPO}" target="_blank" rel="noopener">GitHub ↗</a></p></footer>
<script src="/app.js" defer></script>
${needsMermaid ? '<script src="/mermaid.min.js" defer></script>' : ""}
</body>
</html>
`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const lang of ["fr", "en"]) {
  const t = T[lang];
  const list = chapters(lang);
  const other = chapters(t.other);
  fs.mkdirSync(path.join(OUT, lang), { recursive: true });

  // Home: README of the language plus the chapter grid.
  const readme = fs.readFileSync(path.join(ROOT, t.readme), "utf8").replace(/^# .+\n/, "").replace(/^\[(English version|Version française)\]\([^)]*\)\s*$/m, "");
  const intro = render(readme, false);
  const cards = list.map((c) => `<li><a class="card" href="/${lang}/${c.slug}"><span class="num">${c.num}</span><span class="ct">${esc(c.title)}</span><span class="cm">${render(c.md, true).minutes} ${t.minutes}</span></a></li>`).join("\n");
  const home = `<div class="hero"><p class="kicker">Python · TypeScript · Kotlin</p><h1>Claude Agentic Handbook</h1><p class="lead">${t.tagline}.</p><a class="cta" href="/${lang}/${list[0].slug}">${t.start} →</a></div>
<h2 class="grid-title">${t.chapters}</h2><ol class="cards">${cards}</ol>
<article class="prose">${intro.html}</article>`;
  fs.writeFileSync(path.join(OUT, lang, "index.html"), page({ lang, title: `Claude Agentic Handbook · ${t.tagline}`, description: t.tagline, body: home, list, current: "", otherHref: `/${t.other}`, canonical: `/${lang}` }));

  list.forEach((c, i) => {
    const { html, toc, minutes } = render(c.md, true);
    const prev = list[i - 1], next = list[i + 1];
    const tocHtml = toc.length > 2 ? `<details class="toc"><summary>${t.onPage}</summary><ol>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ol></details>` : "";
    const pager = `<nav class="pager" aria-label="${t.prev} / ${t.next}">${prev ? `<a class="prev" href="/${lang}/${prev.slug}"><small>← ${t.prev}</small><span>${prev.num}. ${esc(prev.title)}</span></a>` : "<span></span>"}${next ? `<a class="next" href="/${lang}/${next.slug}"><small>${t.next} →</small><span>${next.num}. ${esc(next.title)}</span></a>` : "<span></span>"}</nav>`;
    const body = `<article class="prose"><p class="meta"><span class="num">${c.num}</span> · ${minutes} ${t.minutes}</p>${html.replace(/<h1>/, '<h1 class="title">')}</article>${pager}`;
    // Put the table of contents right after the title.
    const withToc = body.replace("</h1>", `</h1>${tocHtml}`);
    const otherSlug = other[i] ? other[i].slug : "";
    fs.writeFileSync(path.join(OUT, lang, `${c.slug}.html`), page({ lang, title: `${c.num}. ${c.title} · Claude Agentic Handbook`, description: `${c.title}. ${t.tagline}.`, body: withToc, list, current: c.slug, otherHref: `/${t.other}/${otherSlug}`, canonical: `/${lang}/${c.slug}` }));
  });
}

// Root: pick the reader's language, French by default.
fs.writeFileSync(path.join(OUT, "index.html"), `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Claude Agentic Handbook</title>
<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>location.replace((navigator.language || "fr").toLowerCase().startsWith("fr") ? "/fr" : "/en")</script>
<meta http-equiv="refresh" content="0; url=/fr"></head><body><p><a href="/fr">Français</a> · <a href="/en">English</a></p></body></html>
`);
fs.cpSync(path.join(import.meta.dirname, "assets"), OUT, { recursive: true });
fs.copyFileSync(path.join(import.meta.dirname, "node_modules/mermaid/dist/mermaid.min.js"), path.join(OUT, "mermaid.min.js"));
console.log("site built in", path.relative(ROOT, OUT));
