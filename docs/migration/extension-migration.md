---
title: Extension Migration
description: Upgrade workspace and third-party extensions to coreblow.plugin.json manifests and narrow coreblow/plugin-sdk/* imports
---

# Extension Migration

Extensions under `extensions/*` and external packages on CoreHub follow strict manifest and import-boundary contracts enforced by CoreBlow CI.

## Key Requirements for Migrated Extensions

1. **Manifest (`coreblow.plugin.json`):** Keep the canonical `id`, package name (`@coreblow/<id>`), and `coreblow.install.npmSpec` aligned with declarative JSON Schema `configSchema`.
2. **Dependency Hygiene:** Declare extension-only runtime dependencies inside the extension's own `package.json` `dependencies` (never `workspace:*` in `dependencies`; list `coreblow` in `devDependencies` or `peerDependencies`).
3. **Subpath Imports Only:** Replace internal relative core imports (`../../src/...`) with public subpaths from `coreblow/plugin-sdk/<subpath>` plus local `./api.ts` or `./runtime-api.ts` barrels.

Run monorepo extension checks with:

```bash
node scripts/check-ecosystem-contracts.mjs --local-only
```

## Related Pages

- [SDK Migration](/migration/sdk-migration) — Adopting `439` modular `coreblow/plugin-sdk/*` subpaths
- [Extension Architecture](/design/extension-system) — Bundled vs. CoreHub extension contracts
