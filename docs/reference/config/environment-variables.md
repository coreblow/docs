---
title: "Environment Variables"
description: "CoreBlow runtime environment variables controlling state directories, config paths, Gateway tokens, Kanban worker pinning, and Nix/CI behavior."
read_when:
  - Configuring COREBLOW_STATE_DIR, COREBLOW_GATEWAY_TOKEN, or HTTP proxies via env vars
---

# Environment Variables

CoreBlow supports clean environment overrides for containerized deployments, isolated dev profiles, headless CI automation, and worker process pinning.

## Core Paths & Runtime Mode Variables

| Variable | Purpose |
| :--- | :--- |
| `COREBLOW_HOME` | Overrides the effective home directory used when locating `~/.coreblow` |
| `COREBLOW_STATE_DIR` | Overrides the mutable state directory (`~/.coreblow`) holding sessions, Cory DB, and logs |
| `COREBLOW_CONFIG_PATH` | Points explicitly to an alternate `coreblow.json` configuration file |
| `COREBLOW_NIX_MODE` | Set to `1` when managed declaratively under Nix (disables auto-installers) |
| `COREBLOW_ALLOW_MULTI_GATEWAY` | Allows secondary isolated Gateway instances alongside a running daemon |
| `COREBLOW_CLI` | Automatically set to `1` inside CoreBlow CLI subprocess execution contexts |

## Authentication, Hooks & Kanban Pinning

| Variable | Purpose |
| :--- | :--- |
| `COREBLOW_GATEWAY_TOKEN` | Shared Bearer/WebSocket token interpolated cleanly into `gateway.auth.token` |
| `COREBLOW_HOOKS_TOKEN` | Token authenticating inbound HTTP webhooks under `/hooks/*` |
| `COREBLOW_KANBAN_DB` | Pins a dispatched CoreFlow worker strictly to one SQLite Kanban board database |
| `COREBLOW_KANBAN_TASK` | Pins the active task ID inside a CoreFlow worker (requires `COREBLOW_KANBAN_DB`) |

## Proxy & Network Variables

Standard `HTTPS_PROXY`, `HTTP_PROXY`, and `NO_PROXY` variables govern outbound provider traffic while keeping loopback targets direct.

## Related Documentation

- [Configuration Overview](/user-guide/configuration)
- [Config Format Specification](/reference/config)
- [Proxy Configuration](/user-guide/gateway/proxy-config)
