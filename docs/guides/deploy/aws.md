---
title: Deploying CoreBlow on AWS
description: Host CoreBlow Gateway on Amazon EC2, Lightsail, or ECS Fargate with persistent EBS/EFS state, systemd/Container setup, and TLS ingress.
read_when:
  - Provisioning CoreBlow on Amazon EC2, Lightsail, or ECS
  - Mounting persistent storage for ~/.coreblow on AWS
  - Hardening AWS Security Groups and Systems Manager secrets
---

# Deploying CoreBlow on AWS

On Amazon Web Services, CoreBlow runs cleanly on **Amazon EC2**, **Amazon Lightsail**, or **Amazon ECS** paired with persistent storage for `~/.coreblow` (`COREBLOW_STATE_DIR`) and HTTPS/WSS TLS termination in front of port `19496` (or `3000` inside containers).

## AWS Architecture Comparison

| AWS Service | Best Fit | Recommended Persistence |
| --- | --- | --- |
| **EC2 (`t4g.small` / `t3.small`+)** | Single-tenant Gateway with systemd and Docker/Bubblewrap sandboxes | Root GP3 EBS volume |
| **Lightsail** | Flat monthly billing for solo/team bots | Attached SSD block disk |
| **ECS (EC2 or Fargate)** | Containerized infrastructure (`ghcr.io/coreblow/coreblow`) | EFS access point mounted at `/home/node/.coreblow` (`desiredCount = 1`) |

## EC2 Reference Bootstrap (Ubuntu 24.04)

```bash
# Install Node.js 22+ and CoreBlow CLI
curl -fsSL https://coreblow.com/install.sh | sh

# Bind loopback behind Caddy or Nginx reverse proxy
coreblow config set gateway.bind loopback
coreblow gateway install
```

1. Terminate TLS `1.2`/`1.3` on Caddy or Nginx and proxy `/` + `/ws` WebSocket upgrades to `127.0.0.1:19496` (`gateway.trustedProxies: ["127.0.0.1"]`).
2. Lock EC2 Security Groups to inbound TCP `443` only (restrict TCP `22` to administrator IPs or Tailscale), keeping ports `19496` and `3000` unexposed to `0.0.0.0/0`.
3. Supply `COREBLOW_GATEWAY_TOKEN` and provider keys (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`) via a mode `0600` systemd `EnvironmentFile` or AWS Systems Manager Parameter Store.

## Post-Deploy Verification

```bash
coreblow doctor --net
coreblow security audit --deep
```

## Related Documentation

- [Production Deployment Checklist](/guides/deploy/production-checklist)
- [Deploying with Docker](/getting-started/install/docker)
- [Network Hardening & Proxies](/guides/security/network-hardening)
