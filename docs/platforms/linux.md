---
title: Linux Platform Guide
description: Systemd user services, Bubblewrap OS sandboxing, CoreBlow Studio Desktop, and headless server setup on Linux
---

# Linux Platform Guide

Linux is the primary server and workstation target for CoreBlow, supporting native **systemd user services**, **Bubblewrap (`bwrap`) OS process sandboxing**, Docker sandboxes, CLI/TUI, and **CoreBlow Studio Desktop** (`.AppImage` / `.deb`).

## Service Management (`systemd --user`)

```bash
coreblow onboard --install-daemon
systemctl --user status coreblow-gateway
journalctl --user -u coreblow-gateway -f
```

For headless servers where agents run 24/7 (including [Cron](/automation/scheduled-tasks) and messaging channels) even without an active SSH session:

```bash
sudo loginctl enable-linger "$USER"
```

## OS Process Isolation & CoreBox

Linux hosts with `bubblewrap` (`bwrap`) installed gain clean-room read-only filesystem binding (`--ro-bind`), isolated `/tmp`, and environment scrubbing through `corebox` (`coreblow/corebox`) alongside Docker sandbox images.

## CoreBlow Studio Desktop

Linux desktop users (`x64` / `arm64`) can install `.deb` or `.AppImage` builds with system tray status indicators, Gateway supervision, and `electron-updater` release checks (`coreblow desktop`).

## Related Pages

- [Linux Installation](/install/linux) — Package managers, Homebrew, and Nix
- [CoreBlow Studio Desktop](/platforms/desktop) — Desktop features & tray controls
