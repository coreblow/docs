---
title: "Configuration Schema & JSON5 Specification"
description: "Top-level coreblow.json configuration sections, `${ENV_VAR}` SecretRef syntax, schema validation, and live Gateway RPC mutations."
read_when:
  - Looking up top-level coreblow.json keys or SecretRef syntax
  - Validating config changes safely with coreblow config validate
---

# Configuration Schema & JSON5 Specification

Top-level coreblow.json configuration sections, `${ENV_VAR}` SecretRef syntax, schema validation, and live Gateway RPC mutations.

## Configuration Reference

Reference guide to top-level configuration sections in `~/.coreblow/coreblow.json`.

### Top-Level Configuration Sections

| Section | Purpose | Key Defaults |
| :--- | :--- | :--- |
| `gateway` | Control-plane HTTP/WS server, bind address, auth, `trustedProxies`, `controlUi.allowedOrigins` | `port: 18789`, `bind: "loopback"` |
| `agents` | Model primary/fallbacks, workspace paths, timezones (`userTimezone`), per-agent overrides | Default agent + `per-channel-peer` safety |
| `session` | DM scope isolation (`dmScope`), reset/compaction behavior | `dmScope: "per-channel-peer"` |
| `tools` | Tool profiles, `exec` approvals, `agentToAgent` (A2A) allowlists, web tool SSRF bounds | Least-privilege defaults |
| `sandbox` | Container/Seatbelt/Bubblewrap/MicroVM execution modes, workspace access, network posture | `mode: "off"` |
| `hooks` | Inbound webhook ingestion (`/hooks/wake`, `/hooks/agent`, custom mappings) | Header-only auth required |
| `channels` | Built-in and extension messaging channel credentials & DM allowlists | Disabled until configured |
| `cron` | Scheduled job persistence and retry policy | Stored under `~/.coreblow/` |
| `plugins` | Extension entries (`coreblow.plugin.json`), load paths, and slot configuration | Verified manifests only |

### Quick Inspection Commands

```bash
# Print resolved configuration value safely
coreblow config get gateway.port

# Run full config + environment health check
coreblow doctor
```

## Config Format Specification

CoreBlow configuration files (`~/.coreblow/coreblow.json` or `COREBLOW_CONFIG_PATH`) accept standard JSON and **JSON5** (trailing commas, single/double quotes, comments), validated strictly against schemas in `src/config/`.

### Secret & Environment Interpolation (`${VAR}`)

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

### Validation Rules & Live RPC Mutations

- Unrecognized top-level keys or invalid field types fail strict schema checks (`coreblow doctor`) before partial settings can corrupt a running Gateway.
- Interactive mutations through Web Control UI `Config` tab or CLI (`coreblow config set`, `config.patch`, `config.apply`) validate the resulting document against `config.schema` and verify base-revision hashes before atomic disk write.

## Related Documentation

- [Environment Variables Reference](/reference/config/environment-variables)
- [Configuration Overview](/user-guide/configuration)
