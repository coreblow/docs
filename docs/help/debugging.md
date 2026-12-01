---
title: Debugging Workflows
description: Enable scoped diagnostics flags, inspect Control UI logs, and isolate channel or provider bugs reproducibly
---

# Debugging Workflows

Systematic debugging techniques across the CoreBlow CLI, Gateway, channels, and extensions.

## 1. Narrow Debug Output Instead of Global Trace

Use `COREBLOW_LOG_LEVEL=debug` for short command runs, or enable narrow wildcard filters in `coreblow.json`:

```json5
{
  diagnostics: {
    enabled: true,
    flags: ["gateway.*", "telegram.http"],
  },
}
```

## 2. Reproduce Embedded vs. Gateway Behavior

Test standalone model/tool turns locally with `coreblow agent --local --message "ping" --json` to determine whether an issue originates inside the agent runtime or inside WebSocket/channel transport routing.

## 3. Capture Redacted Diagnostics Before Filing an Issue

```bash
coreblow doctor --json
coreblow channels status --probe --json
coreblow security audit --json
```

See [Logging Debugging](/debug/logging-debug), [Channel Debugging](/debug/channel-debug), and [Provider Debugging](/debug/provider-debug).
