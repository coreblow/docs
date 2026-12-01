---
title: coreblow channels
description: Manage connected chat channels, accounts, capabilities, login sessions, and probes.
---

# coreblow channels

Configure and inspect CoreBlow's connected chat channels and accounts (Telegram, Discord, Slack, WhatsApp, Signal, IRC, Google Chat, LINE, and plugin channels).

## Usage

```bash
coreblow channels [options] [command]
coreblow channels --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List configured channels and auth profiles |
| `status` | Show Gateway channel status (`--probe`, `--deep` for local checks) |
| `capabilities` | Show provider capabilities (intents, scopes, and supported features) |
| `add` | Add or update a channel account non-interactively |
| `remove` | Disable or delete a channel account |
| `login` | Link a channel account (for example, WhatsApp Web QR) |
| `logout` | Log out of a channel session |
| `logs` | Show recent channel logs from the Gateway log file |
| `resolve` | Resolve channel and user names to canonical IDs |

## Examples

```bash
# List configured channels and auth profiles
coreblow channels list

# Probe live channel connectivity
coreblow channels status --probe

# Add a Telegram channel account non-interactively
coreblow channels add --channel telegram --token "$TELEGRAM_BOT_TOKEN"

# Link a WhatsApp Web account
coreblow channels login --channel whatsapp
```

## Related

- [coreblow bots](/cli/bots)
- [coreblow message](/cli/message)
- [coreblow directory](/cli/directory)
