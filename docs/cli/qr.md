---
title: coreblow qr
description: Generate an iOS pairing QR code and setup code for mobile Gateway connection.
---

# coreblow qr

Generate an iOS pairing QR code and setup payload so mobile clients can pair securely with your CoreBlow Gateway.

## Usage

```bash
coreblow qr [options]
coreblow qr --help
```

## Options

| Flag | Description |
| --- | --- |
| `--url <url>` | Override the Gateway URL embedded in the setup payload |
| `--public-url <url>` | Override the public Gateway URL embedded in the setup payload |
| `--token <token>` | Override the Gateway token embedded in the setup payload |
| `--password <password>` | Override the Gateway password embedded in the setup payload |
| `--remote` | Use `gateway.remote.url` and remote token/password (ignores `device-pair` `publicUrl`) |
| `--setup-code-only` | Print only the setup code string (default: `false`) |
| `--no-ascii` | Skip ASCII QR rendering |
| `--json` | Output pairing payload as JSON (default: `false`) |

## Examples

```bash
# Render an interactive ASCII QR pairing code
coreblow qr

# Print only the setup code without ASCII art
coreblow qr --setup-code-only

# Generate JSON pairing payload using remote Gateway config
coreblow qr --remote --json
```

## Related

- [coreblow devices](/cli/devices)
- [coreblow nodes](/cli/nodes)
- [coreblow pairing](/cli/pairing)
