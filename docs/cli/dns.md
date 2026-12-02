---
title: coreblow dns
description: Set up CoreDNS wide-area DNS-SD (Bonjour) service discovery over Tailscale.
---

# coreblow dns

Configure CoreDNS helpers for wide-area unicast DNS-SD (Wide-Area Bonjour) service discovery across Tailscale networks.

## Usage

```bash
coreblow dns [options] [command]
coreblow dns --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `setup` | Set up CoreDNS to serve your discovery domain for unicast DNS-SD |

## Examples

```bash
# Inspect DNS setup flags for wide-area discovery
coreblow dns setup --help
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow nodes](/cli/nodes)
- [Network](/user-guide/gateway/network-and-tls)
