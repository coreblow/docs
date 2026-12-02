---
title: "Plugin SDK (coreblow/plugin-sdk/*) & 439 Subpaths"
description: "Use versioned coreblow/plugin-sdk/* subpath exports and local api.ts/runtime-api.ts barrels with zero internal src/ coupling."
read_when:
  - Importing @coreblow/plugin-sdk safely in extension production code
  - Migrating older extensions onto narrow coreblow/plugin-sdk/* subpaths
---

# Plugin SDK (coreblow/plugin-sdk/*) & 439 Subpaths

Use versioned coreblow/plugin-sdk/* subpath exports and local api.ts/runtime-api.ts barrels with zero internal src/ coupling.

## Plugin SDK (@coreblow/plugin-sdk)

The **`@coreblow/plugin-sdk`** package (`src/plugin-sdk/`, `packages/plugin-sdk/`) defines CoreBlow's strict public boundary — exposing **`439` subpath exports** (`coreblow/plugin-sdk/*`) while preventing plugins from coupling directly to internal core monorepo source files.

### True Zero Gap Import Boundary Rules

1. **Public subpath surface**: Extension production code imports typed contracts, channel helpers, config schemas, and runtime utilities exclusively via `coreblow/plugin-sdk/<subpath>`.
2. **No internal monorepo leaks**: Never import core `src/**`, `src/plugin-sdk-internal/**`, or sibling `extensions/*/src/**` directly in extension production files.
3. **No self-subpath loops**: Inside `extensions/<id>`, expose internal shared code through local `./api.ts` and `./runtime-api.ts` barrels instead of importing `coreblow/plugin-sdk/<id>` recursively.

### Example Registration Entry Point

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "acme-telemetry",
  register(api) {
    api.on("agent_end", async (event) => {
      api.logger.info(`Run finished: ${event.runId ?? "unknown"}`);
    });
  },
});
```

Run `coreblow plugins doctor` to verify SDK subpath resolution and `configSchema` compliance during local development.

## Plugin SDK Migration Guide

Upgrade older extensions and workspace packages to CoreBlow's current manifest and `@coreblow/plugin-sdk` isolation standards.

### Migration Checklist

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

- [SDK & Types Reference](/reference/api/cli-and-sdk)
- [Plugin Authoring Overview](/developer-guide/plugins/overview)
