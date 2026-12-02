---
title: Plugin SDK Migration Guide
description: Migrate legacy extension imports cleanly to 439 @coreblow/plugin-sdk subpath exports, coreblow.plugin.json, and coreblow doctor checks.
---

# Plugin SDK Migration Guide

Upgrade older extensions and workspace packages to CoreBlow's current manifest and `@coreblow/plugin-sdk` isolation standards.

## Migration Checklist

1. **Standardize Manifest Name**: Rename any legacy plugin manifest to canonical `coreblow.plugin.json` matching your package `id` and npm spec (`@coreblow/<id>`).
2. **Enforce True Zero Gap Imports**: Replace relative `../../src/...` imports or internal paths with public `@coreblow/plugin-sdk` subpath imports (`coreblow/plugin-sdk/*` across `439` supported entry points). Add local `./api.ts` and `./runtime-api.ts` barrels inside extensions rather than self-importing `coreblow/plugin-sdk/<id>`.
3. **Fix `package.json` Dependencies**: Move runtime packages into `dependencies`, move `coreblow` to `peerDependencies` or `devDependencies`, and remove any `workspace:*` entries that break standalone `npm install --omit=dev`.
4. **Verify With CLI Doctor**:

```bash
coreblow doctor
coreblow plugins doctor
```

Resolve any `configSchema` warnings so every plugin validates cleanly with zero startup diagnostics.

## Related Documentation

- [Plugin SDK (`@coreblow/plugin-sdk`)](/plugins/sdk)
- [Extension System Design](/user-guide/mcp-and-plugins)
- [Extension Debugging](/getting-started/troubleshooting)
