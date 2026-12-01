---
title: "Tutorial: Your First Extension"
description: Build a workspace extension under extensions/* with coreblow.plugin.json, package.json, local barrels, and @coreblow/plugin-sdk imports.
---

# Tutorial: Your First Extension

Scaffold a clean CoreBlow workspace extension following bundled package naming invariants and True Zero Gap SDK import boundaries.

## 1. Create `coreblow.plugin.json` and `package.json`

Inside a new folder (for example `my-metrics-extension/`), define its canonical manifest and install metadata:

```json
{
  "id": "my-metrics",
  "name": "My Metrics Extension",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {}
  }
}
```

Ensure runtime npm packages reside in `dependencies` and list `coreblow` only inside `peerDependencies` or `devDependencies` (never `workspace:*` in `dependencies`).

## 2. Implement Entry Point with `@coreblow/plugin-sdk`

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "my-metrics",
  register(api) {
    api.on("agent_end", async () => {
      api.logger.info("Agent turn recorded by my-metrics");
    });
  },
});
```

## 3. Link, Verify & Inspect

Run `coreblow plugins install --link ./my-metrics-extension` and `coreblow plugins doctor` to verify `0` `configSchema` warnings and clean SDK resolution.

## Related Documentation

- [Tutorial: Your First Plugin](/start/first-plugin)
- [Extension System Design](/design/extension-system)
- [Plugin SDK](/plugins/sdk)
