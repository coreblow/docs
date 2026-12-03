---
title: Deploying CoreBlow on Microsoft Azure
description: Run CoreBlow on Azure Linux VMs or Azure Container Apps with Managed Disk / Azure Files persistence, /healthz probes, and Azure Key Vault secrets.
read_when:
  - Deploying CoreBlow on Azure VMs or Azure Container Apps
  - Connecting CoreBlow Microsoft Teams Bot Framework bots hosted in Azure
---

# Deploying CoreBlow on Microsoft Azure

Host CoreBlow on **Microsoft Azure** using an **Azure Linux VM** (ideal when you want native `systemd` and Docker/Bubblewrap sandboxes) or **Azure Container Apps** backed by persistent Azure Files mounted at `/home/node/.coreblow`.

## Azure Linux VM Setup (Recommended)

1. Provision an Ubuntu `24.04` VM (`Standard_B2ms` or `Standard_B2ats_v2` ARM64/x64).
2. Restrict your Network Security Group (NSG) to inbound TCP `443` (or connect privately over Tailscale).
3. Install Node.js `>= 22.12` and CoreBlow:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow doctor
coreblow gateway install
```

Front port `19496` with Caddy or Nginx for HTTPS/WSS (`gateway.bind: "loopback"`, `gateway.trustedProxies: ["127.0.0.1"]`).

## Azure Container Apps Configuration

- Set container image to `ghcr.io/coreblow/coreblow:latest`.
- Enforce **`min-replicas: 1`** and **`max-replicas: 1`** so SQLite WAL Cory memory and pairing state maintain single-writer consistency.
- Mount an Azure Files volume read-write at `/home/node/.coreblow` (`HOME=/home/node`).
- Enable HTTP/WebSocket ingress on container port `3000` and configure liveness/readiness probes against `GET /healthz`.
- Store `COREBLOW_GATEWAY_TOKEN` and LLM provider secrets inside Azure Container Apps Secrets / Key Vault.

## Related Documentation

- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Kubernetes Deployment](/guides/deploy/kubernetes)
- [Microsoft Teams Channel](/integrations/channels/msteams)
