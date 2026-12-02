---
title: Linux Installation & Platform Guide
description: Install and run CoreBlow v2.6.0 on Linux with systemd user services, loginctl lingering, Bubblewrap OS sandboxing, and Studio Desktop AppImage/deb.
read_when:
  - Installing CoreBlow on Ubuntu, Debian, or general Linux workstations and servers
  - Configuring 24/7 systemd user daemon lingering
  - Setting up Bubblewrap OS sandboxing or CoreBlow Studio Desktop (.AppImage / .deb)
---

# Linux Installation & Platform Guide

Linux is CoreBlow's primary server and workstation target, combining low-overhead Node.js `22.12+` daemon execution, **systemd user service** lifecycle management, **Bubblewrap (`bwrap`)** OS process isolation, and native **CoreBlow Studio Desktop** (`x64` / `arm64`) packaging.

## 1. CLI & Gateway Installation

### Universal Script (Recommended)

Bootstraps Node.js 22+ if missing, installs `coreblow@2.6.0`, and runs interactive daemon onboarding:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
```

### Direct npm / Homebrew / Nix

```bash
# Require Node.js >= 22.12.0
npm install -g coreblow
coreblow onboard --install-daemon

# Alternatives via official fleet satellites:
brew install coreblow/tap/coreblow
nix run github:coreblow/nix-coreblow
```

## 2. Managing the `systemd --user` Gateway Service

Running `coreblow onboard --install-daemon` registers a user systemd service binding loopback port `18789`:

```bash
# Inspect Gateway health and systemd unit status
coreblow gateway status
systemctl --user status coreblow-gateway
journalctl --user -u coreblow-gateway -f
```

### Always-On Headless Servers (`loginctl enable-linger`)

By default, systemd stops `--user` services when your SSH session logs out. On headless Linux servers running 24/7 messaging bots or [Cron](/guides/automation/cron-scheduled-tasks) schedules, enable lingering once:

```bash
sudo loginctl enable-linger "$USER"
```

## 3. Linux Bubblewrap (`bwrap`) Sandboxing (`corebox`)

Install `bubblewrap` (`sudo apt install bubblewrap` on Debian/Ubuntu) to unlock fast kernel namespace sandboxing via CoreBlow's sandbox layer and [`coreblow/corebox`](https://github.com/coreblow/corebox):

- Read-only system bind mounts (`--ro-bind`)
- Ephemeral `--tmpfs /tmp` isolation per execution
- Strict environment variable scrubbing before spawning child processes
- Zero container startup delay compared to Docker for lightweight shell commands

## 4. CoreBlow Studio Desktop on Linux

Download `CoreBlow-2.6.0-linux-x64.AppImage`, `CoreBlow-2.6.0-linux-arm64.AppImage`, or `.deb` packages from [GitHub Releases](https://github.com/coreblow/coreblow/releases) and verify checksums against `SHA256SUMS.txt`:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
chmod +x CoreBlow-*.AppImage
./CoreBlow-*.AppImage
```

Studio Desktop adds a persistent Linux System Tray indicator, hide-to-tray mode, and `electron-updater` release checks while sharing the local Gateway state directory (`~/.coreblow`). See [CoreBlow Studio Desktop](/user-guide/desktop-studio).

## Related Guides

- [Distribution Guides (Alpine / Arch / CentOS / Fedora)](/getting-started/install/linux-distros)
- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Security & Sandboxing](/guides/security/sandboxing)
