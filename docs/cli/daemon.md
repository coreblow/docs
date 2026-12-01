---
title: coreblow daemon
description: Legacy Gateway service management alias (launchd, systemd, schtasks).
---

# coreblow daemon

Manage the background CoreBlow Gateway service (`launchd` on macOS, `systemd` on Linux, `schtasks` on Windows). `coreblow daemon` is a legacy alias — prefer [`coreblow gateway`](/cli/gateway) subcommands (`install`, `start`, `stop`, `restart`, `status`, `uninstall`) for new automation.

## Usage

```bash
coreblow daemon [options] [command]
coreblow daemon --help
```

## Subcommands

| Subcommand | Description |
| --- | --- |
| `install` | Install the background Gateway service |
| `start` | Start the installed Gateway service |
| `stop` | Stop the running Gateway service |
| `restart` | Restart the Gateway service |
| `status` | Show service install status and probe the Gateway |
| `uninstall` | Uninstall the Gateway service |

## Examples

```bash
# Check Gateway service status
coreblow daemon status

# Restart the background Gateway service
coreblow daemon restart

# Preferred modern equivalent
coreblow gateway status
coreblow gateway restart
```

## Related

- [coreblow gateway](/cli/gateway)
- [coreblow doctor](/cli/doctor)
- [coreblow logs](/cli/logs)
