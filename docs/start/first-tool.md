---
title: "Tutorial: Your First Tool"
description: Author, register, test, and expose a custom TypeBox agent tool inside a CoreBlow plugin and over MCP stdio.
---

# Tutorial: Your First Tool

Create a policy-governed custom agent tool inside a CoreBlow plugin and test it both interactively and via `POST /tools/invoke`.

## 1. Define a TypeBox Schema and `execute` Handler

Inside your plugin entry (`index.ts`), import `definePluginEntry` cleanly from `@coreblow/plugin-sdk`:

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";
import { Type } from "typebox";

export default definePluginEntry({
  id: "build-info",
  register(api) {
    api.registerTool({
      name: "git_revision_note",
      label: "Git Revision Note",
      description: "Return a concise formatted release stamp.",
      parameters: Type.Object({
        component: Type.String({ description: "Component name" }),
      }),
      execute: async (_id, args) => ({
        content: [{ type: "text", text: `Component ${args.component} verified.` }],
        details: { component: args.component },
      }),
    });
  },
});
```

## 2. Install & Verify Policy Visibility

Link the plugin (`coreblow plugins install --link ./build-info`), confirm `tools.effective` visibility via the Gateway, and remember CoreBlow exports plugin tools to external MCP clients as `build-info__git_revision_note`.

## Related Documentation

- [Custom Tools Guide](/tools/custom-tools)
- [Tool Format Reference](/reference/tool-format)
- [Tutorial: Your First Plugin](/start/first-plugin)
