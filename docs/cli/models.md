---
title: coreblow models
description: Discover, scan, configure, and manage model defaults, fallbacks, aliases, and auth profiles.
read_when:
  - Managing persistent default models, fallback chains, aliases, and auth profiles
  - Running non-interactive model readiness probes in scripts
---

# coreblow models

Discover, scan, and configure AI models, default/image model bindings, fallback chains, aliases, and model auth profiles.

## Usage

```bash
coreblow models [options] [command]
coreblow models --help
```

## Options

| Flag | Description |
| --- | --- |
| `--agent <id>` | Target agent ID to inspect (overrides `COREBLOW_AGENT_DIR` / `PI_CODING_AGENT_DIR`) |
| `--status-json` | Output JSON (alias for `models status --json`) |
| `--status-plain` | Plain output (alias for `models status --plain`) |
| `-h, --help` | Display help for command |

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List models (configured models by default) |
| `status` | Show configured model state and readiness |
| `set <model>` | Set the default primary model (`provider/model`) |
| `set-image <model>` | Set the default image/vision model |
| `scan` | Scan OpenRouter free models for tool and image capabilities |
| `aliases` | Manage model aliases (`list`, `add`, `remove`) |
| `fallbacks` | Manage model fallback chain (`list`, `add`, `remove`, `clear`) |
| `image-fallbacks` | Manage image model fallback chain (`list`, `add`, `remove`, `clear`) |
| `auth` | Manage model auth profiles and token ordering |

## Examples

```bash
# Show configured model status
coreblow models status

# List models as JSON
coreblow models list --json

# Set the persistent primary model
coreblow models set anthropic/claude-3-7-sonnet

# Add a fallback model for automatic failover
coreblow models fallbacks add openai/gpt-4o-mini

# Scan OpenRouter models for tool calling support
coreblow models scan
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Fallback never triggers on HTTP `429` | Fallback chain empty or model ID misspelled | Inspect chain with `coreblow models fallbacks list` and probe candidates |
| Legacy `openai-codex/*` model warning | Outdated config model identifier | Update via `coreblow doctor --fix` or `coreblow models set openai/<model>` |

## Related

- [coreblow model](/cli/model)
- [coreblow auth](/cli/auth)
- [coreblow config](/cli/config)
