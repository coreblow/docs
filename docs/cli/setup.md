---
title: coreblow setup
description: Initialize CoreBlow configuration and the default agent workspace.
---

# coreblow setup

Initialize `~/.coreblow/coreblow.json` (or the active `--profile` / `COREBLOW_STATE_DIR` path) and prepare the default agent workspace directory.

## Usage

```bash
coreblow setup [options]
coreblow setup --help
```

## Options

| Flag | Description |
| --- | --- |
| `--mode <mode>` | Setup mode: `local` or `remote` |
| `--workspace <dir>` | Agent workspace directory (default: `~/.coreblow/workspace`, stored in `agents.defaults.workspace`) |
| `--wizard` | Launch interactive onboarding after initializing config (default: `false`) |
| `--non-interactive` | Run setup without interactive prompts (default: `false`) |
| `--remote-url <url>` | Remote Gateway WebSocket URL (when `--mode remote`) |
| `--remote-token <token>` | Remote Gateway credential (optional) |
| `-h, --help` | Display help for command |

## Examples

```bash
# Initialize default local config and workspace
coreblow setup

# Initialize non-interactively with a custom workspace directory
coreblow setup --non-interactive --workspace ./workspace

# Initialize and launch the interactive onboarding wizard
coreblow setup --wizard

# Configure a remote Gateway endpoint
coreblow setup --mode remote --remote-url wss://gateway.example.com --remote-token "$COREBLOW_GATEWAY_TOKEN"
```

## Related

- [coreblow onboard](/cli/onboard)
- [coreblow configure](/cli/configure)
- [coreblow config](/cli/config)
