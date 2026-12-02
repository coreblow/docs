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

test("GET / returns 200 with CoreBlow #E95420 palette, canonical v2 links, and no inline search blob", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/"));
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.ok(body.includes("#E95420"), "Expected Core Orange #E95420 accent in CSS");
  assert.ok(body.includes("#F2F0EB"), "Expected Warm Ivory #F2F0EB in CSS");
  assert.ok(body.includes("#171C1F"), "Expected Graphite #171C1F in CSS");
  assert.ok(body.includes("#96938D"), "Expected Stone Grey #96938D in CSS");
  assert.equal(body.includes('id="docs-search-index"'), false, "Expected lazy search without inline JSON blob");
  assert.ok(body.includes("/search-index.json"), "Expected lazy fetch call to /search-index.json");
  assert.ok(body.includes("data-theme-toggle"), "Expected dark/light theme toggle");
  assert.ok(body.includes("data-toggle-sidebar"), "Expected responsive mobile sidebar drawer toggle");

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
