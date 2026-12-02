---
title: Windows & WSL2 Installation
description: Install CoreBlow natively on Windows 10/11 via PowerShell or CoreBlow Studio Desktop (.exe), or run inside Ubuntu/Debian WSL2 with systemd.
read_when:
  - Installing CoreBlow on Windows 10/11 (x64 or arm64)
  - Choosing between native Windows PowerShell and WSL2 Linux workflows
  - Configuring systemd inside WSL2 for always-on daemons and sandboxes
---

# Windows & WSL2 Installation

CoreBlow supports **Windows 10/11 (`x64` / `arm64`)** natively via PowerShell CLI tooling and **CoreBlow Studio Desktop**, as well as inside **Windows Subsystem for Linux 2 (WSL2)** for teams wanting Linux systemd units and Bubblewrap (`bwrap`) / Linux Docker sandboxing.

## Option 1: Native Windows Installation

### PowerShell Quick Install (Recommended CLI)

Checks `Node.js >= 22.12.0` (provisioning via `winget` or a SHA-256 verified portable Node.js 22 LTS archive checked with `Get-FileHash` against `SHASUMS256.txt` into `%USERPROFILE%\.coreblow\runtime\node`), installs `coreblow`, updates your User `PATH` idempotently, writes `install-receipt.json`, and launches onboarding:

```powershell
irm https://coreblow.com/install.ps1 | iex
coreblow --version
coreblow onboard --install-daemon
```

To customize parameters without editing the script, pass flags or environment variables before invoking:

```powershell
# Preview actions as JSON without modifying disk or User PATH
& ([scriptblock]::Create((irm https://coreblow.com/install.ps1))) -DryRun -Json -Channel stable

# Unattended install skipping interactive onboarding
$env:COREBLOW_NO_ONBOARD = "1"
irm https://coreblow.com/install.ps1 | iex
```

Supported parameters match the POSIX installer: `-Channel` (`stable`, `beta`, `next`, `dev`, `main`), `-FromSource`, `-Dir`, `-Branch`, `-Commit`, `-StateDir`, `-Manifest`, `-Stage`, `-Json`, `-DryRun`, `-NoOnboard`, `-SkipBuild`, `-SkipShellPath`, and `-SkipNodeBootstrap`.

Or install globally via npm inside PowerShell or Windows Terminal (`Node.js >= 22.12.0`):

```powershell
npm install -g coreblow
coreblow doctor
```

### CoreBlow Studio Desktop (`.exe` / Portable)

Download `CoreBlow-2.6.0-win-x64.exe` (NSIS installer) or the portable executable (`x64` / `arm64`) from [GitHub Releases](https://github.com/coreblow/coreblow/releases) alongside `SHA256SUMS.txt`. Studio Desktop includes:

- Native Windows System Tray icon (Online/Offline indicator, Open CoreBlow, New Chat, Restart Gateway, Check for Updates, Quit)
- Hide-to-tray close behavior and `electron-updater` update checks (`latest.yml`)
- OS-aware Windows `PATH`, PowerShell, and `cmd.exe` tool execution with shell-wrapper approval guards (`src/node-host/exec-policy.ts`)

## Option 2: WSL2 (Ubuntu 24.04 / Debian 12)

Running the Gateway inside **WSL2** combines Windows convenience with Linux sandboxing (`bwrap` / Docker) and `systemd --user` daemons while still letting Windows browsers and Studio Desktop talk seamlessly over `127.0.0.1:18789`.

1. **Enable `systemd` inside `/etc/wsl.conf`:**
   ```ini
   [boot]
   systemd=true
   ```
2. **Restart WSL from PowerShell and install inside your distro:**
   ```powershell
   wsl --shutdown
   ```
   ```bash
   curl -fsSL https://coreblow.com/install.sh | sh
   coreblow doctor
   ```
3. **Keep Workspaces on Linux ext4 (`~/workspace`):** Storing Cory SQLite WAL databases and Git checkouts on the native WSL filesystem (`~/.coreblow`) avoids slow `/mnt/c/` 9P cross-filesystem I/O and file-locking overhead.

## Related Guides

- [CoreBlow Studio Desktop](/user-guide/desktop-studio)
- [coreblow uninstall](/cli/uninstall)
- [Docker & Compose Installation](/getting-started/install/docker)
- [Troubleshooting Hub](/getting-started/troubleshooting)
