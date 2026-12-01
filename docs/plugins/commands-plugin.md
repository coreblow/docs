---
title: Plugin Commands & CLI Registration
description: Register custom slash commands (registerCommand) and CLI subcommands cleanly via CoreBlowPluginApi.
---

# Plugin Commands & CLI Registration

Plugins can extend both interactive chat (`TUI`, Web Control UI `chat` autocomplete, and messaging channels) and the terminal `coreblow` CLI through `@coreblow/plugin-sdk`.

## Registering Interactive Slash Commands (`api.registerCommand`)

Commands registered with `api.registerCommand` appear dynamically in Gateway `commands.list` payloads alongside built-in `COREBLOW_SLASH_COMMANDS`:

```ts
import { definePluginEntry } from "coreblow/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "ops-helper",
  register(api) {
    api.registerCommand({
      name: "deploy-status",
      description: "Inspect recent rollout status cleanly.",
      acceptsArgs: true,
      handler: async (ctx) => ({
        text: `Checking target: ${ctx.args?.trim() || "default"}`,
      }),
    });
  },
});
```

## Registering Terminal CLI Subcommands

Channel and tooling plugins (such as voice-call or diagnostics extensions) can register terminal subcommands during plugin setup so operators run `coreblow <plugin-cmd>` cleanly without external wrapper scripts.

## Related Documentation

- [Slash Commands](/tools/slash-commands)
- [Plugin Lifecycle](/plugins/lifecycle)
- [Plugin API Reference](/reference/plugin-api)
