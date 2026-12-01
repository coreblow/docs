---
title: Agents
description: Single-brain CognitiveCoordinator, agent workspaces, model fallback chains, tool profiles, and multi-agent subagent dispatch in CoreBlow.
---

# Agents

In CoreBlow, an **agent** is an isolated cognitive runtime configured with a workspace directory, curated identity files (`AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `TOOLS.md`), model routing preferences, tool policies, and private Cory memory scope.

## Single-Brain Coordination (`CognitiveCoordinator`)

All interactive sessions — whether initiated from CLI (`coreblow agent --message "..."`), Interactive TUI, Web Control UI, or messaging channels — run through `CognitiveCoordinator`:

- Hydrates startup memory snapshots and matching `verified_active` skills (`evaluatePreLlmCallHook`).
- Routes inference across primary and fallback models with automatic credential rotation on rate-limit cooldowns.
- Enforces role-scoped tool access, host execution allowlists (`exec.approvals.*`), and sandbox isolation bounds.

## Creating and Managing Multiple Agents

Use `coreblow agents` to provision specialized personas with isolated workspaces and channel bindings:

```bash
# List configured agents and their bindings
coreblow agents list

# Run a single non-interactive turn against a specific agent
coreblow agent --agent reviewer --message "Audit recent changes in src/gateway"
```

## Subagents & CoreFlow Delegation

Agents can delegate parallel research, coding, auditing, or verification work cleanly to scoped subagents or CoreFlow War Room participants without exposing operator credentials to untrusted tools.

## Related Documentation

- [Tutorial: Your First Agent](/start/first-agent)
- [Agent Lifecycle Design](/design/agent-lifecycle)
- [Agent Format Reference](/reference/agent-format)
