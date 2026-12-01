---
title: macOS Platform Guide
description: LaunchAgents, Apple Silicon CoreBlow Studio Desktop, CoreBar SwiftUI companion, and iMessage bridging on macOS
---

# macOS Platform Guide

On **macOS** (Apple Silicon `arm64` and Intel `x64`, macOS 12+), CoreBlow supports LaunchAgent background daemons, **CoreBlow Studio Desktop** (`apps/desktop/`), the standalone SwiftUI **CoreBar** companion (`coreblow/corebar`), and local **iMessage / BlueBubbles** bridging.

## Background Service (`LaunchAgent`)

Running `coreblow onboard --install-daemon` registers and loads a user `LaunchAgent` so the Gateway starts automatically at login:

```bash
coreblow gateway status
coreblow doctor
```

## Desktop & Menu Bar Companions

- **CoreBlow Studio Desktop (`apps/desktop/`):** Sole canonical Electron + Vite + React desktop shell (`CoreBlow-<version>-darwin-arm64.dmg` / `.zip`), bundling built-in macOS Menu Bar controls and `electron-updater` update notifications.
- **CoreBar (`coreblow/corebar`):** Lightweight native SwiftUI macOS menu bar monitor displaying live Gateway connectivity, latency, and health state.

## macOS Permissions Checklist

When using macOS-specific bridges or nodes, grant appropriate privacy permissions under **System Settings → Privacy & Security**:

- **Full Disk Access:** Required only if running local [iMessage](/channels/imessage) (`imsg` reading `chat.db`) or BlueBubbles relay on that Mac.
- **Screen Recording / Accessibility:** Required only if using local Desktop screen capture or Node Host UI automation (`coreblow nodes`).

## Related Pages

- [macOS Installation](/install/macos) — Homebrew & DMG install instructions
- [CoreBlow Studio Desktop](/platforms/desktop) — Unified Desktop app documentation
