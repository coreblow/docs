---
title: Gateway Control Plane Architecture
description: How the CoreBlow Gateway coordinates WebSocket JSON-RPC v3, HTTP endpoints, 12-service lifecycle, message pipelines, and diagnostics on port 19496.
read_when:
  - Understanding how the CoreBlow Gateway control plane operates
  - Debugging Gateway startup, WebSocket handshakes, or message pipeline routing
---

# Gateway Control Plane Architecture

The **CoreBlow Gateway** is the long-running local control plane hosting the **12-service microkernel**, WebSocket JSON-RPC v3 protocol, OpenAI-compatible HTTP routes, built-in 14-tab Web Control UI, Cron 24/7 scheduler, and all active channel monitors behind a single multiplexed port (**`19496`** native default; **`3000`** in `docker-compose.yml`).

## Unified Single-Port Multiplexing (`19496`)

| Surface | Path / Protocol | Scope / Access |
| --- | --- | --- |
| **Web Control UI** | `GET /` (`19496`) | Token / trusted-proxy authenticated browser SPA |
| **WebSocket Control Plane** | `ws://127.0.0.1:19496` | Typed JSON-RPC frames (`hello-ok`, `chat.*`, `sessions.*`, `goals.*`, `cron.*`, `nodes.*`, `logs.tail`) |
| **OpenAI-Compatible HTTP** | `POST /v1/chat/completions`, `GET /v1/models` | Bearer token (`COREBLOW_GATEWAY_TOKEN`) |
| **Direct Tool Invocation** | `POST /tools/invoke` | Bearer token + active agent/sandbox tool policy |
| **Liveness Probe** | `GET /healthz`, `GET /api/status` | Local/orchestrator healthcheck |
| **Plugin Webhooks** | Exact paths (`extensions/webhooks`, channels) | Shared secret / platform HMAC signature (`auth: "plugin"`) |

## End-to-End Message & Data Flow

1. **Ingress Guard:** External messages pass DM Pairing Guard, sender allowlists, and `ChannelSecurityGuard` (`30` msg/min, `32 KiB`, spam window, prompt-injection scan).
2. **Route & Binding Match:** `resolveAgentRoute` evaluates static `bindings[]` (`binding.peer` → `binding.peer.parent` → `binding.guild+roles` → `binding.guild` → `binding.team` → `binding.account` → `binding.channel` → `default`) or active `ThreadBindingRegistry` links.
3. **Queue & Debounce Serialization:** Rapid plain text turns coalesce inside `createChannelInboundDebouncer`, keeping control commands (`/stop`, `/new`) and media unbuffered, then serialize into lane-isolated runs (`CommandLane`).
4. **Execution & Egress Delivery:** `CognitiveCoordinator` executes inference/tools cleanly and routes streamed replies back via `OriginatingChannel`, `OriginatingTo`, and `MessageThreadId`.

## Core CLI Lifecycle (`coreblow gateway`)

```bash
coreblow gateway run          # Run foreground in current terminal
coreblow gateway status       # Check daemon state, bind, and health
coreblow gateway restart      # Clean restart (drains topological services in reverse)
coreblow logs --follow        # Tail live Gateway JSONL logs
```

## Gateway Deep Dives

- [Gateway Configuration, Binding & Rate Limits](/user-guide/gateway/configuration)
- [Remote Access, Discovery & Tailscale](/user-guide/gateway/remote-and-tailscale)
- [Gateway Auth & Trusted Proxy Mode](/user-guide/gateway/trusted-proxy-auth)
- [HTTP Endpoints, OpenAI Compatibility & Webhooks](/user-guide/gateway/http-and-openai-api)
- [Web Control UI (All 14 Tabs)](/user-guide/web-control-ui)
