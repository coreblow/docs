---
title: coreblow backup
description: Create, preview, and verify local backup archives for CoreBlow config, credentials, sessions, and workspaces.
---

# coreblow backup

Create and validate portable backup archives containing your CoreBlow configuration, credentials, session histories, and agent workspaces.

## Usage

```bash
coreblow backup [options] [command]
coreblow backup --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `create` | Write a backup archive for config, credentials, sessions, and workspaces |
| `verify <archive>` | Validate an existing backup archive and its embedded manifest |

## Key Options (`backup create`)

| Flag | Description |
| --- | --- |
| `--output <path>` | Target archive path or destination directory |
| `--dry-run` | Preview the backup plan without writing an archive (default: `false`) |
| `--verify` | Verify the archive immediately after creation (default: `false`) |
| `--no-include-workspace` | Exclude agent workspace directories from the archive |
| `--only-config` | Back up only the active JSON configuration file (default: `false`) |
| `--json` | Emit machine-readable JSON output (default: `false`) |

## Examples

```bash
# Preview what a backup would include
coreblow backup create --dry-run --json

# Create and verify a complete state backup into a target folder
coreblow backup create --output ./backups --verify

# Back up only the active config file
coreblow backup create --only-config

# Verify an existing backup archive
coreblow backup verify ./backups/coreblow-backup.tar.gz
```

## Related

- [coreblow migrate](/cli/migrate)
- [coreblow reset](/cli/reset)
- [coreblow config](/cli/config)
