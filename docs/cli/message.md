---
title: coreblow message
description: Send, read, search, react, poll, and moderate messages across connected channels.
---

# coreblow message

Send, read, search, react, manage threads/polls, and perform channel moderation actions across CoreBlow's connected messaging platforms.

## Usage

```bash
coreblow message [options] [command]
coreblow message --help
```

## Subcommands

| Category | Subcommands |
| --- | --- |
| **Messaging** | `send`, `broadcast`, `read`, `edit`, `delete`, `search` |
| **Engagement** | `react`, `reactions`, `poll`, `emoji`, `sticker`, `pin`, `pins`, `unpin` |
| **Channels & Threads** | `channel`, `thread`, `event`, `voice` |
| **Moderation & Members** | `member`, `role`, `permissions`, `kick`, `ban`, `timeout` |

## Examples

```bash
# Send a text message
coreblow message send --target +15555550123 --message "Deployment complete"

# Send a message with a media attachment
coreblow message send --target +15555550123 --message "Build artifact" --media ./chart.png

# Create a Discord poll
coreblow message poll --channel discord --target channel:123 \
  --poll-question "Release window?" --poll-option Now --poll-option Tonight

# React to a message
coreblow message react --channel discord --target 123 --message-id 456 --emoji "✅"
```

## Related

- [coreblow channels](/cli/channels)
- [coreblow directory](/cli/directory)
- [coreblow agent](/cli/agent)
