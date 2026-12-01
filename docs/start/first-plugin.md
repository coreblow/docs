---
title: "Tutorial: Your First Plugin"
description: Step-by-step guide to creating a CoreBlow plugin that registers a native tool, slash command, and lifecycle hook cleanly.
---

# Tutorial: Your First Plugin

Create a standalone CoreBlow plugin that registers a custom agent tool, a slash command, and a structured lifecycle hook in three steps.

## 1. Scaffold Manifest & Entry File

Create `coreblow.plugin.json` declaring `id`, `version`, `minGatewayVersion`, `capabilities`, and `configSchema`:

```json
{
  "id": "hello-notes",
  "name": "Hello Notes Plugin",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "capabilities": ["filesystem"],
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {}
  }
}
```

## 2. Register Tool & Slash Command via `definePluginEntry`

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "hello-notes",
  register(api) {
    api.registerCommand({
      name: "hello-note",
      description: "Print a quick confirmation note in chat.",
      handler: async () => ({ text: "Hello from hello-notes plugin!" }),
    });
  },
});
```

## 3. Install, Consent & Verify

Install locally with `coreblow plugins install --link ./hello-notes`, grant `filesystem` consent (`coreblow plugins consent hello-notes --grant filesystem`), and confirm readiness via `coreblow plugins doctor`.

## Related Documentation

- [Plugin Development Guide](/plugin-development)
- [Plugin SDK](/plugins/sdk)
- [Plugin Permissions & Consent](/plugins/permissions)
