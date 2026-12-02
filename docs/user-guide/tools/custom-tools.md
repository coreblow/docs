---
title: "Custom Tools Guide"
description: "Register policy-checked TypeBox tools via CoreBlowPluginApi, integrate with 3-Bridge Tool Search, and expose ${pluginId}__${toolName} over MCP."
read_when:
  - Registering custom TypeBox tools in plugins via api.registerTool
---

# Custom Tools Guide

Extend agents cleanly with custom domain tools packaged inside plugins (`extensions/*`) without modifying CoreBlow core engine files.

## Registering a Custom Tool (`api.registerTool`)

Import `definePluginEntry` cleanly from `@coreblow/plugin-sdk` and declare parameters with TypeBox JSON schemas:

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";
import { Type } from "typebox";

export default definePluginEntry({
  id: "inventory-tool",
  register(api) {
    api.registerTool({
      name: "inventory_lookup",
      label: "Inventory Lookup",
      description: "Query warehouse SKU stock counts cleanly.",
      parameters: Type.Object({
        sku: Type.String({ description: "Product SKU identifier" }),
      }),
      execute: async (_id, args) => ({
        content: [{ type: "text", text: `SKU ${args.sku}: in stock` }],
        details: { sku: args.sku, available: true },
      }),
    });
  },
});
```

## Policy, Middleware & MCP Integration

- **Tool Search & RBAC**: Custom tools integrate seamlessly with `tool_search`, `tool_describe`, and `tool_call` gated by `createToolSearchAuthorizer`.
- **Result Middleware & Redaction**: Outputs automatically pass through `SecretRedactor` and plugin tool-result middleware (`agent-tool-result-middleware.ts`).
- **MCP Export (`plugin-tools-serve`)**: External MCP clients receive collision-free `${pluginId}__${name}` tool identifiers (`inventory-tool__inventory_lookup`).

## Related Documentation

- [Tutorial: Your First Tool](/user-guide/tools-and-skills)
- [Tool Format Reference](/reference/formats/channels-extensions-tools)
- [Plugin SDK (`@coreblow/plugin-sdk`)](/developer-guide/plugins/sdk-and-subpaths)
