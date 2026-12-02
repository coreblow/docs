---
title: coreblow sandbox
description: Manage local Docker isolation containers and persistent Cloud MicroVM sandboxes (daytona, e2b).
read_when:
  - Creating, pausing, resuming, or inspecting Docker and Cloud MicroVM sandboxes
  - Auditing effective per-agent sandbox policies with coreblow sandbox explain
---

# coreblow sandbox

Manage isolated execution sandboxes for CoreBlow agents, supporting both local Docker container isolation (`docker --read-only`) and persistent Cloud MicroVM sessions (`daytona` and `e2b`).

## Usage

```bash
coreblow sandbox [options] [command]
coreblow sandbox --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List local sandbox containers (`--browser`, `--json`) and runtime availability |
| `explain` | Explain the effective sandbox and tool policy for a session or agent |
| `recreate` | Remove containers to force recreation with updated config (`--all`, `--session`, `--agent`) |
| `create` | Create a persistent Cloud MicroVM session (`--backend daytona\|e2b`, `--json`) |
| `exec` | Execute a command inside an active Cloud MicroVM session |
| `pause` | Pause or hibernate a persistent Cloud MicroVM session |
| `resume` | Resume a paused Cloud MicroVM session |
| `destroy` | Destroy a persistent Cloud MicroVM session |

## Examples

```bash
# List local sandbox containers and backend availability
coreblow sandbox list --json

# Explain effective sandbox policy for the main session
coreblow sandbox explain

# Recreate sandbox containers for a specific agent
coreblow sandbox recreate --agent mybot

# Create, execute in, and destroy a Daytona Cloud MicroVM session (requires DAYTONA_API_KEY)
coreblow sandbox create --backend daytona --json
coreblow sandbox exec --backend daytona --session <id> -- "node -v"
coreblow sandbox destroy --backend daytona --session <id>
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Cloud backend creation fails | Missing `DAYTONA_API_KEY` / `E2B_API_KEY` or unsupported backend ID (`modal`/`vercel`) | Export valid backend key and choose `docker`, `daytona`, `e2b`, or local VM |
| Container runs with stale image/config | Old cached Docker sandbox container still attached to session/agent | Force clean rebuild with `coreblow sandbox recreate --agent <id>` |

## Related

- [coreblow approvals](/cli/approvals)
- [coreblow security](/cli/security)
- [coreblow tui](/cli/tui)
