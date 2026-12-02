---
title: Web Control UI (14-Tab Browser Console)
description: Complete guide to CoreBlow's 14-tab Web Control UI served on port 18789 — Chat with Workspace Drawer, Overview with E-Stop and /goal, CoreHub, MCP, Skills, Config, Debug, and Logs.
read_when:
  - Navigating CoreBlow's browser control plane at http://127.0.0.1:18789
  - Using Workspace Drawer, inline tool approvals, /goal manager, or live RPC debugging
  - Configuring themes, locales, and Ed25519 device identities in the Control UI
---

# Web Control UI

The CoreBlow Web Control UI is a single-page browser console served directly by the running Gateway at `http://127.0.0.1:18789`.

## Opening & Authenticating Safely

```bash
coreblow dashboard
```

When opened with `?token=<token>` or `#token=<token>`, the UI persists the Gateway credential in browser storage (`coreblow.control.settings.v1`) and immediately clears the token parameter from the browser address bar so credentials do not remain in URL history or screenshots. Each browser generates a local Ed25519 device signing identity (`coreblow.control.device.ed25519.v1`) to authenticate WebSocket challenge handshakes.

## All 14 Console Tabs (`TAB_GROUPS`)

The sidebar organizes every operator workflow into **4 groups** and **14 tabs** defined in `ui/src/ui/navigation.ts`:

| Group | Tab Key | Tab Label | Key Operations & RPCs |
| --- | --- | --- | --- |
| **Chat** | `chat` | Chat | Streaming turns (`chat.send`, `chat.abort`), model dropdown (`models.list`), **Workspace Drawer**, `/` autocomplete, image paste (`5 MB` cap), `<think>` collapse, inline `tool-approval-modal` |
| **Control** | `overview` | Overview | Gateway `Online`/`Offline` status, `gatewayVersion`, **Emergency Stop (E-Stop)** (`POST /api/corehub/system/estop`), Runtime Posture chips (`dmScope`, `SQLite WAL + FTS5`, `AST Skill Guard`, `MCP Sovereign Bridge`), autonomous `/goal` drawer (`goals.list`, `goals.set`, `goals.cancel`) |
| **Control** | `sessions` | Sessions | Active sessions list (`sessions.list`), `per-channel-peer` transcripts, `sessions.compact`, `sessions.patch`, reset controls |
| **Control** | `channels` | Channels | Real-time adapter health (`channels.status`), WhatsApp Web QR linking, webhook readiness |
| **Control** | `models` | Models | Cloud & local catalog explorer (`models.list`), `autoDiscoverRuntimeEndpoints` (Ollama `11434`, vLLM, LM Studio), key pools (`/api/corehub/providers/pools` with `maskApiKey`) |
| **Control** | `mcp` | MCP | External stdio/HTTP MCP server manager (`/api/corehub/mcp/servers`), catalog installer (`installFromCatalog`), live schema probe (`probeMcpServer`) |
| **Control** | `usage` | Usage | Token metrics (`usage.status`, `usage.cost`), prompt cache read/write savings, `totalCostUsd` model attribution |
| **Control** | `cron` | Cron | Scheduled jobs table (`cron.add`, `cron.update`, `cron.run`, `cron.remove`) and execution logs |
| **Control** | `coreHub` | CoreHub | Sovereign Storefront (`/api/corehub/storefront`), consent approval (`/api/corehub/consent`), rollback (`/api/corehub/rollback`), checkpoints (`/api/corehub/checkpoints/rollback`), War Room rooms (`/api/corehub/war-room/rooms`), Cory wiki layers (`/api/cory/layers`) |
| **Agent** | `aiAgents` | AI Agents | Agent roster, workspace roots, bound channels, subagent policies |
| **Agent** | `skills` | Skills | Built-in/workspace/learned skills (`GET /api/corehub/skills/learned`), `AST Skill Guard` verification (`POST /api/corehub/skills/audit`), immutable `SKILL_LOCKED` toggles (`/api/corehub/skills/lock`) |
| **Settings** | `config` | Config | Schema-driven form and raw JSON editor (`config.schema`, `config.get`, `config.set`, `config.patch`, `config.apply`), `secrets.reload`, `gateway.restart.request` |
| **Settings** | `debug` | Debug | `hello-ok` snapshot inspector, interactive WebSocket RPC caller, live event stream (`tick`, `chat`, `agent`, `presence`, `cron`, `exec.approval.requested`) |
| **Settings** | `logs` | Logs | Cursor-paginated structured JSONL stream (`logs.tail`) with level filters (`debug`, `info`, `warn`, `error`, `fatal`) |

## Signature Chat & Operator Workflows

- **Workspace Drawer (`workspace.files` & `workspace.read`)**: Collapsible right pane listing workspace files cleanly (`WORKSPACE_LIST_MAX_ENTRIES = 120`, `WORKSPACE_LIST_MAX_DEPTH = 2`, automatically skipping `.git`, `node_modules`, `dist`, `.DS_Store`, `.cache`, and symlinks) with containment-checked previews capped at `64 KB` (`WORKSPACE_PREVIEW_MAX_BYTES`).
- **Slash & Skill Autocomplete (`commands.list`)**: Typing `/` merges built-in browser slash commands with live Gateway commands and enabled skills (`{ surface: "web", includeSkills: true }`).
- **Global Command Palette (`Cmd+K` / `Ctrl+K`) & Themes**: Jump between tabs or sessions instantly and switch UI themes (`core`, `obsidian`, `coredash`), polarity, and locale.

## Auth & WebSocket Troubleshooting (`Failure -> Recovery`)

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Console stays `Gateway: Offline` | Gateway daemon stopped or WebSocket URL/port mismatch | Verify Gateway on port `18789` with `coreblow gateway status`, then click Reconnect |
| HTTP `403 Forbidden` on WebSocket upgrade | Browser origin not matching loopback or `gateway.controlUi.allowedOrigins` | Add your Control UI hostname to `gateway.controlUi.allowedOrigins` and restart Gateway |
| Missing/stale device pairing or auth `401` | Expired `COREBLOW_GATEWAY_TOKEN` or unapproved browser Ed25519 device | Reopen via `coreblow dashboard` and approve pending device requests with `coreblow devices` |
| Static UI assets report missing (`dist/control-ui`) | Running from an unbuilt source checkout | Build the Control UI bundle in a source checkout — see [Web UI Development](/developer-guide/web-ui-development) |

## Related Documentation

- [Gateway Architecture & Lifecycle](/user-guide/gateway)
- [CoreFlow Orchestration & Microkernel](/user-guide/coreflow-microkernel)
- [Web UI Development (Source Builds & HMR)](/developer-guide/web-ui-development)
- [WebSocket & REST API Reference](/reference/api/websocket-and-rest)
