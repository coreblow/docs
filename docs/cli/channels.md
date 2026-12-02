---
title: coreblow channels
description: Manage connected chat channels, accounts, capabilities, login sessions, and probes.
read_when:
  - Adding channel accounts, linking WhatsApp Web QR, or probing live adapters
  - Debugging offline channels or resolving channel/peer IDs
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

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Adapter stuck `offline` in `status --probe` | Expired bot token, invalid webhook secret, or second poller racing | Rotate token in config/`SecretRef`, ensure single poller, and inspect `coreblow channels logs` |
| Unknown DM sender receives pairing challenge | Default `dmPolicy: "pairing"` active | Approve the 8-character code cleanly via `coreblow pairing approve <channel> <code>` |

## Related

- [coreblow bots](/cli/bots)
- [coreblow message](/cli/message)
- [coreblow directory](/cli/directory)
