---
title: Deploying on AWS
description: Run CoreBlow Gateway reliably on Amazon EC2, ECS Fargate, or Lightsail with EBS persistence and TLS termination
---

# Deploying on AWS

On Amazon Web Services, CoreBlow runs cleanly on **Amazon EC2**, **Amazon Lightsail**, or **Amazon ECS** backed by persistent block/file storage for `~/.coreblow` and an HTTPS/WSS reverse proxy in front of Gateway port `18789` (or `3000` in Docker).

## Architecture Options

| AWS Service | Best For | Persistence |
| --- | --- | --- |
| **EC2 (`t4g.small` / `t3.small`+)** | Single-tenant Gateway with optional local Docker sandboxes | Root GP3 EBS volume |
| **Lightsail** | Predictable flat monthly billing for solo operators | Attached SSD disk |
| **ECS (EC2 or Fargate)** | Managed container orchestration | EFS access point mounted at `/home/node/.coreblow` |

## EC2 Reference Bootstrap (Ubuntu 24.04)

```bash
# Install Node.js 22+ and CoreBlow
curl -fsSL https://coreblow.com/install.sh | sh

# Configure gateway behind Caddy or Nginx (bind loopback only)
coreblow config set gateway.bind loopback
coreblow gateway --bind loopback --port 18789
```

- **Security Groups:** Allow inbound `443/tcp` only (plus `22/tcp` restricted to your IP or Tailscale), never expose raw unencrypted `18789` or `3000` directly to `0.0.0.0/0`.
- **Secrets:** Pass `COREBLOW_GATEWAY_TOKEN` and provider API keys via systemd `EnvironmentFile` (`0600`) or AWS Systems Manager Parameter Store.

## Related Pages

- [VPS Deployment](/vps) — Step-by-step Caddy HTTPS + WebSocket reverse proxy setup
- [Production Deployment Guide](/start/deploy-to-prod) — Hardening checklist & `coreblow security audit`
