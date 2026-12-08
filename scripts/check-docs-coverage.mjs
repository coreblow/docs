#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, "..");

const REQUIRED_SNAPSHOT_ARRAYS = [
  "cliCommands",
  "slashCommands",
  "webUiTabs",
  "microkernelServices",
];

const REQUIRED_SNAPSHOT_COUNTS = [
  "cliCommands",
  "slashCommands",
  "webUiTabs",
  "microkernelServices",
  "extensions",
  "bundledSkills",
  "pluginSdkSubpaths",
];

const CLI_INDEX_FILES = new Set(["docs/cli/index.md", "docs/cli/commands.md", "docs/cli/slash-commands.md"]);

export function normalizeSlashes(value) {
  return value.replace(/\\/g, "/");
}

export function globToRegExp(glob) {
  const normalized = normalizeSlashes(glob);
  let pattern = "^";
  let i = 0;
  while (i < normalized.length) {
    if (normalized.slice(i, i + 3) === "**/") {
      pattern += "(?:.*/)?";
      i += 3;
    } else if (normalized.slice(i, i + 2) === "**") {
      pattern += ".*";
      i += 2;
    } else if (normalized[i] === "*") {
      pattern += "[^/]*";
      i += 1;
    } else if (normalized[i] === "?") {
      pattern += "[^/]";
      i += 1;
    } else {
      pattern += normalized[i].replace(/[.+^$()[\]{}|\\]/g, "\\$&");
      i += 1;
    }
  }
  return new RegExp(`${pattern}$`);
}

export function splitFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { frontmatter: "", body: normalized };
  }
  const endIdx = normalized.indexOf("\n---", 4);
  if (endIdx === -1) {
    return { frontmatter: "", body: normalized };
  }
  return {
    frontmatter: normalized.slice(4, endIdx),
    body: normalized.slice(endIdx + 4),
  };
}

export function detectStub(raw) {
  const { frontmatter, body } = splitFrontmatter(raw);
  if (/^status:\s*stub\b/im.test(frontmatter)) {
    return { isStub: true, reason: "frontmatter status: stub" };
  }
  const bodyWithoutTitle = body.replace(/^\s*#\s+.*$/m, "").trim();
  const nonWhitespaceChars = bodyWithoutTitle.replace(/\s+/g, "").length;
  const hasH2Heading = /^##\s+\S/m.test(bodyWithoutTitle);

  if (nonWhitespaceChars < 250) {
    return {
      isStub: true,
      reason: `body has ${nonWhitespaceChars} non-whitespace chars (< 250)`,
    };
  }
  if (nonWhitespaceChars < 350 && !hasH2Heading) {
    return {
      isStub: true,
      reason: `body has ${nonWhitespaceChars} non-whitespace chars (< 350) without ## heading`,
    };
  }
  return { isStub: false, reason: "" };
}

export function hasTitleFrontmatter(raw) {
  const { frontmatter } = splitFrontmatter(raw);
  return /^title:\s*\S+/im.test(frontmatter);
}

export function hasH2Section(raw) {
  const { body } = splitFrontmatter(raw);
  return /^##\s+\S/m.test(body);
}

export function hasCodeFence(raw) {
  const { body } = splitFrontmatter(raw);
  return /^```[\s\S]*?^```/m.test(body);
}

function walkMarkdownFiles(docsDir, excludedPrefixes) {
  const results = [];
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) {
        continue;
      }
      const fullPath = path.join(dir, entry.name);
      const relFromDocs = normalizeSlashes(path.relative(docsDir, fullPath));
      if (excludedPrefixes.some((prefix) => relFromDocs.startsWith(prefix))) {
        continue;
      }
      if (entry.isDirectory()) {
        visit(fullPath);
      } else if (entry.isFile() && /\.mdx?$/i.test(entry.name)) {
        results.push(`docs/${relFromDocs}`);
      }
    }
  }
  visit(docsDir);
  return results.sort((a, b) => a.localeCompare(b));
}

function collectNavPages(node) {
  const pages = [];
  if (Array.isArray(node)) {
    for (const item of node) {
      pages.push(...collectNavPages(item));
    }
    return pages;
  }
  if (!node || typeof node !== "object") {
    return pages;
  }
  if (typeof node.page === "string") {
    pages.push(node.page);
  }
  for (const [key, value] of Object.entries(node)) {
    if (key !== "page") {
      pages.push(...collectNavPages(value));
    }
  }
  return pages;
}

