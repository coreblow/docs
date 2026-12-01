---
title: Docker Migration
description: Upgrade container tags cleanly, migrate host state into Docker Compose volumes, and move between slim and default images
---

# Docker Migration

Transition cleanly between bare-metal Node.js installations and containerized `ghcr.io/coreblow/coreblow` deployments without losing configuration, paired devices, or agent memory.

## Moving Host `~/.coreblow` into Compose Volumes

Because `docker-compose.yml` mounts `~/.coreblow` into `/home/node/.coreblow` (`UID 1000`):

1. Stop the bare-metal Gateway service (`coreblow gateway stop`).
2. Ensure permissions on `~/.coreblow` and `~/.coreblow/workspace` are readable/writable by container UID `1000` (`node`).
3. Start Compose:
   ```bash
   docker compose pull
   docker compose up -d
   docker compose exec coreblow-cli node coreblow.mjs doctor
   ```

## Switching Between `default` and `slim` Variants

Both `node:22-bookworm` (`default`) and `node:22-bookworm-slim` (`slim`) share identical config schemas and volume layouts under `/home/node/.coreblow`, so swapping tags only requires updating the image reference and recreating the container (`docker compose up -d --force-recreate`).

## Related Pages

- [Docker Installation](/install/docker) — Compose setup & GHCR tags
- [Docker Platform Guide](/platforms/docker) — Capabilities & healthchecks
