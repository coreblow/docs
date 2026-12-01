---
title: Raspberry Pi & ARM64 SBCs
description: Run CoreBlow Gateway as an always-on low-power home hub on Raspberry Pi 4/5 or ARM64 single-board computers
---

# Raspberry Pi & ARM64 SBCs

A **Raspberry Pi 4 / Raspberry Pi 5** (4 GB+ RAM, 64-bit Raspberry Pi OS Bookworm / Ubuntu ARM64) makes a quiet, always-on personal CoreBlow Gateway and IoT/channel hub.

## Recommended Hardware & OS

- **Architecture:** `aarch64` / `arm64` 64-bit OS (avoid 32-bit `armv7l` images for Node 22 memory headroom)
- **Storage:** USB 3 SSD or high-endurance A2 microSD card for Cory SQLite WAL durability
- **Swap:** Configure at least `2 GB` zram/swap if running on 2–4 GB boards

## Quick Setup

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow doctor
coreblow channels status --probe
```

On constrained ARM64 boards, keep local Chromium browser tools disabled unless needed and prefer Docker or lightweight remote sandboxes (`tools.profile` scoped appropriately).

## Related Pages

- [Linux Installation](/install/linux) — Universal Linux installer & systemd linger
- [Performance Tuning](/start/performance-tuning) — Memory and concurrency tuning
