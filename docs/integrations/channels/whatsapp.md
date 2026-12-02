---
title: "WhatsApp"
description: "Link WhatsApp Web sessions to CoreBlow with QR pairing, per-sender allowlists, and group mention rules"
read_when:
  - Connecting or configuring CoreBlow with WhatsApp
  - Troubleshooting whatsapp setup or pairing issues
---

# WhatsApp

The `whatsapp` channel plugin bridges CoreBlow to WhatsApp via WhatsApp Web multi-device linked sessions (`authDir` storing `creds.json` and LID/JID mappings), supporting interactive QR login, DM Pairing Guard, voice/image attachments, and WhatsApp-specific ack reactions.

## Quick Setup

### 1. Link Your WhatsApp Device

Run interactive login to display a terminal QR code and scan it from **WhatsApp → Linked Devices → Link a Device**:

```bash
coreblow channels login --channel whatsapp
coreblow channels status --probe
```

Session credentials (`creds.json` and `creds.json.bak`) are saved inside the resolved `authDir` (or custom `--auth-dir <path>` for secondary accounts). Use `coreblow channels logout --channel whatsapp` to unlink and remove credentials cleanly.

### 2. Configuration (`coreblow.json`)

```json5
{
  channels: {
    whatsapp: {
      enabled: true,
      dmPolicy: "pairing",
      groupPolicy: "allowlist",
    },
  },
}
```

## Access Control & Pairing

- Because WhatsApp connects to a real phone number or business account, **keep `dmPolicy: "pairing"` or `"allowlist"` enabled** so unknown contacts cannot trigger agent turns.
- Approve pending DM pairing requests via CLI:

```bash
coreblow pairing list --channel whatsapp
coreblow pairing approve whatsapp ABCD2345
```

## Ack Reactions on WhatsApp

Unlike generic scopes alone, WhatsApp reaction gating (`shouldAckReactionForWhatsApp` in `src/channels/ack-reactions.ts`) differentiates:

- **Direct messages**: controlled by `directEnabled` + non-empty `emoji`.
- **Group chats**: controlled by `WhatsAppAckReactionMode` (`"always"`, `"mentions"`, or `"never"`).

## Failure & Recovery

| Symptom | Root Cause | Recovery Action |
| --- | --- | --- |
| Session disconnected after restart | Linked device token revoked or `authDir` lost | Re-link QR via `coreblow channels login --channel whatsapp` |
| Pairing notifications rejected | Unknown sender blocked by Pairing Guard | Approve 8-character code cleanly with `coreblow pairing approve whatsapp <code>` |

## Related Pages

- [Channel Security](/integrations/channels/security-and-pairing) — Pairing Guard and `allowFrom` stores
- [Channel Reactions](/integrations/channels/media-and-reactions) — Ack and status reaction controls
- [Channel Media Handling](/integrations/channels/media-and-reactions) — Audio, image, and document limits
