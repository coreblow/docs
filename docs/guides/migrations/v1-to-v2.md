---
title: Upgrading to CoreBlow v2.x and Schema Migrations
description: Safe v1.x-to-v2.x upgrades preserving ~/.coreblow state, CoreBlow Studio Desktop transition, coreblow doctor schema migration, and SecretRef conversion.
read_when:
  - Upgrading CoreBlow v1.x or early v2.x installations to v2.6.0+
  - Migrating coreblow.json config schemas with coreblow doctor
  - Converting plaintext API keys into SecretRefs via coreblow secrets configure
---

# Upgrading to CoreBlow v2.x and Schema Migrations

Upgrade existing CoreBlow v1.x or early v2.x hosts cleanly to **v2.6.0+** without losing credentials, pairing records, sessions, or Cory memory.

## 1. Pre-Upgrade Checklist & Key v2.x Changes

Always capture and verify a state backup before updating binaries or containers:

```bash
coreblow backup create --verify
```

Review major architectural shifts in v2.x:

- **Cross-Platform Desktop**: **CoreBlow Studio Desktop** (`apps/desktop/` — Electron + Vite + React across macOS, Linux, and Windows) replaces legacy wrapper apps (`apps/macos/` is retired).
- **12-Service Microkernel & CoreFlow**: Native `cory-memory` (4-layer SQLite WAL + FTS5), `TaskFlows` (`coreblow flows`), `coreblow mcp serve` (`75` native tools), and 3-Tier Auto-Bypass orchestration.
- **Hardened SecretRefs & Sandboxes**: Plaintext credential detection (`coreblow security audit`), `vault.enc`, Apple Seatbelt, and Linux Bubblewrap (`corebox`) / Docker sandboxing.

## 2. Step-by-Step Upgrade & Config Migration (`coreblow doctor`)

```bash
# 1. Update CLI binary or container tag (or install latest Desktop bundle)
npm install -g coreblow@latest

# 2. Validate & migrate legacy coreblow.json entries automatically
coreblow config validate
coreblow doctor

# 3. Restart Gateway and verify channel connectivity
coreblow gateway restart
coreblow channels status --probe
```

`coreblow doctor` (`src/commands/doctor-config-flow.ts`) detects deprecated keys (older cron flags, stale channel entries, legacy provider settings), previews changes, and rewrites `coreblow.json` cleanly (`--yes` / `--non-interactive` in CI).

## 3. Migrating Plaintext Keys to `SecretRef` (`coreblow secrets configure`)

Replace inline plaintext tokens in `coreblow.json` with environment-, file-, or keychain-backed `SecretRef` objects:

```bash
coreblow backup create --only-config --verify
coreblow secrets configure
```

Rewriting plaintext keys to `SecretRef` in place is one-way—keep the verified config backup before running it.

## Related Documentation

- [Upgrading & Rollbacks](/getting-started/upgrading-and-rollbacks)
- [Deployment & State Migrations](/guides/migrations/deployment-and-state)
- [Plugin & SDK Migrations](/guides/migrations/plugins-and-sdk)
