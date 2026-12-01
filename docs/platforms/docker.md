---
title: Docker Platform Guide
description: Container architecture, Dockerfile variants, security capabilities, healthchecks, and compose topology
---

# Docker Platform Guide

CoreBlow provides a production multi-stage `Dockerfile` and `docker-compose.yml` targeting **Node.js 22 (`node:22-bookworm` / `node:22-bookworm-slim`)** so you can run the Gateway and companion CLI cleanly under Docker, Buildx, or Podman.

## Build Variants (`Dockerfile`)

| Build Arg | Base Image | Best For |
| --- | --- | --- |
| `COREBLOW_VARIANT=default` | `node:22-bookworm` | Standard deployments needing extra OS utilities |
| `COREBLOW_VARIANT=slim` | `node:22-bookworm-slim` | Compact image footprint for container registries and PaaS |

```bash
docker build -t coreblow:local .
docker build --build-arg COREBLOW_VARIANT=slim -t coreblow:slim .
```

## Production `docker-compose.yml` Architecture

The repository Compose stack defines two coordinated services:

- **`coreblow-gateway`**: binds configurable `--port 3000`, persists `~/.coreblow` and `~/.coreblow/workspace` volumes under `/home/node/.coreblow`, and polls `http://127.0.0.1:3000/healthz` every `30s`.
- **`coreblow-cli`**: shares `network_mode: "service:coreblow-gateway"`, drops `NET_RAW` and `NET_ADMIN` capabilities, enables `no-new-privileges:true`, and exposes interactive TTY subcommands against the running Gateway.

## Related Pages

- [Docker Installation](/install/docker) — Quickstart commands & GHCR tags
- [Sandboxing](/security/sandboxing) — Tool execution inside sandbox containers
