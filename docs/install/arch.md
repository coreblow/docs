---
title: Arch Linux Installation
description: Install CoreBlow on Arch Linux via Node.js 22 LTS, npm, Homebrew, or from source with pnpm
---

# Arch Linux Installation

Install CoreBlow on Arch Linux using official Node.js 22+ packages, `pnpm`, Homebrew on Linux, or Nix.

## Requirements

- **Node.js >= 22.12** (`nodejs-lts-jod` or current `nodejs` package >= 22.12)
- `git`, `curl`, and optional `bubblewrap` for clean OS process sandboxing (`corebox` / Linux `bwrap`)

## Global npm Install (Recommended)

```bash
sudo pacman -Syu --needed nodejs npm git curl bubblewrap
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard --install-daemon
```

Because `--install-daemon` integrates with `systemd --user`, enable lingering if your Gateway runs after logout:

```bash
loginctl enable-linger "$USER"
```

## Verify Installation

```bash
coreblow doctor
coreblow status
```

## Related Pages

- [Linux Platform Guide](/platforms/linux) — Systemd user services and Bubblewrap isolation
- [Installation Overview](/install) — All supported installation channels
