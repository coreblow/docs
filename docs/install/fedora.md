---
title: Fedora Installation
description: Install CoreBlow CLI, Gateway, and CoreBlow Studio Desktop on Fedora Workstation or Server
---

# Fedora Installation

Fedora provides up-to-date Node.js 22+ streams, systemd user units, Bubblewrap (`bubblewrap`), and Podman out of the box.

## CLI & Gateway via dnf + npm

```bash
sudo dnf install -y nodejs npm git curl bubblewrap
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard --install-daemon
```

## CoreBlow Studio Desktop

Download the latest Linux `.AppImage` from [GitHub Releases](https://github.com/coreblow/coreblow/releases) (or use the `.deb` release inside a Debian container/distrobox), verify against `SHA256SUMS.txt`, and make the `.AppImage` executable:

```bash
chmod +x CoreBlow-*.AppImage
./CoreBlow-*.AppImage
```

## Related Pages

- [CoreBlow Studio Desktop](/platforms/desktop) — Tray integration, auto-updates, and Electron sandbox
- [Linux Platform Guide](/platforms/linux) — Daemon lifecycle and sandboxing
