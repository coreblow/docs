---
title: Backup & Restore Setup
description: Create and verify encrypted state archives with coreblow backup and safely snapshot Docker/ Cory SQLite data
---

# Backup & Restore Setup

Protect your CoreBlow configuration, credentials, channel pairing stores, Cory 4-layer memory SQLite databases, and agent workspaces using the built-in `coreblow backup` workflow (`src/cli/program/register.backup.ts`).

## 1. Create & Verify an Archive (`coreblow backup create`)

```bash
# Preview what will be archived without writing to disk
coreblow backup create --dry-run --json

# Create a verified backup archive in a target directory
coreblow backup create --output ~/Backups --verify
```

### Useful Options

| Flag | Purpose |
| --- | --- |
| `--output <path>` | Target archive filename or destination directory |
| `--verify` | Validates the backup manifest and payload integrity immediately after writing |
| `--only-config` | Archives only the active JSON configuration file |
| `--no-include-workspace` | Excludes agent workspace directories to keep state/credential archives compact |
| `--dry-run` | Prints the backup plan without writing files |

## 2. Docker & Volume Snapshots

When running via Docker Compose (`docker-compose.yml`), stop writes cleanly or pause cron/agent traffic briefly before backing up `~/.coreblow` and `~/.coreblow/workspace` so SQLite WAL journals are consistent.

## 3. Verification Check Before Upgrades

Run a verified backup before executing major upgrades or schema migrations (`coreblow backup create --verify && coreblow doctor`).

## Related Pages

- [CLI: backup](/cli/backup) — Full `coreblow backup` subcommand reference
- [Backup & Restore Help](/help/backup-restore) — Disaster recovery & manual restore steps
- [Database Migration](/migration/database-migration) — Moving Cory SQLite state across hosts
