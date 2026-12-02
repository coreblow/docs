---
title: "Twitch"
description: "Connect CoreBlow to Twitch live-stream chat with OAuth access tokens (COREBLOW_TWITCH_ACCESS_TOKEN)"
read_when:
  - Connecting or configuring CoreBlow with Twitch
  - Troubleshooting twitch setup or pairing issues
---

# Twitch

The `twitch` channel plugin connects CoreBlow to **Twitch** channel chat using OAuth credentials (`COREBLOW_TWITCH_ACCESS_TOKEN` or per-account SecretRefs) with configurable sender allowlists and mention/command gating for high-velocity streams.

## Quick Setup

### Environment Variable & Configuration (`coreblow.json`)

```bash
export COREBLOW_TWITCH_ACCESS_TOKEN="oauth:xxxxxxxxxxxxxxxxxxxxxxxx"
```

```json5
{
  channels: {
    twitch: {
      enabled: true,
      accessToken: { source: "env", provider: "default", id: "COREBLOW_TWITCH_ACCESS_TOKEN" },
      dmPolicy: "allowlist",
    },
  },
}
```

## Stream Chat Safety Recommendations

- Require explicit `@mention` or restricted broadcaster/moderator allowlists so public viewers in busy live streams cannot spam agent turns or invoke control commands.
- Combine `ChannelSecurityGuard` rate limiting (`rateLimitMax` / `spamWindowMs`) with [Command Gating](/integrations/channels/threading-and-webhooks).

## Related Pages

- [Channel Rate Limiting](/integrations/channels/media-and-reactions) — Sliding-window limits and duplicate spam suppression
- [Channel Security](/integrations/channels/security-and-pairing) — Allowlists & command authorizers
