---
title: Plugin Dependencies & Supply-Chain Policy
description: Runtime dependencies vs peerDependencies, avoiding workspace:* breakage, and dependency-denylist.ts enforcement in CoreBlow plugins.
---

# Plugin Dependencies & Supply-Chain Policy

CoreBlow enforces strict dependency hygiene so installed plugins stay portable under standalone `npm install --omit=dev` while blocking unsafe third-party packages.

## `dependencies` vs. `peerDependencies` Rules

When authoring a plugin `package.json`:

- Put third-party runtime packages used in production code inside **`dependencies`**.
- Keep `coreblow` inside **`peerDependencies` or `devDependencies`** — never put `workspace:*` in `dependencies` (npm installs break outside the monorepo; CoreBlow aliases `coreblow/plugin-sdk/*` at runtime).
- Never add extension-only libraries to the root monorepo `package.json`.

## Built-In Dependency Denylist (`src/plugins/dependency-denylist.ts`)

During installation and CoreHub policy audits, CoreBlow scans plugin manifests, `overrides`, and nested `node_modules` directories and rejects disallowed dependencies (`blockedInstallDependencyPackageNames`, including `plain-crypto-js`) before files commit atomically into `~/.coreblow/`:

```bash
# Audit installed plugins and dependencies
coreblow plugins doctor
coreblow security audit --deep
```

## Related Documentation

- [CoreHub Trust Model](/corehub/trust-model)
- [Tools & Security Scanning Guide](/tools-scanning-guide)
- [Plugin Development Guide](/plugin-development)
