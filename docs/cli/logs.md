---
title: coreblow logs
description: Tail Gateway file logs via RPC with follow, JSON, and plain-text modes.
---

# coreblow logs

Stream or inspect Gateway file logs over RPC without needing direct shell access to the log directory.

## Usage

```bash
coreblow logs [options]
coreblow logs --help
```

## Options

| Flag | Description |
| --- | --- |
| `--follow` | Stream new log lines continuously (default: `false`) |
| `--limit <n>` | Maximum number of recent lines to return (default: `"200"`) |
| `--max-bytes <n>` | Maximum bytes to read (default: `"250000"`) |
| `--interval <ms>` | Polling interval in milliseconds when following (default: `"1000"`) |
| `--local-time` | Format timestamps in local timezone (default: `false`) |
| `--plain` | Plain text output without ANSI styling (default: `false`) |
| `--no-color` | Disable ANSI colors |
| `--json` | Emit JSON log lines (default: `false`) |
| `--url <url>` | Gateway WebSocket URL (defaults to `gateway.remote.url` when configured) |
| `--token <token>` | Gateway credential (if required) |
| `--timeout <ms>` | RPC timeout in ms (default: `"30000"`) |

## Examples

```bash
# Read the last 200 Gateway log lines
coreblow logs

# Follow live logs in plain text with local timestamps
coreblow logs --follow --plain --local-time

# Stream structured JSON logs from a remote Gateway
coreblow logs --url wss://gateway.example.com --token "$COREBLOW_GATEWAY_TOKEN" --json
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow status](/cli/status)
- [coreblow doctor](/cli/doctor)
