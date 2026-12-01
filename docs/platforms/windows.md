---
title: Windows Platform Guide
description: Native Windows CLI/Gateway runtime, CoreBlow Studio Desktop (.exe), System Tray, and PowerShell installation
---

# Windows Platform Guide

CoreBlow supports native **Windows 10/11 (`x64` / `arm64`)** via **CoreBlow Studio Desktop** (`apps/desktop/`) and PowerShell CLI installation, alongside **WSL2** for Linux-native sandboxing and systemd workflows.

## CoreBlow Studio Desktop on Windows

Download `CoreBlow-<version>-win-x64.exe` (NSIS installer or portable build) from [GitHub Releases](https://github.com/coreblow/coreblow/releases):

- **System Tray:** Background tray icon showing Gateway online/offline state, New Chat shortcut (`coreblow:tray:new-chat`), Restart Gateway, Update checks (`electron-updater`), and Quit.
- **OS-Aware Process Handling:** Automatically resolves Windows `PATH` and PowerShell / `cmd.exe` tool environments without needing Linux shims.

## PowerShell CLI & Windows Service

```powershell
irm https://coreblow.com/install.ps1 | iex
coreblow doctor
coreblow status
```

If you need Linux Bubblewrap (`bwrap`), POSIX shell scripts, or full Linux Docker sandboxing across Linux developer workflows, see [WSL2 Guide](/platforms/wsl).

## Related Pages

- [Windows Installation](/install/windows) — Step-by-step installer & checksum verification
- [WSL2 Guide](/platforms/wsl) — Running CoreBlow inside Windows Subsystem for Linux
