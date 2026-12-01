---
title: coreblow corebot
description: Legacy corebot command aliases retained for backwards compatibility.
---

# coreblow corebot

Legacy `corebot` command aliases retained for backwards compatibility with older scripts and workflows. Prefer top-level `coreblow` commands for new automation.

## Usage

```bash
coreblow corebot [options] [command]
coreblow corebot --help
```

## Subcommands

| Subcommand | Modern Equivalent | Description |
| --- | --- | --- |
| `qr` | [`coreblow qr`](/cli/qr) | Generate an iOS pairing QR code and setup code |

## Examples

```bash
# Legacy alias for iOS pairing QR generation
coreblow corebot qr

# Preferred modern command
coreblow qr
```

## Related

- [coreblow qr](/cli/qr)
- [coreblow daemon](/cli/daemon)
- [CLI Guide](/cli)
