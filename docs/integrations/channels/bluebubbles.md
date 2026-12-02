---
title: "BlueBubbles (iMessage Relay)"
description: "Bridge Apple iMessage conversations to CoreBlow through a BlueBubbles macOS server over Private API or REST"
read_when:
  - Connecting or configuring CoreBlow with BlueBubbles (iMessage Relay)
  - Troubleshooting bluebubbles setup or pairing issues
---

# BlueBubbles (iMessage Relay)

The `bluebubbles` channel plugin connects CoreBlow (running on Linux, macOS, or Windows) to iMessage via a **BlueBubbles Server** running on a macOS host. Compared with local-only `imessage` (`imsg`), BlueBubbles operates over HTTP/webhooks so your Gateway does not have to run on the Mac holding the Messages database.

## Prerequisites

1. Install and start **BlueBubbles Server** on a signed-in macOS machine with **Full Disk Access** granted to BlueBubbles.
2. Note the BlueBubbles server URL (`httpUrl` / `serverUrl`) and server password.
3. Configure BlueBubbles to forward webhook events to your CoreBlow Gateway webhook path.

## Quick Setup

### CLI Registration

```bash
coreblow channels add \
  --channel bluebubbles \
  --http-url "http://100.64.0.10:1234" \
  --password "$BLUEBUBBLES_PASSWORD" \
  --webhook-path "/bluebubbles-webhook"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    bluebubbles: {
      enabled: true,
      serverUrl: "http://100.64.0.10:1234",
      password: { source: "env", provider: "default", id: "BLUEBUBBLES_PASSWORD" },
      webhookPath: "/bluebubbles-webhook",
      dmPolicy: "pairing",
      chunkMode: "length",
    },
  },
}
```

> **Networking Tip:** Keep `serverUrl` on localhost, LAN, or a Tailscale tailnet (`100.x.y.z`) rather than exposing the BlueBubbles server port directly to the public internet.

## BlueBubbles vs. Local iMessage

| Capability | `bluebubbles` | Local `imessage` |
| --- | --- | --- |
| **Gateway OS** | Any OS (Linux, macOS, Docker) talking to Mac relay | macOS host running Messages locally |
| **Transport** | HTTP REST + Webhook push | Local SQLite/CLI bridge (`imsg`) |
| **Chunking** | Configurable (`chunkMode: "length"` default) | Standard text chunking |

## Related Pages

- [iMessage (Local)](/integrations/channels/imessage) — Running CoreBlow directly on the macOS Messages host
- [Channel Security](/integrations/channels/security-and-pairing) — Approving DM senders via `coreblow pairing`
- [Webhook Patterns](/integrations/channels/threading-and-webhooks) — Webhook authentication and routing
