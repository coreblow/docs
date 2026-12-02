---
title: coreblow agent
description: Run one agent turn via the Gateway or embedded local runtime.
read_when:
  - Executing non-interactive one-shot agent turns with coreblow agent --json
  - Routing automated outputs directly to Slack, Telegram, Discord, or other channels
---

# coreblow agent

Execute a single non-interactive agent turn through the running Gateway (or directly in-process via `--local`), with optional channel delivery and JSON output.

## Usage

```bash
coreblow agent [options]
coreblow agent --help
```

## Options

| Flag | Description |
| --- | --- |
| `-m, --message <text>` | Prompt message body for the agent turn |
| `--agent <id>` | Target isolated agent ID (overrides routing bindings) |
| `--session-id <id>` | Explicit session ID to target or continue |
| `-t, --to <number>` | E.164 recipient number used to derive the session key |
| `--thinking <level>` | Reasoning effort: `off`, `minimal`, `low`, `medium`, `high`, or `xhigh` |
| `--timeout <seconds>` | Override turn timeout in seconds (default: `600` or config value) |
| `--local` | Run embedded locally without Gateway (requires provider API credentials in shell) |
| `--deliver` | Deliver the agent reply back to the selected channel (default: `false`) |
| `--channel <channel>` | Delivery channel (`last\|telegram\|whatsapp\|discord\|irc\|googlechat\|slack\|signal\|imessage\|line`) |
| `--reply-channel <channel>` | Override delivery channel separately from session routing |
| `--reply-to <target>` | Override delivery target separately from session routing |
| `--reply-account <id>` | Override delivery account ID |
| `--verbose <on\|off>` | Persist verbose level for the target session |
| `--json` | Output result as machine-readable JSON (default: `false`) |

## Examples

```bash
# Run one turn against a named agent
coreblow agent --agent ops --message "Summarize recent gateway errors"

# Run with explicit thinking level and JSON output
coreblow agent --session-id deploy-audit --message "Check release notes" --thinking medium --json

# Run locally embedded without starting the Gateway
coreblow agent --local --message "List workspace files"

# Execute and deliver the reply to a Slack channel
coreblow agent --agent ops --message "Daily status" --deliver --reply-channel slack --reply-to "#reports"
```

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Gateway connection failure | Daemon stopped and `--local` not set | Start Gateway (`coreblow gateway start`) or pass `--local` with env credentials |
| Timeout exceeded (`600` s default) | Long-running multi-step turn timed out | Increase `--timeout <seconds>` cleanly or split work into smaller prompts |

## Related

- [coreblow agents](/cli/agents)
- [coreblow sessions](/cli/sessions)
- [coreblow gateway](/cli/gateway)
