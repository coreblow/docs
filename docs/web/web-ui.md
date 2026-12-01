---
title: Web Control UI
description: Browser-based CoreBlow Control UI served on port 18789 — complete 14-tab navigation, Ed25519 authentication, theme switcher, and command palette.
---

# Web Control UI

The CoreBlow Web Control UI is a standalone browser control console bundled under `dist/control-ui/` (`pnpm ui:build` or `pnpm ui:dev` for live Vite HMR) and served directly by the Gateway on `http://127.0.0.1:18789`.

## Opening & Authenticating Safely

Launch the dashboard directly from the terminal or open a tokenized URL cleanly:

```bash
# Open the Web Control UI with your configured gateway token
coreblow dashboard
```

When you visit `http://127.0.0.1:18789/?token=<token>` (or `#token=<token>`), the UI parses your Gateway token into `localStorage` (`coreblow.control.settings.v1`) and immediately strips `?token=` / `#token=` from the address bar via `history.replaceState` (`stripQueryTokenFromLocation`) so credentials never linger in screenshots or browser history.

Each browser generates an Ed25519 device identity in `localStorage` (`coreblow.control.device.ed25519.v1`) to sign the v3 `connect` WebSocket challenge frame cleanly before receiving `hello-ok`.

## Complete 14-Tab Console Navigation (`TAB_GROUPS`)

Every area of the Gateway control plane maps directly to the 14 primary tabs in `TAB_GROUPS`:

| Tab Key | Label | Purpose |
| :--- | :--- | :--- |
| `chat` | Chat | Interactive streaming chat, model picker, Workspace Drawer, slash autocomplete, inline approvals |
| `overview` | Overview | Runtime health, Emergency Stop, Runtime Posture chips, locale switcher, `/goal` manager |
| `sessions` | Sessions | Active session transcripts, `per-channel-peer` scopes, compact/patch/reset controls |
| `channels` | Channels | Channel adapter login, connection health, and per-account status |
| `models` | Models | Provider model explorer, capability matrix, and fallback routing |
| `mcp` | MCP | External MCP server installation, health probes, and stdio/SSE configuration |
| `usage` | Usage | Token consumption, cache savings, cost breakdown, and model trends |
| `cron` | Cron | Scheduled jobs, manual triggers, and execution run history |
| `coreHub` | CoreHub | Sovereign App Storefront, consent gates, War Room, and Cory memory inspection |
| `aiAgents` | AI Agents | Agent profiles, identity files, workspace roots, and subagent tools |
| `skills` | Skills | Skill browser, `AST Skill Guard` verification, and enablement toggles |
| `config` | Config | Schema-driven JSON/form editor backed by `config.get` and `config.apply` |
| `debug` | Debug | Live `hello-ok` inspector, raw WebSocket RPC runner, and event monitor |
| `logs` | Logs | Cursor-paginated structured Gateway JSONL log stream (`logs.tail`) |

## Global Chrome, Themes & `⌘K` Command Palette

- **Live Gateway Controls**: Displays live `gatewayVersion` synced from `hello-ok`, connection badge (`Gateway: Online` / `Gateway: Offline`), quick **Restart** (`gateway.restart.request`), and **Update** (`update.run`) controls.
- **Themes**: Switch between `core`, `obsidian`, and `coredash` themes with automatic or manual light/dark polarity.
- **Command Palette (`⌘K`)**: Jump immediately to any tab, session, or action from the keyboard.

## Related Documentation

- [Chat Interface](/web/chat-interface)
- [Web Dashboard](/web/dashboard)
- [Settings & Config UI](/web/settings-web)
