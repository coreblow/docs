---
title: Docker & Compose Installation
description: Deploy CoreBlow v2.6.0 using the official multi-stage Dockerfile, docker-compose.yml (port 3000), GHCR images, and sandbox containers.
read_when:
  - Running CoreBlow Gateway inside Docker, Docker Compose, or Podman
  - Mapping host ~/.coreblow state volumes or configuring UID 1000 permissions
  - Deploying CoreBlow sandbox isolation images
---

# Docker & Compose Installation

CoreBlow ships a multi-stage production `Dockerfile` (`node:22-bookworm` and `node:22-bookworm-slim` variants), a hardened `docker-compose.yml` stack, and pre-built multi-architecture images (`linux/amd64`, `linux/arm64`) on GitHub Container Registry (`ghcr.io`).

## Port Convention Reminder (`3000` vs. `18789`)

- **Container Compose Default (`3000`):** `Dockerfile` and `docker-compose.yml` bind `coreblow-gateway` inside the container via `--bind lan --port 3000` (exposed as `${COREBLOW_GATEWAY_PORT:-3000}:3000`) and run an automatic HTTP healthcheck against `http://127.0.0.1:3000/healthz`.
- **Single-Container / Host-Mapped `18789`:** If mirroring native host port `18789`, pass `--port 18789` to `coreblow gateway` and publish `-p 127.0.0.1:18789:18789`.

## Option 1: Docker Compose Stack (Recommended)

`docker-compose.yml` defines two coordinated services:

- **`coreblow-gateway`:** Long-lived Gateway daemon persisting `~/.coreblow` (`COREBLOW_CONFIG_DIR`) and `~/.coreblow/workspace` (`COREBLOW_WORKSPACE_DIR`) into `/home/node/.coreblow`, with healthchecks every `30s` (`start_period: 20s`, `retries: 5`).
- **`coreblow-cli`:** Attached companion service using `network_mode: "service:coreblow-gateway"`, dropping `NET_RAW` and `NET_ADMIN` capabilities with `no-new-privileges:true` for safe interactive administration.

```bash
git clone https://github.com/coreblow/coreblow.git
cd coreblow

# Set required gateway token and at least one provider key
export COREBLOW_GATEWAY_TOKEN="$(openssl rand -hex 32)"
export OPENAI_API_KEY="sk-..."

docker compose up -d
docker compose run --rm coreblow-cli status
```

## Option 2: Direct `docker run` (`ghcr.io/coreblow/coreblow:2.6.0`)

```bash
docker pull ghcr.io/coreblow/coreblow:2.6.0
docker run -d \
  --name coreblow-gateway \
  --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  -e HOME=/home/node \
  -e COREBLOW_GATEWAY_TOKEN="replace-with-strong-token" \
  -v "${HOME}/.coreblow:/home/node/.coreblow" \
  -v "${HOME}/.coreblow/workspace:/home/node/.coreblow/workspace" \
  ghcr.io/coreblow/coreblow:2.6.0 \
  node coreblow.mjs gateway --bind lan --port 3000
```

## Building Variants Locally (`Dockerfile`)

```bash
# Default runtime (node:22-bookworm with curl, git, procps, lsof, openssl)
docker build -t coreblow:local .

# Compact slim runtime (node:22-bookworm-slim)
docker build --build-arg COREBLOW_VARIANT=slim -t coreblow:slim .
```

The Dockerfile sets OCI labels cleanly (`org.opencontainers.image.source`, `documentation`, `licenses="MIT"`), strips test/declaration/source-map files during prune, and drops into unprivileged `node` (`UID 1000`).

## Volume Permissions & Single-Writer Rule

- **Host Mount Permissions (`UID 1000`):** Ensure mounted `~/.coreblow` directories are owned/writable by container `UID 1000` (`node`). On SELinux systems (RHEL/Fedora/CentOS), append `:Z` to volume mounts.
- **One Gateway Writer Per Volume:** Never mount the same `~/.coreblow` volume into two concurrently running `coreblow-gateway` containers—Cory SQLite WAL locks require one writer per state directory.

## Dedicated Sandbox Container Images

For isolated agent tool execution (`security.sandboxing`), CoreBlow also maintains hardened sandbox images built on the shared runtime base:

- `ghcr.io/coreblow/coreblow-sandbox-common:latest` — Shared sandbox toolchain base image
- `ghcr.io/coreblow/coreblow-sandbox:latest` — Isolated code/command execution container (`--network=none`, `--read-only`, `--tmpfs /tmp`)
- `ghcr.io/coreblow/coreblow-sandbox-browser:latest` — Headless Chromium browser sandbox container

## Related Guides

- [VPS & Self-Hosted Production Checklist](/guides/deploy/production-checklist) — TLS termination in front of port `3000` / `18789`
- [Docker Migration](/guides/migrations/deployment-and-state) — Moving bare-metal `~/.coreblow` state into Compose
- [FAQ: Deployment & Docker Issues](/getting-started/faq/deployment-and-docker) — Fixing `UID 1000` and bind issues
