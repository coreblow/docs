---
title: coreblow devices
description: Manage device pairing requests and rotate or revoke Gateway device auth tokens.
---

# coreblow devices

List, approve, reject, remove, and clear paired devices, and rotate or revoke per-role Gateway authentication tokens.

## Usage

```bash
coreblow devices [options] [command]
coreblow devices --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List pending and paired devices |
| `approve <id>` | Approve a pending device pairing request |
| `reject <id>` | Reject a pending device pairing request |
| `remove <id>` | Remove a paired device entry |
| `clear` | Clear paired devices from the Gateway table |
| `rotate` | Rotate a device token for a role |
| `revoke` | Revoke a device token for a role |

## Examples

```bash
# List pending and paired devices
coreblow devices list

# Approve a pending device pairing request
coreblow devices approve <request-id>

# Rotate or revoke a device token
coreblow devices rotate --help
coreblow devices revoke --help
```

## Related

- [coreblow nodes](/cli/nodes)
- [coreblow qr](/cli/qr)
- [coreblow doctor](/cli/doctor)
