---
title: Upgrading & Rollbacks
description: Safely back up state with coreblow backup, upgrade across npm, Homebrew, Nix, Docker, or Desktop, and roll back cleanly if needed.
read_when:
  - Upgrading CoreBlow CLI, Gateway, Docker containers, or Studio Desktop
  - Creating verified pre-upgrade backups or rolling back a broken state directory
---

# Upgrading & Rollbacks

Protect configuration (`coreblow.json`), credentials, pairing allowlists, and Cory 4-layer SQLite memory before every version upgrade, and recover deterministically if a rollback is ever needed.

## 1. Pre-Upgrade Verified Backup

Stop writes or pause background cron traffic briefly, then generate a verified archive using `coreblow backup` (`src/cli/program/register.backup.ts`):

```bash
# Inspect exact files included in the backup plan
coreblow backup create --dry-run --json

# Create archive + immediately verify manifest and payload layout
coreblow backup create --output ~/Backups --verify
```

Useful backup scopes:
- `--only-config`: Snapshots only `coreblow.json` (fast before schema migrations).
- `--no-include-workspace`: Backs up Gateway state/credentials/sessions while skipping heavy workspace directories.

## 2. Upgrade by Distribution Channel

| Method | Upgrade Command |
| --- | --- |
| **npm CLI** | `npm install -g coreblow@latest` |
| **Built-in CLI Updater** | `coreblow update` (supports `--channel stable\|beta\|dev`) |
| **Staged Installer Channel** | `curl -fsSL https://coreblow.com/install.sh \| sh -s -- --channel stable` (`stable`, `beta`, `next`, or `dev` / `main` source mode) |
| **Homebrew** | `brew update && brew upgrade coreblow/tap/coreblow` |
| **Nix Flake** | `nix flake update` in your system flake referencing `github:coreblow/nix-coreblow` |
| **Docker Compose** | `docker compose pull && docker compose up -d` |
| **CoreBlow Studio Desktop** | Use **Check for Updates** (`electron-updater`) in Tray / Settings or install `.dmg` / `.AppImage` / `.exe` from [GitHub Releases](https://github.com/coreblow/coreblow/releases) |

Each staged installer run records active install channel, mode (`npm`, `local-source`, or `git-source`), Node version, and resolved binary path in `$COREBLOW_STATE_DIR/install-receipt.json` alongside `.coreblow-bootstrap-complete`. See [coreblow update](/cli/update) for CLI-managed upgrades.

## 3. Post-Upgrade Schema Migration & Verification

Run `coreblow doctor` right after upgrading so deprecated config schemas or cron store fields migrate safely (`loadAndMaybeMigrateDoctorConfig`):

```bash
coreblow --version
coreblow config validate --json
coreblow doctor
coreblow gateway restart
coreblow channels status --probe
```

## 4. Rolling Back Safely

1. Stop active Gateway daemons (`coreblow gateway stop` or `docker compose stop`) so no SQLite WAL locks remain held.
2. Preserve the damaged state folder (`mv ~/.coreblow ~/.coreblow.broken`) rather than overwriting files live.
3. Reinstall the previous version (`npm install -g coreblow@<version>` or pin the previous Docker image tag), extract your verified backup back into `~/.coreblow`, confirm `chmod 700 ~/.coreblow ~/.coreblow/credentials`, and run `coreblow doctor`.

## Related Guides

- [Upgrading to CoreBlow v2.x](/guides/migrations/v1-to-v2)
- [Deployment & State Migration](/guides/migrations/deployment-and-state)
- [Troubleshooting Hub](/getting-started/troubleshooting)
