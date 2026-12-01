---
title: coreblow reset
description: Reset local CoreBlow configuration and state while keeping the CLI installed.
---

# coreblow reset

Reset local CoreBlow configuration, credentials, sessions, or workspaces while leaving the `coreblow` CLI binary installed. Always supports `--dry-run` before deleting any files.

## Usage

```bash
coreblow reset [options]
coreblow reset --help
```

## Options

| Flag | Description |
| --- | --- |
| `--scope <scope>` | Reset scope: `config`, `config+creds+sessions`, or `full` (interactive prompt if omitted) |
| `--dry-run` | Preview reset actions without deleting files (default: `false`) |
| `--non-interactive` | Disable prompts (requires `--scope` and `--yes`) |
| `--yes` | Skip confirmation prompts (default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Preview a full reset without removing any files
coreblow reset --scope full --dry-run

# Reset only configuration non-interactively
coreblow reset --scope config --non-interactive --yes

# Reset an isolated profile without affecting default state
coreblow --profile sandbox-test reset --scope full --non-interactive --yes
```

## Related

- [coreblow backup](/cli/backup)
- [coreblow uninstall](/cli/uninstall)
- [coreblow onboard](/cli/onboard)
