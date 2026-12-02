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

const PREVIOUSLY_BROKEN_EXTERNAL_PATHS = [
  "/discord",
  "/slack",
  "/telegram",
  "/whatsapp",
  "/signal",
  "/imessage",
  "/mattermost",
  "/channels/pairing",
  "/channels/zalouser",
  "/cli/voicecall",
  "/gateway/configuration",
  "/gateway/discovery",
  "/gateway/health",
  "/gateway/remote",
  "/gateway/sandboxing",
  "/gateway/security",
  "/gateway/tailscale",
  "/gateway/trusted-proxy-auth",
  "/install/nix",
  "/windows",
  "/providers/vllm",
  "/plugins/community",
  "/plugins/developing-plugins",
  "/plugins/sdk-migration",
  "/plugin",
  "/tools/plugin",
  "/tools/web",
  "/tools/firecrawl",
  "/skills",
  "/sandbox",
  "/security/emergency-stop",
  "/faq",
  "/start/faq",
  "/troubleshooting",
  "/automation/hooks",
  "/web",
  "/web/control-ui",
  "/concepts/agent-workspace",
  "/concepts/session",
];

test("GET / returns 200 with CoreBlow #E95420 palette and no inline search index blob", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/"));
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.ok(body.includes("#E95420"), "Expected Core Orange #E95420 accent in CSS");
  assert.ok(body.includes("#F2F0EB"), "Expected Warm Ivory #F2F0EB in CSS");
  assert.ok(body.includes("#171C1F"), "Expected Graphite #171C1F in CSS");
  assert.ok(body.includes("#96938D"), "Expected Stone Grey #96938D in CSS");
  assert.equal(body.includes('id="docs-search-index"'), false, "Expected lazy search without inline JSON blob");
  assert.ok(body.includes('/search-index.json'), "Expected lazy fetch call to /search-index.json");
  assert.ok(body.includes('data-theme-toggle'), "Expected dark/light theme toggle");
  assert.ok(body.includes('data-toggle-sidebar'), "Expected responsive mobile sidebar drawer toggle");
});

test("GET /search-index.json returns valid JSON entries with parsed description and read_when", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/search-index.json"));
  assert.equal(res.status, 200);
  assert.match(res.headers.get("Content-Type") || "", /application\/json/i);
  const entries = await res.json();
  assert.ok(Array.isArray(entries) && entries.length > 300);
  const testingEntry = entries.find((item) => item.route === "/guides/testing-suites");
  assert.ok(testingEntry, "Expected /guides/testing-suites in search index");
  assert.equal(testingEntry.title, "Testing Suites & Live Harnesses");
  assert.ok(Array.isArray(testingEntry.read_when) && testingEntry.read_when.length > 0);
  assert.equal("content" in testingEntry, false, "Search index must omit full markdown content");
});

test("All docs.json redirects[] return single-hop 301 -> 200 with zero chains, 404s, or loops", async () => {
  assert.ok(Array.isArray(DOCS_JSON.redirects) && DOCS_JSON.redirects.length > 200);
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

test("Every previously broken external URL and v2 flagship route resolves cleanly", async () => {
  for (const rawPath of [...PREVIOUSLY_BROKEN_EXTERNAL_PATHS, "/help/troubleshooting", "/start/quickstart", "/install", "/gateway"]) {
    const res = await worker.fetch(new Request(`https://docs.coreblow.com${rawPath}`));
    assert.equal(res.status, 301, `Expected 301 redirect for ${rawPath}, got ${res.status}`);
    const loc = res.headers.get("Location");
    const targetRes = await worker.fetch(new Request(`https://docs.coreblow.com${loc}`));
    assert.equal(targetRes.status, 200, `Expected 200 for ${loc} (from ${rawPath})`);
  }

  for (const directPath of [
    "/perplexity",
    "/getting-started",
    "/getting-started/quickstart",
    "/getting-started/troubleshooting",
    "/user-guide/web-control-ui",
    "/user-guide/gateway",
    "/user-guide/coreflow-microkernel",
    "/guides/security",
    "/guides/automation/cron-scheduled-tasks",
    "/cli/gateway",
  ]) {
    const res = await worker.fetch(new Request(`https://docs.coreblow.com${directPath}`));
    assert.equal(res.status, 200, `Expected 200 for ${directPath}`);
  }
});

test("Doc pages render frontmatter meta description, callouts, and copy-code buttons", async () => {
  const res = await worker.fetch(new Request("https://docs.coreblow.com/channels/bluebubbles"));
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.match(body, /<meta name="description" content="[^"]*BlueBubbles[^"]*"/i);
  assert.ok(body.includes("data-copy-code"), "Expected copy-code button on code blocks");
  assert.ok(body.includes('class="callout callout-tip"'), "Expected tip callout rendering");

  const noteRes = await worker.fetch(new Request("https://docs.coreblow.com/channels/nextcloud-talk"));
  assert.equal(noteRes.status, 200);
  const noteBody = await noteRes.text();
  assert.ok(noteBody.includes('class="callout callout-note"'), "Expected note callout rendering");
});
