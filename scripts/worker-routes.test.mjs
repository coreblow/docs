import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import worker from "../src/index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS_JSON = JSON.parse(
  fs.readFileSync(path.join(ROOT, "docs", "docs.json"), "utf8"),
);

// All 112 verified external docs.coreblow.com URLs & formatDocsLink() routes across ./ and sibling ../coreblow-split/* repos
// (excluding runtime pseudo-ID /mcp.SearchCoreBlow)
const CROSS_REPO_EXTERNAL_PATHS = [
  "/",
  "/automation/hooks",
  "/channels",
  "/channels/bluebubbles",
  "/channels/feishu",
  "/channels/googlechat",
  "/channels/irc",
  "/channels/line",
  "/channels/matrix",
  "/channels/msteams",
  "/channels/nextcloud-talk",
  "/channels/nostr",
  "/channels/pairing",
  "/channels/synology-chat",
  "/channels/tlon",
  "/channels/twitch",
  "/channels/zalo",
  "/channels/zalouser",
  "/cli",
  "/cli/acp",
  "/cli/agent",
  "/cli/agents",
  "/cli/approvals",
  "/cli/backup",
  "/cli/browser",
  "/cli/channels",
  "/cli/commitments",
  "/cli/completion",
  "/cli/config",
  "/cli/configure",
  "/cli/corebot",
  "/cli/cron",
  "/cli/dashboard",
  "/cli/directory",
  "/cli/dns",
  "/cli/docs",
  "/cli/doctor",
  "/cli/export-trajectory",
  "/cli/flows",
  "/cli/gateway",
  "/cli/health",
  "/cli/hooks",
  "/cli/kanban",
  "/cli/logs",
  "/cli/memory",
  "/cli/message",
  "/cli/models",
  "/cli/node",
  "/cli/nodes",
  "/cli/onboard",
  "/cli/pairing",
  "/cli/plugins",
  "/cli/qr",
  "/cli/reset",
  "/cli/sandbox",
  "/cli/security",
  "/cli/sessions",
  "/cli/setup",
  "/cli/skills",
  "/cli/status",
  "/cli/system",
  "/cli/tui",
  "/cli/uninstall",
  "/cli/update",
  "/cli/voicecall",
  "/cli/webhooks",
  "/concepts/agent-workspace",
  "/concepts/multi-agent",
  "/corehub/cli",
  "/corehub/quickstart",
  "/corehub/trust-model",
  "/discord",
  "/faq",
  "/gateway",
  "/gateway/configuration",
  "/gateway/discovery",
  "/gateway/health",
  "/gateway/remote",
  "/gateway/sandboxing",
  "/gateway/security",
  "/gateway/tailscale",
  "/gateway/troubleshooting",
  "/gateway/trusted-proxy-auth",
  "/help/troubleshooting",
  "/imessage",
  "/install/docker",
  "/install/nix",
  "/mattermost",
  "/mcp",
  "/perplexity",
  "/plugin",
  "/plugins/community",
  "/plugins/developing-plugins",
  "/plugins/sdk-migration",
  "/providers/ollama",
  "/providers/vllm",
  "/sandbox",
  "/security",
  "/security/emergency-stop",
  "/signal",
  "/skills",
  "/slack",
  "/start/faq",
  "/telegram",
  "/tools/firecrawl",
  "/tools/plugin",
  "/tools/slash-commands",
  "/tools/web",
  "/troubleshooting",
  "/web",
  "/web/control-ui",
  "/whatsapp",
  "/windows",
];

