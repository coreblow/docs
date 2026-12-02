---
title: CoreBlow Studio Desktop App
description: Cross-platform Electron Desktop client (apps/desktop/) for macOS, Linux, and Windows — System Tray, CLI --session handoff, hardened sandbox, and automatic updates.
read_when:
  - Installing or configuring CoreBlow Studio Desktop on macOS, Linux, or Windows
  - Handing off active terminal sessions into Desktop with coreblow desktop --session
  - Inspecting Electron security isolation and signed release artifacts
---

# CoreBlow Studio Desktop App

**CoreBlow Studio Desktop** (`apps/desktop/`) is the sole canonical cross-platform Desktop client for CoreBlow across **macOS**, **Linux**, and **Windows**. Built with Electron, Vite, and React, it shares Gateway state seamlessly with the terminal CLI and Web Control UI.

## Signed Release Artifacts

Each tagged release publishes platform installers alongside cryptographic checksums and update manifests on [GitHub Releases](https://github.com/coreblow/coreblow/releases):

| Platform | Package Formats | Auto-Update Manifest |
| :--- | :--- | :--- |
| **macOS** | `.dmg`, `.zip` | `latest-mac.yml`, `SHA256SUMS.txt` |
| **Linux** | `.AppImage`, `.deb` | `latest-linux.yml`, `SHA256SUMS.txt` |
| **Windows** | `.exe` | `latest.yml`, `SHA256SUMS.txt` |

## Daily Workflow & Features

- **Native Menu Bar & System Tray**: Displays real-time Gateway `Online`/`Offline` status with quick actions (`Open CoreBlow`, `New Chat` via `coreblow:tray:new-chat`, `Restart Gateway`, `Check for Updates`, `Quit`) plus hide-to-tray background behavior.
- **Seamless CLI Session Handoff (`--session`)**: Pick up an ongoing terminal thread inside the Desktop workspace without exporting or re-pasting history:

```bash
coreblow desktop --session latest
```

- **Built-In Update Banner (`electron-updater`)**: Checks GitHub Releases cleanly (toggleable in Settings) and alerts you inside the window when a verified update is ready.

## Security Isolation Posture

CoreBlow Studio Desktop enforces hardened Electron isolation boundaries:

- Renderer windows enable `webPreferences.sandbox: true` and strict Content Security Policy rules (`'unsafe-eval'` disabled).
- Managed local Gateway daemon spawns isolate execution via `ELECTRON_RUN_AS_NODE=1`.
- Screen-capture capabilities require explicit interactive user consent before sharing frames into any agent turn.

## Related Documentation

- [Desktop OS Install Guides](/getting-started/install/macos)
- [Web Control UI](/user-guide/web-control-ui)
- [Gateway Architecture & Lifecycle](/user-guide/gateway)
