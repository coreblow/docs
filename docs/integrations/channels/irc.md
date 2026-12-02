---
title: "IRC"
description: "Connect CoreBlow to TLS IRC networks with NickServ authentication, channel lists, and DM pairing"
read_when:
  - Connecting or configuring CoreBlow with IRC
  - Troubleshooting irc setup or pairing issues
---

# IRC

The `irc` channel plugin connects CoreBlow directly to classic IRC servers and private bouncers over TLS or plain TCP, supporting NickServ authentication, multi-channel joins, and DM Pairing Guard.

## Environment Variables (`extensions/irc/src/accounts.ts`)

| Variable | Description |
| --- | --- |
| `IRC_HOST` | IRC server hostname |
| `IRC_PORT` | Server port (for example `6697` for TLS) |
| `IRC_TLS` | Enable TLS (`true` / `1`) |
| `IRC_NICK` | Bot nickname |
| `IRC_USERNAME` / `IRC_REALNAME` | IRC `USER` ident and realname fields |
| `IRC_PASSWORD` | Server password (if required) |
| `IRC_NICKSERV_PASSWORD` | Password sent to NickServ after connect |
| `IRC_NICKSERV_REGISTER_EMAIL` | Optional email used during NickServ registration |
| `IRC_CHANNELS` | Comma, semicolon, or newline-delimited list of rooms to join |

## Configuration (`coreblow.json`)

```json5
{
  channels: {
    irc: {
      enabled: true,
      host: "irc.libera.chat",
      port: 6697,
      tls: true,
      nick: "coreblow-bot",
      nickserv: {
        password: { source: "env", provider: "default", id: "IRC_NICKSERV_PASSWORD" },
      },
      channels: ["#coreblow-ops"],
      dmPolicy: "pairing",
    },
  },
}
```

Approve private query DMs via:

```bash
coreblow pairing list --channel irc
coreblow pairing approve irc ABCD2345
```

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — DM pairing & allowlists
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Binding specific IRC rooms or accounts to agents
