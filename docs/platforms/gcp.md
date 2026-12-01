---
title: Deploying on Google Cloud (GCP)
description: Run CoreBlow Gateway on Compute Engine, e2-micro/e2-small VMs, or GKE with persistent disks and Pub/Sub Gmail hooks
---

# Deploying on Google Cloud (GCP)

Deploy CoreBlow on **Google Compute Engine** (recommended for 24/7 Gateway + Docker sandboxes) or **GKE** using Persistent Disk volumes for `/home/node/.coreblow`.

## Compute Engine Quick Setup

1. Create an `e2-small` (or `e2-medium`) Debian 12 / Ubuntu 24.04 instance with firewall tags allowing HTTP/HTTPS only (`80/443`).
2. Install Node.js 22+ and CoreBlow or run `docker compose up -d`:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
```

3. Use Caddy or Nginx (or Cloud Load Balancing / Identity-Aware Proxy) to terminate TLS in front of loopback port `18789`.

## Native GCP Integrations

- **Gmail Pub/Sub Webhooks:** Pair a GCP-hosted Gateway cleanly with `coreblow webhooks gmail setup` (`src/cli/webhooks-cli.ts`) to trigger agent workflows immediately on new labeled emails.
- **Google Chat:** Configure `channels.googlechat` (`app-url` or `project-number` verification) over HTTPS.

## Related Pages

- [Google Chat Channel](/channels/googlechat) — Service Account & webhook configuration
- [Webhooks Automation](/automation/webhooks-auto) — Gmail Pub/Sub relay setup
