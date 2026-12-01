---
title: Backup & Restore Recovery
description: Verify archives with coreblow backup and restore configuration, credentials, memory stores, and workspaces cleanly
---

# Backup & Restore Recovery

Recover a damaged or relocated CoreBlow instance cleanly from verified `coreblow backup` archives.

## Creating Verified Backups Before Changes

```bash
coreblow backup create --verify
# Or exclude workspaces for lightweight state snapshots:
coreblow backup create --no-include-workspace --verify
```

## Restoring an Archive Safely

1. **Stop Active Gateway Daemons:** Run `coreblow gateway stop` (or `docker compose stop`) so no background Cron or channel process holds SQLite locks.
2. **Preserve a Safety Copy:** Rename the broken `~/.coreblow` directory (`mv ~/.coreblow ~/.coreblow.pre-restore`) before extracting the archive.
3. **Extract & Validate:** Extract your verified archive back into `~/.coreblow`, confirm file permissions (`chmod 700 ~/.coreblow ~/.coreblow/credentials`), and run:
   ```bash
   coreblow doctor
   coreblow channels status --probe
   ```

## Related Pages

- [Backup Setup Tutorial](/start/backup-setup) — Scheduling and configuring backups
- [Database Migration](/migration/database-migration) — Safe Cory SQLite WAL relocation
