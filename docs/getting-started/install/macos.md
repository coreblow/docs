---
title: macOS Installation & Platform Guide
description: Install CoreBlow on Apple Silicon or Intel Macs via install.sh, Homebrew, or CoreBlow Studio Desktop DMG, LaunchAgents, and CoreBar.
read_when:
  - Installing CoreBlow on macOS (Apple Silicon arm64 or Intel x64)
  - Configuring LaunchAgents, Seatbelt sandboxing, iMessage permissions, or CoreBar
---

# macOS Installation & Platform Guide

CoreBlow runs natively on **macOS 12.0+** (`arm64` Apple Silicon and `x64` Intel) with automated LaunchAgent supervision, **CoreBlow Studio Desktop** (`apps/desktop/`), the lightweight SwiftUI **CoreBar** companion (`coreblow/corebar`), Apple Seatbelt (`sandbox-exec`) execution isolation, and native iMessage bridging.

## 1. CLI & Gateway Installation

### Universal Script or Homebrew (Recommended)

```bash
# Automatic Node.js 22 setup + coreblow onboard --install-daemon
curl -fsSL https://coreblow.com/install.sh | sh

# Or via official Homebrew Tap (depends on node@22)
brew install coreblow/tap/coreblow
coreblow onboard --install-daemon
```

Or via npm with `Node.js >= 22.12.0` already installed:

```bash
npm install -g coreblow
coreblow onboard --install-daemon
```

## 2. CoreBlow Studio Desktop & CoreBar

- **CoreBlow Studio Desktop (`apps/desktop/`):** Sole canonical Electron + Vite + React desktop application (`ai.coreblow.studio`). Download `CoreBlow-2.6.0-darwin-arm64.dmg` (or `x64.dmg` / `.zip`) from [GitHub Releases](https://github.com/coreblow/coreblow/releases). Includes a native macOS Menu Bar tray (`trayTemplate.png` / `trayTemplate@2x.png`), live Gateway Online/Offline control, New Chat shortcut (`coreblow:tray:new-chat`), `coreblow desktop --session latest` handoff, and automatic `electron-updater` checks (`latest-mac.yml`).
- **CoreBar (`coreblow/corebar`):** Optional native SwiftUI macOS menu bar monitor displaying live Gateway latency, service state, and health checks.

## 3. LaunchAgent Lifecycle & Headless Macs

`coreblow onboard --install-daemon` installs a user `LaunchAgent` that starts the Gateway (`127.0.0.1:18789`) cleanly whenever your macOS user session logs in:

```bash
coreblow gateway status
coreblow doctor
```

> **Note:** macOS user LaunchAgents require an active logged-in graphical session. For dedicated headless Mac mini servers, configure automatic user login to a locked screen or run under a custom supervised daemon as noted in `coreblow gateway`.

## 4. macOS Privacy & Security Permissions Checklist

Under **System Settings → Privacy & Security**, grant only permissions required by the features you enable:

- **Full Disk Access:** Required solely if bridging local Apple Messages (`extensions/imessage` reading `~/Library/Messages/chat.db`) or running BlueBubbles Server on the same Mac.
- **Screen Recording / Accessibility:** Required only when granting interactive desktop screen capture consent or local Node Host UI automation (`coreblow nodes`).

## Related Guides

- [CoreBlow Studio Desktop](/user-guide/desktop-studio) — Architecture & sandbox details
- [iMessage Local Bridge](/integrations/channels/imessage) · [BlueBubbles Relay](/integrations/channels/bluebubbles)
- [Upgrading & Rollbacks](/getting-started/upgrading-and-rollbacks)
