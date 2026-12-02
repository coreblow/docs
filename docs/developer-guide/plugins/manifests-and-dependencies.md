---
title: "Plugin Dependencies, Versioning & Supply-Chain Policy"
description: "Separate runtime dependencies from peerDependencies (zero workspace:* in deps), enforce dependency-denylist checks, and declare minGatewayVersion."
read_when:
  - Adding third-party npm packages to an extension without breaking npm install --omit=dev
  - Versioning plugin releases cleanly for CoreHub
---

# Plugin Dependencies, Versioning & Supply-Chain Policy

Separate runtime dependencies from peerDependencies (zero workspace:* in deps), enforce dependency-denylist checks, and declare minGatewayVersion.

## Plugin Dependencies & Supply-Chain Policy

CoreBlow enforces strict dependency hygiene so installed plugins stay portable under standalone `npm install --omit=dev` while blocking unsafe third-party packages.

### `dependencies` vs. `peerDependencies` Rules

When authoring a plugin `package.json`:

- Put third-party runtime packages used in production code inside **`dependencies`**.
- Keep `coreblow` inside **`peerDependencies` or `devDependencies`** — never put `workspace:*` in `dependencies` (npm installs break outside the monorepo; CoreBlow aliases `coreblow/plugin-sdk/*` at runtime).
- Never add extension-only libraries to the root monorepo `package.json`.

### Built-In Dependency Denylist (`src/plugins/dependency-denylist.ts`)

During installation and CoreHub policy audits, CoreBlow scans plugin manifests, `overrides`, and nested `node_modules` directories and rejects disallowed dependencies (`blockedInstallDependencyPackageNames`, including `plain-crypto-js`) before files commit atomically into `~/.coreblow/`:

```bash
# Audit installed plugins and dependencies
coreblow plugins doctor
coreblow security audit --deep
```

## Plugin Versioning, minGatewayVersion & Rollback

CoreBlow enforces semantic versioning (`semver`) and compatibility gates across bundled extensions (`extensions/*`) and CoreHub packages (`src/plugins/app-store-contract.ts`).

### Version Compatibility Contracts (`CoreHubAppManifest`)

Every packaged release declares:

- `version`: Semantic version string (`major.minor.patch`).
- `minGatewayVersion`: Minimum CoreBlow Gateway runtime required before activation proceeds cleanly.
- `integrity`: Exact `sha256-...` digest covering the distributed archive.
- `hotReloadSafe`: Indicates whether new versions can swap live in memory or require a controlled daemon restart.

### Safe Upgrades & Instant Rollback

1. New versions download and extract into isolated staging (`~/.coreblow/tmp/<uuid>`) for checksum and dependency-denylist inspection before swapping the active directory.
2. If an upgrade introduces runtime regressions or fails validation checks, invoke `rollbackPlugin` (`POST /api/corehub/rollback`) or inspect CoreHub version manifests (`/corehub/versions-and-artifacts`) to revert cleanly to the previous verified release.

## Related Documentation

- [CoreHub Trust & Artifacts](/integrations/plugins/corehub-trust-and-artifacts)
- [Plugin Authoring Overview](/developer-guide/plugins/overview)
