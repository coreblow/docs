---
title: "iMessage (Local macOS Bridge)"
description: "Connect CoreBlow directly to Apple Messages on macOS using local CLI/database bridging and DM pairing"
read_when:
  - Connecting or configuring CoreBlow with iMessage (Local macOS Bridge)
  - Troubleshooting imessage setup or pairing issues
---

# iMessage (Local macOS Bridge)

The `imessage` channel plugin bridges Apple Messages directly on the macOS host running CoreBlow using a local CLI adapter (`cliPath`, `dbPath`) paired with [DM Pairing Guard](/integrations/channels/security-and-pairing) and group allowlists.

> **Linux / Remote Hosts:** Because local `imessage` reads the macOS Messages database directly, use [BlueBubbles](/integrations/channels/bluebubbles) when your CoreBlow Gateway runs on Linux, Windows, or a separate server from your Mac.

## Prerequisites

1. A signed-in macOS user session with Messages active.
2. Full Disk Access granted to your terminal / Gateway process and the configured `imsg` CLI binary so it can inspect `~/Library/Messages/chat.db`.
3. Allowlist and pairing rules configured before enabling external contacts.

## Quick Setup

```bash
coreblow channels add \
  --channel imessage \
  --cli-path "/opt/homebrew/bin/imsg" \
  --db-path "$HOME/Library/Messages/chat.db"
coreblow channels status --probe
```

### Configuration (`coreblow.json`)

```json5
{
  channels: {
    imessage: {
      enabled: true,
      cliPath: "/opt/homebrew/bin/imsg",
      dbPath: "~/Library/Messages/chat.db",
      dmPolicy: "pairing",
      groupPolicy: "allowlist",
    },
  },
}
```

## Pairing & Access Control

First-time direct messages trigger an 8-character pairing challenge under `dmPolicy: "pairing"`:

```bash
coreblow pairing list --channel imessage
coreblow pairing approve imessage ABCD2345
```

## Related Pages

- [BlueBubbles (iMessage Relay)](/integrations/channels/bluebubbles) — Remote HTTP/webhook relay to a macOS Messages host
- [Channel Security](/integrations/channels/security-and-pairing) — Pairing Store & `allowFrom` allowlists
