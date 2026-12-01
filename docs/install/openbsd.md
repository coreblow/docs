---
title: OpenBSD Installation
description: Run CoreBlow CLI and Gateway on OpenBSD with Node.js 22+, unveil/pledge considerations, and remote UI access
---

# OpenBSD Installation

The CoreBlow CLI and Gateway run on OpenBSD systems equipped with **Node.js >= 22.12** (`node`), `git`, and GNU/BSD userland utilities.

## Requirements

- OpenBSD `-current` or release providing **Node.js >= 22.12** via `pkg_add node`
- Dedicated unprivileged user account for running the Gateway daemon

## Installation

```sh
doas pkg_add node git curl
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow --version
coreblow onboard
```

## Runtime Notes

- **Bind Loopback Only by Default:** Start the Gateway bound to loopback (`coreblow gateway --bind loopback --port 18789`) and terminate TLS via `relayd` or an SSH/WireGuard tunnel when accessing Control UI remotely.
- **No Native Electron Binary:** Pre-built CoreBlow Studio Desktop installers target macOS, Linux, and Windows; pair OpenBSD hosts with [CoreChat](/ecosystem-fleet) or Web Control UI over SSH port forwarding.

## Related Pages

- [FreeBSD Installation](/install/freebsd) — BSD setup guide
- [VPS Deployment](/vps) — TLS reverse proxy and firewall hardening
