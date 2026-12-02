---
title: CLI Guide
description: Complete overview of the coreblow command-line interface, unified TUI entrypoint, global flags, --json contract, exit codes, and 59 active commands.
read_when:
  - Looking up global CLI flags, headless -p scripting, or --json output separation
  - Navigating all 59 root CLI commands and interactive slash commands
  - Troubleshooting CLI exit codes or parse errors
---

# CLI Guide

CoreBlow's CLI entrypoint is `coreblow` (`dist/entry.js`). In a source checkout, run the same CLI with `pnpm coreblow ...`; in a global npm install, run `coreblow ...` directly.

## Unified Entrypoint & Quick Start

Running `coreblow` with no arguments in an interactive terminal launches first-run onboarding if unconfigured, checks live model readiness (opening the interactive [`coreblow model`](/cli/model) picker when no ready model is configured, since fresh installs carry no hardcoded fallback model), and starts the unified Ink TUI.

```bash
# Interactive onboarding + unified Ink TUI
coreblow

# Display runtime & system fetch card (live gateway probe, memory slot, providers)
coreblow --fetch
coreblow --fetch --json

# Headless one-shot prompt (pipes stdin up to 10 MB)
git diff | coreblow -p "Review these changes" --output-format json

# Resume latest workspace session or pick from SQLite WAL + FTS5 history
coreblow -c
coreblow -r
```

For source development:

```bash
pnpm install
pnpm coreblow --help
pnpm coreblow gateway run
```

## Global Flags

| Flag | Purpose |
| --- | --- |
| `-p, --print <prompt>` | Print response to stdout and exit (headless mode; supports `--output-format text\|json\|stream-json`). |
| `-c, --continue` | Resume the latest session for the current workspace. |
| `-r, --resume [id]` | Resume a session by ID or open the interactive session picker. |
| `--fetch` | Display the CoreBlow runtime & system fetch card (OS, host, version, CoreFlow runtime, model, agents, providers, SQLite memory, live Gateway port status). |
| `--container <name>` | Run the CLI inside a named Podman or Docker container (`COREBLOW_CONTAINER`). |
| `--dev` | Isolate state under `~/.coreblow-dev`, shift Gateway port to `19001`, and shift derived ports. |
| `--profile <name>` | Isolate `COREBLOW_STATE_DIR` and `COREBLOW_CONFIG_PATH` under `~/.coreblow-<name>`. |
| `--log-level <level>` | Override file and console logging (`silent\|fatal\|error\|warn\|info\|debug\|trace`). |
| `--no-color` | Disable ANSI color output. |
| `-V, --version` | Print the installed CoreBlow version. |
| `-h, --help` | Show command help. |

## `--json` Contract & Exit Codes

- **Clean `stdout` JSON (`isCommandJsonOutputMode` / `routeLogsToStderr`)**: When a subcommand is invoked with `--json` (for example `coreblow health --json`, `coreblow config validate --json`, `coreblow doctor --json`), CoreBlow automatically routes startup banners and console diagnostics to `stderr` so pipes like `jq` receive clean valid JSON on `stdout`.
- **Exit codes (`src/cli/run-main.ts`)**:
  - `0` — Command completed cleanly (`--version` / `-h` / passing command).
  - `1` — Parse error, validation failure, unhandled command error, or failed gate.
  - When delegating via `--container <name>`, the container command's non-zero exit code propagates directly to the host shell.

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| `CoreBlow does not know the command "<cmd>"` | Typo or plugin command not installed/enabled | Run `coreblow --help` and check `coreblow plugins list` |
| Invalid JSON when piping `--json` output | Parsing `stderr` together with `stdout` (`2>&1`) | Capture `stdout` separately from `stderr` (`cmd --json > out.json`) |
| Unexpected workspace/state writes | Missing profile isolation flag | Isolate dev or test state with `--dev` or `--profile <name>` |

## Command Groups (59 Active Root Commands)

### Getting Started & Configuration

- [`setup`](/cli/setup) — Initialize `~/.coreblow/coreblow.json` and agent workspace.
- [`onboard`](/cli/onboard) — Interactive or non-interactive onboarding for Gateway, workspace, providers, and skills.
- [`configure`](/cli/configure) — Interactive configuration menu by section.
- [`config`](/cli/config) — Non-interactive config helpers (`get`, `set`, `unset`, `file`, `schema`, `validate`).
- [`auth`](/cli/auth) — Manage API credentials for AI providers.
- [`crestodian`](/cli/crestodian) — Ring-zero setup and typed configuration repair helper.
- [`migrate`](/cli/migrate) — Import state from external agent systems.
- [`completion`](/cli/completion) — Generate or install shell completions (`zsh`, `bash`, `powershell`, `fish`).
- [`docs`](/cli/docs) — Search the live CoreBlow docs.

### Chat, Interactive TUI & Models

