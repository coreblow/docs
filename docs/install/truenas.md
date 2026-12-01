---
title: TrueNAS SCALE Installation
description: Deploy CoreBlow Gateway on TrueNAS SCALE as a Custom App / Docker Compose stack with ZFS dataset storage
---

# TrueNAS SCALE Installation

Run CoreBlow continuously on **TrueNAS SCALE** (Electric Eel / Fangtooth Docker backend) using ZFS datasets mapped to `/home/node/.coreblow` for configuration, credentials, Cory SQLite indexes, and agent workspaces.

## Dataset Layout

Create two datasets on your SSD pool (avoid HDD pools for SQLite WAL metadata if possible):

- `tank/apps/coreblow/config` -> `/home/node/.coreblow`
- `tank/apps/coreblow/workspace` -> `/home/node/.coreblow/workspace`

Set ownership on both datasets to UID/GID `1000` (`node` user inside the official image) or run with matching `user:` mapping.

## Custom App YAML

```yaml
services:
  coreblow-gateway:
    image: ghcr.io/coreblow/coreblow:latest
    restart: unless-stopped
    environment:
      HOME: /home/node
      COREBLOW_GATEWAY_TOKEN: "replace-with-strong-token"
      TZ: UTC
    volumes:
      - /mnt/tank/apps/coreblow/config:/home/node/.coreblow
      - /mnt/tank/apps/coreblow/workspace:/home/node/.coreblow/workspace
    ports:
      - "3000:3000"
    command: ["node", "coreblow.mjs", "gateway", "--bind", "lan", "--port", "3000"]
```

## Related Pages

- [Docker Platform Guide](/platforms/docker) — Image variants (`default` vs `slim`), healthchecks, and sandboxing
- [Backup Setup](/start/backup-setup) — Backing up ZFS state datasets safely
