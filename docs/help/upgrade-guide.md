---
title: Upgrade Guide
description: Step-by-step instructions for upgrading CoreBlow CLI, Docker containers, Homebrew, Nix, and CoreBlow Studio Desktop cleanly
---

# Upgrade Guide

Upgrade CoreBlow safely while preserving `~/.coreblow` state, pairing allowlists, sessions, and Cory memory.

## 1. Back Up State First

```bash
coreblow backup create --verify
```

## 2. Upgrade by Installation Method

- **npm CLI:**
  ```bash
  npm install -g coreblow@latest
  ```
- **Homebrew:**
  ```bash
  brew update && brew upgrade coreblow/tap/coreblow
  ```
- **Nix Flake:** Update flake inputs (`nix flake update`) and rebuild/run `github:coreblow/nix-coreblow`.
- **Docker Compose:**
  ```bash
  docker compose pull && docker compose up -d
  ```
- **CoreBlow Studio Desktop (`apps/desktop/`):** Use the built-in `electron-updater` prompt (**Check for Updates** in Tray/Settings) or install the latest release archive from [GitHub Releases](https://github.com/coreblow/coreblow/releases).

## 3. Post-Upgrade Verification

```bash
coreblow --version
coreblow doctor
coreblow gateway restart
coreblow channels status --probe
```

## Related Pages

- [Upgrading to CoreBlow v2.x](/migration/v1-to-v2) — Major v1 -> v2 architectural changes
- [Configuration Migration](/migration/config-migration) — Automated schema repairs in `coreblow doctor`
