---
title: "Nostr"
description: "Connect CoreBlow to decentralized Nostr relays using NIP-04/NIP-17 encrypted DMs and NOSTR_PRIVATE_KEY"
read_when:
  - Connecting or configuring CoreBlow with Nostr
  - Troubleshooting nostr setup or pairing issues
---

# Nostr

The `nostr` channel plugin connects CoreBlow directly to decentralized **Nostr** relays (`relayUrls`) with an identity private key (`NOSTR_PRIVATE_KEY` or `privateKey` SecretRef), enabling sovereign encrypted direct messages with [DM Pairing Guard](/integrations/channels/security-and-pairing).

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel nostr \
  --private-key "$NOSTR_PRIVATE_KEY" \
  --relay-urls "wss://relay.damus.io,wss://nos.lol"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    nostr: {
      enabled: true,
      privateKey: { source: "env", provider: "default", id: "NOSTR_PRIVATE_KEY" },
      relayUrls: ["wss://relay.damus.io", "wss://nos.lol"],
      dmPolicy: "pairing",
    },
  },
}
```

## Access Control

- Never expose agent tools on public relays without authentication: keep `dmPolicy: "pairing"` or `"allowlist"` (keyed by sender `npub` / hex pubkey).
- Approve pending DM requests from the CLI:

```bash
coreblow pairing list --channel nostr
coreblow pairing approve nostr ABCD2345
```

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Pairing Store & sender allowlists
- [Multi-Channel Routing](/integrations/channels/routing-and-bridges) — Binding specific pubkeys or Nostr accounts
