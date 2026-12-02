---
title: coreblow onboard
description: Interactive or non-interactive onboarding for Gateway, workspace, providers, channels, and skills.
read_when:
  - Running initial interactive setup or non-interactive headless onboarding
  - Storing onboarding API keys as SecretRefs (--secret-input-mode ref)
---

# coreblow onboard

Run CoreBlow's comprehensive onboarding workflow for configuring model provider credentials, Gateway bind/auth settings, daemon service installation, workspace location, and skills.

During installation, `install.sh` automatically launches `coreblow onboard --install-daemon` bound to `/dev/tty` so interactive prompts still work when piped through `curl -fsSL https://coreblow.com/install.sh | sh`. Onboarding is skipped when passing `--non-interactive`, `--no-onboard`, `CI=true`, or using headless `https://coreblow.com/install-cli.sh`. Running bare `coreblow` in an unconfigured TTY also launches onboarding automatically.

## Usage

```bash
coreblow onboard [options]
coreblow onboard --help
```

## Core Options

| Flag | Description |
| --- | --- |
| `--flow <flow>` | Onboarding flow depth: `quickstart`, `advanced`, or `manual` |
| `--mode <mode>` | Gateway mode: `local` or `remote` |
| `--auth-choice <choice>` | Provider auth selection (e.g., `anthropic-api-key`, `openai-api-key`, `gemini-api-key`, `ollama`, `openrouter-api-key`, `custom-api-key`, `skip`) |
| `--workspace <dir>` | Agent workspace directory (default: `~/.coreblow/workspace`) |
| `--secret-input-mode <mode>` | Credential persistence mode: `plaintext` (default) or `ref` (SecretRef) |
| `--non-interactive` | Run without prompts (requires `--accept-risk`) |
| `--accept-risk` | Acknowledge full system access risk when running `--non-interactive` |
| `--json` | Output JSON summary (default: `false`) |

## Gateway & Service Options

| Flag | Description |
| --- | --- |
| `--gateway-port <port>` | Gateway WebSocket/HTTP port (default: `18789`) |
| `--gateway-bind <mode>` | Bind mode: `loopback`, `tailnet`, `lan`, `auto`, or `custom` |
| `--gateway-auth <mode>` | Gateway auth mode: `token` or `password` |
| `--gateway-token <token>` | Shared Gateway token for `token` auth |
| `--gateway-token-ref-env <name>` | Environment variable name for Gateway CredentialRef |
| `--install-daemon` / `--no-install-daemon` | Install or skip background Gateway daemon service |
| `--daemon-runtime <runtime>` | Service runtime: `node` or `bun` |
| `--tailscale <mode>` | Tailscale exposure: `off`, `serve`, or `funnel` |

## Skip & Reset Controls

| Flag | Description |
| --- | --- |
| `--skip-channels` / `--skip-skills` / `--skip-search` / `--skip-health` / `--skip-ui` | Skip specific onboarding stages |
| `--reset` | Reset config, credentials, and sessions before running onboarding |
| `--reset-scope <scope>` | Reset scope: `config`, `config+creds+sessions`, or `full` |

## Examples

```bash
# Run interactive onboarding
coreblow onboard

# Non-interactive local setup using an Ollama or OpenAI key
coreblow onboard --non-interactive --accept-risk --flow quickstart --auth-choice ollama --skip-channels --skip-daemon

# Store credentials as environment SecretRefs instead of plaintext
coreblow onboard --secret-input-mode ref
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| `--non-interactive` exits immediately | Missing explicit `--accept-risk` acknowledgement | Pass `--accept-risk` alongside `--non-interactive` and `--flow` |
| Daemon service installation fails | Missing OS service permissions (for example systemd `--user` linger disabled) | Run `loginctl enable-linger $USER` on Linux or pass `--skip-daemon` |

## Related

- [coreblow setup](/cli/setup)
- [coreblow configure](/cli/configure)
- [coreblow doctor](/cli/doctor)
