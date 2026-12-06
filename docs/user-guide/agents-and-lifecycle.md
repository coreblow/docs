---
title: Agents & Execution Lifecycle
description: Single-brain CognitiveCoordinator, creating and binding isolated agents, subagent spawning, ACP coding harnesses, and agent debugging.
read_when:
  - Creating or binding multiple agents via coreblow agents
  - Understanding how CoreBlow turns, tool loops, compaction, and subagents execute
---

# Agents & Execution Lifecycle

Every CoreBlow **agent** combines a dedicated cognitive runtime (`CognitiveCoordinator`), workspace directory, model fallback chain, tool policy, channel bindings, and scoped **Cory 4-layer memory**. Whether triggered from CLI (`coreblow agent`), Ink TUI, Web Control UI, Cron, or messaging channels, runs execute through one unified lifecycle.

## Single-Brain Turn Lifecycle (`CognitiveCoordinator`)

1. **Ingress & Route Resolution:** Inbound turns resolve deterministically to an `agentId` and `sessionKey` via channel bindings (`resolveAgentRoute` in `src/routing/resolve-route.ts`) or explicit `--agent` targeting.
2. **Bootstrap & Memory Hydration:** Loads workspace files (`AGENTS.md`, `SOUL.md`, `TOOLS.md`, `IDENTITY.md`, `USER.md`, `CONSTRAINTS.md`), executes `before_prompt_build` hooks (`evaluatePreLlmCallHook`), and injects matching `verified_active` EvoLoop skills plus hybrid Cory recall.
3. **Model Selection & Adaptive Routing:** Evaluates agent/session model overrides (`agents.list[].model` → `agents.defaults.model.primary`), Daybreak quota failover, and `decision-router.ts` task tiers.
4. **Tool Loop & Exec Approvals:** Executes tool calls inside configured OS sandbox (`Seatbelt`/`bwrap`) and execution profile boundaries, routes flagged or guarded shell commands through the Smart Risk Reviewer (`APPROVE`/`DENY`/`ESCALATE`), pauses cleanly for interactive `exec.approval.requested` operator consent when escalated, and enforces both a shared `IterationBudget` and 3-strike denial/tool-failure circuit breakers.
5. **Streaming, Persistence & Learning:** Streams text tokens cleanly via Gateway WebSocket / channel `draft-stream-loop`, appends the turn to session transcripts, and distills high-confidence trajectories cleanly behind Trust Zone gates.

## Managing Multiple Agents (`coreblow agents`)

```bash
# List configured agents, workspaces, and channel bindings
coreblow agents list

# Provision an isolated work/ops agent interactively
coreblow agents add ops

# Delete a retired agent cleanly
coreblow agents delete ops
```

Configure per-agent defaults inside `~/.coreblow/coreblow.json`:

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.4", "ollama/qwen3:8b"],
      },
      compaction: {
        mode: "safeguard",
      },
    },
    list: [
      { id: "main", workspace: "~/.coreblow/workspace" },
      { id: "ops", workspace: "~/.coreblow/workspaces/ops" },
    ],
  },
}
```

## Subagents & ACP Harnesses (`coreblow acp`)

Long-running coding or research tasks can fan out child workers cleanly:

- **Subagents (`sessions_spawn`):** Spawn bounded background child sessions, optionally attached directly to native Discord/Matrix conversation threads (`threadBindings`).
- **ACP Coding Agents (`coreblow acp`):** Bridge external coding agents over the Agent Client Protocol cleanly inside dedicated workspaces.

## Debugging Agent Turns

When an agent turn behaves unexpectedly or hits unexpected tool denials:

- Test locally without Gateway routing: `coreblow agent --local --message "ping" --json`
- Inspect generated system prompt size and context fill via `/context` or `/status` in TUI
- Check live Gateway logs (`coreblow logs --follow`) and active flows (`coreblow flows list`)

## Related Guides

- [Agent Workspaces & Bootstrap Files](/user-guide/agent-workspaces)
- [CoreFlow & 12-Service Microkernel](/user-guide/coreflow-microkernel)
- [Context & Prompt Engineering](/user-guide/context-and-prompting)
