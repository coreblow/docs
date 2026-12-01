#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_REPO_ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(DOCS_REPO_ROOT, "docs", "_generated", "surface-snapshot.json");

function parseMonorepoPath(argv) {
  const idx = argv.indexOf("--monorepo");
  if (idx !== -1) {
    const val = argv[idx + 1];
    if (!val) {
      throw new Error("Missing path argument after --monorepo");
    }
    return path.resolve(process.cwd(), val);
  }
  if (process.env.COREBLOW_MONOREPO_DIR) {
    return path.resolve(process.cwd(), process.env.COREBLOW_MONOREPO_DIR);
  }
  return path.resolve(DOCS_REPO_ROOT, "..", "..", "coreblow");
}

function readMonorepoFile(monorepoRoot, relPath) {
  const fullPath = path.join(monorepoRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Required monorepo source file not found: ${relPath}`);
  }
  return fs.readFileSync(fullPath, "utf8");
}

function extractArrayBlock(source, anchor, endMarker) {
  const startIdx = source.indexOf(anchor);
  if (startIdx === -1) {
    throw new Error(`Could not locate anchor "${anchor}"`);
  }
  const endIdx = source.indexOf(endMarker, startIdx);
  if (endIdx === -1) {
    throw new Error(`Could not locate end marker "${endMarker}" after "${anchor}"`);
  }
  return source.slice(startIdx, endIdx);
}

function uniqueSorted(values) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function extractDefaultPluginCliCommands(monorepoRoot) {
  const slotsPath = path.join(monorepoRoot, "src", "plugins", "slots.ts");
  const defaultSlotIds = new Set();
  if (fs.existsSync(slotsPath)) {
    const slotsSrc = fs.readFileSync(slotsPath, "utf8");
    const slotBlock = extractArrayBlock(slotsSrc, "DEFAULT_SLOT_BY_KEY", "};");
    for (const match of slotBlock.matchAll(/:\s*"([^"]+)"/g)) {
      defaultSlotIds.add(match[1]);
    }
  }

  const extensionsDir = path.join(monorepoRoot, "extensions");
  if (!fs.existsSync(extensionsDir)) {
    return [];
  }

  const pluginCommands = [];
  for (const entry of fs.readdirSync(extensionsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) {
      continue;
    }
    const manifestPath = path.join(extensionsDir, entry.name, "coreblow.plugin.json");
    if (!fs.existsSync(manifestPath)) {
      continue;
    }
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    } catch {
      continue;
    }
    const isDefaultActive =
      manifest.enabledByDefault === true ||
      (typeof manifest.id === "string" && defaultSlotIds.has(manifest.id));
    if (!isDefaultActive) {
      continue;
    }

    for (const relCandidate of ["index.ts", "cli-metadata.ts", "src/cli-metadata.ts"]) {
      const candidatePath = path.join(extensionsDir, entry.name, relCandidate);
      if (!fs.existsSync(candidatePath)) {
        continue;
      }
      const src = fs.readFileSync(candidatePath, "utf8");
      if (!src.includes("registerCli")) {
        continue;
      }
      for (const cmdMatch of src.matchAll(/commands:\s*\[([^\]]+)\]/gs)) {
        for (const strMatch of cmdMatch[1].matchAll(/"([a-z0-9-]+)"/g)) {
          pluginCommands.push(strMatch[1]);
        }
      }
      for (const descMatch of src.matchAll(/descriptors:\s*\[([\s\S]*?)\]/gs)) {
        for (const nameMatch of descMatch[1].matchAll(/name:\s*"([a-z0-9-]+)"/g)) {
          pluginCommands.push(nameMatch[1]);
        }
      }
    }
  }

  return pluginCommands;
}

function extractCliCommands(monorepoRoot) {
  const coreSrc = readMonorepoFile(
    monorepoRoot,
    "src/cli/program/core-command-descriptors.ts",
  );
  const subSrc = readMonorepoFile(
    monorepoRoot,
    "src/cli/program/subcli-descriptors.ts",
  );
  const coreBlock = extractArrayBlock(coreSrc, "CORE_CLI_COMMAND_DESCRIPTORS", "] as const");
  const subBlock = extractArrayBlock(subSrc, "SUB_CLI_DESCRIPTORS", "] as const");

  const coreNames = [...coreBlock.matchAll(/name:\s*"([^"]+)"/g)].map((m) => m[1]);
  const subNames = [...subBlock.matchAll(/name:\s*"([^"]+)"/g)].map((m) => m[1]);
  const pluginNames = extractDefaultPluginCliCommands(monorepoRoot);
  return uniqueSorted([...coreNames, ...subNames, ...pluginNames]);
}

function extractSlashCommands(monorepoRoot) {
  const slashSrc = readMonorepoFile(monorepoRoot, "src/tui/slash-registry.ts");
  const block = extractArrayBlock(slashSrc, "COREBLOW_SLASH_COMMANDS", "];");
  const cmds = [...block.matchAll(/cmd:\s*"(\/[^"]+)"/g)].map((m) => m[1]);
  return uniqueSorted(cmds);
}

function extractWebUiTabs(monorepoRoot) {
  const navSrc = readMonorepoFile(monorepoRoot, "ui/src/ui/navigation.ts");
  const block = extractArrayBlock(navSrc, "TAB_GROUPS", "] as const;");
  const tabMatches = [...block.matchAll(/tabs:\s*\[([^\]]+)\]/gs)];
  const tabs = tabMatches.flatMap((m) =>
    [...m[1].matchAll(/"([^"]+)"/g)].map((inner) => inner[1]),
  );
  return uniqueSorted(tabs);
}

function extractMicrokernelServices(monorepoRoot) {
  const mkSrc = readMonorepoFile(monorepoRoot, "src/gateway/microkernel-services.ts");
  let fromGateway = [];
  if (mkSrc.includes("REQUIRED_MICROKERNEL_SERVICES")) {
    const block = extractArrayBlock(mkSrc, "REQUIRED_MICROKERNEL_SERVICES", "] as const");
    fromGateway = uniqueSorted([...block.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]));
  } else {
    fromGateway = uniqueSorted(
      [...mkSrc.matchAll(/registry\.register\(\s*"([^"]+)"/g)].map((m) => m[1]),
    );
  }

  const certRelPath = "src/infra/release/sovereign-release-certifier.ts";
  const certAbsPath = path.join(monorepoRoot, certRelPath);
  if (fs.existsSync(certAbsPath)) {
    const certSrc = fs.readFileSync(certAbsPath, "utf8");
    if (certSrc.includes("REQUIRED_MICROKERNEL_SERVICES")) {
      const certBlock = extractArrayBlock(
        certSrc,
        "REQUIRED_MICROKERNEL_SERVICES",
        "] as const",
      );
      const fromCert = uniqueSorted(
        [...certBlock.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]),
      );
      if (JSON.stringify(fromGateway) !== JSON.stringify(fromCert)) {
        throw new Error(
          `Microkernel service mismatch between src/gateway/microkernel-services.ts (${fromGateway.length}) and ${certRelPath} (${fromCert.length})`,
        );
      }
    }
  }
  return fromGateway;
}

function countDirMarkers(monorepoRoot, dirName, markerFile) {
  const baseDir = path.join(monorepoRoot, dirName);
  if (!fs.existsSync(baseDir)) {
    throw new Error(`Required monorepo directory not found: ${dirName}`);
  }
  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith(".") &&
        fs.existsSync(path.join(baseDir, entry.name, markerFile)),
    ).length;
}

function countPluginSdkSubpaths(monorepoRoot) {
  const pkg = JSON.parse(readMonorepoFile(monorepoRoot, "package.json"));
  const exportsObj = pkg.exports && typeof pkg.exports === "object" ? pkg.exports : {};
  return Object.keys(exportsObj).filter(
    (key) => key === "./plugin-sdk" || key.startsWith("./plugin-sdk/"),
  ).length;
}

export function buildSurfaceSnapshot(monorepoRoot) {
  const cliCommands = extractCliCommands(monorepoRoot);
  const slashCommands = extractSlashCommands(monorepoRoot);
  const webUiTabs = extractWebUiTabs(monorepoRoot);
  const microkernelServices = extractMicrokernelServices(monorepoRoot);
  const extensions = countDirMarkers(monorepoRoot, "extensions", "coreblow.plugin.json");
  const bundledSkills = countDirMarkers(monorepoRoot, "skills", "SKILL.md");
  const pluginSdkSubpaths = countPluginSdkSubpaths(monorepoRoot);

  const snapshot = {
    schemaVersion: 1,
    cliCommands,
    slashCommands,
    webUiTabs,
    microkernelServices,
    counts: {
      cliCommands: cliCommands.length,
      slashCommands: slashCommands.length,
      webUiTabs: webUiTabs.length,
      microkernelServices: microkernelServices.length,
      extensions,
      bundledSkills,
      pluginSdkSubpaths,
    },
  };

  for (const [key, val] of Object.entries(snapshot.counts)) {
    if (!Number.isInteger(val) || val <= 0) {
      throw new Error(`Snapshot denominator "${key}" must be a positive integer (got ${val})`);
    }
  }

  return snapshot;
}

function main() {
  const monorepoRoot = parseMonorepoPath(process.argv.slice(2));
  if (!fs.existsSync(monorepoRoot)) {
    console.error(`[sync-surface-snapshot] Monorepo directory not found: ${monorepoRoot}`);
    process.exit(1);
  }

  const snapshot = buildSurfaceSnapshot(monorepoRoot);
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(
    `[sync-surface-snapshot] Wrote ${path.relative(DOCS_REPO_ROOT, OUTPUT_PATH)} ` +
      `(cli=${snapshot.counts.cliCommands}, slash=${snapshot.counts.slashCommands}, ` +
      `tabs=${snapshot.counts.webUiTabs}, microkernel=${snapshot.counts.microkernelServices}, ` +
      `extensions=${snapshot.counts.extensions}, skills=${snapshot.counts.bundledSkills}, ` +
      `pluginSdk=${snapshot.counts.pluginSdkSubpaths})`,
  );
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isCli) {
  main();
}
