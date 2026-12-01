---
title: coreblow webhooks
description: Configure webhook helpers and Gmail Pub/Sub integrations.
---

# coreblow webhooks

Configure inbound webhook helpers and external event integrations (including Gmail Pub/Sub hooks via `gogcli`).

## Usage

```bash
coreblow webhooks [options] [command]
coreblow webhooks --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `gmail` | Configure and manage Gmail Pub/Sub webhook integrations (via `gogcli`) |

## Examples

```bash
# Inspect webhook subcommands and Gmail Pub/Sub options
coreblow webhooks --help
coreblow webhooks gmail --help
```

## Related

- [coreblow hooks](/cli/hooks)
- [coreblow channels](/cli/channels)
- [coreblow gateway](/cli/gateway)
