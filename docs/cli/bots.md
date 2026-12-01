---
title: coreblow bots
description: Manage 24/7 bot messaging channels, pairing flows, connectivity tests, and loop protection.
---

# coreblow bots

Manage 24/7 bot messaging channels (Telegram, Discord, Slack, WhatsApp, Signal, WebChat), inspect connection health and loop protection, and run pairing or connectivity tests.

## Usage

```bash
coreblow bots [options] [command]
coreblow bots --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `status` | Show connection status and loop protection across all bot channels (`--json`) |
| `enable <channel>` | Enable a 24/7 bot messaging channel |
| `disable <channel>` | Disable a 24/7 bot messaging channel |
| `pair <channel>` | Initiate or inspect a channel pairing code or flow |
| `test <channel>` | Test channel connectivity or webhook polling health |

## Examples

```bash
# Check bot channel status and loop protection as JSON
coreblow bots status --json

# Enable and test Telegram bot connectivity
coreblow bots enable telegram
coreblow bots test telegram

# Initiate pairing flow for a channel
coreblow bots pair whatsapp
```

## Related

- [coreblow channels](/cli/channels)
- [coreblow pairing](/cli/pairing)
- [coreblow tui](/cli/tui)
