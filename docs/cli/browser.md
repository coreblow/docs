---
title: coreblow browser
description: Control CoreBlow's dedicated Chrome/Chromium browser automation runtime via CLI.
---

# coreblow browser

Control CoreBlow's dedicated Chrome/Chromium browser automation runtime (`browser` bundled plugin) from the command line, including tabs, DOM snapshots, ref-based clicks/fills, screenshots, PDFs, network requests, and profiles.

## Usage

```bash
coreblow browser [options] [command]
coreblow browser --help
```

## Key Options

| Flag | Description |
| --- | --- |
| `--browser-profile <name>` | Target browser profile name (defaults to config) |
| `--url <url>` | Gateway WebSocket URL (defaults to `gateway.remote.url` when configured) |
| `--token <token>` | Gateway credential (if required) |
| `--timeout <ms>` | Operation timeout in milliseconds (default: `"30000"`) |
| `--expect-final` | Wait for final response (default: `false`) |
| `--json` | Output machine-readable JSON (default: `false`) |

## Common Subcommands

| Category | Subcommands |
| --- | --- |
| **Lifecycle & Profiles** | `start`, `stop`, `status`, `profiles`, `create-profile`, `delete-profile`, `reset-profile` |
| **Navigation & Tabs** | `open <url>`, `navigate <url>`, `tabs`, `tab`, `focus <id>`, `close [id]` |
| **Inspection** | `snapshot` (`--format aria`, `--efficient`, `--labels`), `screenshot` (`--full-page`), `pdf`, `console`, `errors`, `requests`, `responsebody` |
| **Actions** | `click`, `type`, `fill`, `press`, `hover`, `drag`, `select`, `upload`, `dialog`, `evaluate`, `wait`, `waitfordownload` |
| **State & Viewport** | `cookies`, `storage`, `resize`, `highlight`, `scrollintoview`, `set`, `trace` |

## Examples

```bash
# Check browser runtime status and start if needed
coreblow browser status
coreblow browser start

# Open a URL and capture an accessibility/AI snapshot
coreblow browser open https://example.com
coreblow browser snapshot --efficient

# Fill form fields by snapshot ref and capture a full-page screenshot
coreblow browser fill --fields '[{"ref":"1","value":"Ada"}]'
coreblow browser screenshot --full-page
```

## Related

- [Browser Tool](/user-guide/tools/browser-and-web-search)
- [coreblow secrets](/cli/secrets)
- [coreblow sandbox](/cli/sandbox)