function readJsonStrict(filePath, label, errors) {
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing required ${label}: ${filePath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    errors.push(
      `Invalid JSON in ${label} (${filePath}): ${err instanceof Error ? err.message : String(err)}`,
    );
    return null;
  }
}

function padRight(text, width) {
  const str = String(text);
  return str.length >= width ? str : str + " ".repeat(width - str.length);
}

function padLeft(text, width) {
  const str = String(text);
  return str.length >= width ? str : " ".repeat(width - str.length) + str;
}

function formatSummaryTable(rows, totals) {
  const headers = ["Pillar", "Status", "Files", "Stubs", "Baseline", "Source of Truth"];
  const allRows = [...rows, totals];
  const widths = [
    Math.max(headers[0].length, ...allRows.map((r) => r.id.length)),
    Math.max(headers[1].length, ...allRows.map((r) => r.status.length)),
    Math.max(headers[2].length, ...allRows.map((r) => String(r.files).length)),
    Math.max(headers[3].length, ...allRows.map((r) => String(r.stubs).length)),
    Math.max(headers[4].length, ...allRows.map((r) => String(r.baseline).length)),
    Math.max(headers[5].length, ...allRows.map((r) => r.sourceOfTruth.length)),
  ];

  const sep = `+-${widths.map((w) => "-".repeat(w)).join("-+-")}-+`;
  const renderRow = (cols) =>
    `| ${padRight(cols[0], widths[0])} | ${padRight(cols[1], widths[1])} | ${padLeft(cols[2], widths[2])} | ${padLeft(cols[3], widths[3])} | ${padLeft(cols[4], widths[4])} | ${padRight(cols[5], widths[5])} |`;

  const lines = [sep, renderRow(headers), sep];
  for (const r of rows) {
    lines.push(renderRow([r.id, r.status, r.files, r.stubs, r.baseline, r.sourceOfTruth]));
  }
  lines.push(sep);
  lines.push(
    renderRow([
      totals.id,
      totals.status,
      totals.files,
      totals.stubs,
      totals.baseline,
      totals.sourceOfTruth,
    ]),
  );
  lines.push(sep);
  return lines.join("\n");
}

