---
title: Web Control UI (14-Tab Browser Console)
description: Complete guide to CoreBlow's 14-tab Web Control UI served on port 18789 — Chat with Workspace Drawer, Overview with E-Stop and /goal, CoreHub, MCP, Skills, Config, Debug, and Logs.
read_when:
  - Navigating CoreBlow's browser control plane at http://127.0.0.1:18789
  - Using Workspace Drawer, inline tool approvals, /goal manager, or live RPC debugging
  - Configuring themes, locales, and Ed25519 device identities in the Control UI
---

# Web Control UI

CoreBlow bundles a standalone single-page browser console under `dist/control-ui/` (`pnpm ui:build`, or `pnpm ui:dev` for Vite HMR) and serves it directly from the Gateway at `http://127.0.0.1:18789`.

## Opening & Authenticating Securely

```bash
coreblow dashboard
```

When opened with `?token=<token>` or `#token=<token>`, the UI persists the token in `localStorage` (`coreblow.control.settings.v1`) and immediately strips the token parameter from `window.location` via `history.replaceState` (`stripQueryTokenFromLocation`) so credentials never remain visible in browser history or screenshots. Each browser generates a local Ed25519 signing identity (`coreblow.control.device.ed25519.v1`) to authenticate WebSocket v3 `connect` challenges cleanly.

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
- **Slash & Skill Autocomplete (`commands.list`)**: Typing `/` merges `FALLBACK_WEB_SLASH_COMMANDS` with Gateway commands and enabled skills (`{ surface: "web", includeSkills: true }`).
- **Global Command Palette (`Cmd+K` / `Ctrl+K`) & Themes**: Jump between tabs or sessions instantly and switch UI themes (`core`, `obsidian`, `coredash`), polarity, and locale.

## Related Documentation

- [Gateway Architecture & Lifecycle](/user-guide/gateway)
- [CoreFlow Orchestration & Microkernel](/user-guide/coreflow-microkernel)
- [WebSocket API Reference](/api/websocket-api)
