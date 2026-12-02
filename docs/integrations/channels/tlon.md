---
title: "Tlon (Urbit)"
description: "Connect CoreBlow to Urbit Tlon ships, DMs, and group channels via ship name, ship URL, and login code"
read_when:
  - Connecting or configuring CoreBlow with Tlon (Urbit)
  - Troubleshooting tlon setup or pairing issues
---

# Tlon (Urbit)

The `tlon` channel plugin connects CoreBlow to **Urbit / Tlon** ships, DMs, and group channels (`extensions/tlon/src/setup-surface.ts`), including URL validation (`validateUrbitBaseUrl`), optional private-network opt-in, manual or auto-discovered group channels, and DM ship allowlists.

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel tlon \
  --ship "~sampel-palnet" \
  --url "https://sampel-palnet.example.com" \
  --code "$TLON_SHIP_CODE" \
  --group-channels "chat/~host-ship/general" \
  --dm-allowlist "~zod,~nec" \
  --auto-discover-channels
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    tlon: {
      enabled: true,
      ship: "~sampel-palnet",
      url: "https://sampel-palnet.example.com",
      code: { source: "env", provider: "default", id: "TLON_SHIP_CODE" },
      allowPrivateNetwork: false,
      groupChannels: ["chat/~host-ship/general"],
      dmAllowlist: ["~zod", "~nec"],
    },
  },
}
```

## Security Notes (`extensions/tlon/src/setup-surface.ts`)

- If your ship `url` resolves to a private or internal hostname (`isBlockedUrbitHostname`), Tlon blocks access by default unless `allowPrivateNetwork: true` is explicitly approved.
- Restrict DMs using `dmAllowlist` with Urbit `@p` ship names (`normalizeShip`).

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Allowlists and SSRF protections
- [Channels Overview](/integrations/channels) — Bundled channel plugins
