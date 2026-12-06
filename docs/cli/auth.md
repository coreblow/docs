---
title: coreblow auth
description: Manage API keys, OAuth logins, custom provider credentials, cooldowns, and profile ordering across all CoreBlow credential sources.
---

# coreblow auth

Unified credential management entrypoint for CoreBlow. Running bare `coreblow auth` in an interactive terminal launches a menu to inspect, add, remove, reset, or reorder provider credentials across all storage backends.

## Usage

```bash
coreblow auth [options]
coreblow auth <command> [options]
coreblow auth --help
```

In non-TTY environments (pipes or CI), bare `coreblow auth` outputs `coreblow auth list`.

## Subcommands

| Subcommand | Aliases | Description |
| --- | --- | --- |
| `list [provider]` | `status` | List all API keys and provider credentials across sources (`--provider <id>`, `--agent <id>`, `--verbose`, `--json`) |
| `add [provider] [key]` | `set` | Add or update an API key for a provider; interactive when omitted (`--profile-id <id>`, `--agent <id>`, `--no-model-picker`) |
| `remove [target]` | `rm`, `logout` | Remove an API key, auth profile, or custom provider credential (`--agent <id>`, `--yes`, `--purge-provider`) |
| `reset [target]` | — | Reset rate-limit cooldown or billing pause for a provider or profile (`--agent <id>`) |
| `login` | — | Run provider plugin auth via OAuth, device flow, or CLI sync (`--provider <id>`, `--method <id>`, `--set-default`) |
| `setup-token` | — | Run a provider CLI to create or sync a token in a TTY (`--provider <name>`, `--yes`) |
| `paste-token` | — | Paste a token into `auth-profiles.json` and update config (`--provider <name>`, `--profile-id <id>`, `--expires-in <duration>`) |
| `login-github-copilot` | — | Log in to GitHub Copilot via device flow in a TTY (`--yes`) |
| `order <get\|set\|clear>` | — | Inspect, set, or clear per-agent auth profile priority overrides (`--provider <name>`, `--agent <id>`, `--json`) |

## Multi-Source Resolution and Status

`coreblow auth` resolves credentials across every CoreBlow storage layer in precedence order and reports whether each entry is `active` (currently effective), `shadowed` (overridden by a higher-precedence entry), `cooldown`, `disabled`, or `external`:

1. `auth-profiles.json` (`profile`, per-agent credential store).
2. Environment variables (`env`, configured in `env.vars` or host shell environment).
3. `models.providers.<id>` (`config`, custom provider definitions in `coreblow.json`).
4. Credential pools (`pool`, `credential-pools.json` failover entries).
5. Legacy root provider entries (`root-providers`) and external CLI tokens (`external-cli`).

When adding a key in an interactive TTY, `coreblow auth add` also offers to open the interactive model picker for that provider so you can select an active model right away (disable with `--no-model-picker`). When removing credentials, read-only sources (shell environment variables and external CLIs) display removal instructions instead of mutating external shell state, while `--yes` skips interactive confirmation prompts for non-interactive scripts.

## Global Options and Isolation Flags

| Flag | Description |
| --- | --- |
| `--agent <id>` | Target agent ID (defaults to active agent when single-agent; prompts interactively when multi-agent) |
| `--profile <name>` | Isolate credentials and config under `~/.coreblow-<name>` |
| `--dev` | Isolate state under `~/.coreblow-dev` |
| `COREBLOW_STATE_DIR` | Override the root state directory for credential and config storage |

## Examples

```bash
# Open the interactive credential management menu
coreblow auth

# Inspect credentials across all sources with storage details and masked keys
coreblow auth list --verbose
coreblow auth status --json

# Add an API key interactively (prompts securely and offers model selection)
coreblow auth add anthropic

# Add an API key non-interactively without opening the model picker
coreblow auth add openai "$OPENAI_API_KEY" --no-model-picker

# Remove a stored credential or also purge custom models.providers.<id> config
coreblow auth remove openai --yes
coreblow auth rm custom-proxy --purge-provider --yes

# Reset a rate-limit cooldown or billing pause
coreblow auth reset anthropic:default

# Set or clear per-agent profile priority order
coreblow auth order set --provider anthropic anthropic:work anthropic:default
coreblow auth order clear --provider anthropic

# Inspect an isolated profile
coreblow --profile staging auth list
```

## Related

- [coreblow secrets](/cli/secrets)
- [coreblow models](/cli/models)
- [coreblow model](/cli/model)
- [coreblow configure](/cli/configure)
- [Slash Commands](/cli/slash-commands)
