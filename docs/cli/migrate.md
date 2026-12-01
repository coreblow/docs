---
title: coreblow migrate
description: Import configuration, skills, plugins, and supported credentials from another agent system.
---

# coreblow migrate

Import configuration, skills, plugins, and supported credentials from external agent systems into CoreBlow with automatic pre-migration backups and dry-run planning.

## Usage

```bash
coreblow migrate [options] [command] [provider]
coreblow migrate --help
```

## Subcommands & Arguments

| Subcommand / Argument | Description |
| --- | --- |
| `list` | List supported migration providers (e.g., `hermes`, `claude`, `codex`) |
| `plan [provider]` | Inspect migration dry-run plan without writing changes |
| `apply [provider]` | Apply migration changes |
| `[provider]` | Migration provider ID (preview and prompt before applying) |

## Options

| Flag | Description |
| --- | --- |
| `--from <path>` | Source directory to migrate from |
| `--dry-run` | Preview only without applying changes (default: `false`) |
| `--yes` | Apply without interactive prompts after preview (default: `false`) |
| `--include-secrets` | Import supported credentials and secrets (default: `false`) |
| `--overwrite` | Overwrite conflicting target files after item-level backups (default: `false`) |
| `--backup-output <path>` | Pre-migration backup archive path or directory |
| `--no-backup` | Skip the pre-migration CoreBlow backup (requires `--force`) |
| `--force` | Allow dangerous options such as `--no-backup` (default: `false`) |
| `--plugin <name>` | Select a specific plugin to migrate by name or item ID (repeatable) |
| `--skill <name>` | Select a specific skill to migrate by name or item ID (repeatable) |
| `--verify-plugin-apps` | Verify source plugin app accessibility before planning activation |
| `--json` | Output machine-readable JSON (default: `false`) |

## Examples

```bash
# List available migration providers
coreblow migrate list

# Preview a migration plan without writing changes
coreblow migrate hermes --dry-run

# Apply migration non-interactively including supported credentials
coreblow migrate claude --include-secrets --yes

# Migrate specific plugins from an alternate source directory
coreblow migrate codex --from /path/to/codex-home --plugin my-plugin --dry-run
```

## Related

- [coreblow backup](/cli/backup)
- [coreblow plugins](/cli/plugins)
- [coreblow skills](/cli/skills)