- [`tui`](/cli/tui) — Open the Ink terminal UI (Gateway WebSocket or automatic `EmbeddedTuiBackend` fallback).
- [`chat`](/cli/chat) — Unified chat launcher (Ink TUI default, `--simple` readline REPL, or `--go` companion).
- [`desktop`](/cli/desktop) — Launch CoreBlow Studio Desktop with optional `--session` handoff.
- [`model`](/cli/model) — Interactive provider/model picker and readiness inspection.
- [`models`](/cli/models) — Discover, scan, and configure default models, fallbacks, aliases, and auth profiles.
- [`agent`](/cli/agent) — Run one agent turn via the Gateway or embedded local runtime.
- [`agents`](/cli/agents) — Manage isolated agents, workspaces, identities, and routing bindings.
- [`sessions`](/cli/sessions) — List and maintain stored conversation sessions.
- [`memory`](/cli/memory) — Search, inspect, and reindex memory files (`memory-core`).

### Gateway & Operations

- [`gateway`](/cli/gateway) — Run, inspect, probe, discover, and manage the WebSocket Gateway.
- [`status`](/cli/status) — Show channel health, provider usage, and session summary.
- [`health`](/cli/health) — Fetch health from the running Gateway.
- [`logs`](/cli/logs) — Tail Gateway file logs via RPC.
- [`dashboard`](/cli/dashboard) — Open the Web Control UI with your current token.
- [`system`](/cli/system) — Manage system events, heartbeat, and presence.
- [`doctor`](/cli/doctor) — Health checks, `--net` RTT latency probes, and quick repairs.
- [`backup`](/cli/backup) — Create and verify local CoreBlow state backup archives.
- [`update`](/cli/update) — Update CoreBlow with staged verification and rollback.
- [`reset`](/cli/reset) — Reset local config or state while keeping the CLI installed.
- [`uninstall`](/cli/uninstall) — Uninstall the Gateway service and local state.
- [`daemon`](/cli/daemon) — Legacy Gateway service alias (prefer `coreblow gateway`).

### CoreFlow, Automation & Extensibility

- [`flows`](/cli/flows) — Inspect and cancel CoreFlow TaskFlows.
- [`kanban`](/cli/kanban) — Multi-agent SQLite WAL Kanban boards with atomic CAS claims.
- [`commitments`](/cli/commitments) — List and dismiss tracked autonomous commitments.
- [`cron`](/cli/cron) — Manage 24/7 scheduled cron jobs via the Gateway scheduler.
- [`mcp`](/cli/mcp) — Manage MCP servers and serve 75 native tools or channel bridge over stdio.
- [`plugins`](/cli/plugins) — Install, verify, consent, rollback, and audit plugins and CoreHub packages.
- [`skills`](/cli/skills) — List, check, install, and curate CoreBlow skills.
- [`hooks`](/cli/hooks) — Manage internal agent hooks.
- [`webhooks`](/cli/webhooks) — Webhook helpers and Gmail Pub/Sub integrations.
- [`acp`](/cli/acp) — Run Agent Control Protocol bridges and clients.
- [`browser`](/cli/browser) — Control CoreBlow's dedicated Chrome/Chromium automation runtime.

### Security & Governance

- [`security`](/cli/security) — Audit local config/state and manage persistent Gateway RBAC roles.
- [`secrets`](/cli/secrets) — Audit, reload `SecretRef` snapshots, and manage the encrypted Credential Vault.
- [`approvals`](/cli/approvals) — Manage exec approvals and per-agent allowlists.
- [`sandbox`](/cli/sandbox) — Manage local Docker containers and Cloud MicroVM sandboxes (`daytona`, `e2b`).
- [`export-trajectory`](/cli/export-trajectory) — Export signed session execution trajectory bundles.
- [`pause`](/cli/pause) — Trigger global Emergency Stop to pause autonomous execution.
- [`resume`](/cli/resume) — Clear global Emergency Stop and resume execution.

### Channels, Nodes & Pairing

- [`channels`](/cli/channels) — Manage connected chat channels and accounts.
- [`bots`](/cli/bots) — Manage 24/7 bot channels, pairing, and loop protection.
- [`message`](/cli/message) — Send, read, search, react, poll, and moderate channel messages.
- [`directory`](/cli/directory) — Look up self, peer, and group IDs across channels.
- [`pairing`](/cli/pairing) — Approve inbound secure DM pairing requests.
- [`nodes`](/cli/nodes) — Manage Gateway-owned paired nodes, remote invoke, and media capture.
- [`node`](/cli/node) — Run and manage the headless node host service.
- [`devices`](/cli/devices) — Manage device pairing and rotate/revoke auth tokens.
- [`qr`](/cli/qr) — Generate iOS pairing QR and setup codes.
- [`dns`](/cli/dns) — Configure CoreDNS wide-area discovery over Tailscale.
- [`corebot`](/cli/corebot) — Legacy alias namespace retained for compatibility.

## Related

- [CLI Commands Reference](/cli/commands)
- [Slash Commands (36 Canonical Commands)](/cli/slash-commands)
- [Quick Start](/getting-started/quickstart)
