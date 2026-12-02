---
title: Extension Format Reference
description: Canonical schemas for coreblow.plugin.json and extension package.json files across all 143 bundled extensions in CoreBlow.
---

# Extension Format Reference

Schema specification for `coreblow.plugin.json` and `package.json` inside CoreBlow workspace and CoreHub extensions.

## `coreblow.plugin.json` Schema

```json
{
  "id": "example-plugin",
  "name": "Example Plugin",
  "version": "1.0.0",
  "minGatewayVersion": "2.6.0",
  "capabilities": ["network"],
  "configSchema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "enabled": { "type": "boolean" }
    }
  }
}
```

## Extension `package.json` Requirements

```json
{
  "name": "@coreblow/example-plugin",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "zod": "^3.24.0"
  },
  "peerDependencies": {
    "coreblow": "*"
  },
  "coreblow": {
    "extensions": ["./index.ts"],
    "install": {
      "npmSpec": "@coreblow/example-plugin"
    }
  }
}
```

For repo-owned workspace extensions, `coreblow.plugin.json:id`, `extensions/<id>`, `@coreblow/<id>`, and `coreblow.install.npmSpec` remain aligned cleanly (`npm install --omit=dev` safe with zero `workspace:*` runtime dependencies).

## Related Documentation

- [Extension System Design](/user-guide/mcp-and-plugins)
- [Plugin Settings & configSchema](/plugins/settings)
- [Plugin Dependencies](/plugins/dependencies)
