---
title: WSL2 (Windows Subsystem for Linux)
description: Run CoreBlow Gateway inside Ubuntu/Debian WSL2 with systemd, Docker Desktop integration, and Windows Studio Desktop
---

# WSL2 (Windows Subsystem for Linux)

Running the **CoreBlow Gateway** inside **WSL2 (Ubuntu 24.04 or Debian 12)** gives Windows developers full POSIX tooling, systemd user units, and Linux sandbox support while seamlessly connecting from Windows browsers or [CoreBlow Studio Desktop](/platforms/desktop).

## 1. Enable systemd in `/etc/wsl.conf`

Ensure WSL2 boots systemd so `coreblow onboard --install-daemon` manages the Gateway automatically:

```ini
[boot]
systemd=true
```

Restart WSL from Windows PowerShell with `wsl --shutdown`, reopen Ubuntu, and run:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow doctor
```

## 2. Networking Between WSL2 and Windows

By default, WSL2 forwards `127.0.0.1:18789` to the Windows host so `http://127.0.0.1:18789` works directly in Windows browsers. Keep agent workspaces on the fast Linux ext4 filesystem (`~/workspace`) rather than `/mnt/c/` for fast Git and SQLite I/O.

## Related Pages

- [Windows Platform Guide](/platforms/windows) — Native Windows CLI & Studio Desktop
- [Linux Installation](/install/linux) — Standard Linux setup
