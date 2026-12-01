---
title: coreblow crestodian
description: Open the ring-zero setup, diagnostics, and typed configuration repair helper.
---

# coreblow crestodian

Open **Crestodian**, CoreBlow's ring-zero setup, startup inspection, and repair helper. Crestodian can run interactively or process single-turn typed configuration and status requests from the command line.

## Usage

```bash
coreblow crestodian [options]
coreblow crestodian --help
```

## Options

| Flag | Description |
| --- | --- |
| `-m, --message <text>` | Execute a single Crestodian inspection or repair request |
| `--yes` | Approve persistent configuration writes for this request (default: `false`) |
| `--json` | Output startup overview as machine-readable JSON (default: `false`) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Launch Crestodian interactively
coreblow crestodian

# Run a read-only status inspection
coreblow crestodian -m "status"

# Output startup overview as JSON for scripting
coreblow crestodian --json

# Apply a typed configuration write explicitly approved with --yes
coreblow crestodian -m "set default model openai/gpt-4o" --yes
```

## Notes

- Persistent writes triggered via `-m` require `--yes` to confirm changes to `~/.coreblow/coreblow.json`.
- Use `--profile <name>` or `COREBLOW_STATE_DIR` to test configuration repairs against an isolated state directory.

## Related

- [coreblow doctor](/cli/doctor)
- [coreblow onboard](/cli/onboard)
- [coreblow config](/cli/config)
