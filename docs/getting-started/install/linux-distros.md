---
title: Linux Distributions (Alpine, Arch, CentOS/RHEL, Fedora)
description: Distribution-specific instructions and compatibility notes for running CoreBlow v2.6.0 on Alpine Linux, Arch Linux, CentOS/RHEL/Rocky, and Fedora.
read_when:
  - Installing CoreBlow on Alpine musl, Arch Linux, CentOS Stream, RHEL, Rocky, or Fedora
  - Configuring SELinux Docker mounts (:Z) or musl container fallbacks
---

# Linux Distributions (Alpine, Arch, CentOS/RHEL, Fedora)

CoreBlow runs across major Linux distributions equipped with **Node.js `>= 22.12.0`** or OCI containers (`Docker` / `Podman`).

## Alpine Linux (`musl` libc)

Alpine uses `musl` rather than `glibc`. Plain CLI and Gateway workflows run directly via `apk`:

```sh
apk add --no-cache nodejs npm git curl bash ca-certificates
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard
```

> **Tip:** CoreBlow's official `Dockerfile` uses `node:22-bookworm` (`glibc`). If any optional third-party plugin compiles native Node-API binaries or requires Playwright/Chromium headless browsing, deploy CoreBlow via [Docker & Compose](/getting-started/install/docker) rather than native `musl`.

## Arch Linux

Arch offers current Node.js LTS packages alongside `bubblewrap` (`bwrap`) out of the box:

```bash
sudo pacman -Syu --needed nodejs npm git curl bubblewrap
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard --install-daemon
sudo loginctl enable-linger "$USER"
```

## CentOS Stream / RHEL / Rocky / AlmaLinux

Enable the Node.js 22 module stream or use Podman with SELinux `:Z` volume relabeling:

```bash
sudo dnf install -y curl git tar xz
sudo dnf module enable -y nodejs:22 || true
sudo dnf install -y nodejs
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard --install-daemon
```

For SELinux-enforcing Podman containers (mapping Compose container port `3000`):

```bash
podman run -d --name coreblow-gateway \
  -p 127.0.0.1:3000:3000 \
  -e COREBLOW_GATEWAY_TOKEN="replace-with-strong-token" \
  -v "${HOME}/.coreblow:/home/node/.coreblow:Z" \
  ghcr.io/coreblow/coreblow:2.6.0
```

## Fedora Workstation & Server

```bash
sudo dnf install -y nodejs npm git curl bubblewrap
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow onboard --install-daemon
```

Fedora desktop users can run the verified `.AppImage` from [GitHub Releases](https://github.com/coreblow/coreblow/releases) or manage the Gateway in Podman/Docker.

## Related Guides

- [General Linux Guide & Systemd](/getting-started/install/linux)
- [Docker & Compose Installation](/getting-started/install/docker)
- [Security & Sandboxing](/guides/security/sandboxing)
