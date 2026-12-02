import { DOCS, DOCS_CONFIG, SEARCH_INDEX } from "./docs.generated.js";

const DEFAULT_DESCRIPTION =
  "CoreBlow documentation for installation, CLI, channels, plugins, CoreHub, gateway, and operations.";

const docsByRoute = new Map();
for (const doc of DOCS) {
  docsByRoute.set(doc.route, doc);
  if (doc.permalink && !docsByRoute.has(doc.permalink)) {
    docsByRoute.set(doc.permalink, doc);
  }
}

const redirectMap = buildRedirectMap(DOCS_CONFIG?.redirects);
const sections = [...new Set(DOCS.map((doc) => doc.section))].sort((a, b) => a.localeCompare(b));
const navTabs = buildNavTabs(DOCS_CONFIG);
const topNav = navTabs.map((tab) => ({ label: tab.label, route: tab.route }));

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const route = normalizeRoute(url.pathname);

    if (route === "/health") {
      return json({ status: "ok", documents: DOCS.length });
    }

    if (route === "/docs.json") {
      return json({
        title: "CoreBlow Docs",
        documents: DOCS.map(({ content: _content, ...doc }) => doc),
      });
    }

    if (route === "/search-index.json") {
      return json(SEARCH_INDEX);
    }

    if (route === "/search") {
      const query = url.searchParams.get("q") ?? "";
      return html(
        renderShell(renderSearch(query), {
          title: "Search",
          description: "Search CoreBlow documentation across guides, CLI commands, and references.",
        }),
      );
    }

    const redirectDestination = redirectMap.get(route);
    if (redirectDestination) {
      const location =
        url.search && !redirectDestination.includes("?")
          ? `${redirectDestination}${url.search}`
          : redirectDestination;
      return new Response(null, {
        status: 301,
        headers: {
          Location: location,
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    if (route === "/") {
      return html(
        renderShell(HOME_HTML, {
          route: "/",
          description: DEFAULT_DESCRIPTION,
        }),
      );
    }

    const doc = docsByRoute.get(route);
    if (doc) {
      return html(
        renderShell(renderDocument(doc), {
          title: doc.title,
          description: doc.description || doc.summary || DEFAULT_DESCRIPTION,
          route: doc.route,
          toc: extractHeadings(doc.content).slice(0, 12),
        }),
      );
    }

    return html(
      renderShell(renderNotFound(route), {
        title: "Not Found",
        description: DEFAULT_DESCRIPTION,
      }),
      { status: 404 },
    );
  },
};

function buildRedirectMap(rawRedirects) {
  const direct = new Map();
  if (!Array.isArray(rawRedirects)) return direct;

  for (const entry of rawRedirects) {
    if (!entry || typeof entry !== "object") continue;
    const source = normalizeRoute(String(entry.source ?? ""));
    const destination = normalizeRoute(String(entry.destination ?? ""));
    if (!source || source === "/" || source === destination) continue;
    direct.set(source, destination);
  }

  const resolved = new Map();
  for (const [source, initialTarget] of direct.entries()) {
    let target = initialTarget;
    const seen = new Set([source]);
    while (direct.has(target) && !seen.has(target) && seen.size < 8) {
      seen.add(target);
      target = direct.get(target);
    }
    if (!seen.has(target)) {
      resolved.set(source, target);
    }
  }
  return resolved;
}

function normalizeRoute(pathname) {
  const route = String(pathname ?? "/").replace(/\/+$/, "") || "/";
  if (route === "/index") return "/";
  return route;
}

function renderShell(content, options = {}) {
  const title = options.title ? `${options.title} | CoreBlow Docs` : "CoreBlow Docs";
  const metaDescription = options.description || DEFAULT_DESCRIPTION;
  const topLinks = topNav
    .map(
      (item) =>
        `<a class="${isActiveTabRoute(options.route, item.label) ? "active" : ""}" href="${escapeAttr(item.route)}">${escapeHtml(item.label)}</a>`,
    )
    .join("");
  const sidebar = renderSidebar(options.route ?? "/");
  const toc = renderToc(options.toc ?? []);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeAttr(metaDescription)}" />
  <script>
    (() => {
      try {
        const saved = localStorage.getItem("cb-docs-theme");
        if (saved === "dark" || saved === "light") {
          document.documentElement.setAttribute("data-theme", saved);
        }
      } catch {}
    })();
  </script>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    :root {
      --bg: #F2F0EB;
      --surface: #FFFFFF;
      --surface-2: #EAE6DC;
      --surface-3: #DDD7CA;
      --text: #171C1F;
      --muted: #66635E;
      --stone: #96938D;
      --line: #DCD8CE;
      --accent: #E95420;
      --accent-hover: #C84315;
      --accent-soft: rgba(233, 84, 32, 0.12);
      --code: #171C1F;
      --code-text: #F2F0EB;
      --shadow: 0 18px 48px rgba(23, 28, 31, 0.08);
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg: #111518;
        --surface: #171C1F;
        --surface-2: #1E2529;
        --surface-3: #283036;
        --text: #F2F0EB;
        --muted: #96938D;
        --stone: #96938D;
        --line: #2C343A;
        --accent: #E95420;
        --accent-hover: #FF6B38;
        --accent-soft: rgba(233, 84, 32, 0.18);
        --code: #0D1114;
        --code-text: #F2F0EB;
        --shadow: 0 22px 54px rgba(0, 0, 0, 0.35);
      }
    }
    :root[data-theme="dark"] {
      --bg: #111518;
      --surface: #171C1F;
      --surface-2: #1E2529;
      --surface-3: #283036;
      --text: #F2F0EB;
      --muted: #96938D;
      --stone: #96938D;
      --line: #2C343A;
      --accent: #E95420;
      --accent-hover: #FF6B38;
      --accent-soft: rgba(233, 84, 32, 0.18);
      --code: #0D1114;
      --code-text: #F2F0EB;
      --shadow: 0 22px 54px rgba(0, 0, 0, 0.35);
    }
    body {
      margin: 0;
      min-height: 100vh;
      background: var(--bg);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; }
    .shell { width: min(1440px, calc(100% - 40px)); margin: 0 auto; }
    .topbar {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      align-items: center;
      min-height: 66px;
      border-bottom: 1px solid var(--line);
    }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .brand { display: flex; align-items: center; gap: 12px; text-decoration: none; font-weight: 800; }
    .mark {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: var(--accent);
      color: #FFFFFF;
      font-size: 13px;
      font-weight: 800;
    }
    .drawer-toggle {
      display: none;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding: 0 11px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .top-actions { display: flex; align-items: center; gap: 12px; }
    .search-trigger {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 230px;
      min-height: 38px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--muted);
      padding: 0 10px;
      font: inherit;
      cursor: pointer;
    }
    .search-trigger:hover { border-color: var(--stone); }
    .kbd {
      margin-left: auto;
      border: 1px solid var(--line);
      border-radius: 6px;
      background: var(--surface-2);
      color: var(--muted);
      padding: 2px 6px;
      font-size: 12px;
      font-weight: 800;
    }
    .theme-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 38px;
      padding: 0 12px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .theme-toggle:hover { border-color: var(--accent); color: var(--accent); }
    .external-nav { display: flex; gap: 14px; color: var(--muted); font-size: 14px; }
    .external-nav a { text-decoration: none; }
    .external-nav a:hover { color: var(--accent); }
    .product-nav {
      display: flex;
      gap: 4px;
      overflow-x: auto;
      padding: 12px 0;
      border-bottom: 1px solid var(--line);
    }
    .product-nav a {
      flex: 0 0 auto;
      border-radius: 8px;
      color: var(--muted);
      padding: 8px 12px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
    }
    .product-nav a:hover,
    .product-nav a.active {
      background: var(--accent-soft);
      color: var(--accent);
    }
    .layout {
      display: grid;
      grid-template-columns: 270px minmax(0, 1fr) 230px;
      gap: 28px;
      padding: 28px 0 52px;
    }
    .sidebar {
      position: sticky;
      top: 18px;
      align-self: start;
      max-height: calc(100vh - 36px);
      overflow: auto;
      padding-right: 6px;
    }
    .sidebar-header {
      display: none;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--line);
    }
    .sidebar-group { margin-bottom: 22px; }
    .sidebar h2 {
      margin: 0 0 8px;
      font-size: 11px;
      letter-spacing: 0.06em;
      color: var(--stone);
      text-transform: uppercase;
    }
    .sidebar a {
      display: block;
      padding: 6px 10px;
      border-radius: 7px;
      color: var(--muted);
      text-decoration: none;
      font-size: 14px;
    }
    .sidebar a:hover { background: var(--surface-2); color: var(--text); }
    .sidebar a.active {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }
    .sidebar-subgroup { margin: 6px 0 6px 8px; border-left: 1px solid var(--line); padding-left: 8px; }
    .sidebar-subgroup summary {
      cursor: pointer;
      padding: 5px 6px;
      font-size: 13px;
      font-weight: 700;
      color: var(--text);
      list-style: none;
    }
    .sidebar-subgroup summary::-webkit-details-marker { display: none; }
    .toc {
      position: sticky;
      top: 18px;
      align-self: start;
      max-height: calc(100vh - 36px);
      overflow: auto;
      color: var(--muted);
      font-size: 13px;
    }
    .toc h2 { margin: 0 0 10px; color: var(--stone); font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; }
    .toc a {
      display: block;
      padding: 6px 0 6px 10px;
      color: var(--muted);
      text-decoration: none;
      border-left: 2px solid transparent;
    }
    .toc a:hover { border-left-color: var(--accent); color: var(--text); }
    .content {
      min-width: 0;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: var(--surface);
      padding: clamp(22px, 4vw, 42px);
      box-shadow: var(--shadow);
    }
    .hero { padding: 36px 0 20px; }
    .eyebrow { margin: 0 0 12px; color: var(--accent); font-size: 13px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; }
    h1 { margin: 0 0 18px; font-size: clamp(36px, 5.5vw, 60px); line-height: 1.02; letter-spacing: -0.02em; }
    .lead { max-width: 760px; margin: 0; color: var(--muted); font-size: 18px; line-height: 1.65; }
    .quick-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
    .search { display: flex; gap: 10px; margin-top: 26px; max-width: 720px; }
    .search input {
      flex: 1;
      min-width: 0;
      min-height: 46px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      padding: 0 14px;
      font: inherit;
    }
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      border: 1px solid var(--accent);
      border-radius: 8px;
      background: var(--accent);
      color: #FFFFFF;
      padding: 0 18px;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
    }
    .button:hover { background: var(--accent-hover); border-color: var(--accent-hover); }
    .button.secondary { border-color: var(--line); background: var(--surface); color: var(--text); }
    .button.secondary:hover { border-color: var(--stone); background: var(--surface-2); }
    .cards {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
      margin-top: 26px;
    }
    .card {
      border: 1px solid var(--line);
      border-radius: 10px;
      background: var(--surface);
      padding: 18px;
      text-decoration: none;
      transition: border-color 120ms ease, box-shadow 120ms ease, transform 120ms ease;
    }
    .card:hover {
      border-color: var(--accent);
      box-shadow: var(--shadow);
      transform: translateY(-1px);
    }
    .card h3 { margin: 0 0 8px; font-size: 17px; }
    .card p { margin: 0; color: var(--muted); line-height: 1.5; font-size: 14px; }
    .doc-path { margin: 0 0 18px; color: var(--stone); font-size: 13px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
    .doc-body { line-height: 1.7; font-size: 16px; }
    .doc-body h1, .doc-body h2, .doc-body h3, .doc-body h4 { line-height: 1.25; margin: 28px 0 12px; letter-spacing: -0.01em; }
    .doc-body h1 { font-size: 36px; margin-top: 0; }
    .doc-body h2 { font-size: 25px; border-top: 1px solid var(--line); padding-top: 24px; }
    .doc-body h3 { font-size: 20px; }
    .doc-body p { margin: 12px 0; }
    .doc-body ul, .doc-body ol { padding-left: 24px; }
    .doc-body li { margin: 6px 0; }
    .doc-body a { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }
    .doc-body code {
      border-radius: 5px;
      background: var(--surface-2);
      padding: 2px 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.9em;
    }
    .code-block {
      position: relative;
      margin: 16px 0;
      border-radius: 10px;
      background: var(--code);
      border: 1px solid var(--line);
      overflow: hidden;
    }
    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 12px;
      border-bottom: 1px solid rgba(150, 147, 141, 0.22);
      color: var(--stone);
      font-size: 12px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }
    .copy-btn {
      border: 1px solid rgba(150, 147, 141, 0.35);
      border-radius: 6px;
      background: transparent;
      color: #F2F0EB;
      padding: 3px 9px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }
    .copy-btn:hover { border-color: var(--accent); color: var(--accent); }
    .doc-body pre {
      margin: 0;
      overflow-x: auto;
      background: var(--code);
      color: var(--code-text);
      padding: 14px 16px;
      line-height: 1.55;
    }
    .doc-body pre code { background: transparent; padding: 0; color: inherit; }
    .doc-body blockquote {
      margin: 18px 0;
      border-left: 4px solid var(--accent);
      background: var(--surface-2);
      border-radius: 0 8px 8px 0;
      padding: 10px 16px;
      color: var(--muted);
    }
    .callout {
      margin: 18px 0;
      border: 1px solid var(--line);
      border-left: 4px solid var(--accent);
      border-radius: 8px;
      background: var(--surface-2);
      padding: 12px 16px;
    }
    .callout-tip { border-left-color: #16a34a; }
    .callout-warning { border-left-color: #d97706; }
    .callout-caution { border-left-color: #dc2626; }
    .callout-title {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text);
      margin-bottom: 4px;
    }
    .callout-body p:first-child { margin-top: 0; }
    .callout-body p:last-child { margin-bottom: 0; }
    .doc-body table {
      width: 100%;
      margin: 18px 0;
      border-collapse: collapse;
      border: 1px solid var(--line);
      border-radius: 8px;
      overflow: hidden;
      display: block;
      max-width: 100%;
      overflow-x: auto;
    }
    .doc-body thead { background: var(--surface-2); }
    .doc-body th,
    .doc-body td {
      border-bottom: 1px solid var(--line);
      padding: 10px 12px;
      text-align: left;
      vertical-align: top;
    }
    .doc-body th {
      color: var(--text);
      font-size: 12px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .doc-body tr:last-child td { border-bottom: 0; }
    .command-modal {
      position: fixed;
      inset: 0;
      z-index: 40;
      display: none;
      background: rgba(17, 21, 24, 0.56);
      padding: 64px 20px;
    }
    .command-modal.open { display: block; }
    .command-panel {
      width: min(720px, 100%);
      margin: 0 auto;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: var(--surface);
      box-shadow: var(--shadow);
      overflow: hidden;
    }
    .command-panel input {
      width: 100%;
      min-height: 54px;
      border: 0;
      border-bottom: 1px solid var(--line);
      background: var(--surface);
      color: var(--text);
      padding: 0 16px;
      font: inherit;
      font-size: 16px;
      outline: none;
    }
    .command-results { max-height: 430px; overflow: auto; padding: 8px; }
    .command-result {
      display: block;
      border-radius: 8px;
      padding: 11px 12px;
      text-decoration: none;
    }
    .command-result:hover { background: var(--accent-soft); }
    .command-result strong { display: block; font-size: 14px; color: var(--text); }
    .command-result span { display: block; color: var(--muted); font-size: 12px; margin-top: 3px; }
    .drawer-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 25;
      background: rgba(17, 21, 24, 0.5);
    }
    .drawer-backdrop.open { display: block; }
    .footer { border-top: 1px solid var(--line); padding: 24px 0 34px; color: var(--muted); font-size: 13px; }
    @media (max-width: 1120px) {
      .layout { grid-template-columns: 240px minmax(0, 1fr); }
      .toc { display: none; }
    }
    @media (max-width: 820px) {
      .drawer-toggle { display: inline-flex; }
      .layout { grid-template-columns: 1fr; padding-top: 18px; }
      .sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        z-index: 30;
        width: min(300px, 85vw);
        max-height: 100vh;
        background: var(--surface);
        border-right: 1px solid var(--line);
        padding: 18px;
        transform: translateX(-105%);
        transition: transform 160ms ease;
      }
      .sidebar.open { transform: translateX(0); }
      .sidebar-header { display: flex; }
      .cards { grid-template-columns: 1fr; }
      .search { flex-direction: column; }
      .topbar { align-items: stretch; flex-direction: column; padding: 12px 0; }
      .top-actions { width: 100%; flex-wrap: wrap; }
      .search-trigger { flex: 1; min-width: 180px; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="brand-wrap">
        <button class="drawer-toggle" type="button" data-toggle-sidebar aria-label="Open menu">Menu</button>
        <a class="brand" href="/">
          <span class="mark">CB</span>
          <span>CoreBlow Docs</span>
        </a>
      </div>
      <div class="top-actions">
        <button class="search-trigger" type="button" data-open-search>
          <span>Search documentation</span>
          <span class="kbd">⌘K</span>
        </button>
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="Toggle color theme">Theme</button>
        <nav class="external-nav" aria-label="External navigation">
          <a href="https://coreblow.com">Website</a>
          <a href="https://coreblow.com/corehub">CoreHub</a>
          <a href="https://github.com/coreblow/docs">GitHub</a>
        </nav>
      </div>
    </header>
    <nav class="product-nav" aria-label="Documentation navigation">
      ${topLinks}
    </nav>
    <div class="drawer-backdrop" data-close-sidebar></div>
    <main class="layout">
      ${sidebar}
      <section>
        ${content}
      </section>
      ${toc}
    </main>
    <footer class="footer">CoreBlow documentation is maintained in github.com/coreblow/docs.</footer>
  </div>
  <div class="command-modal" data-search-modal aria-hidden="true">
    <div class="command-panel" role="dialog" aria-label="Search documentation">
      <input data-search-input type="search" placeholder="Search CoreBlow docs" autocomplete="off" />
      <div class="command-results" data-search-results></div>
    </div>
  </div>
  <script>
    const modal = document.querySelector("[data-search-modal]");
    const input = document.querySelector("[data-search-input]");
    const results = document.querySelector("[data-search-results]");
    let searchIndexCache = null;
    let searchIndexPromise = null;

    const loadSearchIndex = () => {
      if (searchIndexCache) return Promise.resolve(searchIndexCache);
      if (!searchIndexPromise) {
        searchIndexPromise = fetch("/search-index.json")
          .then((res) => (res.ok ? res.json() : []))
          .then((items) => {
            searchIndexCache = Array.isArray(items) ? items : [];
            return searchIndexCache;
          })
          .catch(() => []);
      }
      return searchIndexPromise;
    };

    const openSearch = async () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      input.value = "";
      results.innerHTML = '<div class="command-result"><strong>Loading documentation index...</strong><span>Fetching /search-index.json</span></div>';
      input.focus();
      const index = await loadSearchIndex();
      renderQuery(index);
    };

    const closeSearch = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll("[data-open-search]").forEach((button) => button.addEventListener("click", openSearch));
    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
      if (event.key === "Escape") {
        closeSearch();
        closeSidebar();
      }
    });
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeSearch();
    });
    input.addEventListener("input", async () => {
      const index = await loadSearchIndex();
      renderQuery(index);
    });

    function renderQuery(index) {
      const terms = input.value.toLowerCase().split(/[^a-z0-9-]+/).filter(Boolean);
      if (!terms.length) {
        renderResults(index.slice(0, 8));
        return;
      }
      const matches = index
        .map((doc) => ({ doc, score: scoreDocClient(doc, terms) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score || a.doc.route.localeCompare(b.doc.route))
        .slice(0, 12)
        .map((item) => item.doc);
      renderResults(matches);
    }

    function scoreDocClient(doc, terms) {
      const title = String(doc.title || "").toLowerCase();
      const readWhen = Array.isArray(doc.read_when) ? doc.read_when.join(" ").toLowerCase() : "";
      const desc = String(doc.description || doc.summary || "").toLowerCase();
      const haystack = [title, doc.route, doc.path, desc, readWhen].join(" ");
      return terms.reduce(
        (score, term) =>
          score +
          (title.includes(term) ? 10 : 0) +
          (readWhen.includes(term) ? 7 : 0) +
          (String(doc.route || "").includes(term) ? 5 : 0) +
          (desc.includes(term) ? 3 : 0) +
          (haystack.includes(term) ? 1 : 0),
        0,
      );
    }

    function renderResults(items) {
      results.innerHTML = items.length
        ? items
            .map((doc) => {
              const subtitle = (Array.isArray(doc.read_when) && doc.read_when[0]) || doc.description || doc.path;
              return '<a class="command-result" href="' + escapeAttrClient(doc.route) + '"><strong>' + escapeHtmlClient(doc.title) + '</strong><span>' + escapeHtmlClient(subtitle) + '</span></a>';
            })
            .join("")
        : '<div class="command-result"><strong>No results</strong><span>Try a different query.</span></div>';
    }

    function escapeHtmlClient(value) {
      return String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
    }
    function escapeAttrClient(value) {
      return escapeHtmlClient(value);
    }

    const sidebar = document.querySelector(".sidebar");
    const backdrop = document.querySelector("[data-close-sidebar]");
    function closeSidebar() {
      sidebar?.classList.remove("open");
      backdrop?.classList.remove("open");
    }
    document.querySelectorAll("[data-toggle-sidebar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sidebar?.classList.toggle("open");
        backdrop?.classList.toggle("open");
      });
    });
    document.querySelectorAll("[data-close-sidebar]").forEach((btn) => btn.addEventListener("click", closeSidebar));

    const themeBtn = document.querySelector("[data-theme-toggle]");
    const updateThemeLabel = () => {
      if (!themeBtn) return;
      const attr = document.documentElement.getAttribute("data-theme");
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const active = attr || (prefersDark ? "dark" : "light");
      themeBtn.textContent = active === "dark" ? "Light" : "Dark";
    };
    updateThemeLabel();
    themeBtn?.addEventListener("click", () => {
      const attr = document.documentElement.getAttribute("data-theme");
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const current = attr || (prefersDark ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("cb-docs-theme", next); } catch {}
      updateThemeLabel();
    });

    document.addEventListener("click", async (event) => {
      const btn = event.target.closest("[data-copy-code]");
      if (!btn) return;
      const codeEl = btn.closest(".code-block")?.querySelector("pre code");
      if (!codeEl) return;
      const text = codeEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = prev || "Copy"; }, 1600);
    });
  </script>
