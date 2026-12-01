---
title: coreblow agents
description: Manage isolated CoreBlow agents, workspaces, auth, identities, and channel routing bindings.
---

# coreblow agents

Manage isolated agent profiles with separate workspaces, model overrides, identities, and inbound channel routing bindings.

## Usage

```bash
coreblow agents [options] [command]
coreblow agents --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List all configured agents |
| `add [name]` | Create a new isolated agent (`--workspace`, `--agent-dir`, `--model`, `--bind`, `--non-interactive`, `--json`) |
| `delete` | Delete an agent and prune its workspace and state |
| `bind` | Add channel routing bindings for an agent (`--agent`, `--bind`, `--json`) |
| `unbind` | Remove routing bindings for an agent |
| `bindings` | List active routing bindings across agents |
| `set-identity` | Update an agent's display identity (name, theme, emoji, avatar) |

## Examples

```bash
# List configured isolated agents
coreblow agents list

# Create a new non-interactive agent bound to a dedicated workspace and Telegram channel
coreblow agents add ops \
  --workspace ~/.coreblow/workspaces/ops \
  --model anthropic/claude-3-7-sonnet \
  --bind telegram \
  --non-interactive --json

# Add a channel binding to an existing agent
coreblow agents bind --agent ops --bind discord:support-bot

# Inspect all routing bindings
coreblow agents bindings
```

## Related

- [coreblow agent](/cli/agent)
- [coreblow channels](/cli/channels)
- [coreblow sandbox](/cli/sandbox)
