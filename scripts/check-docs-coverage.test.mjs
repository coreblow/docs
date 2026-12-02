import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const CHECKER_SCRIPT = path.join(REPO_ROOT, "scripts", "check-docs-coverage.mjs");

function createTempRepoFixture(t) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "coreblow-docs-cov-"));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

  fs.mkdirSync(path.join(tmpDir, "docs", "_generated"), { recursive: true });
  fs.mkdirSync(path.join(tmpDir, "docs", "cli"), { recursive: true });
  fs.mkdirSync(path.join(tmpDir, "docs", "tools"), { recursive: true });
  fs.mkdirSync(path.join(tmpDir, "scripts"), { recursive: true });

  fs.copyFileSync(
    path.join(REPO_ROOT, "docs", "_generated", "surface-snapshot.json"),
    path.join(tmpDir, "docs", "_generated", "surface-snapshot.json"),
  );
  fs.copyFileSync(
    path.join(REPO_ROOT, "scripts", "docs-coverage-manifest.json"),
    path.join(tmpDir, "scripts", "docs-coverage-manifest.json"),
  );
  fs.copyFileSync(
    path.join(REPO_ROOT, "docs", "docs.json"),
    path.join(tmpDir, "docs", "docs.json"),
  );

  // Copy real docs/ subtree to validate exact production manifest & baseline behavior
  fs.cpSync(path.join(REPO_ROOT, "docs"), path.join(tmpDir, "docs"), { recursive: true });
  fs.copyFileSync(
    path.join(REPO_ROOT, "scripts", "docs-stub-baseline.json"),
    path.join(tmpDir, "scripts", "docs-stub-baseline.json"),
  );

  return tmpDir;
}

function runChecker(rootDir) {
  return spawnSync(process.execPath, [CHECKER_SCRIPT, "--root", rootDir], {
    encoding: "utf8",
  });
}

test("check-docs-coverage passes on clean baseline fixture", (t) => {
  const tmpDir = createTempRepoFixture(t);
  const res = runChecker(tmpDir);
  assert.equal(res.status, 0, `Expected exit 0, got ${res.status}:\n${res.stdout}\n${res.stderr}`);
});

test("fails closed (exit 1) when a new stub is added outside baseline", (t) => {
  const tmpDir = createTempRepoFixture(t);
  fs.writeFileSync(
    path.join(tmpDir, "docs", "cli", "fake-new-stub.md"),
    "---\ntitle: Fake Stub\n---\n\n# Fake Stub\n\nShort stub.\n",
    "utf8",
  );
  const res = runChecker(tmpDir);
  assert.notEqual(res.status, 0, "Expected non-zero exit for new stub");
  assert.match(res.stderr, /Anti-stub ratchet violation/);
  assert.match(res.stderr, /docs\/cli\/fake-new-stub\.md/);
});

test("fails closed (exit 1) when an unowned canonical .md file is added", (t) => {
  const tmpDir = createTempRepoFixture(t);
  const richContent =
    "---\ntitle: Unowned Page\n---\n\n# Unowned Page\n\n## Details\n\n" +
    "This page intentionally sits outside every pillar glob so ownership fails. ".repeat(8) +
    "\n";
  fs.writeFileSync(path.join(tmpDir, "docs", "unowned-orphan-page.md"), richContent, "utf8");
  const res = runChecker(tmpDir);
  assert.notEqual(res.status, 0, "Expected non-zero exit for unowned .md");
  assert.match(res.stderr, /Unowned canonical docs/);
  assert.match(res.stderr, /docs\/unowned-orphan-page\.md/);
});

test("fails closed (exit 1) when a file matches more than one pillar", (t) => {
  const tmpDir = createTempRepoFixture(t);
  const manifestPath = path.join(tmpDir, "scripts", "docs-coverage-manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  // Overlap docs/cli/slash-commands.md with extensibility-corehub alongside cli-tui
  const extPillar = manifest.pillars.find((p) => p.id === "extensibility-corehub");
  extPillar.globs.push("docs/cli/slash-commands.md");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");

  const res = runChecker(tmpDir);
  assert.notEqual(res.status, 0, "Expected non-zero exit for overlapping pillar ownership");
  assert.match(res.stderr, /Overlapping ownership/);
  assert.match(res.stderr, /docs\/cli\/slash-commands\.md/);
});

test("fails closed (exit 1) when baseline contains stale entry for completed file", (t) => {
  const tmpDir = createTempRepoFixture(t);
  // Add a known completed rich file as a stale entry in tmpDir's baseline
  const baselinePath = path.join(tmpDir, "scripts", "docs-stub-baseline.json");
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  if (!baseline.includes("docs/user-guide/gateway/index.md")) {
    baseline.push("docs/user-guide/gateway/index.md");
    baseline.sort();
  }
  fs.writeFileSync(baselinePath, JSON.stringify(baseline, null, 2), "utf8");

  const res = runChecker(tmpDir);
  assert.notEqual(res.status, 0, "Expected non-zero exit for stale baseline entry");
  assert.match(res.stderr, /Stale stub baseline entries/);
  assert.match(res.stderr, /docs\/user-guide\/gateway\/index\.md/);
});

test("fails closed (exit 1) when an enforced pillar has stubs or missing CLI pages", (t) => {
  const tmpDir = createTempRepoFixture(t);
  // 1) Inject a synthetic stub into enforced clients-fleet-meta (even if listed in baseline) -> fails closed
  fs.writeFileSync(
    path.join(tmpDir, "docs", "getting-started", "install", "synthetic-stub.md"),
    "---\ntitle: Synthetic Stub\n---\n\n# Synthetic Stub\n\n## Overview\n\nTBD.\n",
    "utf8",
  );
  const baselinePath = path.join(tmpDir, "scripts", "docs-stub-baseline.json");
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  baseline.push("docs/getting-started/install/synthetic-stub.md");
  fs.writeFileSync(baselinePath, JSON.stringify(baseline, null, 2), "utf8");

  const res = runChecker(tmpDir);
  assert.notEqual(res.status, 0, "Expected non-zero exit when enforced pillar has stubs");
  assert.match(res.stderr, /Enforced pillar "clients-fleet-meta" still has 1 stub\(s\)/);

  // 2) Removing a required CLI page from already-enforced cli-tui -> fails closed
  const tmpDir2 = createTempRepoFixture(t);
  fs.unlinkSync(path.join(tmpDir2, "docs", "cli", "tui.md"));
  const res2 = runChecker(tmpDir2);
  assert.notEqual(res2.status, 0, "Expected non-zero exit when enforced cli-tui misses a CLI page");
  assert.match(res2.stderr, /Enforced pillar "cli-tui": 1 missing CLI command page/);
});
