---
title: End-to-End Quickstart
description: Go from zero to a working CoreBlow Gateway, authenticated model, interactive TUI/Control UI session, and first /goal automation in five minutes.
read_when:
  - Setting up CoreBlow immediately after installation
  - Running coreblow onboard and selecting your first AI model
  - Starting your first chat, goal, or Desktop handoff session
---

# End-to-End Quickstart

Follow this walkthrough to install **CoreBlow**, authenticate an AI model provider or local runtime, verify Gateway health, and run your first interactive conversation and `/goal` task.

## Step 1: Install & Check Runtime Requirements

Install CoreBlow using the staged universal bootstrapper (automatically verifies and, if needed, provisions `Node.js >= 22.12.0` with SHA-256 verification), or install directly via `npm` or Docker:

:::tabs
@tab macOS / Linux
```bash
# Universal POSIX sh installer (macOS / Linux / WSL2)
curl -fsSL https://coreblow.com/install.sh | sh
```
@tab Windows PowerShell
```powershell
# Automated Node 22 LTS bootstrap + CoreBlow CLI
irm https://coreblow.com/install.ps1 | iex
```
@tab npm / pnpm
```bash
# Direct global install with Node.js >= 22.12.0 active
npm install -g coreblow
coreblow --version
```
@tab Docker
```bash
docker run --rm -it ghcr.io/coreblow/coreblow:2.6.0 --version
```
:::

> [!TIP]
> Preview all installer stages safely with `sh scripts/install.sh --dry-run --json`, or inspect your local environment with `coreblow --fetch` and `coreblow doctor`.

## Step 2: Run Interactive Onboarding (`coreblow onboard`)

Launch interactive onboarding (or run bare `coreblow` in a fresh environment, which starts onboarding automatically):

```bash
coreblow onboard --install-daemon
```

During onboarding, CoreBlow guides you through four safe setup steps:

1. **Workspace Initialization:** Creates your default agent workspace directory and baseline files (`AGENTS.md`, `SOUL.md`, `TOOLS.md`, `IDENTITY.md`, `USER.md`, `HEARTBEAT.md`). See [Agent Workspaces](/user-guide/agent-workspaces).
2. **Gateway Security:** Configures `gateway.bind: "loopback"` (`127.0.0.1:19496`) and generates a strong `COREBLOW_GATEWAY_TOKEN` so local WebSocket and HTTP routes never expose unauthenticated execution.
3. **Model Selection (`coreblow model`):** CoreBlow leaves unconfigured installs strictly model-agnostic (`activeModel: null`). Pick either a local runtime (`ollama`, `vllm`) or supply a provider key (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, etc.) backed by `SecretRef`.
4. **Background Service (`--install-daemon`):** Installs a native `LaunchAgent` (macOS), `systemd --user` service (Linux), or Windows background service so the Gateway stays available for Control UI, `/goal` flows, Cron jobs, and messaging channels.

## Step 3: Verify Gateway & Model Connectivity

Check that the Gateway daemon and selected provider respond cleanly:

```bash
coreblow status
coreblow health --json
coreblow models status --probe
```

A healthy JSON health response (`HealthSummary` from `coreblow health --json`) confirms the Gateway RPC succeeded (`"ok": true`), lists configured channel summaries, and reports active agent heartbeats and session counts:

```json
{
  "ok": true,
  "ts": 1764633600000,
  "durationMs": 14,
  "heartbeatSeconds": 60,
  "defaultAgentId": "main",
  "channels": {},
  "agents": [
    {
      "agentId": "main",
      "isDefault": true
    }
  ],
  "sessions": {
    "count": 1
  }
}
```

At least one configured cloud credential pool or reachable local Ollama/vLLM runtime must report ready in `coreblow models status --probe`.

## Step 4: Start Chatting Across Three Surfaces

Choose any CoreBlow interface—they share the exact same `~/.coreblow` state, Cory 4-layer memory, and active sessions:

```bash
# 1. Interactive Ink Terminal UI (auto-connects to Gateway or embedded fallback)
coreblow tui

# 2. One-shot CLI turn (supports machine-readable --json for scripting)
coreblow agent --message "Inspect this directory and summarize open TODOs."

# 3. Open the 14-tab Web Control UI in your default browser
coreblow dashboard

# 4. Transfer your active terminal session cleanly into CoreBlow Studio Desktop
coreblow desktop --session latest
```

## Step 5: Run Your First Multi-Step `/goal` & Skill Workflow

Inside `coreblow tui`, Web Control UI Chat (`chat`), or a channel DM:

- Type `/status` to inspect active model, context window utilization, and session ID.
- Type `/goal Build a daily changelog summary script and verify tests pass` (or trigger `goals.*` in the Control UI) to dispatch **CoreFlow** multi-step execution cleanly.
- Type `/memory` or run `coreblow memory status` to watch **Cory 4-layer memory** automatically preserve durable context across sessions.

## Step 6: Optional First Channel & Hardening Audit

Before connecting external messaging platforms ([Telegram](/integrations/channels/telegram), [Discord](/integrations/channels/discord), [Slack](/integrations/channels/slack), [WhatsApp](/integrations/channels/whatsapp)):

```bash
# Keep DM Pairing Guard enabled (default dmPolicy: "pairing")
coreblow channels add --channel telegram --token "$TELEGRAM_BOT_TOKEN"

# Run full baseline security & permissions check
coreblow security audit --deep
```

## Common Failures & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| `ECONNREFUSED 127.0.0.1:19496` | Gateway daemon is not running or failed startup | Run `coreblow doctor`, then start/restart with `coreblow gateway start` |
| No ready model configured | Fresh install intentionally leaves `defaultModel` unset (`null`) | Run `coreblow model` or configure `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / Ollama |
| `Unauthorized` / `401` on Control UI | Missing or stale `COREBLOW_GATEWAY_TOKEN` | Reopen via `coreblow dashboard` or verify token with `coreblow gateway token` |
| Non-interactive onboarding rejected | Running `--non-interactive` without risk acknowledgement | Pass `--accept-risk` alongside `--non-interactive` and `--flow quickstart` |

## Next Steps

- [CoreFlow & 12-Service Microkernel](/user-guide/coreflow-microkernel) — How orchestration, memory, and tool safety work together
- [Web Control UI](/user-guide/web-control-ui) — Tour all 14 UI tabs (`overview`, `chat`, `sessions`, `coreHub`, `cron`, etc.)
- [Troubleshooting Hub](/getting-started/troubleshooting) — First-response triage if onboarding or probes fail
