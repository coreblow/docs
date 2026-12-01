---
title: Docker Issues FAQ
description: Fix container volume UID 1000 permission errors, localhost bind traps, and stale sandbox images in Docker
---

# Docker Issues FAQ

## Problem
Container startup fails writing to `/home/node/.coreblow`, CLI cannot reach the Gateway container, or `/healthz` reports unhealthy.

## Solution
1. **Fix Volume Ownership (`UID 1000`):** The official image runs as unprivileged user `node` (`UID 1000` / `GID 1000`). Ensure host bind mounts (`~/.coreblow`) are writable by `1000:1000` (and add `:Z` on SELinux hosts).
2. **Use `--bind lan` Inside Containers:** Inside Docker, a Gateway bound only to `127.0.0.1` rejects host port-forwards; `docker-compose.yml` passes `--bind lan --port 3000`. Protect with `COREBLOW_GATEWAY_TOKEN` and bind host ports to `127.0.0.1:3000:3000` when fronted by a proxy.
3. **Inspect Live Healthcheck & Logs:**
   ```bash
   docker compose ps
   docker compose logs -f coreblow-gateway
   ```

## Prevention
Use the official `docker-compose.yml` layout where `coreblow-cli` shares `network_mode: "service:coreblow-gateway"`.

## Related Pages
- [Docker Installation](/install/docker) — Quickstart & Compose usage
- [Docker Migration](/migration/docker-migration) — Moving host state into Compose
