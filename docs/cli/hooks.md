---
title: coreblow hooks
description: List, inspect, enable, disable, and check eligibility of internal agent hooks.
---

# coreblow hooks

Inspect, enable, disable, and check eligibility for internal CoreBlow agent lifecycle hooks.

## Usage

```bash
coreblow hooks [options] [command]
coreblow hooks --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List all discovered internal agent hooks |
| `check` | Check hook eligibility status |
| `info <id>` | Show detailed information about a hook |
| `enable <id>` | Enable an internal agent hook |
| `disable <id>` | Disable an internal agent hook |
| `install` / `update` | Deprecated aliases — use [`coreblow plugins`](/cli/plugins) (`install` / `update`) instead |

## Examples

```bash
# List all internal hooks and check eligibility
coreblow hooks list
coreblow hooks check

# Inspect and enable a specific hook
coreblow hooks info session-audit
coreblow hooks enable session-audit
```

## Related

- [coreblow plugins](/cli/plugins)
- [coreblow webhooks](/cli/webhooks)
- [Hooks Concept](/guides/automation/hooks)
