---
title: coreblow acp
description: Run an Agent Control Protocol (ACP) bridge or interactive ACP client backed by the Gateway.
---

# coreblow acp

Run an **Agent Control Protocol (ACP)** bridge backed by the CoreBlow Gateway, or launch an interactive ACP client session for testing IDE and protocol integrations.

## Usage

```bash
coreblow acp [options] [command]
coreblow acp --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `client` | Run an interactive ACP client against the local ACP bridge |

## Options

| Flag | Description |
| --- | --- |
| `--url <url>` | Gateway WebSocket URL (defaults to `gateway.remote.url` when configured) |
| `--token <token>` / `--token-file <path>` | Gateway credential (inline or read from file) |
| `--password <password>` / `--password-file <path>` | Gateway passphrase (inline or read from file) |
| `--session <key>` | Default session key (e.g., `agent:main:main`) |
| `--session-label <label>` | Default session label to resolve |
| `--reset-session` | Reset the session key before first use (default: `false`) |
| `--require-existing` | Fail if the target session key or label does not exist (default: `false`) |
| `--provenance <mode>` | ACP provenance mode: `off`, `meta`, or `meta+receipt` |
| `--no-prefix-cwd` | Do not prefix prompts with the working directory |
| `-v, --verbose` | Verbose logging to stderr (default: `false`) |

## Examples

```bash
# Start the ACP stdio bridge against the local Gateway
coreblow acp --session agent:main:main

# Launch the interactive ACP client against a local bridge
coreblow acp client

# Enable provenance receipts on an existing session
coreblow acp --session agent:main:main --require-existing --provenance meta+receipt
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow mcp](/cli/mcp)
- [coreblow agent](/cli/agent)
