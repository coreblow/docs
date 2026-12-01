---
title: Unraid Installation
description: Run CoreBlow Gateway as an Unraid Docker container mapped to /mnt/user/appdata/coreblow
---

# Unraid Installation

On **Unraid**, deploy the official `ghcr.io/coreblow/coreblow` Docker image via Unraid's Docker tab or Compose Manager plugin with persistent `appdata` storage.

## Recommended Paths

- `/mnt/user/appdata/coreblow/config` -> Container path `/home/node/.coreblow`
- `/mnt/user/appdata/coreblow/workspace` -> Container path `/home/node/.coreblow/workspace`

Configure the container user to UID `1000` (matching the container's `node` user) or ensure `/mnt/user/appdata/coreblow` permissions allow writes by UID `1000`.

## Container Parameters

| Field | Value |
| --- | --- |
| **Repository** | `ghcr.io/coreblow/coreblow:latest` |
| **Port Mapping** | `3000:3000` (`COREBLOW_GATEWAY_PORT`) |
| **Env: `COREBLOW_GATEWAY_TOKEN`** | Long random bearer token |
| **Post Arguments** | `node coreblow.mjs gateway --bind lan --port 3000` |

## Related Pages

- [Docker Installation](/install/docker) — Compose options & sandbox variants
- [Monitoring Setup](/start/monitoring-setup) — Healthcheck URLs & container restart policies
