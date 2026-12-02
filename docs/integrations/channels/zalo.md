---
title: "Zalo & Zalo User"
description: "Connect CoreBlow to Zalo Official Accounts (zalo) or personal Zalo sessions (zalouser) with webhook and token configuration"
read_when:
  - Connecting or configuring CoreBlow with Zalo & Zalo User
  - Troubleshooting zalo setup or pairing issues
---

# Zalo & Zalo User

CoreBlow provides two bundled Zalo extensions:

- **`zalo` (`extensions/zalo`)** — Official Bot / OA API integration via `token`, `webhookUrl`, and webhook verification (`ZaloConfig`).
- **`zalouser` (`extensions/zalouser`)** — Personal Zalo session integration for operators automating personal Zalo chats (`coreblow channels login --channel zalouser`).

## Zalo Bot Configuration (`channels.zalo`)

`extensions/zalo/src/config.ts` validates `enabled`, `token`, `webhookUrl`, and `debug` for official Zalo integrations:

```json5
{
  channels: {
    zalo: {
      enabled: true,
      token: { source: "env", provider: "default", id: "ZALO_BOT_TOKEN" },
      webhookUrl: "https://gateway.example.com/zalo/webhook",
      dmPolicy: "pairing",
    },
  },
}
```

Or add from the CLI:

```bash
coreblow channels add --channel zalo --token "$ZALO_BOT_TOKEN" --webhook-url "https://gateway.example.com/zalo/webhook"
```

## Personal Session Mode (`zalouser`)

When connecting a personal account rather than an Official Account bot, authenticate via `coreblow channels login --channel zalouser` and keep `dmPolicy: "pairing"` or `"allowlist"` enabled.

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Pairing Guard & `allowFrom` allowlists
- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Webhook routing behind HTTPS proxies
