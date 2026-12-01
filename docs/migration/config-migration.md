---
title: Configuration Migration
description: Upgrade coreblow.json schemas safely with coreblow doctor and migrate plaintext secrets to SecretRefs
---

# Configuration Migration

CoreBlow evolves `coreblow.json` strictly with backward-compatible detection and automated schema migration tooling inside `coreblow doctor` (`src/commands/doctor-config-flow.ts`).

## 1. Automated Schema Migration (`coreblow doctor`)

Whenever you upgrade CoreBlow across versions, run:

```bash
coreblow config validate
coreblow doctor
```

`coreblow doctor` detects deprecated configuration shapes (such as legacy cron notify fallbacks, stale channel keys, or old provider entries), previews exact changes, and updates `coreblow.json` safely (`--yes` / `--non-interactive` in automation).

## 2. Migrating Plaintext Keys to `SecretRef` (`coreblow secrets configure`)

Migrate hardcoded plaintext credentials inside `coreblow.json` into environment-backed, file-backed, or keychain `SecretRef` objects cleanly via CLI (`coreblow secrets configure`). Note that plaintext-to-SecretRef migration in-place is one-way for rewritten config entries—create a backup first (`coreblow backup create --only-config`).

## Related Pages

- [CLI: doctor](/cli/doctor) — Config repair and maintenance checks
- [CLI: secrets](/cli/secrets) — Managing `SecretRef` credentials
