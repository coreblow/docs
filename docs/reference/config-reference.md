---
title: Configuration Reference
description: Complete key-by-key reference for gateway, agents, session, sandbox, tools, hooks, channels, memory, and plugins in coreblow.json.
---

# Configuration Reference

Reference guide to top-level configuration sections in `~/.coreblow/coreblow.json`.

## Top-Level Configuration Sections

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

## Quick Inspection Commands

```bash
# Print resolved configuration value safely
coreblow config get gateway.port

# Run full config + environment health check
coreblow doctor
```

## Related Documentation

- [Configuration Overview](/configuration)
- [Config Format Specification](/reference/config-format)
- [Environment Variables](/reference/env-vars)
