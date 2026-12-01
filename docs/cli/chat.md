---
title: coreblow chat
description: Start an interactive CoreBlow chat session using the Ink TUI, simple REPL, or Go companion.
---

# coreblow chat

Start an interactive chat session with CoreBlow. By default, `coreblow chat` launches the unified Ink TUI (connecting to the Gateway WebSocket or automatically falling back to `EmbeddedTuiBackend`), matching bare `coreblow` in an interactive terminal.

## Usage

```bash
coreblow chat [options]
coreblow chat --help
```

## Options

| Flag | Description |
| --- | --- |
| `-m, --model <model>` | Override the active model (`provider/model`) for this session |
| `--session <key>` | Attach to or create an explicit session key |
| `-p, --port <port>` | Override the Gateway WebSocket port |
| `--simple` | Use the lightweight readline REPL instead of the Ink TUI (default: `false`) |
| `--go` | Launch the lightweight Go companion (`corechat`) instead of Node TUI (default: `false`) |
| `-h, --help` | Display help for command |

## Unified Entrypoint Behavior

- **Ink TUI (default):** Full interactive composer with slash commands (`/`), file/git context (`@file`, `@diff`, `@staged`, `@git:N`), shell escapes (`!command`), War Room mentions (`@lead`, `@coder`, `@researcher`, `@auditor`, `@verifier`, `@all`), and all 13 modals.
- **Simple REPL (`--simple`):** Minimal readline interface for constrained terminals or debugging.
- **Go Companion (`--go`):** Hands off the session to the native Go `corechat` client.

## Examples

```bash
# Start interactive TUI chat
coreblow chat

# Start with a specific model and session key
coreblow chat --model anthropic/claude-3-7-sonnet --session work-api

# Use simple readline REPL
coreblow chat --simple

# Launch the Go companion client
coreblow chat --go
```

## Related

- [coreblow tui](/cli/tui)
- [Slash Commands](/tools/slash-commands)
- [coreblow desktop](/cli/desktop)
