---
title: coreblow mcp
description: Manage CoreBlow MCP server definitions and serve 75 native tools or the Gateway channel bridge over stdio.
---

# coreblow mcp

Manage configured Model Context Protocol (MCP) server entries and expose CoreBlow's **75 built-in native tools** (or the Gateway channel notification bridge) over standard MCP stdio and JSON-RPC.

## Usage

```bash
coreblow mcp [options] [command]
coreblow mcp --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `list` | List configured MCP servers |
| `show [name]` | Show one configured MCP server or the full MCP configuration |
| `set <name> <json>` | Set one configured MCP server from a JSON object |
| `unset <name>` | Remove a configured MCP server |
| `serve` | Expose 75 native tools standalone or connect Gateway channel bridge over MCP stdio |

## Key Options (`mcp serve`)

| Flag | Description |
| --- | --- |
| `--url <url>` | Connect Gateway channel bridge to WebSocket URL instead of standalone native tools |
| `--channel-bridge` | Run the Gateway channel notification bridge over MCP stdio (default: `false`) |
| `--channel-mode <mode>` | Channel notification mode: `auto`, `on`, or `off` (default: `"auto"`) |
| `--token <token>` / `--token-file <path>` | Gateway credential (inline or from file) |
| `--password <password>` / `--password-file <path>` | Gateway passphrase (inline or from file) |
| `-v, --verbose` | Verbose logging to stderr (default: `false`) |

## Features & Collision Guard

- **Standalone Execution:** Runs cleanly from global npm installs without requiring an external Gateway daemon unless channel bridging is requested.
- **Collision Guard:** Automatically namespaces plugin-contributed tools (`${pluginId}__${toolName}`) to prevent duplicate tool collisions.

## Examples

```bash
# List configured MCP servers
coreblow mcp list

# Start the standalone MCP server over stdio (75 native tools)
coreblow mcp serve

# Bridge an active Gateway instance for channel notifications
coreblow mcp serve --url http://127.0.0.1:19496 --channel-bridge
```

## Related

- [Native MCP Bridge](/user-guide/mcp-and-plugins)
- [CLI Guide](/cli)
- [CLI Reference](/reference/api/cli-and-sdk)
