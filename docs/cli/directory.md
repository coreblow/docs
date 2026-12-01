---
title: coreblow directory
description: Look up self, peer, and group IDs across supported chat channels.
---

# coreblow directory

Look up connected account identities (`self`), peer/contact IDs (`peers`), and group/channel IDs (`groups`) across supported chat channels.

## Usage

```bash
coreblow directory [options] [command]
coreblow directory --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `self` | Show the current connected account user identity |
| `peers` | Search or list peer contacts and users |
| `groups` | List available groups or inspect group members |

## Examples

```bash
# Show the connected Slack bot identity
coreblow directory self --channel slack

# Search Slack peers by display name
coreblow directory peers list --channel slack --query "alice"

# List Discord channels/groups and inspect members
coreblow directory groups list --channel discord
coreblow directory groups members --channel discord --group-id <id>
```

## Related

- [coreblow channels](/cli/channels)
- [coreblow message](/cli/message)
- [coreblow pairing](/cli/pairing)
