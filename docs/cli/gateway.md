---
title: coreblow gateway
description: Run, inspect, query, and manage the CoreBlow WebSocket and HTTP Gateway service.
read_when:
  - Starting, stopping, restarting, or probing the CoreBlow Gateway service
  - Calling Gateway WebSocket RPC methods from CLI with coreblow gateway call
  - Troubleshooting Gateway port conflicts or remote reachability
---

# coreblow gateway

Run, inspect, query, and manage CoreBlow's WebSocket and HTTP Gateway control plane (`ws://127.0.0.1:18789` by default).

## Usage

```bash
coreblow gateway [options] [command]
coreblow gateway --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `run` | Run the WebSocket Gateway in the foreground |
| `status` | Show Gateway service install status and probe reachability |
| `health` | Fetch health status from the running Gateway |
| `probe` | Run local + remote reachability, discovery, health, and status summary |
| `discover` | Discover Gateways via Bonjour (local and wide-area if configured) |
| `call <method>` | Call a Gateway RPC method directly |
| `logs` | Tail Gateway file logs via RPC |
| `usage-cost` | Fetch usage cost summary from session logs |
| `install` / `start` / `stop` / `restart` / `uninstall` | Manage the background Gateway OS service (`launchd` / `systemd` / `schtasks`) |

## Key Options

| Flag | Description |
| --- | --- |
| `--port <port>` | WebSocket/HTTP listen port (default: `18789`; `--dev` shifts to `19001`) |
| `--bind <mode>` | Bind mode: `loopback`, `tailnet`, `lan`, `auto`, or `custom` |
| `--auth <mode>` | Auth mode: `none`, `token`, `password`, or `trusted-proxy` |
| `--token <token>` | Shared Gateway credential (defaults to `COREBLOW_GATEWAY_TOKEN` env var) |
| `--password <password>` / `--password-file <path>` | Passphrase credential for `password` auth mode |
| `--allow-unconfigured` | Allow startup without `gateway.mode=local` in config (default: `false`) |
| `--force` | Terminate any existing listener on the target port before starting |
| `--tailscale <mode>` | Tailscale exposure mode: `off`, `serve`, or `funnel` |
| `--dev` | Create/use isolated dev config and workspace |
| `--verbose` / `--ws-log <auto\|full\|compact>` | Control Gateway and WebSocket logging verbosity |

## Examples

```bash
# Run the Gateway in the foreground on the default loopback port
coreblow gateway run

# Run an isolated dev Gateway on port 19001
coreblow --dev gateway run

# Check Gateway service status and live health probe
coreblow gateway status
coreblow gateway probe

# Call a Gateway RPC method directly
coreblow gateway call health

# Check local and remote reachability
coreblow gateway probe
```

`coreblow gateway health --json` returns the `HealthSummary` envelope (`{ "ok": true, "defaultAgentId": "main", "channels": {}, "sessions": { "count": 1 } }`).

## Failure & Recovery

| Failure Symptom | Likely Cause | Recovery Action |
| --- | --- | --- |
| Port `18789` already in use (`EADDRINUSE`) | Existing listener running on port `18789` | Run `coreblow gateway run --force` or stop old daemon with `coreblow gateway stop` |
| Gateway refuses to start unconfigured | Missing `gateway.mode=local` in config | Run `coreblow onboard` or pass `--allow-unconfigured` for ephemeral runs |
| RPC `Unauthorized` error | Missing or mismatched `COREBLOW_GATEWAY_TOKEN` | Export active `COREBLOW_GATEWAY_TOKEN` or inspect config via `coreblow config get gateway.auth` |

## Related

- [coreblow status](/cli/status)
- [coreblow health](/cli/health)
- [coreblow logs](/cli/logs)
- [Gateway Overview](/user-guide/gateway)
