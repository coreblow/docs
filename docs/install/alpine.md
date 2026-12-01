---
title: Alpine Linux Installation
description: Run CoreBlow Gateway on Alpine Linux containers or hosts with Node.js 22+ and musl compatibility notes
---

# Alpine Linux Installation

Alpine Linux uses `musl` libc and is best suited for running the **CoreBlow CLI and Gateway** via official Node.js packages or by running CoreBlow's Debian-slim OCI container (`ghcr.io/coreblow/coreblow`) via Docker/Podman.

## Prerequisites

- **Node.js >= 22.12** (`nodejs`, `npm`, `bash`, `curl`, `git`, `ca-certificates`)
- Python 3 + `make` + `g++` only if an optional third-party plugin compiles native Node-API addons

## Install via apk + npm

```sh
apk add --no-cache nodejs npm git curl bash ca-certificates
node -v   # Must be >= v22.12.0
npm install -g coreblow
coreblow --version
coreblow onboard
```

## Notes for `musl` Environments

- **Container Recommendation:** CoreBlow's official `Dockerfile` targets `node:22-bookworm` and `node:22-bookworm-slim` (`glibc`). If any bundled native dependency or headless Playwright Chromium browser requires `glibc`, run CoreBlow inside Docker on Alpine instead of installing natively on `musl`.
- **Service Supervision:** Manage the Gateway under OpenRC (`rc-service`) with `coreblow gateway --bind loopback --port 18789`.

## Related Pages

- [Docker Installation](/install/docker) — Official `node:22-bookworm` & slim container builds
- [Linux Installation](/install/linux) — Standard GNU/Linux distributions
