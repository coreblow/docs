---
title: coreblow node
description: Run and manage the headless CoreBlow node host service.
---

# coreblow node

Run and manage the headless CoreBlow node host service (`run` in foreground, or install/start/stop/restart/status/uninstall as a `launchd`, `systemd`, or `schtasks` background service).

## Usage

```bash
coreblow node [options] [command]
coreblow node --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `run` | Run the headless node host in the foreground |
| `install` | Install the node host service (`launchd` / `systemd` / `schtasks`) |
| `start` / `stop` / `restart` | Control the installed node host service |
| `status` | Show node host service status |
| `uninstall` | Uninstall the node host service |

## Examples

```bash
# Run the headless node host in the foreground connecting to a local Gateway
coreblow node run --host 127.0.0.1 --port 18789

# Install and inspect the background node host service
coreblow node install
coreblow node status
coreblow node restart
```

## Related

- [coreblow nodes](/cli/nodes)
- [coreblow gateway](/cli/gateway)
- [coreblow devices](/cli/devices)
