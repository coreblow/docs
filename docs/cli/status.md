---
title: coreblow status
description: Show channel health, Gateway reachability, model usage, and recent session recipients.
---

# coreblow status

Display a concise operational overview of CoreBlow's Gateway, connected messaging channels, recent session recipients, and optional provider usage snapshots.

## Usage

```bash
coreblow status [options]
coreblow status --help
```

## Options

| Flag | Description |
| --- | --- |
| `--all` | Print full read-only, pasteable system diagnosis (default: `false`) |
| `--deep` | Probe live messaging channels (WhatsApp Web, Telegram, Discord, Slack, Signal) |
| `--usage` | Show model provider usage and quota snapshots (default: `false`) |
| `--timeout <ms>` | Probe timeout in milliseconds (default: `"10000"`) |
| `--json` | Output machine-readable JSON (default: `false`) |
| `--verbose` / `--debug` | Enable verbose diagnostic logging |

## Examples

```bash
# Standard channel and session summary
coreblow status

# Full read-only diagnostic report
coreblow status --all

# Probe live channels with a 5-second timeout
coreblow status --deep --timeout 5000

# Inspect provider usage quotas and emit JSON
coreblow status --usage --json
```

## Related

- [coreblow health](/cli/health)
- [coreblow doctor](/cli/doctor)
- [coreblow channels](/cli/channels)
