---
title: FreeBSD Installation
description: Install and run the CoreBlow CLI and Gateway on FreeBSD with Node.js 22+
---

# FreeBSD Installation

You can run the CoreBlow CLI and Gateway on FreeBSD using `pkg` to install **Node.js 22+ (`node22`)**, `npm-node22`, and `git`.

## Install Packages

```sh
sudo pkg update
sudo pkg install -y node22 npm-node22 git curl bash ca_root_nss
node -v   # Must be >= v22.12.0
```

## Install CoreBlow CLI

```sh
npm install -g coreblow
coreblow --version
coreblow onboard
```

If native optional dependencies require compilation, install `gmake` and `python3` first. Note that **CoreBlow Studio Desktop** pre-built binaries target macOS, Linux, and Windows; on FreeBSD, use the TUI (`coreblow tui`), `corechat`, or Web Control UI (`http://127.0.0.1:18789`).

## Related Pages

- [Installation Overview](/install) — Supported Node.js >= 22.12 hosts
- [OpenBSD Installation](/install/openbsd) — BSD runtime guidance
