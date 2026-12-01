---
title: Plugin SDK Migration (`coreblow/plugin-sdk/*`)
description: Upgrade plugin imports to narrow coreblow/plugin-sdk/* subpath exports and isolated runtime boundaries
---

# Plugin SDK Migration (`coreblow/plugin-sdk/*`)

CoreBlow exposes **`439` modular subpaths** under `coreblow/plugin-sdk/*` (such as `coreblow/plugin-sdk/core`, `coreblow/plugin-sdk/account-resolution`, `coreblow/plugin-sdk/setup`, and `coreblow/plugin-sdk/runtime-api`) to keep plugin bundles small and import boundaries strict.

## Checklist for Updating Imports

1. Replace deep core relative imports (`src/...` or `src/plugin-sdk-internal/...`) with documented `coreblow/plugin-sdk/<subpath>` entry points.
2. Inside an extension package itself, never self-import `coreblow/plugin-sdk/<own-id>` from production files—route internal imports through a local `./api.ts` or `./runtime-api.ts` barrel instead.
3. Never mix static `import ... from "x"` and dynamic `await import("x")` on the same module in production paths—extract dedicated `*.runtime.ts` boundaries when lazy loading is needed.

Verify compliance directly via:

```bash
pnpm check
```

## Related Pages

- [SDK Reference](/reference/sdk-reference) — Plugin SDK contract overview
- [Extension Migration](/migration/extension-migration) — Package & manifest updates