export function runDocsCoverageCheck(options = {}) {
  const rootDir = path.resolve(options.rootDir ?? DEFAULT_ROOT);
  const updateBaseline = Boolean(options.updateBaseline);
  const quiet = Boolean(options.quiet);

  const docsDir = path.join(rootDir, "docs");
  const snapshotPath = path.join(docsDir, "_generated", "surface-snapshot.json");
  const manifestPath = path.join(rootDir, "scripts", "docs-coverage-manifest.json");
  const baselinePath = path.join(rootDir, "scripts", "docs-stub-baseline.json");
  const docsJsonPath = path.join(docsDir, "docs.json");

  const errors = [];

  if (!fs.existsSync(docsDir)) {
    errors.push(`Missing docs directory: ${docsDir}`);
    return { ok: false, errors, summaryRows: [], phantomCliPages: [], missingCliPages: [] };
  }

  // 1. Validate surface snapshot
  const snapshot = readJsonStrict(snapshotPath, "surface snapshot", errors);
  if (snapshot) {
    for (const key of REQUIRED_SNAPSHOT_ARRAYS) {
      if (!Array.isArray(snapshot[key]) || snapshot[key].length === 0) {
        errors.push(`surface-snapshot.json: "${key}" must be a non-empty array`);
      }
    }
    if (!snapshot.counts || typeof snapshot.counts !== "object") {
      errors.push("surface-snapshot.json: missing counts object");
    } else {
      for (const key of REQUIRED_SNAPSHOT_COUNTS) {
        const val = snapshot.counts[key];
        if (!Number.isInteger(val) || val <= 0) {
          errors.push(`surface-snapshot.json: counts.${key} must be a positive integer`);
        }
      }
    }
  }

  // 2. Validate ownership manifest
  const manifest = readJsonStrict(manifestPath, "coverage manifest", errors);
  let compiledPillars = [];
  const excludedPrefixes = Array.isArray(manifest?.excludedPrefixes)
    ? manifest.excludedPrefixes
    : ["id/", "ja-JP/", "ko-KR/", "zh-CN/", "_generated/"];

  if (manifest) {
    if (!Array.isArray(manifest.pillars) || manifest.pillars.length !== 8) {
      errors.push(
        `docs-coverage-manifest.json: expected 8 pillars, found ${Array.isArray(manifest.pillars) ? manifest.pillars.length : 0}`,
      );
    } else {
      const seenIds = new Set();
      compiledPillars = manifest.pillars.map((pillar) => {
        if (!pillar.id || typeof pillar.id !== "string") {
          errors.push("docs-coverage-manifest.json: pillar missing string id");
        } else if (seenIds.has(pillar.id)) {
          errors.push(`docs-coverage-manifest.json: duplicate pillar id "${pillar.id}"`);
        } else {
          seenIds.add(pillar.id);
        }
        if (pillar.status !== "in_progress" && pillar.status !== "enforced") {
          errors.push(
            `docs-coverage-manifest.json: pillar "${pillar.id}" has invalid status "${pillar.status}"`,
          );
        }
        return {
          ...pillar,
          includeRegexes: (pillar.globs ?? []).map(globToRegExp),
          excludeRegexes: (pillar.excludes ?? []).map(globToRegExp),
          files: [],
          stubs: [],
        };
      });
    }
  }

  // 3. Scan canonical English docs and verify exact-1-pillar ownership + stub detection
  const docFiles = walkMarkdownFiles(docsDir, excludedPrefixes);
  const fileContents = new Map();
  const detectedStubSet = new Set();
  const orphans = [];
  const overlaps = [];

  for (const relPath of docFiles) {
    const absPath = path.join(rootDir, relPath);
    const content = fs.readFileSync(absPath, "utf8");
    fileContents.set(relPath, content);

    const matchedPillars = compiledPillars.filter(
      (pillar) =>
        pillar.includeRegexes.some((rx) => rx.test(relPath)) &&
        !pillar.excludeRegexes.some((rx) => rx.test(relPath)),
    );

    if (matchedPillars.length === 0) {
      orphans.push(relPath);
      continue;
    }
    if (matchedPillars.length > 1) {
      overlaps.push({
        file: relPath,
        pillars: matchedPillars.map((p) => p.id),
      });
      continue;
    }

    const owner = matchedPillars[0];
    owner.files.push(relPath);
    const stubCheck = detectStub(content);
    if (stubCheck.isStub) {
      owner.stubs.push(relPath);
      detectedStubSet.add(relPath);
    }
  }

  if (orphans.length > 0) {
    errors.push(
      `Unowned canonical docs (${orphans.length} match 0 pillars): ${orphans.slice(0, 10).join(", ")}${orphans.length > 10 ? " ..." : ""}`,
    );
  }
  if (overlaps.length > 0) {
    errors.push(
      `Overlapping ownership (${overlaps.length} match >1 pillar): ${overlaps
        .slice(0, 10)
        .map((o) => `${o.file} -> [${o.pillars.join(", ")}]`)
        .join("; ")}`,
    );
  }

  // 4. Anti-stub ratchet baseline
  const sortedDetectedStubs = [...detectedStubSet].sort((a, b) => a.localeCompare(b));
  let baselineStubs = [];

  if (updateBaseline) {
    fs.writeFileSync(baselinePath, `${JSON.stringify(sortedDetectedStubs, null, 2)}\n`, "utf8");
    baselineStubs = sortedDetectedStubs;
  } else {
    const rawBaseline = readJsonStrict(baselinePath, "stub baseline", errors);
    if (rawBaseline !== null) {
      if (!Array.isArray(rawBaseline) || !rawBaseline.every((x) => typeof x === "string")) {
        errors.push("docs-stub-baseline.json: must be a JSON array of file path strings");
      } else {
        baselineStubs = rawBaseline;
      }
    }
  }

  const baselineSet = new Set(baselineStubs);
  if (!updateBaseline && baselineStubs.length >= 0 && fs.existsSync(baselinePath)) {
    const newStubs = sortedDetectedStubs.filter((f) => !baselineSet.has(f));
    const staleEntries = baselineStubs.filter((f) => !detectedStubSet.has(f));

    if (newStubs.length > 0) {
      errors.push(
        `Anti-stub ratchet violation: ${newStubs.length} new stub(s) not in docs-stub-baseline.json: ${newStubs.slice(0, 10).join(", ")}${newStubs.length > 10 ? " ..." : ""}`,
      );
    }
    if (staleEntries.length > 0) {
      errors.push(
        `Stale stub baseline entries (${staleEntries.length} resolved or deleted files still in docs-stub-baseline.json — run --update-baseline to shrink): ${staleEntries.slice(0, 10).join(", ")}${staleEntries.length > 10 ? " ..." : ""}`,
      );
    }
  }

  // 5. CLI phantom/missing audit (informational in Stage 0; enforced when cli-tui is enforced)
  const cliCommandSet = new Set(Array.isArray(snapshot?.cliCommands) ? snapshot.cliCommands : []);
  const cliFiles = docFiles.filter((f) => f.startsWith("docs/cli/") && f.endsWith(".md"));
  const nonIndexCliSlugs = cliFiles
    .filter((f) => !CLI_INDEX_FILES.has(f))
    .map((f) => f.slice("docs/cli/".length, -".md".length));
  const nonIndexCliSet = new Set(nonIndexCliSlugs);
  const phantomCliPages = nonIndexCliSlugs
    .filter((slug) => !cliCommandSet.has(slug))
    .map((slug) => `docs/cli/${slug}.md`)
    .sort();
  const missingCliPages = [...cliCommandSet]
    .filter((cmd) => !nonIndexCliSet.has(cmd))
    .map((cmd) => `docs/cli/${cmd}.md`)
    .sort();

  // 6. Enforced-pillar strict checks
  const docsJson = fs.existsSync(docsJsonPath)
    ? readJsonStrict(docsJsonPath, "docs.json", errors)
    : null;

  for (const pillar of compiledPillars) {
    if (pillar.status !== "enforced") {
      continue;
    }

    if (pillar.stubs.length > 0) {
      errors.push(
        `Enforced pillar "${pillar.id}" still has ${pillar.stubs.length} stub(s): ${pillar.stubs.slice(0, 10).join(", ")}`,
      );
    }

    for (const relPath of pillar.files) {
      const content = fileContents.get(relPath) ?? "";
      if (!hasTitleFrontmatter(content)) {
        errors.push(`Enforced pillar "${pillar.id}": missing title frontmatter in ${relPath}`);
      }
      if (!hasH2Section(content)) {
        errors.push(`Enforced pillar "${pillar.id}": missing ## section heading in ${relPath}`);
      }
      if (
        relPath.startsWith("docs/cli/") &&
        !CLI_INDEX_FILES.has(relPath) &&
        !hasCodeFence(content)
      ) {
        errors.push(
          `Enforced pillar "${pillar.id}": missing fenced code block in CLI page ${relPath}`,
        );
      }
    }

    if (snapshot && Array.isArray(pillar.sourceOfTruth)) {
      if (pillar.sourceOfTruth.includes("cliCommands")) {
        if (phantomCliPages.length > 0) {
          errors.push(
            `Enforced pillar "${pillar.id}": ${phantomCliPages.length} phantom CLI page(s) not in surface-snapshot.json: ${phantomCliPages.join(", ")}`,
          );
        }
        if (missingCliPages.length > 0) {
          errors.push(
            `Enforced pillar "${pillar.id}": ${missingCliPages.length} missing CLI command page(s): ${missingCliPages.join(", ")}`,
          );
        }
        if (docsJson) {
          const navPages = new Set(collectNavPages(docsJson.navigation));
          const sectionPages = new Set(Array.isArray(docsJson.sections) ? docsJson.sections : []);
          for (const cmd of snapshot.cliCommands) {
            if (!navPages.has(`cli/${cmd}`)) {
              errors.push(`Enforced pillar "${pillar.id}": docs.json navigation missing cli/${cmd}`);
            }
            if (!sectionPages.has(`docs/cli/${cmd}.md`)) {
              errors.push(
                `Enforced pillar "${pillar.id}": docs.json sections[] missing docs/cli/${cmd}.md`,
              );
            }
          }
        }
      }

      if (pillar.sourceOfTruth.includes("slashCommands")) {
        const slashDoc = fileContents.get("docs/cli/slash-commands.md") ?? "";
        for (const cmd of snapshot.slashCommands) {
          if (!slashDoc.includes(cmd)) {
            errors.push(
              `Enforced pillar "${pillar.id}": docs/cli/slash-commands.md missing slash command ${cmd}`,
            );
          }
        }
      }

      if (pillar.sourceOfTruth.includes("webUiTabs")) {
        const combined = pillar.files.map((f) => fileContents.get(f) ?? "").join("\n");
        for (const tab of snapshot.webUiTabs) {
          if (!combined.includes(tab)) {
            errors.push(
              `Enforced pillar "${pillar.id}": webUiTab "${tab}" not documented in gateway-web pillar`,
            );
          }
        }
      }

      if (pillar.sourceOfTruth.includes("microkernelServices")) {
        const combined = pillar.files.map((f) => fileContents.get(f) ?? "").join("\n");
        for (const svc of snapshot.microkernelServices) {
          if (!combined.includes(svc)) {
            errors.push(
              `Enforced pillar "${pillar.id}": microkernelService "${svc}" not documented in coreflow-memory pillar`,
            );
          }
        }
      }
    }
  }

  // 7. Build summary table
  const summaryRows = compiledPillars.map((pillar) => {
    const baselineInPillar = pillar.files.filter((f) => baselineSet.has(f)).length;
    return {
      id: pillar.id,
      status: pillar.status,
      files: pillar.files.length,
      stubs: pillar.stubs.length,
      baseline: baselineInPillar,
      sourceOfTruth:
        Array.isArray(pillar.sourceOfTruth) && pillar.sourceOfTruth.length > 0
          ? pillar.sourceOfTruth.join(", ")
          : "-",
    };
  });

  const totals = {
    id: "TOTAL",
    status: `${compiledPillars.filter((p) => p.status === "enforced").length}/8 enforced`,
    files: docFiles.length,
    stubs: sortedDetectedStubs.length,
    baseline: baselineStubs.length,
    sourceOfTruth: snapshot?.counts
      ? `cli=${snapshot.counts.cliCommands}, slash=${snapshot.counts.slashCommands}, tabs=${snapshot.counts.webUiTabs}, mk=${snapshot.counts.microkernelServices}`
      : "-",
  };

  if (!quiet) {
    console.log("[docs-coverage] 8-Pillar Docs-as-Code Coverage & Anti-Stub Ratchet Summary");
    console.log(formatSummaryTable(summaryRows, totals));
    console.log(
      `[docs-coverage] CLI Surface Audit (Stage 1 prep): active=${cliCommandSet.size}, ` +
        `phantom_cli_pages=${phantomCliPages.length}, missing_cli_pages=${missingCliPages.length}`,
    );
    if (phantomCliPages.length > 0) {
      console.log(
        `[docs-coverage] Phantom CLI pages (${phantomCliPages.length}): ${phantomCliPages.join(", ")}`,
      );
    }
    if (missingCliPages.length > 0) {
      console.log(
        `[docs-coverage] Missing CLI pages (${missingCliPages.length}): ${missingCliPages.join(", ")}`,
      );
    }
    if (updateBaseline) {
      console.log(
        `[docs-coverage] Updated ${path.relative(rootDir, baselinePath)} (${baselineStubs.length} baseline stubs).`,
      );
    }
  }

  const ok = errors.length === 0;
  if (!ok && !quiet) {
    console.error("\n[docs-coverage] FAILED:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
  } else if (ok && !quiet) {
    console.log("[docs-coverage] PASSED: 0 orphans, 0 overlaps, 0 new stubs, 0 stale baseline entries.");
  }

  return {
    ok,
    errors,
    summaryRows,
    totals,
    phantomCliPages,
    missingCliPages,
  };
}

function main() {
  const args = process.argv.slice(2);
  const updateBaseline = args.includes("--update-baseline");
  const rootIdx = args.indexOf("--root");
  const rootDir =
    rootIdx !== -1 && args[rootIdx + 1]
      ? path.resolve(process.cwd(), args[rootIdx + 1])
      : DEFAULT_ROOT;

  const result = runDocsCoverageCheck({ rootDir, updateBaseline });
  process.exit(result.ok ? 0 : 1);
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isCli) {
  main();
}
