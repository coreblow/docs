---
title: Plugin SDK (@coreblow/plugin-sdk)
description: True Zero Gap isolation barrier across 439 coreblow/plugin-sdk/* subpath exports, local api.ts/runtime-api.ts barrels, and zero internal imports.
---

# Plugin SDK (`@coreblow/plugin-sdk`)

The **`@coreblow/plugin-sdk`** package (`src/plugin-sdk/`, `packages/plugin-sdk/`) defines CoreBlow's strict public boundary — exposing **`439` subpath exports** (`coreblow/plugin-sdk/*`) while preventing plugins from coupling directly to internal core monorepo source files.

## True Zero Gap Import Boundary Rules

1. **Public subpath surface**: Extension production code imports typed contracts, channel helpers, config schemas, and runtime utilities exclusively via `coreblow/plugin-sdk/<subpath>`.
2. **No internal monorepo leaks**: Never import core `src/**`, `src/plugin-sdk-internal/**`, or sibling `extensions/*/src/**` directly in extension production files.
3. **No self-subpath loops**: Inside `extensions/<id>`, expose internal shared code through local `./api.ts` and `./runtime-api.ts` barrels instead of importing `coreblow/plugin-sdk/<id>` recursively.

## Example Registration Entry Point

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

## Related Documentation

- [SDK Reference](/reference/sdk-reference)
- [Types Reference](/reference/types-reference)
- [Plugin Development Guide](/plugin-development)
