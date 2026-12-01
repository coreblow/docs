---
title: coreblow pairing
description: List and approve secure DM pairing requests for inbound channel senders.
---

# coreblow pairing

Inspect and approve pending secure DM pairing requests before untrusted inbound senders can interact with CoreBlow agents.

## Usage

```bash
coreblow pairing [options] [command]
coreblow pairing --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List pending inbound DM pairing requests |
| `approve <code>` | Approve a pairing code and allowlist that sender |

## Examples

```bash
# List pending DM pairing requests
coreblow pairing list

# Approve an inbound pairing code
coreblow pairing approve <pairing-code>
```

## Related

- [coreblow devices](/cli/devices)
- [coreblow bots](/cli/bots)
- [coreblow channels](/cli/channels)
