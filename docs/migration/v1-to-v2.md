---
title: Upgrading to CoreBlow v2.x
description: Upgrade safely across CoreBlow v1.x/v2.x releases including CoreBlow Studio Desktop, SecretRef configs, and CoreFlow
---

# Upgrading to CoreBlow v2.x

Upgrade existing CoreBlow v1.x or early v2.x deployments cleanly to **v2.6.0+** with zero state loss.

## Pre-Upgrade Checklist

1. **Back Up State:** Create and verify an archive before changing binaries or containers:
   ```bash
   coreblow backup create --verify
   ```
2. **Review Key Architectural Changes in v2.x:**
   - **Unified Cross-Platform Desktop:** **CoreBlow Studio Desktop** (`apps/desktop/` — Electron + Vite + React across macOS, Linux, and Windows) replaces earlier standalone legacy native wrappers (`apps/macos/` is retired).
   - **Native Microkernel & CoreFlow:** 12-service internal runtime, Cory 4-layer memory, TaskFlows (`coreblow flows`), and native MCP bridge (`75` native tools).
   - **Strict SecretRef & Sandbox Posture:** Hardened plaintext-secret audit (`coreblow security audit`) and Bubblewrap (`corebox`) / Docker sandbox isolation.

## Step-by-Step Upgrade

```bash
# 1. Update CLI package (or pull updated Docker image / DMG / AppImage / EXE)
npm install -g coreblow@latest

# 2. Validate & migrate configuration schema automatically
coreblow doctor
coreblow config validate

# 3. Restart Gateway & probe channels
coreblow gateway restart
coreblow channels status --probe
```

## Related Pages

- [Upgrade Guide](/help/upgrade-guide) — Routine version bump workflow
- [Configuration Migration](/migration/config-migration) — `coreblow doctor` & SecretRef updates
