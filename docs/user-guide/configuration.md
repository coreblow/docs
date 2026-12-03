---
title: "Configuration Overview"
description: "Configure CoreBlow via coreblow.json, environment overrides, Gateway loopback/TLS bindings, agents.defaults.model chains, and Zod validation."
read_when:
  - Editing ~/.coreblow/coreblow.json safely with JSON5 and SecretRefs
---

# CoreBlow Gateway — Configuration Overview

CoreBlow validates configuration at startup using strict schemas (`src/config/`). An empty configuration `{}` boots safely on loopback port `19496` with default tool policies and offline-ready Cory memory.

## Configuration Resolution Order

CoreBlow resolves configuration from disk and environment overrides:

1. Explicit `COREBLOW_CONFIG_PATH` environment variable (if set).
2. `./coreblow.json` or JSON5 workspace configuration when targeted explicitly.
3. Default user config at `~/.coreblow/coreblow.json` (respecting `COREBLOW_HOME` / `COREBLOW_STATE_DIR`), with runtime overrides via `COREBLOW_*` environment variables.

## Minimal Production Configuration

```json5
{
  gateway: {
    port: 19496,
    bind: "loopback",
    auth: {
      mode: "token",
      token: "${COREBLOW_GATEWAY_TOKEN}"
    }
  },
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.4", "ollama/qwen3:32b"]
      }
    }
  },
  session: {
    dmScope: "per-channel-peer"
  }
}
```

## Validating and Applying Live Changes

Apply or validate changes safely without corrupting running Gateway daemons:

```bash
# Validate syntax and schema compliance
coreblow doctor

# Update configuration values from the CLI
coreblow config set gateway.port 19496
```

Over WebSocket or the Web Control UI `Config` tab, `config.schema`, `config.get`, `config.patch`, and `config.apply` update active settings with revision safety.

## Related Documentation

- [Configuration Reference](/reference/config)
- [Config Format Specification](/reference/config)
- [Environment Variables](/reference/config/environment-variables)