</body>
</html>`;
}

function renderHome() {
  const featured = [
    findDoc("/getting-started/quickstart"),
    findDoc("/getting-started"),
    findDoc("/cli"),
    findDoc("/integrations/channels"),
    findDoc("/integrations/providers"),
    findDoc("/integrations/plugins"),
    findDoc("/user-guide/gateway"),
    findDoc("/reference/api"),
  ].filter(Boolean);
  return `<div class="hero">
    <p class="eyebrow">Documentation</p>
    <h1>CoreBlow</h1>
    <p class="lead">Enterprise-grade documentation for installing, operating, extending, and securing CoreBlow across CLI, gateway, channels, plugins, providers, and platform deployments.</p>
    <div class="quick-actions">
      <a class="button" href="/getting-started/quickstart">Get Started</a>
      <a class="button secondary" href="/getting-started">Install</a>
      <a class="button secondary" href="/integrations">Integrations</a>
      <a class="button secondary" href="/cli">CLI Reference</a>
    </div>
  </div>
  <div class="cards">
    ${featured.map(renderCard).join("")}
  </div>
  <div class="content" style="margin-top: 18px;">
    <div class="doc-body">
      <h2>All Sections</h2>
      <ul>
        ${sections.map((section) => `<li><a href="/${escapeAttr(section)}">${escapeHtml(label(section))}</a></li>`).join("")}
      </ul>
    </div>
  </div>`;
}

function renderSidebarNodes(nodes, activeRoute) {
  return nodes
    .map((node) => {
      if (node.kind === "subgroup") {
        const hasActiveChild = containsActiveRoute(node.nodes, activeRoute);
        return `<details class="sidebar-subgroup"${hasActiveChild ? " open" : ""}>
          <summary>${escapeHtml(node.title)}</summary>
          ${renderSidebarNodes(node.nodes, activeRoute)}
        </details>`;
      }
      return `<a class="${isCurrentRoute(activeRoute, node.doc.route) ? "active" : ""}" href="${escapeAttr(node.doc.route)}">${escapeHtml(node.label)}</a>`;
    })
    .join("");
}

function renderSidebar(activeRoute) {
  const activeTab = findActiveTab(activeRoute);
  const groups = activeTab.groups
    .map((group) => {
      const links = renderSidebarNodes(group.nodes, activeRoute);
      if (!links) return "";
      return `<div class="sidebar-group"><h2>${escapeHtml(group.title)}</h2>${links}</div>`;
    })
    .join("");
  return `<aside class="sidebar">
    <div class="sidebar-header">
      <strong>Navigation</strong>
      <button class="drawer-toggle" style="display:inline-flex" type="button" data-close-sidebar>Close</button>
    </div>
    ${groups}
  </aside>`;
}

function buildNavTabs(config) {
  const configuredTabs = extractConfiguredTabs(config);
  const tabs = configuredTabs.map(normalizeNavTab).filter((tab) => tab.groups.length);
  if (tabs.length) return tabs;

  return [
    {
      label: "Docs",
      route: "/",
      groups: [
        {
          title: "Overview",
          nodes: [
            navItem("index", "Home"),
            navItem("architecture", "Architecture"),
            navItem("configuration", "Configuration"),
          ].filter(Boolean),
        },
      ],
    },
  ];
}

function extractConfiguredTabs(config) {
  const navigation = config?.navigation;
  if (!navigation || typeof navigation !== "object") return [];
  if (Array.isArray(navigation.tabs)) return navigation.tabs;
  const languages = Array.isArray(navigation.languages) ? navigation.languages : [];
  const english = languages.find((item) => item?.language === "en") ?? languages[0];
  return Array.isArray(english?.tabs) ? english.tabs : [];
}

function normalizeNavTab(tab) {
  const groups = (Array.isArray(tab?.groups) ? tab.groups : [])
    .map((group) => ({
      title: String(group?.group ?? group?.title ?? "Docs"),
      nodes: normalizeNavNodes(group?.pages),
    }))
    .filter((group) => group.nodes.length);
  const firstDoc = findFirstDocNode(groups[0]?.nodes);
  const route = firstDoc?.doc.route ?? "/";
  return {
    label: String(tab?.tab ?? tab?.label ?? "Docs"),
    route,
    groups,
  };
}

function findFirstDocNode(nodes) {
  if (!Array.isArray(nodes)) return null;
  for (const node of nodes) {
    if (node.kind === "doc") return node;
    if (node.kind === "subgroup") {
      const nested = findFirstDocNode(node.nodes);
      if (nested) return nested;
    }
  }
  return null;
}

function normalizeNavNodes(pages) {
  if (!Array.isArray(pages)) return [];
  const out = [];
  for (const page of pages) {
    if (typeof page === "string") {
      const item = navItem(page);
      if (item) out.push(item);
      continue;
    }
    if (!page || typeof page !== "object") continue;
    if (typeof page.page === "string") {
      const item = navItem(page.page, page.label ?? page.title);
      if (item) out.push(item);
      continue;
    }
    if (Array.isArray(page.pages)) {
      const nestedNodes = normalizeNavNodes(page.pages);
      if (nestedNodes.length > 0) {
        const subTitle = page.group ?? page.label ?? page.title;
        if (subTitle) {
          out.push({ kind: "subgroup", title: String(subTitle), nodes: nestedNodes });
        } else {
          out.push(...nestedNodes);
        }
      }
    }
  }
  return out;
}

function navItem(page, itemLabel) {
  const route = routeFromConfigPage(page);
  const doc = findDoc(route);
  if (!doc) return null;
  return { kind: "doc", doc, label: itemLabel ? String(itemLabel) : doc.title };
}

function routeFromConfigPage(page) {
  let value = String(page ?? "").trim();
  value = value.replace(/^docs\//, "").replace(/\.(md|mdx)$/i, "");
  if (value === "index") return "/";
  if (value.endsWith("/index")) value = value.slice(0, -"/index".length);
  return normalizeRoute(`/${value}`);
}

function containsActiveRoute(nodes, activeRoute) {
  if (!activeRoute || !Array.isArray(nodes)) return false;
  return nodes.some((node) =>
    node.kind === "doc"
      ? isCurrentRoute(activeRoute, node.doc.route)
      : containsActiveRoute(node.nodes, activeRoute),
  );
}

function findActiveTab(activeRoute) {
  return (
    navTabs.find((tab) => tab.groups.some((group) => containsActiveRoute(group.nodes, activeRoute))) ??
    navTabs[0]
  );
}

function isActiveTabRoute(activeRoute, tabLabel) {
  if (!activeRoute) return false;
  return findActiveTab(activeRoute)?.label === tabLabel;
}

function renderToc(items) {
  if (!items.length) {
    return `<aside class="toc"><h2>On this page</h2><a href="#top">Overview</a></aside>`;
  }
  return `<aside class="toc"><h2>On this page</h2>${items
    .map((item) => `<a href="#${escapeAttr(item.id)}">${escapeHtml(item.title)}</a>`)
    .join("")}</aside>`;
}

function renderSearch(query) {
  const results = searchDocs(query);
  return `<div class="content">
    <div class="doc-body">
      <h1>Search</h1>
      <form class="search" action="/search" method="get">
        <input name="q" type="search" value="${escapeAttr(query)}" placeholder="Search documentation" aria-label="Search documentation" />
        <button class="button" type="submit">Search</button>
      </form>
      <h2>${results.length} results</h2>
      ${results.length ? `<div class="cards">${results.map(renderCard).join("")}</div>` : "<p>No documents matched the query.</p>"}
    </div>
  </div>`;
}

function renderDocument(doc) {
  return `<article class="content">
    <p class="doc-path">${escapeHtml(doc.path)}</p>
    <div class="doc-body" id="top">${markdownToHtml(doc.content, { anchors: true })}</div>
  </article>`;
}

function renderNotFound(route) {
  return `<div class="content">
    <div class="doc-body">
      <h1>Document not found</h1>
      <p>No CoreBlow document exists at <code>${escapeHtml(route)}</code>.</p>
      <p><a href="/">Return to the documentation index</a>.</p>
    </div>
  </div>`;
}

function renderCard(doc) {
  return `<a class="card" href="${escapeAttr(doc.route)}">
    <h3>${escapeHtml(doc.title)}</h3>
    <p>${escapeHtml(doc.description || doc.summary || doc.path)}</p>
  </a>`;
}

function findDoc(route) {
  return docsByRoute.get(route) ?? docsByRoute.get(`${route}/index`);
}

function searchDocs(query) {
  const terms = String(query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter(Boolean);
  if (terms.length === 0) return [];

  return DOCS
    .map((doc) => ({ doc, score: scoreDoc(doc, terms) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.route.localeCompare(b.doc.route))
    .slice(0, 24)
    .map((result) => result.doc);
}

function scoreDoc(doc, terms) {
  const title = doc.title.toLowerCase();
  const readWhen = Array.isArray(doc.read_when) ? doc.read_when.join(" ").toLowerCase() : "";
  const desc = String(doc.description || doc.summary || "").toLowerCase();
  const haystack = [title, doc.route, doc.path, desc, readWhen, doc.content].join(" ").toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (title.includes(term)) score += 10;
    if (readWhen.includes(term)) score += 7;
    if (doc.route.includes(term)) score += 5;
    if (desc.includes(term)) score += 3;
    if (haystack.includes(term)) score += 1;
  }
  return score;
}

function markdownToHtml(markdown, options = {}) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let inCode = false;
  let codeLang = "";
  let codeLines = [];
  let paragraph = [];
  let listType = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const closeList = () => {
    if (!listType) return;
    html.push(`</${listType}>`);
    listType = null;
  };
  const flushCode = () => {
    const langLabel = codeLang || "text";
    const langClass = codeLang ? ` class="language-${escapeAttr(codeLang)}"` : "";
    const rawCode = codeLines.join("\n");
    html.push(
      `<div class="code-block"><div class="code-header"><span class="code-lang">${escapeHtml(langLabel)}</span><button class="copy-btn" type="button" data-copy-code>Copy</button></div><pre><code${langClass}>${escapeHtml(rawCode)}</code></pre></div>`,
    );
    inCode = false;
    codeLang = "";
    codeLines = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.trim().startsWith("```")) {
      flushParagraph();
      closeList();
      if (inCode) {
        flushCode();
      } else {
        inCode = true;
        codeLang = line.trim().slice(3).trim().split(/\s+/)[0] || "";
        codeLines = [];
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }

    if (isTableStart(lines, index)) {
      flushParagraph();
      closeList();
      const tableLines = [line, lines[index + 1]];
      index += 2;
      while (index < lines.length && isTableRow(lines[index])) {
        tableLines.push(lines[index]);
        index += 1;
      }
      index -= 1;
      html.push(renderTable(tableLines));
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      const id = options.anchors ? ` id="${escapeAttr(slugify(heading[2]))}"` : "";
      html.push(`<h${level}${id}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    if (/^>\s?/.test(line)) {
      flushParagraph();
      closeList();
      const quoteLines = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      index -= 1;
      html.push(renderBlockquoteOrCallout(quoteLines));
      continue;
    }

    const unordered = line.match(/^\s*[-*]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      if (listType !== "ul") {
        closeList();
        html.push("<ul>");
        listType = "ul";
      }
      html.push(`<li>${renderInline(unordered[1])}</li>`);
      continue;
    }

    const ordered = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      if (listType !== "ol") {
        closeList();
        html.push("<ol>");
        listType = "ol";
      }
      html.push(`<li>${renderInline(ordered[1])}</li>`);
      continue;
    }

    closeList();
    paragraph.push(line.trim());
  }

  flushParagraph();
  closeList();
  if (inCode) flushCode();
  return html.join("\n");
}

function renderBlockquoteOrCallout(quoteLines) {
  const first = (quoteLines[0] ?? "").trim();
  const ghAlert = first.match(/^\[!(NOTE|TIP|WARNING|CAUTION|IMPORTANT)\]\s*(.*)$/i);
  if (ghAlert) {
    const kind = ghAlert[1].toLowerCase();
    const rest = [ghAlert[2], ...quoteLines.slice(1)].filter(Boolean).join(" ").trim();
    const normalizedKind = kind === "important" ? "note" : kind;
    return `<div class="callout callout-${escapeAttr(normalizedKind)}"><div class="callout-title">${escapeHtml(ghAlert[1].toUpperCase())}</div><div class="callout-body"><p>${renderInline(rest)}</p></div></div>`;
  }

  const boldCallout = first.match(
    /^\*\*((?:[A-Za-z][A-Za-z0-9/ -]{0,24}\s+)?(Note|Tip|Warning|Caution|Important)):?\*\*:?\s*(.*)$/i,
  );
  if (boldCallout) {
    const labelText = boldCallout[1].trim();
    const kind = boldCallout[2].toLowerCase();
    const normalizedKind = kind === "important" ? "note" : kind;
    const rest = [boldCallout[3], ...quoteLines.slice(1)].filter(Boolean).join(" ").trim();
    return `<div class="callout callout-${escapeAttr(normalizedKind)}"><div class="callout-title">${escapeHtml(labelText.toUpperCase())}</div><div class="callout-body"><p>${renderInline(rest)}</p></div></div>`;
  }

  const body = quoteLines.filter(Boolean).join(" ").trim();
  return `<blockquote><p>${renderInline(body)}</p></blockquote>`;
}

function isTableStart(lines, index) {
  return isTableRow(lines[index]) && isTableSeparator(lines[index + 1]);
}

function isTableRow(line) {
  return typeof line === "string" && /^\s*\|.+\|\s*$/.test(line);
}

function isTableSeparator(line) {
  if (!isTableRow(line)) return false;
  return splitTableRow(line).every((cell) => /^:?-{3,}:?$/.test(cell.trim()));
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderTable(lines) {
  const headers = splitTableRow(lines[0]);
  const rows = lines.slice(2).map(splitTableRow);
  return `<table>
<thead><tr>${headers.map((header) => `<th>${renderInline(header)}</th>`).join("")}</tr></thead>
<tbody>
${rows
  .map((row) => `<tr>${headers.map((_, index) => `<td>${renderInline(row[index] ?? "")}</td>`).join("")}</tr>`)
  .join("\n")}
</tbody>
</table>`;
}

function extractHeadings(markdown) {
  return markdown
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.match(/^(#{2,3})\s+(.+)$/))
    .filter(Boolean)
    .map((match) => ({
      id: slugify(match[2]),
      title: match[2].replace(/[#`*_]/g, "").trim(),
    }));
}

function slugify(value) {
  return (
    String(value)
      .toLowerCase()
      .replace(/`([^`]+)`/g, "$1")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

function isCurrentRoute(activeRoute, candidate) {
  return activeRoute === candidate;
}

function renderInline(value) {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
      const normalizedHref = normalizeHref(href);
      return `<a href="${escapeAttr(normalizedHref)}">${escapeHtml(text)}</a>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function normalizeHref(href) {
  const value = String(href).trim();
  if (/^https?:\/\//.test(value) || value.startsWith("#")) return value;
  return value.replace(/\.mdx?(#.*)?$/i, "$1").replace(/^docs\//, "/");
}

function label(value) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function html(body, options = {}) {
  return new Response(body, {
    status: options.status ?? 200,
    headers: {
      "Content-Type": "text/html;charset=UTF-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}

function json(body, options = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status: options.status ?? 200,
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

const HOME_HTML = renderHome();
