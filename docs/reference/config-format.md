---
title: Config Format Specification
description: JSON5 syntax, environment substitution (${VAR}), strict schema validation, and Gateway config RPCs in CoreBlow.
---

# Config Format Specification

CoreBlow configuration files (`~/.coreblow/coreblow.json` or `COREBLOW_CONFIG_PATH`) accept standard JSON and **JSON5** (trailing commas, single/double quotes, comments), validated strictly against schemas in `src/config/`.

## Secret & Environment Interpolation (`${VAR}`)

Avoid committing plaintext credentials inside configuration files by referencing environment variables cleanly with `${ENV_VAR}` syntax:

```json5
{
  // Comments are supported cleanly in coreblow.json
  gateway: {
    port: 18789,
    bind: "loopback",
    auth: {
      mode: "token",
      token: "${COREBLOW_GATEWAY_TOKEN}",
    },
  },
}
```

Gateway startup and `secrets.reload` resolve `${...}` expressions automatically from process environment and configured secret providers.

## Validation Rules & Live RPC Mutations

- Unrecognized top-level keys or invalid field types fail strict schema checks (`coreblow doctor`) before partial settings can corrupt a running Gateway.
- Interactive mutations through Web Control UI `Config` tab or CLI (`coreblow config set`, `config.patch`, `config.apply`) validate the resulting document against `config.schema` and verify base-revision hashes before atomic disk write.

## Related Documentation

- [Configuration Overview](/configuration)
- [Configuration Reference](/reference/config-reference)
- [Environment Variables](/reference/env-vars)
