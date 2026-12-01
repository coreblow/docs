---
title: coreblow auth
description: Manage API credential authentication for AI providers in CoreBlow.
---

# coreblow auth

Manage API credential authentication for AI providers from the terminal. Use `coreblow auth` to inspect configured provider credentials, store an API key interactively or non-interactively, and remove stale credentials.

## Usage

```bash
coreblow auth <command> [options]
coreblow auth --help
```

## Subcommands

| Subcommand | Alias | Description |
| --- | --- | --- |
| `status` | — | Show authentication status across all supported AI providers |
| `set <provider> [key]` | `add` | Set an API credential for a provider (prompts securely if `key` is omitted) |
| `remove <provider>` | — | Remove a stored API credential for a provider |

## Global Isolation Flags

| Flag | Description |
| --- | --- |
| `--profile <name>` | Isolate credentials and config under `~/.coreblow-<name>` |
| `--dev` | Isolate state under `~/.coreblow-dev` |
| `COREBLOW_STATE_DIR` | Override the root state directory for credential storage |

## Examples

```bash
# Inspect authentication readiness across providers
coreblow auth status

# Prompt securely for an Anthropic API key without shell history leakage
coreblow auth set anthropic

# Remove a stored provider credential
coreblow auth remove openai

# Run inside an isolated profile
coreblow --profile staging auth status
```

## Related

- [coreblow secrets](/cli/secrets)
- [coreblow models](/cli/models)
- [coreblow model](/cli/model)
- [coreblow configure](/cli/configure)
