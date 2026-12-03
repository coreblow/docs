---
title: BSD & NAS Appliances (FreeBSD, OpenBSD, Synology, TrueNAS, Unraid)
description: Install and supervise CoreBlow on FreeBSD, OpenBSD, Synology DSM Container Manager, TrueNAS SCALE, and Unraid.
read_when:
  - Installing CoreBlow CLI/Gateway on FreeBSD or OpenBSD
  - Hosting 24/7 CoreBlow containers on Synology NAS, TrueNAS SCALE, or Unraid
---

# BSD & NAS Appliances (FreeBSD, OpenBSD, Synology, TrueNAS, Unraid)

CoreBlow runs cleanly across UNIX/BSD workstations with Node.js `>= 22.12.0` and modern NAS container engines via `ghcr.io/coreblow/coreblow:2.6.0`.

## FreeBSD

```sh
sudo pkg update
sudo pkg install -y node22 npm-node22 git curl bash ca_root_nss
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow --version
coreblow onboard
```

Install `gmake` and `python3` only if optional native add-ons compile during plugin setup.

## OpenBSD

```sh
doas pkg_add node git curl
node -v   # Confirm >= v22.12.0
npm install -g coreblow
coreblow gateway --bind loopback --port 19496
```

Because **CoreBlow Studio Desktop** pre-built installers target macOS, Linux, and Windows, connect to BSD Gateways via `coreblow tui`, `corechat`, or Web Control UI over SSH port forwarding or `relayd` TLS.

## Synology DSM (Container Manager)

Deploy via Synology **Container Manager** Project (Docker Compose) mapping SSD directories under `/volume1/docker/coreblow/`:

```yaml
services:
  coreblow-gateway:
    image: ghcr.io/coreblow/coreblow:2.6.0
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

Pair with the built-in [Synology Chat](/integrations/channels/synology-chat) channel plugin for native DSM notifications.

## TrueNAS SCALE

Create two ZFS datasets on an SSD pool (`tank/apps/coreblow/config` and `tank/apps/coreblow/workspace`) owned by UID/GID `1000` (`node`), avoid spinning-HDD pools for SQLite WAL metadata, and mount `/mnt/tank/apps/coreblow/config:/home/node/.coreblow` + `/workspace` into a Custom App running `ghcr.io/coreblow/coreblow:2.6.0` on port `3000` (`--bind lan --port 3000`).

## Unraid

In Unraid Docker / Compose Manager:

| Field | Recommended Setting |
| --- | --- |
| **Repository** | `ghcr.io/coreblow/coreblow:2.6.0` |
| **Config Mapping** | `/mnt/user/appdata/coreblow/config` → `/home/node/.coreblow` (`UID 1000`) |
| **Workspace Mapping** | `/mnt/user/appdata/coreblow/workspace` → `/home/node/.coreblow/workspace` |
| **Port** | `3000:3000` |
| **Post Arguments** | `node coreblow.mjs gateway --bind lan --port 3000` |

## Related Guides

- [Docker & Compose Installation](/getting-started/install/docker) — Compose stack & healthchecks
- [Production Deployment Checklist](/guides/deploy/production-checklist) — Securing container binds behind TLS
