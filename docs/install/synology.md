---
title: Synology NAS Installation
description: Deploy CoreBlow Gateway cleanly on Synology DSM using Container Manager (Docker) and persistent volume mounts
---

# Synology NAS Installation

The cleanest, lowest-maintenance way to run CoreBlow 24/7 on a **Synology DiskStation Manager (DSM)** NAS is via **Synology Container Manager** (Docker Compose) mounting persistent directories on `/volume1/docker/coreblow`.

## Prerequisites

- Synology DSM 7.2+ with **Container Manager** installed (`x86_64` or `arm64` model)
- Shared folder path such as `/volume1/docker/coreblow/config` and `/volume1/docker/coreblow/workspace`

## Container Manager Compose Configuration

Create a Project in Container Manager with:

```yaml
services:
  coreblow-gateway:
    image: ghcr.io/coreblow/coreblow:latest
    container_name: coreblow-gateway
    restart: unless-stopped
    environment:
      HOME: /home/node
      COREBLOW_GATEWAY_TOKEN: "${COREBLOW_GATEWAY_TOKEN}"
      TZ: UTC
    volumes:
      - /volume1/docker/coreblow/config:/home/node/.coreblow
      - /volume1/docker/coreblow/workspace:/home/node/.coreblow/workspace
    ports:
      - "3000:3000"
    command: ["node", "coreblow.mjs", "gateway", "--bind", "lan", "--port", "3000"]
```

Pair this host with [Synology Chat](/channels/synology-chat) for native DSM notifications and chat bot workflows.

## Related Pages

- [Docker Installation](/install/docker) — Production Dockerfile and `docker-compose.yml` flags
- [Synology Chat Channel](/channels/synology-chat) — Connect CoreBlow directly to DSM Synology Chat
