---
title: Agent Format Reference
description: Schema and workspace structure for CoreBlow agent definitions under agents.list and CognitiveCoordinator scopes.
---

# Agent Format Reference

CoreBlow agents are configured cleanly in `coreblow.json` under `agents.defaults` and `agents.list[]`, backed by dedicated workspace directories and curated Markdown instruction files.

## Configuration Object Schema (`agents.list[]`)

```json5
{
  agents: {
    defaults: {
      model: {
        primary: "anthropic/claude-sonnet-4-6",
        fallbacks: ["openai/gpt-5.4", "ollama/qwen3:32b"]
      },
      userTimezone: "America/New_York"
    },
    list: [
      {
        id: "reviewer",
        name: "Code Reviewer",
        default: false,
        workspace: "~/workspaces/reviewer",
        tools: {
          profile: "coding"
        },
        sandbox: {
          mode: "non-main"
        }
      }
    ]
  }
}
```

## Core Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Canonical kebab-case agent identifier used in session keys (`agent:<id>:<scope>`) |
| `name` | `string` | Human-readable label shown in CLI and Web Control UI (`aiAgents` tab) |
| `workspace` | `string` | Isolated working directory holding `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, and `CONSTRAINTS.md` |
| `model` | `string \| object` | Optional per-agent primary model and `fallbacks` overriding `agents.defaults.model` |
| `tools` | `object` | Allowed tool profile (`minimal`, `coding`, `messaging`, `full`) and explicit allow/deny filters |
| `sandbox` | `object` | Isolation posture (`off`, `non-main`, `all`) and container/microVM bounds |

## Related Documentation

- [Agents Concept](/user-guide/agents-and-lifecycle)
- [Tutorial: Your First Agent](/user-guide/agents-and-lifecycle)
- [Workspace Templates](/reference/templates/AGENTS)
