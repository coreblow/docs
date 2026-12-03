---
title: "VPS & Self-Hosted Server Guide"
description: "Deploy CoreBlow cleanly on any Linux VPS with Node.js 22+, systemd linger, firewall rules, and Caddy/Nginx TLS"
read_when:
  - Deploying CoreBlow on a Linux VPS with Caddy HTTPS and systemd
---

# VPS & Self-Hosted Server Guide

Running CoreBlow on a dedicated Linux **VPS** (Hetzner, DigitalOcean, Linode, Vultr, AWS EC2, or bare metal) gives you full control over 24/7 messaging bots, Cron jobs, Docker sandboxes, and local Cory memory.

## Minimum Sizing

- **Solo personal assistant:** 1–2 vCPU, 2 GB RAM, 20 GB SSD
- **Multi-channel + Docker sandbox + Chromium browser tool:** 2–4 vCPU, 4–8 GB RAM, 40 GB+ SSD

## Setup Sequence

1. **Install CoreBlow & linger systemd service:**
   ```bash
   curl -fsSL https://coreblow.com/install.sh | sh
   sudo loginctl enable-linger "$USER"
   ```
2. **Keep Gateway bound strictly to loopback:**
   Verify `gateway.bind` is `"loopback"` (`127.0.0.1:19496`) and configure a strong `COREBLOW_GATEWAY_TOKEN`.
3. **Terminate HTTPS + WebSockets cleanly (Caddy example):**
   ```caddyfile
   gateway.example.com {
     reverse_proxy 127.0.0.1:19496
   }
   ```
   Or expose the Gateway privately over **Tailscale Serve** with zero public firewall ports opened.
4. **Harden firewall (`ufw`):** Allow only `443/tcp` (if using public webhooks) and `22/tcp` (or Tailscale SSH).

## Related Pages

- [Production Deployment Guide](/guides/deploy/production-checklist) — Complete security & hardening checklist
- [Linux Platform Guide](/getting-started/install/linux) — Systemd and Bubblewrap sandbox details
