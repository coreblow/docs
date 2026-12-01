---
title: coreblow approvals
description: Manage exec approvals and per-agent allowlists for the Gateway or node hosts.
---

# coreblow approvals

Inspect and edit execution approval policies and per-agent command allowlists for the Gateway or paired node hosts. Alias: `coreblow exec-approvals`.

## Usage

```bash
coreblow approvals [options] [command]
coreblow approvals --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `get` | Fetch the current exec approvals snapshot |
| `set` | Replace exec approvals from a JSON policy file |
| `allowlist` | Edit per-agent command allowlists |

## Examples

```bash
# Fetch the current exec approvals snapshot
coreblow approvals get

# Inspect per-agent allowlist controls
coreblow approvals allowlist --help

# Replace approvals policy from a reviewed JSON file
coreblow approvals set --help
```

## Related

- [coreblow security](/cli/security)
- [coreblow sandbox](/cli/sandbox)
- [coreblow nodes](/cli/nodes)
