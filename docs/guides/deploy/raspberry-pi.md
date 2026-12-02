---
title: Raspberry Pi & ARM64 Home Hub Setup
description: Run CoreBlow Gateway 24/7 on Raspberry Pi 4/5 or ARM64 single-board computers with 64-bit OS, SSD/A2 storage, swap headroom, and low-footprint sandboxing.
read_when:
  - Hosting an always-on personal Gateway on Raspberry Pi 4/5 or ARM64 SBCs
  - Optimizing RAM, zram swap, and SSD durability for Cory SQLite WAL
---

# Raspberry Pi & ARM64 Home Hub Setup

A **Raspberry Pi 4 / Raspberry Pi 5** (`4 GB` or `8 GB` RAM) or comparable **64-bit ARM64 (`aarch64`)** single-board computer makes a quiet, low-power always-on CoreBlow Gateway and messaging hub.

## Recommended Hardware & Storage

- **OS Architecture**: 64-bit Raspberry Pi OS Bookworm or Ubuntu Server ARM64 (`aarch64`). Avoid 32-bit `armv7l` builds for Node.js `>= 22.12` memory stability.
- **Disk I/O**: Boot from USB 3 NVMe/SSD or a high-endurance A2 microSD card to support steady Cory SQLite WAL checkpoints and session appends.
- **Memory & Swap**: Enable at least `2 GB` `zram` or swap headroom on `2 GB`–`4 GB` boards to handle Chromium automation or large npm/extension builds cleanly.

## Quick Setup

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow onboard
coreblow doctor
coreblow channels status --probe
```

On constrained ARM64 boards, keep local Playwright/Chromium browser automation disabled unless actively needed, use remote cloud inference or an external Ollama server on your LAN, and keep `tools.profile` scoped to avoid heavy concurrent builds.

## Related Documentation

- [Linux Installation](/getting-started/install/linux)
- [Backup, Restore & Performance Tuning](/guides/operations/backup-and-performance)
- [Remote Access & Tailscale](/user-guide/gateway/remote-and-tailscale)
