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

## Gateway Single-Source-of-Truth Sync

CoreBlow Studio Desktop stays synchronized with the local Gateway (`~/.coreblow/coreblow.json`) so changes made in Desktop, Web Control UI, and CLI always reflect the same live state:

- **Automatic Local Authentication (IPC)**: The Electron main process reads `gateway.auth.token` from `~/.coreblow/coreblow.json` and provides it privately to the renderer over IPC (`coreblowDesktop.gateway.getAuthToken()`), attaching `Authorization: Bearer` headers automatically on loopback requests.
- **Canonical Plugins & Channels**: Enabling or disabling plugins in CoreHub or configuring messaging channels (`telegram`, `discord`, `slack`, `whatsapp`, `signal`, `imessage`) writes directly to Gateway (`POST /api/corehub/plugins/:id/toggle` and `POST /api/corehub/channels/:platform/configure`) rather than isolated browser `localStorage`.
- **Optimistic-Concurrency Runtime Settings**: Core runtime preferences (`agents.defaults.thinkingDefault`, `memory.backend`, `logging.redactSensitive`) hydrate from `GET /api/corehub/config` and save via `PATCH /api/corehub/config` using `baseHash` conflict detection (`409 Conflict` auto-reloads and retries once without clobbering redacted secrets).
- **Unified Cross-Surface Sessions**: Threads created in Desktop mirror into the canonical Gateway session store (`sessions.json` + JSONL transcripts), and threads from Web Control UI, CLI, or external channels appear in the Desktop sidebar and refresh automatically when selected.

## Security Isolation Posture

CoreBlow Studio Desktop enforces hardened Electron isolation boundaries:

- Renderer windows enable `webPreferences.sandbox: true` and strict Content Security Policy rules (`'unsafe-eval'` disabled).
- Managed local Gateway daemon spawns isolate execution via `ELECTRON_RUN_AS_NODE=1`.
- Screen-capture capabilities require explicit interactive user consent before sharing frames into any agent turn.

## Related Documentation

- [Desktop OS Install Guides](/getting-started/install/macos)
- [Web Control UI](/user-guide/web-control-ui)
- [Gateway Architecture & Lifecycle](/user-guide/gateway)
