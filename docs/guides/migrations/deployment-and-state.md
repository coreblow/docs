---
title: Cloud, Host, Docker, and Database State Migrations
description: Relocate ~/.coreblow (COREBLOW_STATE_DIR) cleanly across laptops, VPS servers, Docker Compose volumes (default vs slim), and SQLite WAL databases without corruption.
read_when:
  - Moving a running CoreBlow Gateway between laptops, VPS hosts, cloud VMs, or Kubernetes
  - Migrating bare-metal ~/.coreblow into Docker Compose UID 1000 volumes
  - Relocating Cory 4-layer memory SQLite WAL databases cleanly
---

# Cloud, Host, Docker, and Database State Migrations

Because CoreBlow stores runtime state cleanly inside `COREBLOW_STATE_DIR` (`~/.coreblow`) and configured agent workspaces, moving across laptops, VPS instances, Docker containers, or Kubernetes PVCs is completely deterministic.

## 1. Safe SQLite WAL & State Relocation

Cory 4-layer memory, vector indexes, and persistent RBAC (`rbac.db`) run on single-writer **SQLite WAL**:

1. **Quiesce Writers**: Stop the active Gateway (`coreblow gateway stop` or stop the container) so `-wal` and `-shm` sidecar journals flush cleanly into the primary `.db` files.
2. **Never Share Over NFS/SMB Live**: Always store `~/.coreblow` on local SSD/EBS/RWO volumes with **one active Gateway process** per directory.
3. **Copy or Backup Archive**: Run `coreblow backup create --verify` (or copy `.db`, `.db-wal`, and `.db-shm` files together when stopped).

## 2. Host-to-Cloud / VPS Migration Checklist

1. Stop old polling/Socket Mode bots briefly and run `coreblow backup create --verify`.
2. Unpack `~/.coreblow` onto the target host or cloud volume (`/home/node/.coreblow` in containers).
3. Transfer secrets (`COREBLOW_GATEWAY_TOKEN` and LLM keys) into host environment secrets, systemd `EnvironmentFile`, Fly Secrets, Render/Railway variables, or Kubernetes `Secret`.
4. Update HTTPS webhook URLs on Telegram, Slack, Teams, LINE, or Google Chat if the public ingress domain changed.
5. Keep old Gateways stopped before starting the new host so two runtimes never race on the same bot token.
6. Verify health and index readiness:
   ```bash
   coreblow doctor --net
   coreblow memory status
   coreblow channels status --probe
   ```

## 3. Bare-Metal to Docker Compose (`default` & `slim`)

`docker-compose.yml` mounts `~/.coreblow` into `/home/node/.coreblow` (`UID 1000` / `fsGroup 1000`):

1. Stop the bare-metal daemon (`coreblow gateway stop`).
2. Confirm `~/.coreblow` permissions allow container `UID 1000` read/write access.
3. Bring up Compose:
   ```bash
   docker compose pull
   docker compose up -d
   docker compose exec coreblow-cli node coreblow.mjs doctor
   ```

Switching between `node:22-bookworm` (`default`) and `node:22-bookworm-slim` (`slim`) requires only updating the image tag and running `docker compose up -d --force-recreate`.

## Related Documentation

- [Docker Installation](/getting-started/install/docker)
- [Kubernetes Deployment](/guides/deploy/kubernetes)
- [Backup, Restore & Performance](/guides/operations/backup-and-performance)
