---
title: Plugin Settings & configSchema
description: Configure plugin entries under plugins.entries in coreblow.json, define strict configSchema validation, and support hotReloadSafe updates.
---

# Plugin Settings & `configSchema`

CoreBlow plugins accept strongly typed operator configuration nested under `plugins.entries.<pluginId>.config` in `~/.coreblow/coreblow.json`, validated at load time against the plugin's `configSchema`.

## Manifest `configSchema` Example

```json
{
  "id": "acme-audit",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "hotReloadSafe": true,
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "enabled": { "type": "boolean" },
      "endpoint": { "type": "string" }
    }
  }
}
```

## Runtime Configuration in `coreblow.json`

```json5
{
  plugins: {
    entries: {
      "acme-audit": {
        enabled: true,
        config: {
          endpoint: "https://logs.example.com/ingest"
        }
      }
    }
  }
}
```

Plugins declaring `"hotReloadSafe": true` pick up validated `config.apply` / storefront updates cleanly without requiring a full Gateway process restart.

## Related Documentation

- [Extension Format Reference](/reference/extension-format)
- [Configuration Overview](/configuration)
- [Plugin API Reference](/reference/plugin-api)
