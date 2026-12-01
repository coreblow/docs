---
title: coreblow pause
description: Trigger global Emergency Stop to pause autonomous agent execution immediately.
---

# coreblow pause

Trigger CoreBlow's global **Emergency Stop** state to pause autonomous agent execution, scheduled runs, and queued background actions immediately.

## Usage

```bash
coreblow pause [options]
coreblow pause --help
```

## Options

| Flag | Description |
| --- | --- |
| `-r, --reason <reason>` | Operator reason recorded with the Emergency Stop event |
| `--json` | Output state transition as JSON (default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Trigger global Emergency Stop immediately
coreblow pause

# Pause with an explicit operator audit reason
coreblow pause --reason "Investigating unexpected outbound webhook traffic"

# Emit machine-readable JSON status
coreblow pause --reason "Scheduled maintenance" --json
```

## Related

- [coreblow resume](/cli/resume)
- [coreblow security](/cli/security)
- [coreblow flows](/cli/flows)
