---
title: coreblow uninstall
description: Uninstall the CoreBlow Gateway service, state, workspace, or desktop app while keeping the CLI.
---

# coreblow uninstall

Remove the installed CoreBlow Gateway OS service, local state/config, workspace directories, or macOS app while keeping the `coreblow` CLI installed unless removed via your package manager.

## Usage

```bash
coreblow uninstall [options]
coreblow uninstall --help
```

## Options

| Flag | Description |
| --- | --- |
| `--service` | Remove the background Gateway service (default: `false`) |
| `--state` | Remove CoreBlow state and config files (default: `false`) |
| `--workspace` | Remove agent workspace directories (default: `false`) |
| `--app` | Remove the macOS application bundle (default: `false`) |
| `--all` | Remove service, state, workspace, and app (default: `false`) |
| `--dry-run` | Preview removal actions without deleting files (default: `false`) |
| `--non-interactive` | Disable prompts (requires `--yes`) |
| `--yes` | Skip confirmation prompts (default: `false`) |

## Examples

```bash
# Preview what a full uninstall would remove
coreblow uninstall --all --dry-run

# Remove only the background Gateway service non-interactively
coreblow uninstall --service --non-interactive --yes
```

## Related

- [coreblow reset](/cli/reset)
- [coreblow gateway](/cli/gateway)
- [coreblow backup](/cli/backup)