test("GET / returns 200 with CoreBlow orange accent, canonical v2 links, and no inline search blob", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/"));
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.ok(body.includes("rgb(251 82 7 / 92%)"), "Expected CoreBlow orange rgb(251 82 7 / 92%) accent in CSS");
  assert.equal(body.includes("#1A73E8"), false, "Legacy blue #1A73E8 accent must be replaced");
  assert.ok(body.includes("#FFFFFF"), "Expected clean white #FFFFFF background in CSS");
  assert.ok(body.includes("#F8F9FA"), "Expected soft surface #F8F9FA in CSS");
  assert.ok(body.includes("#202124"), "Expected dark ink #202124 in CSS");
  assert.ok(body.includes("/assets/coreblow-vortex.png"), "Expected canonical CoreBlow Vortex logo");
  assert.equal(body.includes('id="docs-search-index"'), false, "Expected lazy search without inline JSON blob");
  assert.ok(body.includes("/search-index.json"), "Expected lazy fetch call to /search-index.json");
  assert.ok(body.includes("data-theme-toggle"), "Expected dark/light theme toggle");
  assert.ok(body.includes("data-toggle-sidebar"), "Expected responsive mobile sidebar drawer toggle");
  assert.ok(body.includes("data-lang-switcher"), "Expected language switcher dropdown");
  assert.ok(body.includes('class="layout is-home"'), "Expected homepage 2-column layout without empty TOC");
  assert.equal(body.includes('class="home-search-pill"'), false, "Expected no duplicate hero search bar");
  assert.ok(body.includes('role="tablist"'), "Expected interactive OS install tabs in hero");
  assert.ok(body.includes('class="timeline"'), "Expected 3-step Quickstart timeline");
  assert.ok(body.includes('class="integrations-grid"'), "Expected Channels & Model Providers grid");
  assert.ok(body.includes("data-expand-diagram"), "Expected expandable CoreBlow architecture diagram");

  // Every homepage quick action and featured route must resolve HTTP 200 directly (no redirect hop)
  for (const route of [
    "/getting-started/quickstart",
    "/getting-started",
    "/cli",
    "/integrations",
    "/integrations/channels",
    "/integrations/providers",
    "/integrations/plugins",
    "/user-guide/gateway",
    "/reference/api",
  ]) {
    assert.ok(body.includes(`href="${route}"`), `Expected canonical homepage href="${route}"`);
    const routeRes = await worker.fetch(new Request(`https://docs.coreblow.com${route}`));
    assert.equal(routeRes.status, 200, `Homepage target ${route} returned ${routeRes.status}`);
  }
});

test("GET /search-index.json returns valid JSON entries with parsed description and read_when", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/search-index.json"));
  assert.equal(res.status, 200);
  assert.match(res.headers.get("Content-Type") || "", /application\/json/i);
  const entries = await res.json();
  assert.ok(Array.isArray(entries) && entries.length > 200);
  const testingEntry = entries.find((item) => item.route === "/guides/testing-suites");
  assert.ok(testingEntry, "Expected /guides/testing-suites in search index");
  assert.equal(testingEntry.title, "Testing Suites & Live Harnesses");
  assert.ok(Array.isArray(testingEntry.read_when) && testingEntry.read_when.length > 0);
  assert.equal("content" in testingEntry, false, "Search index must omit full markdown content");
});

test("All docs.json redirects[] return single-hop 301 -> 200 with zero chains, 404s, or loops", async () => {
  assert.ok(Array.isArray(DOCS_JSON.redirects) && DOCS_JSON.redirects.length > 400);
  const sourceSet = new Set(DOCS_JSON.redirects.map((item) => item.source));
  for (const item of DOCS_JSON.redirects) {
    assert.equal(
      sourceSet.has(item.destination),
      false,
      `Multi-hop redirect detected: ${item.source} -> ${item.destination}`,
    );

    const res = await worker.fetch(new Request(`https://docs.coreblow.com${item.source}?utm=cli`));
    assert.equal(res.status, 301, `Expected 301 for ${item.source}, got ${res.status}`);
    const location = res.headers.get("Location");
    assert.ok(location, `Missing Location header for ${item.source}`);
    assert.equal(location, `${item.destination}?utm=cli`);

    const targetRes = await worker.fetch(new Request(`https://docs.coreblow.com${item.destination}`));
    assert.equal(
      targetRes.status,
      200,
      `Redirect target ${item.destination} (from ${item.source}) returned ${targetRes.status}`,
    );
  }
});

