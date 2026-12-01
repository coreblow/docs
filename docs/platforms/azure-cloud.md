---
title: Deploying on Azure
description: Host CoreBlow Gateway on Microsoft Azure Virtual Machines or Azure Container Apps with Managed Disk / Azure Files
---

# Deploying on Azure

Host CoreBlow on **Microsoft Azure** using an **Azure Linux VM** (recommended for full systemd + Docker sandbox support) or **Azure Container Apps** backed by persistent Azure Files mounted at `/home/node/.coreblow`.

## Azure VM Deployment

1. Provision an Ubuntu 24.04 VM (`Standard_B2ms` or `Standard_B2ats_v2`).
2. Restrict the Network Security Group (NSG) to TCP `443` (or Tailscale SSH/Serve).
3. Install Node.js >= `22.12` and CoreBlow via the universal installer:

```bash
curl -fsSL https://coreblow.com/install.sh | sh
coreblow doctor
```

## Azure Container Apps Configuration

- Set container image to `ghcr.io/coreblow/coreblow:latest`.
- Set minimum replicas to `1` (`max-replicas: 1` for single-writer SQLite Cory memory consistency).
- Enable ingress on port `3000` with WebSockets enabled and health probe pointing to `/healthz`.
- Store `COREBLOW_GATEWAY_TOKEN` and LLM keys in Azure Container Apps Secrets / Key Vault.

## Related Pages

- [Production Deployment Guide](/start/deploy-to-prod) — Hardening, tokens, and TLS
- [Microsoft Teams Channel](/channels/msteams) — Connect Azure Bot Framework Teams integration
