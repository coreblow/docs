---
title: coreblow nodes
description: Manage Gateway-owned paired nodes, pairing requests, remote invoke, camera, canvas, and screen capture.
---

# coreblow nodes

Manage Gateway-owned paired compute and mobile nodes — approve/reject pairing, inspect capabilities, invoke node commands, run shell commands on paired macOS nodes, and capture media (`camera`, `canvas`, `screen`, `location`, `notify`, `push`).

## Usage

```bash
coreblow nodes [options] [command]
coreblow nodes --help
```

## Subcommands

| Category | Subcommands |
| --- | --- |
| **Inventory & Pairing** | `status`, `list`, `describe`, `pending`, `approve`, `reject`, `rename` |
| **Execution** | `invoke`, `run` (macOS node shell) |
| **Media & Device Actions** | `camera`, `canvas`, `screen`, `location`, `notify` (macOS), `push` (iOS APNs test push) |

## Examples

```bash
# List known nodes with live status and capabilities
coreblow nodes status

# List pending node pairing requests
coreblow nodes pending

# Run a shell command on a paired macOS node
coreblow nodes run --node <id> --raw "uname -a"

# Capture a snapshot from a paired node camera
coreblow nodes camera snap --node <id>
```

## Related

- [coreblow node](/cli/node)
- [coreblow devices](/cli/devices)
- [coreblow qr](/cli/qr)
