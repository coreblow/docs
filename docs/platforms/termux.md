---
title: Termux (Android CLI)
description: Run CoreBlow CLI or lightweight Go CoreChat client inside Termux on Android devices
---

# Termux (Android CLI)

Power users can run the **CoreBlow CLI** (to manage a remote Gateway over Tailscale/SSH) or lightweight sessions inside **Termux** (`pkg` on Android 8+).

## Connecting to a Remote Gateway (Recommended)

Point Termux directly at a primary Gateway running on a desktop, home server, or VPS rather than hosting heavy workloads on mobile battery:

```bash
pkg update && pkg upgrade -y
pkg install -y nodejs-lts git openssh
node -v   # Confirm >= v22.12.0
npm install -g coreblow

export COREBLOW_GATEWAY_URL="wss://gateway.example.ts.net"
export COREBLOW_GATEWAY_TOKEN="<token>"
coreblow status
coreblow tui
```

For native Android UI, push notifications, and background node capabilities, install the dedicated [Android Companion App](/platforms/android) (`ai.coreblow.app`).

## Related Pages

- [Android Companion App](/platforms/android) — Native Kotlin/Compose Android app
- [Remote Gateway Architecture](/ecosystem-fleet) — `corechat` lightweight Go CLI client