test("Full cross-repo external URL matrix resolves cleanly (200 or single-hop 301 -> 200)", async () => {
  assert.equal(CROSS_REPO_EXTERNAL_PATHS.length, 113);
  for (const rawPath of CROSS_REPO_EXTERNAL_PATHS) {
    const res = await worker.fetch(new Request(`https://docs.coreblow.com${rawPath}`));
    if (res.status === 200) {
      continue;
    }
    assert.equal(res.status, 301, `Expected 200 or 301 for ${rawPath}, got ${res.status}`);
    const loc = res.headers.get("Location");
    assert.ok(loc, `Missing Location header for ${rawPath}`);
    const targetRes = await worker.fetch(new Request(`https://docs.coreblow.com${loc}`));
    assert.equal(
      targetRes.status,
      200,
      `Expected single-hop 200 for ${loc} (from ${rawPath}), got ${targetRes.status}`,
    );
  }
});

test("Doc pages render frontmatter meta description, callouts, and copy-code buttons", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/integrations/channels/bluebubbles"));
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /<meta name="description" content="[^"]*BlueBubbles[^"]*"/i);
  assert.ok(body.includes("data-copy-code"), "Expected copy-code button on code blocks");
});

test("Markdown parser, TOC, sidebar casing, syntax highlighting, and /raw endpoint work cleanly", async () => {
  const schemaRes = await worker.fetch(
    new Request("https://docs.coreblow.com/reference/config/agent-and-model-schema"),
  );
  assert.equal(schemaRes.status, 200);
  const html = await schemaRes.text();

  // Table cell escaped pipe inside inline code stays intact
  assert.ok(
    html.includes("<code>string | object</code>"),
    "Expected escaped pipe inside table backticks to stay in single code cell",
  );
  // Escaped backticks inside inline code render cleanly without literal backslash
  assert.ok(
    html.includes("<code>&quot;Run `coreblow model` to select an active model or `coreblow onboard` to configure a provider.&quot;</code>") ||
      html.includes('<code>"Run `coreblow model` to select an active model or `coreblow onboard` to configure a provider."</code>'),
    "Expected escaped backticks inside inline code to unescape cleanly",
  );
  // Right TOC preserves underscores and includes trailing headings (no 12-item slice)
  assert.ok(html.includes("DEFAULT_TIER_ROUTES"), "Expected underscore preservation in TOC");
  assert.ok(html.includes("Daybreak Failover Order"), "Expected trailing headings in TOC");
  assert.ok(html.includes("Related Documentation"), "Expected Related Documentation in TOC");
  // Actions, mobile TOC, feedback, heading anchors, and syntax highlighting
  assert.equal(html.includes('class="doc-path"'), false, "Raw internal .md path should not be rendered");
  assert.ok(html.includes("data-copy-page"), "Expected Copy page action");
  assert.ok(html.includes("mobile-toc"), "Expected mobile On this page dropdown");
  assert.ok(html.includes("data-copy-anchor"), "Expected heading copy-link anchors");
  assert.ok(html.includes("tok-k") && html.includes("tok-s"), "Expected syntax highlighting spans");
  assert.ok(html.includes("data-feedback"), "Expected feedback widget");
  // Sidebar normalized casing on Reference tab
  assert.ok(html.includes(">AGENTS.dev<"), "Expected AGENTS.dev sidebar label");
  assert.ok(html.includes(">CLI &amp; SDK<"), "Expected CLI & SDK sidebar label");

  // Getting Started sidebar casing
  const startRes = await worker.fetch(new Request("https://docs.coreblow.com/getting-started"));
  const startHtml = await startRes.text();
  assert.ok(startHtml.includes(">BSD &amp; NAS<"));
  assert.ok(startHtml.includes(">macOS<"));
  assert.ok(startHtml.includes(">NixOS<"));
  assert.ok(startHtml.includes(">FAQ<"));

  // Raw markdown endpoint
  const rawRes = await worker.fetch(
    new Request("https://docs.coreblow.com/raw/reference/config/agent-and-model-schema"),
  );
  assert.equal(rawRes.status, 200);
  assert.match(rawRes.headers.get("Content-Type") || "", /text\/markdown/i);
  assert.equal(rawRes.headers.get("X-Content-Type-Options"), "nosniff");
  const rawMd = await rawRes.text();
  assert.ok(rawMd.includes("Agent, Model, Provider & Decision Router Schemas"));

  // Security headers on HTML and asset responses
  assert.equal(schemaRes.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(schemaRes.headers.get("X-Frame-Options"), "DENY");
  assert.equal(schemaRes.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.match(schemaRes.headers.get("Content-Security-Policy") || "", /default-src 'self'/);
  assert.match(
    schemaRes.headers.get("Content-Security-Policy") || "",
    /https:\/\/static\.cloudflareinsights\.com/,
  );
  assert.equal(html.includes("unpkg.com"), false);
});

test("AI-readiness (/llms.txt, .md suffix, Accept: text/markdown) and split page actions work cleanly", async () => {
  const llmsRes = await worker.fetch(new Request("https://docs.coreblow.com/llms.txt"));
  assert.equal(llmsRes.status, 200);
  assert.match(llmsRes.headers.get("Content-Type") || "", /text\/plain/i);
  const llmsBody = await llmsRes.text();
  assert.ok(llmsBody.includes("# CoreBlow Docs"));
  assert.ok(llmsBody.includes("https://docs.coreblow.com/getting-started/quickstart"));
  assert.ok(llmsBody.includes("Accept: text/markdown"));

  const mdSuffixRes = await worker.fetch(
    new Request("https://docs.coreblow.com/getting-started/quickstart.md"),
  );
  assert.equal(mdSuffixRes.status, 200);
  assert.match(mdSuffixRes.headers.get("Content-Type") || "", /text\/markdown/i);
  const mdText = await mdSuffixRes.text();
  assert.ok(mdText.includes("# End-to-End Quickstart"));

  const acceptMdRes = await worker.fetch(
    new Request("https://docs.coreblow.com/getting-started/quickstart", {
      headers: { Accept: "text/markdown" },
    }),
  );
  assert.equal(acceptMdRes.status, 200);
  assert.match(acceptMdRes.headers.get("Content-Type") || "", /text\/markdown/i);

  const htmlRes = await worker.fetch(
    new Request("https://docs.coreblow.com/getting-started/quickstart", {
      headers: { Accept: "text/html,application/xhtml+xml" },
    }),
  );
  assert.equal(htmlRes.status, 200);
  const html = await htmlRes.text();
  assert.ok(html.includes("data-doc-split"), "Expected split Copy page action button");
  assert.ok(html.includes("Open in ChatGPT"), "Expected Open in ChatGPT menu action");
  assert.ok(html.includes("Open in Claude"), "Expected Open in Claude menu action");
  assert.ok(html.includes('role="tablist"'), "Expected interactive OS code tabs on quickstart");
});

test("CLI sidebar groups 62 commands into collapsible functional areas", async () => {
  const cliRes = await worker.fetch(new Request("https://docs.coreblow.com/cli"));
  assert.equal(cliRes.status, 200);
  const html = await cliRes.text();
  for (const groupLabel of [
    "CLI Overview",
    "Setup &amp; Configuration",
    "Chat, TUI &amp; Models",
    "Gateway &amp; Operations",
    "Agents, Automation &amp; Tools",
    "Channels &amp; Messaging",
    "Security &amp; Diagnostics",
  ]) {
    assert.ok(html.includes(groupLabel), `Expected collapsible CLI group "${groupLabel}"`);
  }
  assert.ok(html.includes("sidebar-group-details"), "Expected collapsible sidebar <details> groups");
});

test("Indonesian locale (/id) serves translated pages, 100% localized UI chrome, locale-sticky links, and fallback banner", async () => {
  const idHomeRes = await worker.fetch(new Request("https://docs.coreblow.com/id"));
  assert.equal(idHomeRes.status, 200);
  const idHomeHtml = await idHomeRes.text();
  assert.ok(idHomeHtml.includes('<html lang="id"'), "Expected html lang=id");
  assert.ok(idHomeHtml.includes('hreflang="id"'), "Expected hreflang=id link tag");
  assert.ok(idHomeHtml.includes("Dokumentasi CoreBlow"), "Expected Indonesian hero title");
  assert.ok(idHomeHtml.includes("Cari dokumentasi"), "Expected Indonesian search label");
  assert.ok(idHomeHtml.includes("Mulai Cepat"), "Expected Indonesian CTA");
  assert.ok(idHomeHtml.includes('href="/id/getting-started/quickstart"'), "Expected locale-sticky links");

  const idQuickstartRes = await worker.fetch(
    new Request("https://docs.coreblow.com/id/getting-started/quickstart"),
  );
  assert.equal(idQuickstartRes.status, 200);
  const idQuickstartHtml = await idQuickstartRes.text();
  assert.ok(idQuickstartHtml.includes("Panduan Mulai Cepat"), "Expected translated Indonesian quickstart");
  assert.ok(idQuickstartHtml.includes("Di halaman ini"), "Expected Indonesian TOC label");
  assert.ok(idQuickstartHtml.includes("Salin halaman"), "Expected Indonesian Copy page label");
  assert.ok(idQuickstartHtml.includes("Apakah halaman ini membantu?"), "Expected Indonesian feedback label");
  assert.equal(
    idQuickstartHtml.includes('<div class="locale-fallback-banner"'),
    false,
    "Translated Indonesian page must not show fallback banner",
  );

  // Untranslated route under /id keeps Indonesian chrome + shows subtle fallback notice
  const idFallbackRes = await worker.fetch(new Request("https://docs.coreblow.com/id/reference/api"));
  assert.equal(idFallbackRes.status, 200);
  const idFallbackHtml = await idFallbackRes.text();
  assert.ok(
    idFallbackHtml.includes('<div class="locale-fallback-banner"'),
    "Expected fallback banner on untranslated /id route",
  );
  assert.ok(idFallbackHtml.includes("Di halaman ini"), "Expected Indonesian UI chrome on fallback page");
  assert.ok(idFallbackHtml.includes('href="/id/reference/api"'), "Expected /id links preserved");

  // Localized search index returns /id routes
  const idSearchRes = await worker.fetch(
    new Request("https://docs.coreblow.com/search-index.json?lang=id"),
  );
  assert.equal(idSearchRes.status, 200);
  const idEntries = await idSearchRes.json();
  const qsEntry = idEntries.find((item) => item.route === "/id/getting-started/quickstart");
  assert.ok(qsEntry, "Expected /id/getting-started/quickstart in localized search index");
  assert.equal(qsEntry.title, "Panduan Mulai Cepat");
});

test("All 10 official CoreBlow locales resolve with rectangular SVG flags, localized chrome, and RTL for Arabic", async () => {
  const locales = [
    { path: "/", lang: "en", dir: "ltr", expectedText: "CoreBlow Docs" },
    { path: "/id", lang: "id", dir: "ltr", expectedText: "Dokumentasi CoreBlow" },
    { path: "/zh", lang: "zh-CN", dir: "ltr", expectedText: "CoreBlow 文档" },
    { path: "/ja", lang: "ja", dir: "ltr", expectedText: "CoreBlow ドキュメント" },
    { path: "/ko", lang: "ko", dir: "ltr", expectedText: "CoreBlow 문서" },
    { path: "/es", lang: "es", dir: "ltr", expectedText: "Documentación de CoreBlow" },
    { path: "/pt", lang: "pt-BR", dir: "ltr", expectedText: "Documentação CoreBlow" },
    { path: "/de", lang: "de", dir: "ltr", expectedText: "Schnellstart in 3 Schritten" },
    { path: "/fr", lang: "fr", dir: "ltr", expectedText: "Documentation CoreBlow" },
    { path: "/ar", lang: "ar", dir: "rtl", expectedText: "وثائق CoreBlow" },
  ];
  for (const item of locales) {
    const res = await worker.fetch(new Request(`https://docs.coreblow.com${item.path}`));
    assert.equal(res.status, 200, `Locale ${item.path} returned ${res.status}`);
    const body = await res.text();
    assert.ok(
      body.includes(`<html lang="${item.lang}" dir="${item.dir}"`),
      `Expected html lang="${item.lang}" dir="${item.dir}" on ${item.path}`,
    );
    assert.ok(body.includes(item.expectedText), `Expected localized title/text on ${item.path}`);
    assert.ok(body.includes('class="lang-flag'), `Expected SVG flag markup on ${item.path}`);
  }
});
