---
title: "FAQ: Deployments, Locking & Docker"
description: Fix systemd shutdowns, SQLite lock errors (replicas=1 rule), webhook 401/404s, container UID 1000 mounts, and Docker --bind lan issues.
read_when:
  - Fixing production VPS/Kubernetes crashes, SQLite locking, or webhook failures
  - Fixing Docker EACCES volume errors, localhost bind traps, or /healthz failures
---

# FAQ: Deployments, Locking & Docker

## Why do Cron jobs or channels stop after I close my SSH session on Linux?
`systemd --user` stops units upon session logout unless lingering is enabled:

```bash
sudo loginctl enable-linger "$USER"
```

## Why am I seeing `SQLITE_BUSY` or state corruption?
CoreBlow writes **Cory 4-layer memory** indexes, `rbac.db`, pairing files, and cron stores inside `~/.coreblow` under local file locks and SQLite WAL. **Always keep strictly one active writer (`replicas: 1`) per `~/.coreblow` state directory**, and never mount `~/.coreblow` over NFS/SMB shared between two active containers.

## Why do Docker containers fail with `EACCES` on `/home/node/.coreblow`?
The production `Dockerfile` drops to unprivileged user `node` (`UID 1000` / `GID 1000`). Ensure host bind directories (`~/.coreblow` and `~/.coreblow/workspace`) are writable by `1000:1000`, and append `:Z` to volume mounts on SELinux-enforcing Fedora/RHEL/CentOS hosts.

## Why can't host ports reach a Gateway bound to `127.0.0.1` inside Docker?
Loopback inside a container namespace isolates traffic from Docker host port-forwards. Notice `docker-compose.yml` passes `--bind lan --port 3000` paired with `COREBLOW_GATEWAY_TOKEN` authentication while exposing host ports only to `127.0.0.1:3000:3000` (behind a host TLS proxy) or a private tailnet. Inspect live container state with:

```bash
docker compose ps
docker compose logs -f coreblow-gateway
```

## Why do public webhooks return `401` or `404`?
Confirm TLS terminates cleanly on `443/tcp`, `hooks.token` or `plugins.entries.webhooks.routes.<id>.secret` matches the sender's signature header, and reverse proxies forward the exact `path` configured in `coreblow.json`.

## Related Pages

- [Docker & Compose Installation](/getting-started/install/docker)
- [Kubernetes Deployment](/guides/deploy/kubernetes)
- [Production Deployment Checklist](/guides/deploy/production-checklist)
