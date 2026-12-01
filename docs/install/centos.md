---
title: CentOS / RHEL / Rocky Linux Installation
description: Deploy CoreBlow Gateway on CentOS Stream, RHEL, and Rocky Linux with Node.js 22+ or Podman/Docker
---

# CentOS / RHEL / Rocky Linux Installation

For enterprise RHEL-family servers (CentOS Stream, Rocky Linux, AlmaLinux), install **Node.js 22 LTS** via NodeSource / `dnf` module streams or run CoreBlow inside Podman/Docker containers using SELinux volume labels (`:Z`).

## Native Install (Node.js 22 LTS)

```bash
sudo dnf install -y curl git tar xz
# Install Node.js 22 LTS from AppStream / NodeSource
sudo dnf module enable -y nodejs:22 || true
sudo dnf install -y nodejs
node -v   # Confirm >= v22.12.0

npm install -g coreblow
coreblow onboard --install-daemon
```

## Podman / Container Mode

CoreBlow's `Dockerfile` supports both Docker and Podman. On SELinux-enforcing hosts, append `:Z` to state volume mounts:

```bash
podman run -d --name coreblow-gateway \
  -p 127.0.0.1:3000:3000 \
  -e COREBLOW_GATEWAY_TOKEN="$COREBLOW_GATEWAY_TOKEN" \
  -v ~/.coreblow:/home/node/.coreblow:Z \
  ghcr.io/coreblow/coreblow:latest
```

## Related Pages

- [Docker Installation](/install/docker) — Production Dockerfile & Compose setup
- [VPS Deployment](/vps) — Firewalls, TLS reverse proxy, and hardening
