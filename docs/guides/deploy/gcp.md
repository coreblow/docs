---
title: Deploying CoreBlow on Google Cloud (GCP)
description: Host CoreBlow Gateway on Google Compute Engine or GKE with Persistent Disks, TLS reverse proxy termination, and native Gmail Pub/Sub webhook integration.
read_when:
  - Provisioning CoreBlow on Google Compute Engine (GCE)
  - Wiring Gmail Pub/Sub webhooks or Google Chat webhooks on GCP
---

# Deploying CoreBlow on Google Cloud (GCP)

Deploy CoreBlow on **Google Compute Engine** (recommended for 24/7 Gateways with OS/Docker sandboxing) or **Google Kubernetes Engine (GKE)** paired with Persistent Disk volumes mounted at `~/.coreblow`.

## Compute Engine Quick Setup

1. Launch an `e2-small` (or `e2-medium`) Debian `12` or Ubuntu `24.04` instance with HTTPS/HTTP firewall tags (`80`/`443`).
2. Install Node.js `22+` and CoreBlow or run via `docker compose up -d`:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow onboard
coreblow gateway install
```

3. Terminate TLS at Caddy, Nginx, or Cloud Load Balancing / Identity-Aware Proxy (`IAP`) routing cleanly into `127.0.0.1:19496`.

## Native GCP Webhook Integrations

- **Gmail Push Relays (`coreblow webhooks gmail`)**: Terminate Pub/Sub HTTP push subscriptions on your GCP Gateway to wake agents immediately when targeted labels arrive ([Webhooks & Inbound Triggers](/guides/automation/webhooks)).
- **Google Chat (`channels.googlechat`)**: Verify incoming webhooks via `app-url` or `project-number` against your HTTPS endpoint.

## Related Documentation

- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Kubernetes Deployment](/guides/deploy/kubernetes)
- [Webhooks & Inbound Triggers](/guides/automation/webhooks)
- [Google Chat Channel](/integrations/channels/googlechat)
