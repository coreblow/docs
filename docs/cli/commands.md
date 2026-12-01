---
title: CLI Commands Reference
description: Complete alphabetical index of all 59 active CoreBlow CLI commands aligned with coreblow --help.
---

# CLI Commands Reference

Complete alphabetical reference for all **59** active root CLI commands in CoreBlow v2.6.0 (`57` descriptor-registered commands plus `browser` and `memory` registered by default-active bundled plugins). Run `coreblow <command> --help` for full subcommand trees and flags.

## Root Usage

```bash
coreblow [options] [command]
```

## All 59 Active Commands

| Command | Category | Description |
| --- | --- | --- |
| [`acp`](/cli/acp) | CoreFlow & Extensibility | Run Agent Control Protocol tools and interactive client backed by the Gateway |
| [`agent`](/cli/agent) | Chat & Agents | Run one agent turn through the Gateway or local embedded runtime |
| [`agents`](/cli/agents) | Chat & Agents | Manage isolated agents, workspaces, identities, and routing bindings |
| [`approvals`](/cli/approvals) | Security & Governance | Manage exec approvals and per-agent allowlists |
| [`auth`](/cli/auth) | Setup & Auth | Manage API credential authentication for AI providers |
| [`backup`](/cli/backup) | Maintenance | Create and verify local backup archives for CoreBlow state |
| [`bots`](/cli/bots) | Channels | Manage 24/7 bot messaging channels and loop protection |
| [`browser`](/cli/browser) | Extensibility | Control CoreBlow's dedicated Chrome/Chromium automation runtime |
| [`channels`](/cli/channels) | Channels | Manage connected chat channels and accounts |
| [`chat`](/cli/chat) | Chat & Agents | Start an interactive chat session (Ink TUI, `--simple` REPL, or `--go` companion) |
| [`commitments`](/cli/commitments) | CoreFlow & Automation | List and dismiss tracked autonomous agent commitments |
| [`completion`](/cli/completion) | Setup & Auth | Generate or install shell completion scripts |
| [`config`](/cli/config) | Setup & Auth | Non-interactive config helpers (`get`, `set`, `unset`, `file`, `schema`, `validate`) |
| [`configure`](/cli/configure) | Setup & Auth | Interactive configuration wizard for credentials, channels, Gateway, and defaults |
| [`corebot`](/cli/corebot) | Compatibility | Legacy `corebot` command aliases retained for backwards compatibility |
| [`crestodian`](/cli/crestodian) | Setup & Auth | Ring-zero setup and typed configuration repair helper |
| [`cron`](/cli/cron) | CoreFlow & Automation | Manage scheduled cron jobs via the Gateway scheduler |
| [`daemon`](/cli/daemon) | Compatibility | Legacy Gateway service alias (prefer `coreblow gateway`) |
| [`dashboard`](/cli/dashboard) | Gateway & Ops | Open the Web Control UI with your current Gateway token |
| [`desktop`](/cli/desktop) | Chat & Agents | Launch CoreBlow Studio Desktop with optional session handoff |
| [`devices`](/cli/devices) | Nodes & Pairing | Manage device pairing and rotate/revoke Gateway auth tokens |
| [`directory`](/cli/directory) | Channels | Look up self, peer, and group IDs for supported chat channels |
| [`dns`](/cli/dns) | Gateway & Ops | Set up CoreDNS helpers for wide-area Tailscale DNS-SD discovery |
| [`docs`](/cli/docs) | Setup & Auth | Search the live CoreBlow documentation from the terminal |
| [`doctor`](/cli/doctor) | Maintenance | Run health checks, `--net` RTT probes, and quick repairs |
| [`export-trajectory`](/cli/export-trajectory) | Security & Governance | Export a signed session execution trajectory bundle |
| [`flows`](/cli/flows) | CoreFlow & Automation | Inspect and cancel CoreFlow TaskFlows |
| [`gateway`](/cli/gateway) | Gateway & Ops | Run, inspect, probe, and manage the WebSocket Gateway |
| [`health`](/cli/health) | Gateway & Ops | Fetch health from the running Gateway |
| [`hooks`](/cli/hooks) | Extensibility | Manage internal agent lifecycle hooks |
| [`kanban`](/cli/kanban) | CoreFlow & Automation | Manage multi-agent SQLite WAL Kanban boards and atomic CAS task claims |
| [`logs`](/cli/logs) | Gateway & Ops | Tail Gateway file logs via RPC |
| [`mcp`](/cli/mcp) | Extensibility | Manage MCP servers and serve 75 native tools or channel bridge over stdio |
| [`memory`](/cli/memory) | Chat & Agents | Search, inspect, and reindex memory files (`memory-core`) |
| [`message`](/cli/message) | Channels | Send, read, search, react, poll, and moderate messages |
| [`migrate`](/cli/migrate) | Maintenance | Import state, skills, plugins, and credentials from another agent system |
| [`model`](/cli/model) | Chat & Agents | Interactively select or inspect the active model and reasoning effort |
| [`models`](/cli/models) | Chat & Agents | Discover, scan, and configure models, fallbacks, aliases, and auth profiles |
| [`node`](/cli/node) | Nodes & Pairing | Run and manage the headless node host service |
| [`nodes`](/cli/nodes) | Nodes & Pairing | Manage Gateway-owned paired nodes, remote invoke, and media capture |
| [`onboard`](/cli/onboard) | Setup & Auth | Interactive or non-interactive onboarding for Gateway, workspace, and skills |
| [`pairing`](/cli/pairing) | Nodes & Pairing | Approve inbound secure DM pairing requests |
| [`pause`](/cli/pause) | Security & Governance | Trigger global Emergency Stop to pause autonomous execution |
| [`plugins`](/cli/plugins) | Extensibility | Install, verify, consent, rollback, and audit plugins |
| [`qr`](/cli/qr) | Nodes & Pairing | Generate an iOS pairing QR code and setup code |
| [`reset`](/cli/reset) | Maintenance | Reset local config or state while keeping the CLI installed |
| [`resume`](/cli/resume) | Security & Governance | Clear global Emergency Stop and resume execution |
| [`sandbox`](/cli/sandbox) | Security & Governance | Manage Docker isolation containers and Cloud MicroVM sandboxes |
| [`secrets`](/cli/secrets) | Security & Governance | Audit, reload SecretRefs, and manage encrypted Credential Vault entries |
| [`security`](/cli/security) | Security & Governance | Audit local security posture and manage persistent Gateway RBAC roles |
| [`sessions`](/cli/sessions) | Chat & Agents | List, filter, and clean up stored conversation sessions |
| [`setup`](/cli/setup) | Setup & Auth | Initialize `coreblow.json` and the default agent workspace |
| [`skills`](/cli/skills) | Extensibility | List, check, search, install, and curate skills |
| [`status`](/cli/status) | Gateway & Ops | Show channel health, provider usage, and recent session recipients |
| [`system`](/cli/system) | Gateway & Ops | Manage system events, heartbeats, and live presence |
| [`tui`](/cli/tui) | Chat & Agents | Open the Ink terminal UI (Gateway or local `EmbeddedTuiBackend`) |
| [`uninstall`](/cli/uninstall) | Maintenance | Uninstall the Gateway service, state, workspace, or desktop app |
| [`update`](/cli/update) | Maintenance | Update CoreBlow with staged verification and rollback |
| [`webhooks`](/cli/webhooks) | Extensibility | Configure webhook helpers and Gmail Pub/Sub integrations |

## Common Workflows

```bash
coreblow onboard
coreblow model
coreblow gateway run
coreblow status --all
coreblow security audit --deep
coreblow mcp serve
```

## Source Checkout Workflows

```bash
pnpm install
pnpm coreblow --help
pnpm coreblow gateway run
pnpm check
pnpm test
pnpm build
```

## Related

- [CLI Guide](/cli)
- [CoreBlow CLI Reference](/reference/cli-reference)
- [Slash Commands](/tools/slash-commands)
